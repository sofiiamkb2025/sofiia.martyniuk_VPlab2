/**
 * Лабораторна робота №6, варіант 12 (hapi, rating 1–5).
 * Статичний сайт роздається з lab6-server/public після npm run build.
 */
import Hapi from "@hapi/hapi";
import inert from "@hapi/inert";
import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateFeedback } from "./lab6-server/validation.js";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const defaultPublicDir = path.join(projectRoot, "lab6-server", "public");
const defaultDataDir = path.join(projectRoot, "data");

/** Побудова сервера (окремо від запуску для ізольованих тестів). */
export async function createServer({
  publicDir = defaultPublicDir,
  dataDir = defaultDataDir,
  port = 3000,
  host = "0.0.0.0",
} = {}) {
  const server = Hapi.server({
    port,
    host,
  });

  await server.register(inert);

  server.route({
    method: "POST",
    path: "/api/contact",
    options: {
      payload: {
        maxBytes: 10 * 1024,
        parse: true,
        allow: "application/json",
      },
    },
    handler: async (request, h) => {
      const result = validateFeedback(request.payload);
      if (!result.ok) {
        return h.response({ ok: false, error: result.error }).code(400);
      }

      const record = {
        id: randomUUID(),
        createdAt: new Date().toISOString(),
        ...result.data,
      };

      try {
        await mkdir(dataDir, { recursive: true });
        await appendFile(
          path.join(dataDir, "feedback.jsonl"),
          JSON.stringify(record) + "\n",
          "utf8",
        );
      } catch (error) {
        console.error("Не вдалося зберегти звернення:", error);
        return h.response({ ok: false, error: "Помилка збереження даних." }).code(500);
      }

      return h.response({
        ok: true,
        message: "Feedback saved locally.",
        id: record.id,
      }).code(201);
    },
  });

  server.route({
    method: "GET",
    path: "/",
    handler: { file: path.join(publicDir, "index.html") },
  });

  server.route({
    method: "GET",
    path: "/{filePath*}",
    handler: {
      directory: {
        path: publicDir,
        index: ["index.html"],
        listing: false,
      },
    },
  });

  return server;
}

const launchedAsMain = process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (launchedAsMain) {
  try {
    const server = await createServer();
    await server.start();
    console.log(`Сервер запущено: http://localhost:${server.info.port}`);
    console.log("Для зупинки натисніть Ctrl+C.");
  } catch (error) {
    console.error("Не вдалося запустити сервер:", error.message);
    process.exitCode = 1;
  }
}

import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createServer } from "../server.js";

const valid = {
  name: "Тестова користувачка",
  email: "test@example.com",
  subject: "Лабораторна 6",
  message: "Перевірка локального запису",
  rating: 4,
};

async function fixture() {
  const root = await mkdtemp(path.join(os.tmpdir(), "lab6-hapi-"));
  const publicDir = path.join(root, "public");
  const dataDir = path.join(root, "data");
  await mkdir(publicDir, { recursive: true });
  await writeFile(path.join(publicDir, "index.html"), "<h1>Лабораторна 6</h1>");
  const server = await createServer({ publicDir, dataDir, host: "127.0.0.1", port: 0 });
  await server.initialize();
  return { root, publicDir, dataDir, server };
}

async function closeFixture(f) {
  await f.server.stop();
  await rm(f.root, { recursive: true, force: true });
}

function post(server, payload) {
  return server.inject({
    method: "POST",
    url: "/api/contact",
    headers: { "content-type": "application/json" },
    payload: JSON.stringify(payload),
  });
}

test("static index is served and feedback file stays private", async () => {
  const f = await fixture();
  try {
    const index = await f.server.inject("/");
    assert.equal(index.statusCode, 200);
    assert.match(index.payload, /Лабораторна 6/);
    const forbidden = await f.server.inject("/data/feedback.jsonl");
    assert.equal(forbidden.statusCode, 404);
  } finally { await closeFixture(f); }
});

test("POST saves valid feedback with server-generated metadata", async () => {
  const f = await fixture();
  try {
    const response = await post(f.server, { ...valid, id: "client-id", createdAt: "fake" });
    assert.equal(response.statusCode, 201);
    const body = JSON.parse(response.payload);
    assert.equal(body.ok, true);
    assert.ok(body.id);
    assert.notEqual(body.id, "client-id");
    const content = await readFile(path.join(f.dataDir, "feedback.jsonl"), "utf8");
    const entries = content.trim().split("\n");
    assert.equal(entries.length, 1);
    const saved = JSON.parse(entries[0]);
    assert.equal(saved.id, body.id);
    assert.equal(saved.rating, 4);
    assert.equal(saved.email, "test@example.com");
    assert.notEqual(saved.createdAt, "fake");
  } finally { await closeFixture(f); }
});

test("invalid POST returns 400 and does not write data", async () => {
  const f = await fixture();
  try {
    const response = await post(f.server, { ...valid, rating: 6 });
    assert.equal(response.statusCode, 400);
    assert.equal(JSON.parse(response.payload).ok, false);
    const success = await post(f.server, valid);
    assert.equal(success.statusCode, 201);
    const records = (await readFile(path.join(f.dataDir, "feedback.jsonl"), "utf8")).trim().split("\n");
    assert.equal(records.length, 1);
  } finally { await closeFixture(f); }
});

test("invalid JSON is rejected", async () => {
  const f = await fixture();
  try {
    const response = await f.server.inject({
      method: "POST", url: "/api/contact",
      headers: { "content-type": "application/json" },
      payload: '{ invalid JSON',
    });
    assert.equal(response.statusCode, 400);
  } finally { await closeFixture(f); }
});

test("oversized request is rejected", async () => {
  const f = await fixture();
  try {
    const response = await post(f.server, { ...valid, message: "x".repeat(11_000) });
    assert.equal(response.statusCode, 413);
  } finally { await closeFixture(f); }
});

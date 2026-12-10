/**
 * Перевірка полів POST /api/contact.
 * Варіант 12: обов'язкове ціле число rating від 1 до 5.
 */
const FIELD_LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 2000,
};

function isPlainObject(value) {
  return value !== null &&
    typeof value === "object" &&
    !Array.isArray(value);
}

export function validateFeedback(payload) {
  if (!isPlainObject(payload)) {
    return { ok: false, error: "Потрібен JSON-об'єкт із даними форми." };
  }

  const data = {};
  for (const [field, limit] of Object.entries(FIELD_LIMITS)) {
    const value = payload[field];
    if (typeof value !== "string" || !value.trim()) {
      return { ok: false, error: `Поле ${field} має бути непорожнім рядком.` };
    }
    if (value.trim().length > limit) {
      return { ok: false, error: `Поле ${field} надто довге (максимум ${limit} символів).` };
    }
    data[field] = value.trim();
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(data.email)) {
    return { ok: false, error: "Вкажіть коректну email-адресу." };
  }

  if (!Number.isInteger(payload.rating) || payload.rating < 1 || payload.rating > 5) {
    return { ok: false, error: "Оцінка rating має бути цілим числом від 1 до 5." };
  }
  data.rating = payload.rating;

  // The existing site has a phone field; retain it without making it
  // a requirement for API clients (methodical requirement is rating).
  if (payload.phone !== undefined) {
    if (typeof payload.phone !== "string" || payload.phone.trim().length > 50) {
      return { ok: false, error: "Поле phone має бути рядком до 50 символів." };
    }
    data.phone = payload.phone.trim();
  }

  return { ok: true, data };
}

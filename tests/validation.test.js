import test from "node:test";
import assert from "node:assert/strict";
import { validateFeedback } from "../lab6-server/validation.js";

const valid = {
  name: " Тестова користувачка ",
  email: " test@example.com ",
  subject: " Запитання ",
  message: " Перевірка збереження ",
  rating: 5,
};

test("valid feedback is accepted and trimmed", () => {
  const result = validateFeedback(valid);
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, {
    name: "Тестова користувачка",
    email: "test@example.com",
    subject: "Запитання",
    message: "Перевірка збереження",
    rating: 5,
  });
});

for (const rating of [1, 2, 3, 4, 5]) {
  test(`rating ${rating} is accepted`, () => {
    assert.equal(validateFeedback({ ...valid, rating }).ok, true);
  });
}

for (const rating of [0, 6, 2.5, "3", null, undefined]) {
  test(`invalid rating ${String(rating)} is rejected`, () => {
    assert.equal(validateFeedback({ ...valid, rating }).ok, false);
  });
}

for (const field of ["name", "email", "subject", "message"]) {
  test(`empty ${field} is rejected`, () => {
    assert.equal(validateFeedback({ ...valid, [field]: "   " }).ok, false);
  });
  test(`non-string ${field} is rejected`, () => {
    assert.equal(validateFeedback({ ...valid, [field]: 5 }).ok, false);
  });
}

test("invalid email is rejected", () => {
  assert.equal(validateFeedback({ ...valid, email: "wrong-email" }).ok, false);
});

test("long message is rejected", () => {
  assert.equal(validateFeedback({ ...valid, message: "x".repeat(2001) }).ok, false);
});

test("arrays and null are rejected", () => {
  assert.equal(validateFeedback([]).ok, false);
  assert.equal(validateFeedback(null).ok, false);
});


test("original optional phone field is preserved", () => {
  const result = validateFeedback({ ...valid, phone: "+380 99 123-45-67" });
  assert.equal(result.ok, true);
  assert.equal(result.data.phone, "+380 99 123-45-67");
});

test("an invalid phone type is rejected", () => {
  const result = validateFeedback({ ...valid, phone: 123 });
  assert.equal(result.ok, false);
});

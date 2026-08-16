const test = require("node:test");
const assert = require("node:assert/strict");
const { validateSettings } = require("../lib/validate");

test("accepts a valid submission", () => {
  const result = validateSettings({ name: "Sultan", email: "sultan@example.com", frequency: "daily" });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test("rejects missing name", () => {
  const result = validateSettings({ email: "a@b.com", frequency: "daily" });
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
});

test("rejects whitespace-only name", () => {
  const result = validateSettings({ name: "   ", email: "a@b.com", frequency: "daily" });
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
});

test("rejects malformed email", () => {
  const result = validateSettings({ name: "Sultan", email: "not-an-email", frequency: "daily" });
  assert.equal(result.valid, false);
  assert.ok(result.errors.email);
});

test("trims and lowercases email", () => {
  const result = validateSettings({ name: "Sultan", email: "  SULTAN@Example.com  ", frequency: "daily" });
  assert.equal(result.valid, true);
  assert.equal(result.cleaned.email, "sultan@example.com");
});

test("rejects unknown frequency value", () => {
  const result = validateSettings({ name: "Sultan", email: "a@b.com", frequency: "hourly" });
  assert.equal(result.valid, false);
  assert.ok(result.errors.frequency);
});

test("does not throw when the body is completely empty", () => {
  assert.doesNotThrow(() => validateSettings(undefined));
  assert.doesNotThrow(() => validateSettings({}));
  const result = validateSettings({});
  assert.equal(result.valid, false);
});

test("rejects name over 50 characters", () => {
  const result = validateSettings({ name: "a".repeat(51), email: "a@b.com", frequency: "daily" });
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
});

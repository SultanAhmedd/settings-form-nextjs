// Validation rules for the settings form.
// Framework-agnostic and dependency-free on purpose: importable from the
// API route, and unit-testable with plain node:test — no jsdom/React
// test harness needed just to check the rules are correct.

const FREQUENCIES = ["daily", "weekly", "never"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateSettings({ name, email, frequency } = {}) {
  const errors = {};

  const cleanName = typeof name === "string" ? name.trim() : "";
  if (!cleanName) {
    errors.name = "Name is required.";
  } else if (cleanName.length > 50) {
    errors.name = "Name must be 50 characters or fewer.";
  }

  const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!cleanEmail) {
    errors.email = "Email is required.";
  } else if (!EMAIL_RE.test(cleanEmail)) {
    errors.email = "Enter a valid email address.";
  }

  const cleanFrequency = typeof frequency === "string" ? frequency.trim().toLowerCase() : "";
  if (!FREQUENCIES.includes(cleanFrequency)) {
    errors.frequency = "Choose a notification frequency.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    cleaned: { name: cleanName, email: cleanEmail, frequency: cleanFrequency },
  };
}

module.exports = { validateSettings, FREQUENCIES };

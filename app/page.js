"use client";

import { useState } from "react";

const FREQUENCIES = ["daily", "weekly", "never"];

export default function Page() {
  const [values, setValues] = useState({ name: "", email: "", frequency: "" });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  function update(field) {
    return (e) => setValues((v) => ({ ...v, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaved(false);

    const res = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();

    if (res.ok) {
      setErrors({});
      setSaved(true);
    } else {
      setErrors(data.errors || {});
    }
  }

  return (
    <div>
      <h1>Settings</h1>
      {saved && <p role="status">Settings saved.</p>}
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            maxLength={50}
            value={values.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="frequency">Notification frequency</label>
          <select
            id="frequency"
            name="frequency"
            value={values.frequency}
            onChange={update("frequency")}
            aria-invalid={Boolean(errors.frequency)}
            aria-describedby={errors.frequency ? "frequency-error" : undefined}
          >
            <option value="" disabled>
              Choose one
            </option>
            {FREQUENCIES.map((f) => (
              <option key={f} value={f}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </option>
            ))}
          </select>
          {errors.frequency && (
            <p id="frequency-error" role="alert">
              {errors.frequency}
            </p>
          )}
        </div>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

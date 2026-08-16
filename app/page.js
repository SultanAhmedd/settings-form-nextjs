"use client";

import { useState } from "react";

export default function Page() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, frequency }),
    });
    const data = await res.json();
    if (data.success) {
      setMessage("Settings saved!");
    } else {
      setMessage("Error, please fill out the form correctly");
    }
  }

  return (
    <div>
      <h1>Settings</h1>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          Name: <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          Email: <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          Notification frequency:
          <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
            <option>Daily</option>
            <option>Weekly</option>
            <option>Never</option>
          </select>
        </div>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

"use client";
import React, { useState } from "react";

/** Password form shown at /admin until a valid session exists. */
export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        window.location.reload();
        return;
      }
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Could not log in.");
    } catch {
      setError("Network error. Try again.");
    }
    setBusy(false);
  }

  return (
    <div className="under-nav flex min-h-[70vh] items-center justify-center bg-cream px-4 pb-16">
      <form onSubmit={submit} className="card mt-10 w-full max-w-sm p-7 md:p-8">
        <h1 className="text-3xl font-semibold text-primary">Admin</h1>
        <p className="mt-1.5 text-sm text-mute">Enter the admin password to continue.</p>
        <label htmlFor="admin-password" className="field-label mt-6">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          autoFocus
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="field"
        />
        {error && (
          <p role="alert" className="mt-3 text-sm text-red-700">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy || !password} className="btn btn-blue mt-6 w-full">
          {busy ? "Checking…" : "Log in"}
        </button>
      </form>
    </div>
  );
}

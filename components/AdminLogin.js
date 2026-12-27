"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (response.ok) return router.refresh();
      setError((await response.json()).error);
    } catch {
      setError("Network problem. Please try again.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} method="post" className="mx-auto mt-10 max-w-sm space-y-5">
      <label className="block">Username<input name="username" required autoComplete="username" className="field mt-2" /></label>
      <label className="block">Password<input name="password" type="password" required autoComplete="current-password" className="field mt-2" /></label>
      {error && <p role="alert" className="border border-red-600 p-3 text-red-300">{error}</p>}
      <button disabled={!ready || busy} className="min-h-12 w-full bg-red-600 font-bold uppercase tracking-widest hover:bg-red-700 disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}

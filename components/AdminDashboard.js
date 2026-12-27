"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export default function AdminDashboard({ username, statuses, types }) {
  const router = useRouter();
  const [filters, setFilters] = useState({ q: "", status: "", type: "", page: 1 });
  const [data, setData] = useState(null);
  const [notice, setNotice] = useState({ error: false, text: "" });

  const load = useCallback(
    async (signal) => {
      try {
        const response = await fetch(`/api/admin/enquiries?${new URLSearchParams(filters)}`, { signal });
        if (response.status === 401) return router.refresh();
        if (!response.ok) throw new Error();
        const body = await response.json();
        if (filters.page > body.pages) return setFilters((f) => ({ ...f, page: body.pages }));
        setData(body);
      } catch (error) {
        if (error.name !== "AbortError") setNotice({ error: true, text: "Could not load enquiries." });
      }
    },
    [filters, router],
  );

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => load(controller.signal), 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [load]);

  async function change(id, options, success) {
    try {
      const response = await fetch(`/api/admin/enquiries/${id}`, options);
      if (response.status === 401) return router.refresh();
      if (!response.ok) throw new Error();
      setNotice({ error: false, text: success });
      await load();
    } catch {
      setNotice({ error: true, text: "That change failed. Please try again." });
    }
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.refresh();
  }

  const set = (key) => (event) => setFilters({ ...filters, [key]: event.target.value, page: 1 });
  const page = (step) => setFilters({ ...filters, page: filters.page + step });

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-zinc-400">Signed in as {username}</p>
        <button type="button" onClick={logout} className="border border-zinc-700 px-5 py-2 font-bold hover:border-white">Sign out</button>
      </div>
      <div className="my-6 grid gap-3 md:grid-cols-[2fr_1fr_1fr]">
        <input aria-label="Search enquiries" placeholder="Search name, phone, email, program…" value={filters.q} onChange={set("q")} className="field" />
        <select aria-label="Filter by status" value={filters.status} onChange={set("status")} className="field"><option value="">All statuses</option>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
        <select aria-label="Filter by type" value={filters.type} onChange={set("type")} className="field"><option value="">All types</option>{types.map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      <p role="status" className={notice.error ? "text-red-400" : "text-amber-300"}>{notice.text}</p>
      {!data ? (
        <p className="py-8">Loading enquiries…</p>
      ) : (
        <>
          <p className="py-3 text-zinc-400">{data.total} enquiries</p>
          {!data.rows.length && <p className="border border-zinc-800 p-8">No enquiries found.</p>}
          <ul className="space-y-4">
            {data.rows.map((row) => (
              <li key={row.id} className="grid gap-4 break-words border border-white/10 bg-zinc-950 p-5 md:grid-cols-[1.2fr_1.5fr_auto]">
                <div className="min-w-0">
                  <h2 className="text-2xl">{row.name}</h2>
                  <p><a href={`tel:+91${row.phone}`} className="underline">+91 {row.phone}</a></p>
                  <p><a href={`mailto:${row.email}`} className="underline">{row.email}</a></p>
                  <p className="mt-1 text-sm text-zinc-500">{new Date(`${row.created_at.replace(" ", "T")}Z`).toLocaleString("en-IN")} · {row.type}</p>
                </div>
                <div className="min-w-0 text-zinc-300">
                  <p><strong>Program:</strong> {row.program || "Not specified"}</p>
                  <p><strong>Membership:</strong> {row.plan || "Not specified"}</p>
                  <p className="mt-2 whitespace-pre-wrap text-zinc-400">{row.message || "No message"}</p>
                </div>
                <div className="flex flex-col gap-3">
                  <select aria-label={`Status for ${row.name}`} value={row.status} className="field" onChange={(e) => change(row.id, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: e.target.value }) }, "Status updated.")}>
                    {statuses.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <button type="button" className="border border-red-800 px-4 py-2 text-red-400 hover:bg-red-950" onClick={() => window.confirm(`Delete the enquiry from ${row.name}? This cannot be undone.`) && change(row.id, { method: "DELETE" }, "Enquiry deleted.")}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between gap-3">
            <button type="button" disabled={filters.page <= 1} onClick={() => page(-1)} className="border border-zinc-700 px-5 py-2 disabled:opacity-40">Previous</button>
            <span>Page {filters.page} of {data.pages}</span>
            <button type="button" disabled={filters.page >= data.pages} onClick={() => page(1)} className="border border-zinc-700 px-5 py-2 disabled:opacity-40">Next</button>
          </div>
        </>
      )}
    </>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";

function Filter({ label, value, onChange, options }) {
  return (
    <label className="block text-sm font-bold uppercase tracking-widest">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)} className="field mt-2">
        {["All", ...options].map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

export default function Timetable({ sessions, days, activities, periods }) {
  const [day, setDay] = useState("All");
  const [activity, setActivity] = useState("All");
  const [period, setPeriod] = useState("All");
  const shown = sessions.filter(
    (s) => (day === "All" || s.day === day) && (activity === "All" || s.activity === activity) && (period === "All" || s.period === period),
  );
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <Filter label="Day" value={day} onChange={setDay} options={days} />
        <Filter label="Activity" value={activity} onChange={setActivity} options={activities} />
        <Filter label="Time of day" value={period} onChange={setPeriod} options={periods} />
      </div>
      <p role="status" className="my-6 text-zinc-400">{shown.length} sessions</p>
      {!shown.length && (
        <div className="border border-zinc-800 p-8">
          <p>No sessions match these filters.</p>
          <button type="button" onClick={() => { setDay("All"); setActivity("All"); setPeriod("All"); }} className="mt-4 bg-red-600 px-5 py-3 font-bold">Clear filters</button>
        </div>
      )}
      <div className="space-y-10">
        {days.filter((d) => shown.some((s) => s.day === d)).map((d) => (
          <section key={d} aria-label={d}>
            <h3 className="mb-4 border-b-2 border-red-600 pb-2 text-4xl">{d}</h3>
            <ul className="grid gap-4 md:grid-cols-3">
              {shown.filter((s) => s.day === d).map((s) => (
                <li key={s.id} className="border border-white/10 bg-zinc-950 p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-orange-500">{s.period} · {s.time}</p>
                  <p className="mt-2 font-display text-3xl font-black uppercase">{s.activity}</p>
                  <p className="mt-1 text-zinc-400">{s.trainer} · {s.duration} min</p>
                  <p className="mt-3 text-sm">{s.slots ? `${s.slots} slots available` : "Class full"}</p>
                  <Link href="/contact?type=trial#enquiry" aria-label={`Enquire about ${s.activity} on ${s.day} ${s.period.toLowerCase()}`} className="mt-4 inline-block border-b-2 border-red-600 pb-1 text-sm font-bold uppercase tracking-widest">
                    {s.slots ? "Enquire" : "Ask about waitlist"}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

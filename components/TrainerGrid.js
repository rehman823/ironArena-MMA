"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function TrainerGrid({ trainers, filters }) {
  const [filter, setFilter] = useState("All");
  const shown = trainers.filter((t) => filter === "All" || t.categories.includes(filter));
  return (
    <>
      <div role="group" aria-label="Filter by specialisation" className="mb-10 flex flex-wrap gap-2">
        {["All", ...filters].map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className="min-h-11 border border-zinc-700 px-5 text-sm font-bold uppercase tracking-wider hover:border-white aria-pressed:border-red-600 aria-pressed:bg-red-600">
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} trainers shown</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <article key={t.name} className="border border-white/10 bg-zinc-950">
            <div className="relative aspect-[4/5] bg-zinc-900">
              <Image src={t.photo.src} alt={t.photo.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-3xl">{t.name}</h3>
              <p className="font-bold text-red-500">{t.specialisation}</p>
              <dl className="mt-4 space-y-1 text-sm text-zinc-300">
                <div><dt className="inline font-bold">Experience: </dt><dd className="inline">{t.experience}</dd></div>
                <div><dt className="inline font-bold">Certification: </dt><dd className="inline">{t.certification}</dd></div>
                <div><dt className="inline font-bold">Trains: </dt><dd className="inline">{t.categories.join(", ")}</dd></div>
              </dl>
              <p className="mt-4 text-zinc-400">{t.bio}</p>
              <Link href={`/contact?type=training#enquiry`} className="mt-5 inline-block border-b-2 border-red-600 pb-1 text-sm font-bold uppercase tracking-widest">
                Talk to a Trainer
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

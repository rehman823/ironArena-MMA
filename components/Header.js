"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["/", "Home"],
  ["/programs", "Programs"],
  ["/combat-sports", "Boxing & MMA"],
  ["/trainers", "Trainers"],
  ["/timetable", "Timetable"],
  ["/membership", "Membership"],
  ["/contact", "Contact"],
];

export default function Header({ name }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const item = ([href, label]) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      aria-current={pathname === href ? "page" : undefined}
      className="whitespace-nowrap py-3 text-sm font-semibold uppercase tracking-wider text-zinc-300 hover:text-white aria-[current=page]:text-red-500 xl:py-2 xl:text-xs 2xl:text-sm"
    >
      {label}
    </Link>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" onClick={() => setOpen(false)} className="font-display text-3xl font-black uppercase italic leading-none">
          {name}
          <span className="text-red-600">.</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 xl:flex">{links.map(item)}</nav>
        <div className="flex items-center gap-2">
          <Link href="/membership" onClick={() => setOpen(false)} className="hidden bg-red-600 px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-red-700 sm:block">
            Join Now
          </Link>
          <button type="button" className="grid size-11 place-items-center xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="flex max-h-[calc(100svh-5rem)] flex-col overflow-y-auto border-t border-white/10 bg-black px-5 py-4 xl:hidden">
          {links.map(item)}
          <Link href="/membership" onClick={() => setOpen(false)} className="mt-3 bg-red-600 px-5 py-4 text-center text-sm font-bold uppercase tracking-widest">
            Join Now
          </Link>
        </nav>
      )}
    </header>
  );
}

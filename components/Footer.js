import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

export default function Footer() {
  const columns = [
    ["Train", [["/programs", "Fitness Programs"], ["/combat-sports", "Boxing & MMA"], ["/trainers", "Trainers"], ["/timetable", "Timetable"]]],
    ["Join", [["/membership", "View Memberships"], ["/contact?type=trial#enquiry", "Book a Free Trial"], ["/contact", "Contact Us"], ["/admin", "Staff Login"]]],
  ];
  return (
    <footer className="border-t border-white/10 bg-zinc-950 px-5 py-16 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-4xl font-black uppercase italic">{site.name}<span className="text-red-600">.</span></p>
          <p className="mt-3 text-zinc-400">Strength, conditioning and combat sports in {site.city}.</p>
          <Link href={whatsappLink()} className="mt-5 inline-flex items-center gap-2 font-bold text-red-500 hover:text-red-400">
            <MessageCircle aria-hidden className="size-5" /> WhatsApp us
          </Link>
        </div>
        {columns.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <p className="mb-4 font-bold uppercase tracking-widest">{title}</p>
            <ul className="space-y-3 text-zinc-400">
              {links.map(([href, label]) => <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
        <div>
          <p className="mb-4 font-bold uppercase tracking-widest">Visit</p>
          <address className="space-y-2 break-words not-italic text-zinc-400">
            <p>{site.address || `Address to be added, ${site.city}`}</p>
            <p>{site.phone ? <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a> : "Phone to be added"}</p>
            <p>{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : "Email to be added"}</p>
          </address>
          <ul className="mt-5 flex flex-wrap gap-4 text-sm">
            {site.socials.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white">{label}</a></li>)}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-sm text-zinc-500">
        © {new Date().getFullYear()} {site.name}. Demonstration content. Photography via Unsplash.
      </p>
    </footer>
  );
}

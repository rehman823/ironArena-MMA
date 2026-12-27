import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { Button, PageHero, Section } from "@/components/ui";
import { getPlans, getPrograms } from "@/lib/db";
import { img } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { site, whatsappLink } from "@/lib/site";
import { enquiryTypes } from "@/lib/validate";

export function generateMetadata() {
  return pageMeta({
    path: "/contact",
    title: "Contact Us & Free Trial",
    description: `Contact ${site.name} in ${site.city}. Enquire about memberships, classes and a free trial.`,
    keywords: ["fitness centre near me", `gym contact ${site.city}`, "free gym trial"],
  });
}

export default async function Contact({ searchParams }) {
  const query = await searchParams;
  const programs = [...(await getPrograms("fitness")), ...(await getPrograms("combat"))].map((p) => p.name);
  const plans = (await getPlans()).map((p) => p.name);
  const pick = (value, list) => (list.includes(value) ? value : "");
  const initial = {
    type: pick(query.type, enquiryTypes) || "general",
    program: pick(query.program, programs),
    plan: pick(query.plan, plans),
  };
  const details = [
    [MapPin, "Address", site.address || `Add your gym address, ${site.city}`],
    [Phone, "Phone", site.phone || "Add your phone number"],
    [Mail, "Email", site.email || "Add your email address"],
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to us" intro="Tell us your goal and we will help you start." image={img.interiorFull}>
        <Button href="#enquiry">Send an Enquiry</Button>
        <Button href={whatsappLink()} variant="outline">{site.whatsapp ? "Chat on WhatsApp" : "Contact Us"}</Button>
      </PageHero>
      <Section id="enquiry" eyebrow="Enquiry" title="Start here">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <EnquiryForm key={JSON.stringify(initial)} programs={programs} plans={plans} initial={initial} />
          <aside className="space-y-7">
            {details.map(([Icon, label, value]) => (
              <div key={label} className="flex gap-4">
                <Icon aria-hidden className="size-6 shrink-0 text-red-500" />
                <div className="min-w-0 break-words"><h3 className="text-2xl">{label}</h3><p className="text-zinc-400">{value}</p></div>
              </div>
            ))}
            <div className="flex gap-4">
              <Clock aria-hidden className="size-6 shrink-0 text-red-500" />
              <div>
                <h3 className="text-2xl">Opening hours</h3>
                <dl>{site.hours.map(([day, time]) => <div key={day} className="mt-2"><dt>{day}</dt><dd className="text-zinc-400">{time}</dd></div>)}</dl>
              </div>
            </div>
            <a href={whatsappLink()} className="flex min-h-12 items-center justify-center gap-2 border border-orange-500 font-bold uppercase tracking-widest text-orange-400 hover:bg-orange-500 hover:text-black">
              <MessageCircle aria-hidden className="size-5" /> {site.whatsapp ? "WhatsApp" : "Message us"}
            </a>
            <ul className="flex flex-wrap gap-5">{site.socials.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noreferrer" className="underline underline-offset-4">{label}</a></li>)}</ul>
          </aside>
        </div>
      </Section>
      <section aria-label="Map" className="border-t border-white/10 bg-zinc-950">
        {site.mapsEmbed ? (
          <iframe title={`Map to ${site.name}`} src={site.mapsEmbed} className="h-96 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <div className="grid h-80 place-items-center p-6 text-center">
            <div>
              <MapPin aria-hidden className="mx-auto size-10 text-red-500" />
              <p className="mt-3 font-display text-3xl font-bold uppercase">Google Maps placeholder</p>
              <a className="mt-3 inline-block underline underline-offset-4" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address || site.city)}`}>Open Google Maps</a>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

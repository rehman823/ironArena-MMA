import { Check, Plus } from "lucide-react";
import { Button, CtaBand, enquireHref, PageHero, rupees, Section } from "@/components/ui";
import { faqs, ptPackages } from "@/lib/data";
import { getPlans } from "@/lib/db";
import { img } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export function generateMetadata() {
  return pageMeta({
    path: "/membership",
    title: "Gym Membership Plans & Prices",
    description: `Gym membership plans in ${site.city} from ₹1,499 a month, with combat sports and personal training options.`,
    keywords: ["affordable gym membership", `gym fees ${site.city}`, "annual gym membership", "personal training price"],
  });
}

const facilities = ["Strength and free-weight floor", "Cardio and functional zone", "Lockers and changing rooms", "Induction and movement check", "Drinking water", "Access during opening hours"];

export default async function Membership() {
  const plans = await getPlans();
  const rows = [
    ["Price", (p) => rupees(p.price)],
    ["Per month", (p) => `about ${rupees(Math.round(p.price / p.months))}`],
    ["Gym floor", () => "Included"],
    ["Combat sports", (p) => p.combat],
    ["Personal training sessions", (p) => p.ptSessions || "Add-on"],
    ["Guest passes", (p) => p.guestPasses || "None"],
    ["Membership freeze", (p) => (p.freeze ? "Included" : "No")],
  ];
  return (
    <>
      <PageHero eyebrow="Membership" title="Commit to the work" intro="Simple plans in rupees. No online payment: enquire, visit, then decide." image={img.interiorDark}>
        <Button href="#plans">View Memberships</Button>
        <Button href="/contact?type=trial#enquiry" variant="outline">Book a Free Trial</Button>
      </PageHero>

      <Section id="plans" eyebrow="Plans" title="Choose your term" intro="Demonstration prices. Confirm final fees and taxes with the club.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <article key={p.slug} className={`flex flex-col border p-7 ${p.popular ? "border-red-600 bg-zinc-900" : "border-white/10 bg-zinc-950"}`}>
              <p className="h-5 text-xs font-bold uppercase tracking-widest text-red-500">{p.popular && "Most popular"}</p>
              <h3 className="mt-3 text-4xl">{p.name}</h3>
              <p className="mt-3 font-display text-6xl font-black">{rupees(p.price)}</p>
              <p className="text-zinc-500">for {p.months} month{p.months > 1 && "s"}</p>
              <ul className="my-7 space-y-3 text-zinc-300">
                {["Full gym access", `Combat: ${p.combat}`, p.ptSessions ? `${p.ptSessions} personal training session${p.ptSessions > 1 ? "s" : ""}` : "Personal training add-on", ...(p.freeze ? ["Membership freeze"] : [])].map((f) => (
                  <li key={f} className="flex gap-2"><Check aria-hidden className="size-5 shrink-0 text-red-500" />{f}</li>
                ))}
              </ul>
              <Button href={enquireHref({ type: "membership", plan: p.name })} variant={p.popular ? "primary" : "outline"} className="mt-auto">Get Membership</Button>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Side by side" title="Compare plans" className="bg-zinc-950">
        <p className="mb-3 text-sm text-zinc-500 md:hidden">Swipe the table to see every plan.</p>
        <div className="overflow-x-auto border border-white/10" role="region" aria-label="Plan comparison" tabIndex={0}>
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-black"><tr><th scope="col" className="p-4">Feature</th>{plans.map((p) => <th key={p.slug} scope="col" className="p-4">{p.name}</th>)}</tr></thead>
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label} className="border-t border-white/10"><th scope="row" className="p-4 font-medium text-zinc-400">{label}</th>{plans.map((p) => <td key={p.slug} className="p-4">{value(p)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section eyebrow="Included" title="Facilities and benefits">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => <li key={f} className="flex gap-3 border border-white/10 p-5"><Check aria-hidden className="size-6 shrink-0 text-red-500" />{f}</li>)}
        </ul>
      </Section>

      <Section eyebrow="One to one" title="Personal training" className="bg-zinc-950">
        <div className="grid gap-5 md:grid-cols-3">
          {ptPackages.map((p) => (
            <article key={p.name} className="border border-white/10 bg-black p-7">
              <h3 className="text-4xl">{p.name}</h3>
              <p className="mt-3 font-display text-5xl font-black">{rupees(p.price)}</p>
              <p className="mb-6 text-zinc-400">{p.sessions} sessions</p>
              <Button href={enquireHref({ type: "training", program: "Personal Training" })} variant="outline">Talk to a Trainer</Button>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Questions, answered">
        <div className="max-w-3xl divide-y divide-white/10 border-y border-white/10">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex list-none items-center justify-between gap-4 text-lg font-bold">{q}<Plus aria-hidden className="size-5 shrink-0 text-red-500 transition-transform group-open:rotate-45" /></summary>
              <p className="mt-3 text-zinc-400">{a}</p>
            </details>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

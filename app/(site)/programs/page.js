import { Check, Clock, Gauge } from "lucide-react";
import { Button, CtaBand, enquireHref, PageHero, Photo, Section } from "@/components/ui";
import { getPrograms } from "@/lib/db";
import { img } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export function generateMetadata() {
  return pageMeta({
    path: "/programs",
    title: "Fitness Programs & Personal Training",
    description: `Strength, bodybuilding, weight loss, HIIT, cross training and personal training programs in ${site.city}.`,
    keywords: ["personal training gym", "weight loss program", `strength training ${site.city}`, "HIIT classes"],
  });
}

export default async function Programs() {
  return (
    <>
      <PageHero eyebrow="Programs" title="Choose your discipline" intro="Eight coached routes, from your first squat to your hardest interval." image={img.shirtless}>
        <Button href="/contact?type=trial#enquiry">Book a Free Trial</Button>
        <Button href="/membership" variant="outline">View Memberships</Button>
      </PageHero>
      <Section eyebrow="Training" title="All programs">
        <div className="space-y-8">
          {(await getPrograms("fitness")).map((p, i) => (
            <article key={p.slug} id={p.slug} className="grid grid-cols-1 scroll-mt-24 border border-white/10 bg-zinc-950 lg:grid-cols-2">
              <Photo image={img[p.image]} sizes="(min-width: 1024px) 50vw, 100vw" className={`min-h-72 ${i % 2 ? "lg:order-last" : ""}`} />
              <div className="p-7 sm:p-10">
                <h3 className="text-4xl leading-none sm:text-5xl">{p.name}</h3>
                <p className="mt-4 text-zinc-400">{p.description}</p>
                <dl className="mt-5 space-y-2 text-sm">
                  <div className="flex gap-2"><Gauge aria-hidden className="size-5 text-orange-500" /><dt className="font-bold">Level:</dt><dd>{p.level}</dd></div>
                  <div className="flex gap-2"><Clock aria-hidden className="size-5 text-orange-500" /><dt className="font-bold">Duration:</dt><dd>{p.duration}</dd></div>
                </dl>
                <ul className="mt-5 space-y-2 text-zinc-300">
                  {p.benefits.map((b) => <li key={b} className="flex gap-2"><Check aria-hidden className="size-5 shrink-0 text-red-500" />{b}</li>)}
                </ul>
                <Button href={enquireHref({ type: "training", program: p.name })} className="mt-7">Enquire Now</Button>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

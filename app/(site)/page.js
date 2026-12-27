import Image from "next/image";
import Link from "next/link";
import { Check, Dumbbell, ShieldCheck, Swords, Users } from "lucide-react";
import { Button, CtaBand, enquireHref, Photo, rupees, Section } from "@/components/ui";
import { activities, combatPrograms, programs as allPrograms, sessions, trainers } from "@/lib/data";
import { getPlans, getPrograms } from "@/lib/db";
import { img } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export function generateMetadata() {
  return pageMeta({
    path: "/",
    title: `Gym, Boxing & MMA in ${site.city}`,
    description: `${site.name} is a ${site.city} fitness centre for strength training, boxing, MMA, kickboxing and personal training. Book a free trial.`,
    keywords: [`best gym in ${site.city}`, "fitness centre near me", `MMA training in ${site.city}`, `boxing classes in ${site.city}`, "affordable gym membership"],
  });
}

const reasons = [
  [Dumbbell, "Serious strength floor", "Racks, platforms, free weights and machines laid out for real training."],
  [Swords, "Combat under one roof", "Boxing, MMA, kickboxing and Muay Thai alongside your gym work."],
  [Users, "Coaching first", "Beginners get a plan and form checks, not just a key to the door."],
  [ShieldCheck, "Train safely", "Warm-ups, scaled options and supervised sparring."],
];

const quotes = [
  ["The coaches fixed my squat in the first week.", "Strength member"],
  ["I walked in never having worn gloves. Now I look forward to pad rounds.", "Boxing beginner"],
  ["Morning classes fit around my office hours.", "Working professional"],
];

export default async function Home() {
  const programs = (await getPrograms("fitness")).slice(0, 3);
  const plans = await getPlans();
  const stats = [
    [allPrograms.length, "Fitness programs"],
    [combatPrograms.length, "Combat courses"],
    [activities.length, "Class types weekly"],
    [sessions.length, "Sessions on the timetable"],
  ];

  return (
    <>
      <section className="relative flex min-h-svh items-end px-5 pb-14 pt-32 sm:px-8">
        <Image src={img.hero.src} alt={img.hero.alt} fill sizes="100vw" preload className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-red-500">Gym &amp; fight club · {site.city}</p>
          <h1 className="text-6xl leading-[0.86] min-[400px]:text-7xl sm:text-8xl lg:text-[9rem]">
            Build strength.<br /><span className="text-red-600">Master yourself.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg text-zinc-300">Heavy iron, honest coaching and a ring to test yourself in. {site.name} is built for first-timers and fighters alike.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/membership">Join Now</Button>
            <Button href="/programs" variant="outline">Explore Programs</Button>
            <Button href="/contact?type=trial#enquiry" variant="outline">Book a Free Trial</Button>
          </div>
        </div>
      </section>

      <section aria-label="Club at a glance" className="border-y border-white/10 bg-zinc-950">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse px-5 py-8 sm:px-8">
              <dt className="text-sm uppercase tracking-widest text-zinc-400">{label}</dt>
              <dd className="font-display text-6xl font-black text-red-500">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section eyebrow="Train with intent" title="Featured programs">
        <div className="grid gap-6 md:grid-cols-3">
          {programs.map((p) => (
            <Link key={p.slug} href={`/programs#${p.slug}`} className="group border border-white/10 bg-zinc-950 hover:border-red-600">
              <Photo image={img[p.image]} />
              <div className="p-6">
                <h3 className="text-3xl group-hover:text-red-500">{p.name}</h3>
                <p className="mt-3 text-zinc-400">{p.description}</p>
              </div>
            </Link>
          ))}
        </div>
        <Button href="/programs" variant="outline" className="mt-10">All Programs</Button>
      </Section>

      <section className="grid bg-zinc-950 lg:grid-cols-2">
        <Photo image={img.sparring} sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-80" />
        <div className="px-5 py-20 sm:px-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">The fight floor</p>
          <h2 className="text-6xl leading-[0.9] sm:text-7xl">Boxing &amp; MMA</h2>
          <p className="mt-6 max-w-md text-lg text-zinc-400">Learn to move, strike and grapple with coached classes for beginners and advanced athletes.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={enquireHref({ type: "training", program: "Professional Boxing" })}>Start Boxing</Button>
            <Button href={enquireHref({ type: "training", program: "MMA Training" })} variant="outline">Start MMA</Button>
          </div>
        </div>
      </section>

      <Section eyebrow="The difference" title={`Why choose ${site.name}?`}>
        <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(([Icon, title, text]) => (
            <li key={title} className="bg-black p-7">
              <Icon aria-hidden className="size-9 text-red-500" />
              <h3 className="mt-6 text-3xl">{title}</h3>
              <p className="mt-3 text-zinc-400">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Your corner" title="Meet the coaches" intro="Sample profiles with stock photography, ready for your real team." className="bg-zinc-950">
        <div className="grid gap-6 sm:grid-cols-3">
          {trainers.slice(0, 3).map((t) => (
            <article key={t.name}>
              <Photo image={img[t.image]} className="aspect-[3/4]" />
              <h3 className="mt-4 text-3xl">{t.name}</h3>
              <p className="text-red-500">{t.specialisation} coach</p>
            </article>
          ))}
        </div>
        <Button href="/trainers" variant="outline" className="mt-10">All Trainers</Button>
      </Section>

      <Section eyebrow="Membership" title="Pick your commitment">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <article key={p.slug} className={`border p-6 ${p.popular ? "border-red-600 bg-zinc-900" : "border-white/10"}`}>
              <p className="h-5 text-xs font-bold uppercase tracking-widest text-red-500">{p.popular && "Most popular"}</p>
              <h3 className="mt-3 text-3xl">{p.name}</h3>
              <p className="mt-2 font-display text-5xl font-black">{rupees(p.price)}</p>
              <p className="mt-4 flex gap-2 text-zinc-400"><Check aria-hidden className="size-5 shrink-0 text-red-500" />Combat: {p.combat}</p>
            </article>
          ))}
        </div>
        <Button href="/membership" className="mt-10">View Memberships</Button>
      </Section>

      <Section eyebrow="Member voices" title="From the floor" intro="Sample testimonials for layout only. Replace them with real, consented member feedback." className="bg-zinc-950">
        <div className="grid gap-6 md:grid-cols-3">
          {quotes.map(([quote, who]) => (
            <figure key={who} className="border-l-4 border-red-600 bg-black p-7">
              <blockquote className="text-xl">“{quote}”</blockquote>
              <figcaption className="mt-5 text-sm uppercase tracking-widest text-zinc-500">Sample · {who}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section eyebrow="Facilities" title="Inside the arena" intro="Illustrative photography. Swap in photos of your own club.">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {[img.interiorDark, img.ringGloves, img.interiorFull, img.ring, img.ropes, img.womanLift].map((image) => (
            <Photo key={image.src} image={image} sizes="(min-width: 1024px) 33vw, 50vw" />
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

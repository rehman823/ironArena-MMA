import { Button, CtaBand, enquireHref, PageHero, Photo, Section } from "@/components/ui";
import { trainers } from "@/lib/data";
import { getPrograms } from "@/lib/db";
import { img } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export function generateMetadata() {
  return pageMeta({
    path: "/combat-sports",
    title: `Boxing & MMA Classes in ${site.city}`,
    description: `Boxing, MMA, kickboxing, Muay Thai and self-defence in ${site.city}, with beginner and advanced training.`,
    keywords: [`boxing classes in ${site.city}`, `MMA training in ${site.city}`, "kickboxing", "Muay Thai", "self-defence classes"],
  });
}

const tracks = [
  ["Beginner", "Your first eight weeks", ["Stance, guard and footwork", "Bag and pad fundamentals", "Controlled partner drills", "No sparring until you and your coach agree"]],
  ["Advanced", "Sharpen for competition", ["Technical and live sparring", "Fight-camp conditioning", "Tactics and video review", "Strength and recovery planning"]],
];

export default async function CombatSports() {
  return (
    <div className="bg-stone-950">
      <PageHero eyebrow="The fight floor" title="Step into the ring" intro="Discipline first, power second. Learn combat sports with coaches who build you up safely." image={img.ringFight}>
        <Button href={enquireHref({ type: "trial", program: "Beginner Combat Training" })}>Start Your Fight Journey</Button>
        <Button href="/timetable" variant="outline">Class Timetable</Button>
      </PageHero>

      <Section eyebrow="Disciplines" title="Pick your fight">
        <div className="grid gap-px bg-orange-500/30 sm:grid-cols-2 lg:grid-cols-3">
          {(await getPrograms("combat")).map((c, i) => (
            <article key={c.slug} id={c.slug} className={`flex flex-col bg-stone-950 ${i === 0 ? "sm:col-span-2 lg:col-span-3" : ""}`}>
              <Photo image={img[c.image]} sizes={i === 0 ? "100vw" : undefined} className={i === 0 ? "aspect-[4/3] lg:aspect-[21/9]" : "aspect-[4/3]"} />
              <div className="flex grow flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-orange-500">{c.level}</p>
                <h3 className="mt-2 text-4xl leading-none">{c.name}</h3>
                <p className="mb-6 mt-3 text-stone-400">{c.text}</p>
                <Button href={enquireHref({ type: "training", program: c.name })} variant="outline" className="mt-auto self-start">Enquire</Button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Levels" title="Beginner or advanced">
        <div className="grid gap-6 md:grid-cols-2">
          {tracks.map(([level, title, items]) => (
            <article key={level} className="border-t-4 border-red-600 bg-black p-8">
              <p className="text-sm font-bold uppercase tracking-widest text-orange-500">{level}</p>
              <h3 className="mt-2 text-4xl">{title}</h3>
              <ol className="mt-6 list-decimal space-y-3 pl-5 text-stone-300">{items.map((x) => <li key={x}>{x}</li>)}</ol>
              <Button href={enquireHref({ type: "training", program: level === "Beginner" ? "Beginner Combat Training" : "Advanced Fighter Conditioning" })} className="mt-8">Start {level}</Button>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Gear" title="Ring, bags and sparring" intro="Illustrative photography of the training environment.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[["Boxing ring", img.ring], ["Bags and striking", img.striker], ["Training equipment", img.ringGloves], ["Sparring sessions", img.boxers]].map(([label, image]) => (
            <figure key={label}>
              <Photo image={image} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-square" />
              <figcaption className="mt-3 font-display text-2xl font-bold uppercase">{label}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section eyebrow="Corner team" title="Fight coaches" intro="Sample profiles for demonstration.">
        <ul className="grid gap-4 md:grid-cols-3">
          {trainers.filter((t) => t.categories.some((c) => ["Boxing", "MMA", "Kickboxing"].includes(c))).map((t) => (
            <li key={t.name} className="border border-white/10 p-6">
              <h3 className="text-3xl">{t.name}</h3>
              <p className="text-orange-500">{t.categories.join(" · ")}</p>
              <p className="mt-3 text-stone-400">{t.bio}</p>
            </li>
          ))}
        </ul>
        <Button href="/trainers" variant="outline" className="mt-8">Meet All Trainers</Button>
      </Section>
      <CtaBand title="Start your fight journey" text="Book a free trial class. Come in comfortable clothes; ask us about gear." />
    </div>
  );
}

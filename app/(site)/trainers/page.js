import TrainerGrid from "@/components/TrainerGrid";
import { Button, CtaBand, PageHero, Section } from "@/components/ui";
import { specialisations, trainers } from "@/lib/data";
import { img } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export function generateMetadata() {
  return pageMeta({
    path: "/trainers",
    title: "Personal Trainers & Fight Coaches",
    description: `Find strength, boxing, MMA, kickboxing, yoga and HIIT coaching at ${site.name}, ${site.city}.`,
    keywords: [`personal trainer ${site.city}`, "boxing coach", "MMA coach", "yoga instructor"],
  });
}

export default function Trainers() {
  return (
    <>
      <PageHero eyebrow="Trainers" title="Coaches in your corner" intro="Filter by what you want to train." image={img.coachDumbbell}>
        <Button href="/contact?type=trial#enquiry">Book a Free Trial</Button>
      </PageHero>
      <Section eyebrow="The team" title="Find your coach" intro="These are fictional demonstration profiles with stock photos. Credentials shown are placeholders, not real certifications.">
        <TrainerGrid trainers={trainers.map((t) => ({ ...t, photo: img[t.image] }))} filters={specialisations} />
      </Section>
      <CtaBand />
    </>
  );
}

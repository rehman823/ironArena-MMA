import Timetable from "@/components/Timetable";
import { Button, CtaBand, PageHero, Section } from "@/components/ui";
import { activities, days, periods, sessions } from "@/lib/data";
import { img } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export function generateMetadata() {
  return pageMeta({
    path: "/timetable",
    title: "Weekly Class Timetable",
    description: `Weekly gym, boxing, MMA, kickboxing, yoga and HIIT class timetable at ${site.name}, ${site.city}.`,
    keywords: [`gym timings ${site.city}`, "boxing class schedule", "HIIT timetable", "yoga classes"],
  });
}

export default function TimetablePage() {
  return (
    <>
      <PageHero eyebrow="Timetable" title="Plan your week" intro="Morning, afternoon and evening sessions across the week." image={img.ropes}>
        <Button href="/contact?type=trial#enquiry">Book a Free Trial</Button>
      </PageHero>
      <Section eyebrow="Schedule" title="Weekly sessions" intro="Sample schedule. Slot numbers are demonstration values and are not live bookings.">
        <Timetable sessions={sessions} days={days} activities={activities} periods={periods} />
      </Section>
      <CtaBand />
    </>
  );
}

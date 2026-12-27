import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function sitemap() {
  return ["", "/programs", "/combat-sports", "/trainers", "/timetable", "/membership", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "weekly",
    priority: path ? 0.8 : 1,
  }));
}

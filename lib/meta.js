import { img } from "./images";
import { site } from "./site";

export function pageMeta({ path, title, description, keywords }) {
  const fullTitle = `${title} | ${site.name}`;
  const image = { url: img.hero.src, alt: img.hero.alt };
  return {
    title: { absolute: fullTitle },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: site.name, locale: "en_IN", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

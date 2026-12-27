import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/lib/site";

export default function SiteLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["ExerciseGym", "LocalBusiness", "SportsActivityLocation"],
    name: site.name,
    url: site.url,
    address: {
      "@type": "PostalAddress",
      ...(site.address && { streetAddress: site.address }),
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: "IN",
    },
    ...(site.phone && { telephone: site.phone }),
    ...(site.email && { email: site.email }),
    openingHoursSpecification: site.hours.map(([, , opens, closes, dayOfWeek]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek,
      opens,
      closes,
    })),
  };
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-white focus:p-3 focus:text-black">Skip to content</a>
      <Header name={site.name} />
      <main id="main">{children}</main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}

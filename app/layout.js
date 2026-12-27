import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

const barlow = localFont({
  src: [
    { path: "./fonts/barlow-condensed-latin-700-normal.woff2", weight: "700" },
    { path: "./fonts/barlow-condensed-latin-900-normal.woff2", weight: "900" },
  ],
  variable: "--font-barlow",
  display: "swap",
});

// Business details and SITE_URL are read at run time, so edits only need a restart.
export const dynamic = "force-dynamic";

export function generateMetadata() {
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} | Gym & Fight Club in ${site.city}`, template: `%s | ${site.name}` },
    applicationName: site.name,
  };
}

export const viewport = { themeColor: "black" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${barlow.variable} scroll-smooth`} data-scroll-behavior="smooth">
      <body className="overflow-x-clip bg-black font-sans text-white antialiased">{children}</body>
    </html>
  );
}

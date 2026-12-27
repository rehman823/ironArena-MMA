import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

const styles = {
  primary: "bg-red-600 text-white hover:bg-red-700",
  outline: "border border-white/40 text-white hover:border-white hover:bg-white hover:text-black",
  dark: "bg-black text-white hover:bg-zinc-800",
};

export function Button({ href, children, variant = "primary", className = "" }) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-widest transition-colors ${styles[variant]} ${className}`}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function Section({ eyebrow, title, intro, children, className = "", id }) {
  return (
    <section id={id} className={`scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl">
        {title && (
          <div className="mb-12 max-w-3xl">
            {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-red-500">{eyebrow}</p>}
            <h2 className="text-5xl leading-[0.95] sm:text-6xl">{title}</h2>
            {intro && <p className="mt-5 text-lg text-zinc-400">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function Photo({ image, sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", className = "aspect-[4/3]", priority }) {
  return (
    <div className={`relative overflow-hidden bg-zinc-900 ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} preload={priority} className="object-cover" />
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, image, children }) {
  return (
    <section className="relative flex min-h-[75svh] items-end px-5 pb-16 pt-36 sm:px-8">
      <Image src={image.src} alt={image.alt} fill sizes="100vw" preload className="object-cover opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />
      <div className="relative mx-auto w-full max-w-7xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-red-500">{eyebrow}</p>
        <h1 className="max-w-4xl text-6xl leading-[0.9] sm:text-8xl">{title}</h1>
        <p className="mt-6 max-w-xl text-lg text-zinc-300">{intro}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>
      </div>
    </section>
  );
}

export function CtaBand({ title = "Your first session is on us", text = "Book a free trial and feel the floor before you commit." }) {
  return (
    <section className="bg-red-600 px-5 py-16 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-5xl leading-none sm:text-6xl">{title}</h2>
          <p className="mt-3 text-lg">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/contact?type=trial#enquiry" variant="dark">Book a Free Trial</Button>
          <Button href={whatsappLink(`Hi ${site.name}, I want to talk to a trainer.`)} variant="outline">Talk to a Trainer</Button>
        </div>
      </div>
    </section>
  );
}

export const enquireHref = ({ type, program, plan }) =>
  `/contact?${new URLSearchParams({ type, ...(program && { program }), ...(plan && { plan }) })}#enquiry`;

export const rupees = (value) => `₹${value.toLocaleString("en-IN")}`;

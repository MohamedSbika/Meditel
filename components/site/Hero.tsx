import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function Hero({ dict }: { dict: Dictionary["hero"] }) {
  return (
    <section className="relative bg-navy">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero-rack.png"
          alt={dict.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy/50" />
        <div className="absolute inset-0 bg-linear-to-r from-navy/80 via-navy/35 to-transparent rtl:bg-linear-to-l" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 py-24 md:px-12 md:py-36">
        <div className="max-w-3xl border-s-4 border-accent ps-6 md:ps-8">
          <p className="mb-4 font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
            {dict.eyebrow}
          </p>
          <h1 className="text-4xl leading-tight font-semibold tracking-tight text-white md:text-5xl md:leading-[1.15]">
            {dict.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">{dict.description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="border border-accent bg-accent px-6 py-3.5 font-mono text-[13px] font-bold tracking-wide text-white transition-colors hover:bg-accent-dark"
            >
              {dict.ctaPrimary}
            </a>
            <a
              href="#realisations"
              className="border border-white/40 px-6 py-3.5 font-mono text-[13px] font-bold tracking-wide text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {dict.ctaSecondary}
            </a>
          </div>
        </div>

        <div className="mt-16 flex justify-end">
          <p
            dir="ltr"
            className="border border-white/20 bg-navy/80 px-4 py-2.5 font-mono text-[11px] font-bold tracking-[0.08em] text-white/80"
          >
            <span className="text-accent">{dict.statusLabel}</span> {dict.statusValue}
            <span className="ms-4 text-accent">{dict.locLabel}</span> {dict.locValue}
          </p>
        </div>
      </div>
    </section>
  );
}

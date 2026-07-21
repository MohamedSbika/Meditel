import Image from "next/image";
import SectionHeading from "./SectionHeading";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function FibreOptique({ dict }: { dict: Dictionary["fibre"] }) {
  return (
    <section id="fibre-optique" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index={dict.index}
          label={dict.label}
          title={dict.title}
          description={dict.description}
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Photo chantier */}
          <figure className="relative">
            <div className="relative aspect-[4/5] max-h-[560px] w-full overflow-hidden border border-line bg-white">
              <Image
                src="/images/chantiers/soudure-fibre-optique.jpg"
                alt={dict.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[10px] font-bold tracking-[0.12em] text-ink-muted/70 uppercase">
              {dict.caption}
            </figcaption>
          </figure>

          {/* Étapes */}
          <div className="space-y-6">
            {dict.etapes.map((etape) => (
              <article
                key={etape.code}
                className="border border-line border-s-4 border-s-navy bg-white p-6 md:p-8"
              >
                <p className="mb-2 font-mono text-[11px] font-bold tracking-[0.12em] text-accent-dark">
                  {etape.code}
                </p>
                <h3 className="text-lg font-semibold tracking-tight text-navy">
                  {etape.titre}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {etape.description}
                </p>
              </article>
            ))}

            <a
              href="#contact"
              className="inline-block border border-navy bg-navy px-6 py-3.5 font-mono text-[13px] font-bold tracking-wide text-white transition-colors hover:bg-navy-800"
            >
              {dict.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

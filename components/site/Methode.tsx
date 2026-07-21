import SectionHeading from "./SectionHeading";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function Methode({ dict }: { dict: Dictionary["methode"] }) {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          dark
          index={dict.index}
          label={dict.label}
          title={dict.title}
          description={dict.description}
        />

        <ol className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {dict.etapes.map((etape) => (
            <li key={etape.numero} className="bg-navy p-6 md:p-8">
              <div className="flex items-baseline justify-between border-b border-white/15 pb-4">
                <span className="font-mono text-2xl font-bold text-accent">
                  {etape.numero}
                </span>
                <span className="font-mono text-[11px] font-bold tracking-[0.15em] text-white/40">
                  {etape.code}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{etape.titre}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                {etape.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

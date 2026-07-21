import SectionHeading from "./SectionHeading";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function Services({ dict }: { dict: Dictionary["services"] }) {
  return (
    <section id="services" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index={dict.index}
          label={dict.label}
          title={dict.title}
          description={dict.description}
        />

        <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {dict.items.map((service) => (
            <article
              key={service.code}
              className="group flex flex-col bg-white p-6 transition-colors hover:bg-surface-low md:p-8"
            >
              <p className="mb-6 font-mono text-[11px] font-bold tracking-[0.1em] text-accent-dark">
                {service.code}
              </p>
              <h3 className="text-xl font-semibold tracking-tight text-navy">
                {service.titre}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                {service.description}
              </p>
              <ul className="mt-6 space-y-2 border-t border-line pt-4">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 font-mono text-xs font-medium text-ink"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

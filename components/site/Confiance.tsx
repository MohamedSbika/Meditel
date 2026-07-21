import SectionHeading from "./SectionHeading";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function Confiance({ dict }: { dict: Dictionary["confiance"] }) {
  return (
    <section id="expertise" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index={dict.index}
          label={dict.label}
          title={dict.title}
          description={dict.description}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Référentiels */}
          <div className="lg:col-span-2">
            <div className="border border-line bg-white">
              <p className="border-b border-line px-6 py-4 font-mono text-[11px] font-bold tracking-[0.15em] text-ink-muted uppercase">
                {dict.referentielsTitle}
              </p>
              <ul>
                {dict.referentiels.map((ref) => (
                  <li
                    key={ref.code}
                    className="flex items-center gap-4 border-b border-line px-6 py-4 last:border-b-0"
                  >
                    <span className="min-w-[110px] font-mono text-xs font-bold text-navy" dir="ltr">
                      {ref.code}
                    </span>
                    <span className="text-sm text-ink-muted">{ref.description}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dot-grid mt-6 h-16 border border-line" aria-hidden />
          </div>

          {/* Engagements */}
          <div className="space-y-6 lg:col-span-3">
            {dict.engagements.map((eng) => (
              <article
                key={eng.titre}
                className="border border-line border-t-4 border-t-navy bg-white p-6 md:p-8"
              >
                <h3 className="text-lg font-semibold tracking-tight text-navy">
                  {eng.titre}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {eng.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

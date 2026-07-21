import SectionHeading from "./SectionHeading";
import ContactForm from "./ContactForm";
import LocationMap from "./LocationMap";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function Contact({
  dict,
  form,
  lang,
}: {
  dict: Dictionary["contact"];
  form: Dictionary["form"];
  lang: Locale;
}) {
  return (
    <section id="contact" className="scroll-mt-16 bg-surface-low">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index={dict.index}
          label={dict.label}
          title={dict.title}
          description={dict.description}
        />

        <LocationMap dict={dict.map} />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm dict={form} lang={lang} />
          </div>

          <aside>
            <div className="border border-line bg-white">
              <p className="border-b border-line px-6 py-4 font-mono text-[11px] font-bold tracking-[0.15em] text-ink-muted uppercase">
                {dict.coordonneesTitle}
              </p>
              <ul>
                {dict.coordonnees.map((c) => (
                  <li key={c.label} className="border-b border-line px-6 py-4 last:border-b-0">
                    <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-ink-muted uppercase">
                      {c.label}
                    </p>
                    {/* dir auto : un numéro ou une adresse latine reste lisible en RTL */}
                    <p dir="auto" className="mt-1 text-sm font-medium text-ink">
                      {c.value}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border border-line border-s-4 border-s-accent bg-white p-6">
              <p className="font-mono text-[11px] font-bold tracking-[0.15em] text-accent-dark uppercase">
                {dict.visiteTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {dict.visiteText}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

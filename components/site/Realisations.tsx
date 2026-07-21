import SectionHeading from "./SectionHeading";
import RealisationGallery from "./RealisationGallery";
import { realisations } from "@/lib/realisations";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function Realisations({
  dict,
}: {
  dict: Dictionary["realisations"];
}) {
  return (
    <section id="realisations" className="scroll-mt-16 border-b border-line bg-surface-low">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index={dict.index}
          label={dict.label}
          title={dict.title}
          description={dict.description}
        />

        <div className="space-y-16">
          {realisations.map((rea, i) => {
            const content = dict.items[rea.ref];
            const images = rea.images.map((src, index) => ({
              src,
              alt: content.alt[index] ?? content.titre,
            }));

            return (
              <article
                key={rea.ref}
                className="grid grid-cols-1 border border-line bg-white lg:grid-cols-2"
              >
                {/* Photos */}
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <RealisationGallery
                    images={images}
                    refCode={rea.ref}
                    dict={dict.gallery}
                  />
                </div>

                {/* Étude de cas */}
                <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
                  <p className="mb-2 font-mono text-[11px] font-bold tracking-[0.15em] text-accent-dark uppercase">
                    {rea.ref} · {content.domaine}
                  </p>
                  <h3 className="text-2xl font-semibold tracking-tight text-navy">
                    {content.titre}
                  </h3>

                  <dl className="mt-8 space-y-6">
                    {(
                      [
                        [dict.labels.contexte, content.contexte],
                        [dict.labels.intervention, content.intervention],
                        [dict.labels.resultat, content.resultat],
                      ] as const
                    ).map(([label, value]) => (
                      <div key={label} className="border-s-2 border-line ps-4">
                        <dt className="font-mono text-[11px] font-bold tracking-[0.12em] text-ink-muted uppercase">
                          {label}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-ink">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

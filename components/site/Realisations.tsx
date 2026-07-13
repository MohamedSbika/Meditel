import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { realisations } from "@/lib/realisations";

export default function Realisations() {
  return (
    <section id="realisations" className="scroll-mt-16 border-b border-line bg-surface-low">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index="02"
          label="Réalisations"
          title="Le travail réel, photographié sur nos chantiers"
          description="Pas de banque d'images : chaque photo ci-dessous a été prise sur une intervention MEDITEL. Contexte, intervention, résultat."
        />

        <div className="space-y-16">
          {realisations.map((rea, i) => (
            <article
              key={rea.ref}
              className="grid grid-cols-1 border border-line bg-white lg:grid-cols-2"
            >
              {/* Photos */}
              <div
                className={`grid grid-cols-2 gap-px bg-line ${i % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <figure className="duotone relative col-span-2 aspect-[16/9]">
                  <Image
                    src={rea.images[0].src}
                    alt={rea.images[0].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </figure>
                {rea.images.slice(1).map((img) => (
                  <figure key={img.src} className="duotone relative aspect-[4/3]">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </figure>
                ))}
              </div>

              {/* Étude de cas */}
              <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
                <p className="mb-2 font-mono text-[11px] font-bold tracking-[0.15em] text-accent-dark uppercase">
                  {rea.ref} · {rea.domaine}
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-navy">
                  {rea.titre}
                </h3>

                <dl className="mt-8 space-y-6">
                  {(
                    [
                      ["Contexte", rea.contexte],
                      ["Intervention", rea.intervention],
                      ["Résultat", rea.resultat],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label} className="border-l-2 border-line pl-4">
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
          ))}
        </div>
      </div>
    </section>
  );
}

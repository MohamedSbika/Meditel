import Image from "next/image";
import SectionHeading from "./SectionHeading";

const etapes = [
  {
    code: "FIB_01",
    titre: "Soudure par fusion",
    description:
      "Épissures réalisées à la soudeuse à fusion, protégées en cassette : pertes d'insertion minimales et liens durables, y compris sur les rocades entre bâtiments.",
  },
  {
    code: "FIB_02",
    titre: "Tiroirs optiques en baie",
    description:
      "Raccordement des fibres sur tiroirs optiques : pigtails soudés, connecteurs SC/LC repérés, lovage protégé — la fibre s'exploite comme le cuivre, port par port.",
  },
  {
    code: "FIB_03",
    titre: "Mesures et recette",
    description:
      "Chaque lien est mesuré avant mise en service (photométrie, réflectométrie sur demande) et consigné dans le dossier de recette remis en fin de chantier.",
  },
];

export default function FibreOptique() {
  return (
    <section id="fibre-optique" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index="02"
          label="Fibre optique"
          title="La fibre, soudée et mesurée sur site"
          description="Rocades entre locaux techniques, liens inter-bâtiments ou desserte très haut débit : MEDITEL soude, raccorde et recette la fibre optique avec son propre matériel."
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Photo chantier */}
          <figure className="relative">
            <div className="relative aspect-[4/5] max-h-[560px] w-full overflow-hidden border border-line bg-white">
              <Image
                src="/images/chantiers/soudure-fibre-optique.jpg"
                alt="Soudeuse à fusion optique en cours d'épissure sur un tiroir optique, au-dessus d'une baie en installation"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[10px] font-bold tracking-[0.12em] text-ink-muted/70 uppercase">
              Photo chantier — soudure par fusion sur tiroir optique
            </figcaption>
          </figure>

          {/* Étapes */}
          <div className="space-y-6">
            {etapes.map((etape) => (
              <article
                key={etape.code}
                className="border border-line border-l-4 border-l-navy bg-white p-6 md:p-8"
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
              Chiffrer un lien fibre
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

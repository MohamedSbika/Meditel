import SectionHeading from "./SectionHeading";

const offres = [
  {
    titre: "Sites & applications web",
    description:
      "Sites vitrines, catalogues et applications web métier, développés sur mesure et hébergés selon vos contraintes.",
  },
  {
    titre: "Applications mobiles",
    description:
      "Applications Android et iOS connectées à vos données : suivi d'activité, saisie terrain, notifications.",
  },
  {
    titre: "Outils métier & intégration",
    description:
      "Tableaux de bord, automatisation des tâches répétitives et interconnexion avec l'infrastructure que nous installons.",
  },
];

export default function DevSection() {
  return (
    <section id="developpement" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index="03"
          label="Développement web & mobile"
          title="Le logiciel, dans la continuité de l'infrastructure"
          description="Le même interlocuteur qui câble vos locaux développe les outils qui tournent dessus : sites web, applications mobiles et logiciels métier."
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Offres */}
          <div className="space-y-6">
            {offres.map((offre, i) => (
              <article
                key={offre.titre}
                className="border border-line border-l-4 border-l-navy bg-white p-6 md:p-8"
              >
                <p className="mb-2 font-mono text-[11px] font-bold tracking-[0.12em] text-accent-dark">
                  DEV_{String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="text-lg font-semibold tracking-tight text-navy">
                  {offre.titre}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {offre.description}
                </p>
              </article>
            ))}
          </div>

          {/* Maquette navigateur + mobile (illustration construite, pas de stock) */}
          <div className="relative mx-auto w-full max-w-xl" aria-hidden>
            {/* Navigateur */}
            <div className="border border-line-strong bg-white">
              <div className="flex items-center gap-3 border-b border-line bg-surface-low px-4 py-2.5">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                </div>
                <div className="flex-1 border border-line bg-white px-3 py-1 font-mono text-[10px] text-ink-muted">
                  https://votre-entreprise.tn
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between bg-navy px-4 py-3">
                  <span className="h-2 w-16 bg-white/70" />
                  <span className="flex gap-2">
                    <span className="h-2 w-8 bg-white/30" />
                    <span className="h-2 w-8 bg-white/30" />
                    <span className="h-2 w-8 bg-accent" />
                  </span>
                </div>
                <div className="mt-3 space-y-2 bg-surface-low p-4">
                  <span className="block h-3 w-2/3 bg-navy/80" />
                  <span className="block h-2 w-1/2 bg-line-strong" />
                  <span className="mt-3 inline-block h-6 w-24 bg-accent" />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[0, 1, 2].map((n) => (
                    <div key={n} className="space-y-1.5 border border-line p-3">
                      <span className="block h-1.5 w-6 bg-accent" />
                      <span className="block h-2 w-full bg-navy/70" />
                      <span className="block h-1.5 w-4/5 bg-line-strong" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile */}
            <div className="absolute -right-2 -bottom-8 w-32 border border-line-strong bg-white shadow-none md:-right-6 md:w-36">
              <div className="border-b border-line bg-navy px-3 py-2">
                <span className="block h-1.5 w-10 bg-white/60" />
              </div>
              <div className="space-y-2 p-3">
                <span className="block h-2 w-4/5 bg-navy/80" />
                <span className="block h-1.5 w-3/5 bg-line-strong" />
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  {[0, 1, 2, 3].map((n) => (
                    <span key={n} className="block h-8 border border-line bg-surface-low" />
                  ))}
                </div>
                <span className="mt-1 block h-5 w-full bg-accent" />
              </div>
            </div>

            <p className="mt-14 font-mono text-[10px] font-bold tracking-[0.12em] text-ink-muted/70 uppercase md:mt-12">
              Illustration — interfaces développées sur mesure
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

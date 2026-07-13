import SectionHeading from "./SectionHeading";

const services = [
  {
    code: "SEC_01_POWER",
    titre: "Installation électrique",
    description:
      "Distribution courant fort et courant faible : armoires et tableaux divisionnaires, chemins de câbles, colonnes techniques, éclairage tertiaire, prises repérées par circuit.",
    points: ["Courant fort / courant faible", "Colonnes techniques modulaires", "Éclairage tertiaire"],
  },
  {
    code: "SEC_02_DATA",
    titre: "Câblage structuré & réseaux",
    description:
      "Précâblage cuivre des plateaux, baies de brassage rangées et étiquetées, raccordement des panneaux, tests de continuité de chaque lien avant mise en service.",
    points: ["Baies de brassage", "Câblage cuivre étiqueté", "Tests de liens"],
  },
  {
    code: "SEC_03_TELCO",
    titre: "Infrastructure télécom",
    description:
      "Adduction et distribution télécom des bâtiments : montées de câbles, locaux techniques, raccordement des équipements de communication d'entreprise.",
    points: ["Montées de câbles", "Locaux techniques", "Équipements de communication"],
  },
  {
    code: "SEC_04_DEV",
    titre: "Développement de solutions IT",
    description:
      "Au-delà de l'infrastructure physique : mise en place et développement d'outils logiciels adaptés au fonctionnement de l'entreprise.",
    points: ["Solutions sur mesure", "Intégration logicielle", "Accompagnement technique"],
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index="01"
          label="Domaines d'intervention"
          title="Quatre métiers, une seule chaîne de responsabilité"
          description="De l'arrivée électrique du bâtiment jusqu'au poste de travail connecté, MEDITEL couvre l'ensemble de la chaîne — sans sous-traiter les étapes critiques."
        />

        <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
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

import SectionHeading from "./SectionHeading";

const etapes = [
  {
    numero: "01",
    code: "ÉTUDE",
    titre: "Étude technique",
    description:
      "Relevés sur site, dimensionnement des circuits, plans d'implantation et chiffrage détaillé avant toute intervention.",
  },
  {
    numero: "02",
    code: "CÂBLAGE",
    titre: "Installation physique",
    description:
      "Chemins de câbles, goulottage, tirage et raccordement. Repérage systématique de chaque circuit et de chaque lien.",
  },
  {
    numero: "03",
    code: "TESTS",
    titre: "Tests & mise en service",
    description:
      "Vérification de continuité, contrôle des protections, essais en charge. Rien n'est livré sans avoir été testé.",
  },
  {
    numero: "04",
    code: "MAINT.",
    titre: "Maintenance",
    description:
      "Dossier technique remis à la livraison, interventions correctives et évolutions de l'installation dans le temps.",
  },
];

export default function Methode() {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          dark
          index="04"
          label="Méthode de travail"
          title="Un déroulé identique sur chaque chantier"
          description="Le même processus, du petit local technique au plateau complet. C'est ce qui rend le résultat prévisible."
        />

        <ol className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {etapes.map((etape) => (
            <li key={etape.numero} className="bg-navy p-6 md:p-8">
              <div className="flex items-baseline justify-between border-b border-white/15 pb-4">
                <span className="font-mono text-2xl font-bold text-accent">
                  {etape.numero}
                </span>
                <span className="font-mono text-[11px] font-bold tracking-[0.15em] text-white/40">
                  {etape.code}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {etape.titre}
              </h3>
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

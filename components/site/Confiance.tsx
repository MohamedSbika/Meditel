import SectionHeading from "./SectionHeading";

const referentiels = [
  {
    code: "NF C 15-100",
    description: "Installations électriques basse tension",
  },
  {
    code: "ISO/IEC 11801",
    description: "Câblage structuré des locaux",
  },
  {
    code: "TIA/EIA-568",
    description: "Normes de câblage télécom commercial",
  },
  {
    code: "DOE",
    description: "Dossier des ouvrages exécutés remis à la livraison",
  },
];

const engagements = [
  {
    titre: "Repérage systématique",
    description:
      "Chaque circuit, chaque prise et chaque lien réseau est étiqueté et reporté sur plan. L'installation reste exploitable par n'importe quel intervenant après nous.",
  },
  {
    titre: "Tests avant livraison",
    description:
      "Continuité des liens cuivre, contrôle des protections électriques, essais en charge : la réception se fait sur des mesures, pas sur parole.",
  },
  {
    titre: "Environnements tertiaires",
    description:
      "Plateaux de bureaux, open spaces, locaux techniques : nos chantiers se déroulent dans des locaux exploités ou en cours de livraison, avec les contraintes de coordination que cela impose.",
  },
];

export default function Confiance() {
  return (
    <section id="expertise" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index="04"
          label="Expertise"
          title="Référentiels appliqués, pas arguments commerciaux"
          description="Nos installations suivent les normes du métier et sont documentées pour durer au-delà de notre intervention."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Référentiels */}
          <div className="lg:col-span-2">
            <div className="border border-line bg-white">
              <p className="border-b border-line px-6 py-4 font-mono text-[11px] font-bold tracking-[0.15em] text-ink-muted uppercase">
                Référentiels de travail
              </p>
              <ul>
                {referentiels.map((ref) => (
                  <li
                    key={ref.code}
                    className="flex items-center gap-4 border-b border-line px-6 py-4 last:border-b-0"
                  >
                    <span className="min-w-[110px] font-mono text-xs font-bold text-navy">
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
            {engagements.map((eng) => (
              <article key={eng.titre} className="border border-line border-t-4 border-t-navy bg-white p-6 md:p-8">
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

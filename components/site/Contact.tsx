import SectionHeading from "./SectionHeading";
import ContactForm from "./ContactForm";

/*
 * Coordonnées à compléter avec les informations réelles de l'entreprise
 * avant mise en ligne (adresse, téléphone, email).
 */
const coordonnees = [
  { label: "Email", value: "contact@meditel.tn" },
  { label: "Téléphone", value: "+216 — à compléter" },
  { label: "Adresse", value: "Tunisie — à compléter" },
  { label: "Horaires", value: "Lundi – Vendredi, 8h00 – 17h00" },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-surface-low">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index="05"
          label="Contact / Devis"
          title="Décrivez votre besoin, nous chiffrons"
          description="Un plateau à équiper, une baie à reprendre, un local technique à créer : envoyez les éléments dont vous disposez, nous revenons vers vous avec une réponse technique."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          <aside>
            <div className="border border-line bg-white">
              <p className="border-b border-line px-6 py-4 font-mono text-[11px] font-bold tracking-[0.15em] text-ink-muted uppercase">
                Coordonnées
              </p>
              <ul>
                {coordonnees.map((c) => (
                  <li key={c.label} className="border-b border-line px-6 py-4 last:border-b-0">
                    <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-ink-muted uppercase">
                      {c.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink">{c.value}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border border-line border-l-4 border-l-accent bg-white p-6">
              <p className="font-mono text-[11px] font-bold tracking-[0.15em] text-accent-dark uppercase">
                Visite sur site
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Pour les chantiers de câblage ou de distribution complète, un
                relevé sur place précède systématiquement le chiffrage.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

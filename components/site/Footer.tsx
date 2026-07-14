import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy">
      <div className="dot-grid-light h-10 border-b border-white/10" aria-hidden />

      <div className="mx-auto max-w-[1440px] px-4 py-14 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="inline-block bg-white p-3">
              <Image
                src="/images/logo-meditel.png"
                alt="MEDITEL"
                width={132}
                height={72}
                className="h-9 w-auto"
              />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Installation électrique, câblage cuivre et fibre optique,
              vidéosurveillance IP, infrastructure télécom et développement
              web & mobile pour les environnements tertiaires et techniques.
            </p>
            <p className="mt-4 font-mono text-[12px] font-medium tracking-[0.05em] text-white/55">
              +216 21 523 523 · meditelsousse@gmail.com · Sousse, Tunisie
            </p>
          </div>

          <nav>
            <p className="mb-4 font-mono text-[11px] font-bold tracking-[0.15em] text-white/35 uppercase">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {[
                ["#services", "Services"],
                ["#realisations", "Réalisations"],
                ["#expertise", "Expertise"],
                ["#contact", "Contact"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <p className="mb-4 font-mono text-[11px] font-bold tracking-[0.15em] text-white/35 uppercase">
              Accès
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/dashboard"
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  Espace client
                </Link>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  Demander un devis
                </a>
              </li>
              <li>
                <span className="text-sm text-white/40">Mentions légales</span>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-white/40">
            © {new Date().getFullYear()} MEDITEL. Tous droits réservés.
          </p>
          <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-white/25">
            ÉLECTRICITÉ · RÉSEAUX · TÉLÉCOM · IT
          </p>
        </div>
      </div>
    </footer>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function Footer({
  lang,
  dict,
  nav,
}: {
  lang: Locale;
  dict: Dictionary["footer"];
  nav: Dictionary["nav"];
}) {
  const navLinks: [string, string][] = [
    ["#services", nav.services],
    ["#realisations", nav.realisations],
    ["#expertise", nav.expertise],
    ["#contact", nav.contact],
  ];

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
              {dict.tagline}
            </p>
            <p
              dir="auto"
              className="mt-4 font-mono text-[12px] font-medium tracking-[0.05em] text-white/55"
            >
              {dict.contactLine}
            </p>
          </div>

          <nav>
            <p className="mb-4 font-mono text-[11px] font-bold tracking-[0.15em] text-white/35 uppercase">
              {dict.navTitle}
            </p>
            <ul className="space-y-2.5">
              {navLinks.map(([href, label]) => (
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
              {dict.accessTitle}
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href={`/${lang}/dashboard`}
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  {dict.espaceClient}
                </Link>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  {dict.devis}
                </a>
              </li>
              <li>
                <span className="text-sm text-white/40">{dict.mentions}</span>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-white/40">
            © {new Date().getFullYear()} {dict.rights}
          </p>
          <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-white/25">
            {dict.tags}
          </p>
        </div>
      </div>
    </footer>
  );
}

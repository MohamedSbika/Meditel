import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

/*
 * Emplacement réservé pour le futur espace client / back-office
 * (gestion des réalisations, suivi des demandes de devis).
 * Ce route group est isolé du site vitrine : l'authentification
 * (proxy + provider) pourra être ajoutée ici sans toucher au reste.
 */
export default async function DashboardPage({ params }: PageProps<"/[lang]/dashboard">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const { dashboard } = await getDictionary(lang);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy px-4">
      <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
        {dashboard.eyebrow}
      </p>
      <h1 className="mt-4 text-center text-3xl font-semibold tracking-tight text-white">
        {dashboard.title}
      </h1>
      <p className="mt-3 max-w-md text-center text-sm text-white/60">
        {dashboard.description}
      </p>
      <Link
        href={`/${lang}`}
        className="mt-8 border border-white/40 px-6 py-3 font-mono text-[13px] font-bold tracking-wide text-white transition-colors hover:border-white hover:bg-white/10"
      >
        {dashboard.back}
      </Link>
    </div>
  );
}

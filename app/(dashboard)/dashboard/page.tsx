import Link from "next/link";

/*
 * Emplacement réservé pour le futur espace client / back-office
 * (gestion des réalisations, suivi des demandes de devis).
 * Ce route group est isolé du site vitrine : l'authentification
 * (middleware + provider) pourra être ajoutée ici sans toucher au reste.
 */
export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy px-4">
      <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
        Espace client
      </p>
      <h1 className="mt-4 text-center text-3xl font-semibold tracking-tight text-white">
        Bientôt disponible
      </h1>
      <p className="mt-3 max-w-md text-center text-sm text-white/60">
        Le back-office MEDITEL (suivi des demandes de devis, gestion des
        réalisations) est en préparation.
      </p>
      <Link
        href="/"
        className="mt-8 border border-white/40 px-6 py-3 font-mono text-[13px] font-bold tracking-wide text-white transition-colors hover:border-white hover:bg-white/10"
      >
        Retour au site
      </Link>
    </div>
  );
}

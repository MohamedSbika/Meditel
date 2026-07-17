const ADDRESS = "Avenue Léopold Senghor, Immeuble Seltene, 4000 Sousse, Tunisie";
// Point exact sur la carte — pour l'ajuster : clic droit sur le bâtiment dans
// Google Maps → premier élément du menu = coordonnées à copier ici.
const LAT = 35.83383;
const LNG = 10.62898;

export default function LocationMap() {
  return (
    <div className="mt-8 border border-line bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
        <p className="font-mono text-[11px] font-bold tracking-[0.15em] text-ink-muted uppercase">
          <span className="text-accent-dark">LOC:</span> {ADDRESS}
        </p>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-navy px-4 py-2 font-mono text-[11px] font-bold tracking-wide text-navy transition-colors hover:bg-navy hover:text-white"
        >
          Itinéraire ↗
        </a>
      </div>
      <div className="relative">
        <iframe
          title={`Localisation MEDITEL — ${ADDRESS}`}
          src={`https://www.google.com/maps?q=${LAT},${LNG}&z=17&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block h-[380px] w-full grayscale-[35%] transition-[filter] duration-300 hover:grayscale-0 md:h-[440px]"
        />
      </div>
    </div>
  );
}

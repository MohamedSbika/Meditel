import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-navy">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero-rack.png"
          alt="Baie de brassage réseau avec câblage structuré cuivre"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy/50" />
        <div className="absolute inset-0 bg-linear-to-r from-navy/80 via-navy/35 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 py-24 md:px-12 md:py-36">
        <div className="max-w-3xl border-l-4 border-accent pl-6 md:pl-8">
          <p className="mb-4 font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
            Infrastructure Solutions
          </p>
          <h1 className="text-4xl leading-tight font-semibold tracking-tight text-white md:text-5xl md:leading-[1.15]">
            Installations électriques et infrastructures réseau, de
            l&apos;étude à la mise en service.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            MEDITEL réalise la distribution courant fort et courant faible,
            le câblage structuré et les baies de brassage de vos locaux —
            avec repérage des circuits, tests de continuité et dossier
            technique remis en fin de chantier.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="border border-accent bg-accent px-6 py-3.5 font-mono text-[13px] font-bold tracking-wide text-white transition-colors hover:bg-accent-dark"
            >
              Demander un devis
            </a>
            <a
              href="#realisations"
              className="border border-white/40 px-6 py-3.5 font-mono text-[13px] font-bold tracking-wide text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Voir nos chantiers
            </a>
          </div>
        </div>

        <div className="mt-16 flex justify-end">
          <p className="border border-white/20 bg-navy/80 px-4 py-2.5 font-mono text-[11px] font-bold tracking-[0.08em] text-white/80">
            <span className="text-accent">STATUS:</span> SYSTEM_READY
            <span className="ml-4 text-accent">LOC:</span> 36.8065° N, 10.1815° E
          </p>
        </div>
      </div>
    </section>
  );
}

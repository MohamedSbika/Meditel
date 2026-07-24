"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { devOffers } from "@/lib/dev";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function DevShowcase({ dict }: { dict: Dictionary["dev"] }) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const next = (index + dict.offres.length) % dict.offres.length;
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: dict.offres.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key]);
  };

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
      {/* Offres — chaque onglet commande l'image */}
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label={dict.tablistAria}
        className="flex flex-col gap-px border border-line bg-line"
      >
        {dict.offres.map((offre, index) => {
          const selected = index === active;
          return (
            <button
              key={offre.titre}
              ref={(el) => {
                tabsRef.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`dev-tab-${index}`}
              aria-selected={selected}
              aria-controls="dev-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`border-s-4 p-6 text-start transition-colors md:p-7 ${
                selected
                  ? "border-s-accent bg-navy"
                  : "border-s-transparent bg-white hover:bg-surface-low"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className={`font-mono text-[11px] font-bold tracking-[0.12em] ${
                    selected ? "text-accent" : "text-accent-dark"
                  }`}
                >
                  {devOffers[index].code}
                </span>
                <span
                  aria-hidden
                  className={`h-1.5 w-1.5 shrink-0 ${
                    selected ? "bg-accent" : "bg-line-strong"
                  }`}
                />
              </div>

              <h3
                className={`mt-2.5 text-lg font-semibold tracking-tight ${
                  selected ? "text-white" : "text-navy"
                }`}
              >
                {offre.titre}
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  selected ? "text-white/70" : "text-ink-muted"
                }`}
              >
                {offre.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Panneau image */}
      <figure
        id="dev-panel"
        role="tabpanel"
        aria-labelledby={`dev-tab-${active}`}
        className="border border-line-strong bg-white"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line bg-surface-low px-4 py-3">
          <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-accent-dark">
            {devOffers[active].code}
          </span>
          <span className="font-mono text-[11px] font-bold tracking-[0.1em] text-ink-muted uppercase">
            {dict.offres[active].titre}
          </span>
        </div>

        <div className="relative aspect-4/3 w-full overflow-hidden bg-surface-low">
          {devOffers.map((offer, index) => (
            <Image
              key={offer.image}
              src={offer.image}
              alt={index === active ? dict.offres[index].alt : ""}
              aria-hidden={index !== active}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-cover transition-all duration-500 ease-out ${
                index === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            />
          ))}
        </div>

        <figcaption className="border-t border-line px-4 py-3.5 text-sm leading-relaxed text-ink-muted">
          {dict.offres[active].caption}
        </figcaption>
      </figure>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { isServiceCode, serviceVisuals } from "@/lib/services";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type ServicesCarouselProps = {
  items: Dictionary["services"]["items"];
  dict: Dictionary["services"]["carousel"];
};

/** Durée d'affichage d'une vue avant rotation automatique. */
const AUTOPLAY_MS = 7000;

export default function ServicesCarousel({ items, dict }: ServicesCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const [playing, setPlaying] = useState(true);
  const [interacting, setInteracting] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  /* Le défilement natif fait tout le travail (swipe tactile, molette, snap).
     On ne fait que lire sa position — jamais l'imposer vue par vue.
     En arabe la piste défile de droite à gauche : on raisonne toujours sur le
     bord « de départ » logique, jamais sur la gauche physique. */
  const readPosition = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const rtl = getComputedStyle(track).direction === "rtl";
    const trackRect = track.getBoundingClientRect();

    let closest = 0;
    let smallest = Infinity;
    Array.from(track.children).forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const offset = Math.abs(
        rtl ? trackRect.right - rect.right : rect.left - trackRect.left
      );
      if (offset < smallest) {
        smallest = offset;
        closest = index;
      }
    });

    // En RTL scrollLeft est négatif : la valeur absolue vaut pour les deux sens.
    const scrolled = Math.abs(track.scrollLeft);
    const scrollable = track.scrollWidth - track.clientWidth;

    setActive(closest);
    setAtEnd(scrolled >= scrollable - 2);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    readPosition();

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(readPosition);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", readPosition);

    // Pas de rotation automatique tant que la section n'est pas à l'écran.
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(track);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => setReducedMotion(motion.matches);
    onMotionChange();
    motion.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", readPosition);
      observer.disconnect();
      motion.removeEventListener("change", onMotionChange);
    };
  }, [readPosition]);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;

      const target = track.children[
        Math.max(0, Math.min(index, items.length - 1))
      ] as HTMLElement | undefined;
      if (!target) return;

      const rtl = getComputedStyle(track).direction === "rtl";
      const trackRect = track.getBoundingClientRect();
      const rect = target.getBoundingClientRect();
      // scrollBy raisonne sur scrollLeft signé : le même delta convient aux deux sens.
      const delta = rtl ? rect.right - trackRect.right : rect.left - trackRect.left;

      track.scrollBy({ left: delta, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [items.length, reducedMotion]
  );

  // Le carrousel boucle : après la dernière vue on repart de la première.
  const next = useCallback(() => goTo(atEnd ? 0 : active + 1), [atEnd, active, goTo]);
  const previous = useCallback(
    () => goTo(active === 0 ? items.length - 1 : active - 1),
    [active, items.length, goTo]
  );

  const autoplay = playing && !reducedMotion;
  const running = autoplay && !interacting && onScreen;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [running, next]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    // En arabe, flèche gauche = vue suivante.
    event.preventDefault();
    (event.key === (rtl ? "ArrowLeft" : "ArrowRight") ? next : previous)();
  };

  /* Le calque « blueprint » suit le curseur. On écrit les coordonnées
     directement en variables CSS : aucun rendu React à chaque mouvement. */
  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();
    stage.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    stage.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  const controlClass =
    "flex h-10 w-10 items-center justify-center bg-white text-navy transition-colors hover:bg-navy hover:text-white";

  return (
    <div
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={() => setInteracting(false)}
    >
      {/* Compteur + navigation */}
      <div className="mb-5 flex items-center justify-between gap-6 border-t border-line pt-5">
        <p
          className="font-mono text-[11px] font-bold tracking-[0.15em] text-ink-muted"
          dir="ltr"
        >
          <span className="text-accent-dark">
            {String(active + 1).padStart(2, "0")}
          </span>
          <span className="mx-1.5 text-line-strong">/</span>
          {String(items.length).padStart(2, "0")}
        </p>

        <div className="flex gap-px border border-line bg-line">
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? dict.pauseAria : dict.playAria}
            aria-pressed={!playing}
            className={controlClass}
          >
            {playing ? (
              <span aria-hidden className="flex gap-[3px]">
                <span className="block h-3 w-[3px] bg-current" />
                <span className="block h-3 w-[3px] bg-current" />
              </span>
            ) : (
              <span
                aria-hidden
                className="block h-0 w-0 border-y-[6px] border-s-[10px] border-y-transparent border-s-current"
              />
            )}
          </button>
          <button
            type="button"
            onClick={previous}
            aria-label={dict.prevAria}
            className={`${controlClass} font-mono text-lg leading-none font-bold`}
          >
            <span aria-hidden className="rtl:hidden">
              ‹
            </span>
            <span aria-hidden className="hidden rtl:inline">
              ›
            </span>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={dict.nextAria}
            className={`${controlClass} font-mono text-lg leading-none font-bold`}
          >
            <span aria-hidden className="rtl:hidden">
              ›
            </span>
            <span aria-hidden className="hidden rtl:inline">
              ‹
            </span>
          </button>
        </div>
      </div>

      {/* Piste */}
      <div
        ref={trackRef}
        role="region"
        aria-label={dict.regionAria}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain outline-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((service, index) => {
          const visual = isServiceCode(service.code)
            ? serviceVisuals[service.code]
            : null;
          const shown = index === active;

          return (
            <div
              key={service.code}
              className="relative w-full shrink-0 snap-start"
            >
              {/* Vue large — duotone navy + calque blueprint */}
              <section
                onPointerMove={onPointerMove}
                className="group relative isolate aspect-4/3 w-full overflow-hidden border border-line bg-navy sm:aspect-16/10 lg:aspect-2/1"
              >
                {visual && (
                  <Image
                    src={visual.image}
                    alt={service.imageAlt}
                    fill
                    quality={70}
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 1440px) 100vw, 1440px"
                    className={`object-cover grayscale-[0.85] contrast-110 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] ${
                      shown ? "scale-100" : "scale-105"
                    }`}
                  />
                )}

                {/* Duotone : la teinte vient du calque, la lumière de la photo. */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-navy-700 mix-blend-color"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-r from-navy via-navy/55 to-navy/10 rtl:bg-linear-to-l"
                />

                {/* Motif de points : texture de fond très basse (~0.05)… */}
                <div
                  aria-hidden
                  className="dot-grid-light pointer-events-none absolute inset-0 opacity-35"
                />
                {/* …puis révélé plus franchement sous le curseur. */}
                <div
                  aria-hidden
                  className="dot-grid-light pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    maskImage:
                      "radial-gradient(200px circle at var(--spot-x, 50%) var(--spot-y, 50%), #000 0%, rgba(0,0,0,0.4) 45%, transparent 72%)",
                    WebkitMaskImage:
                      "radial-gradient(200px circle at var(--spot-x, 50%) var(--spot-y, 50%), #000 0%, rgba(0,0,0,0.4) 45%, transparent 72%)",
                  }}
                />

                {/* Repères d'angle */}
                <span
                  aria-hidden
                  className="absolute top-3 left-3 h-4 w-4 border-t border-l border-white/30"
                />
                <span
                  aria-hidden
                  className="absolute top-3 right-3 h-4 w-4 border-t border-r border-white/30"
                />
                <span
                  aria-hidden
                  className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-white/30"
                />
                <span
                  aria-hidden
                  className="absolute right-3 bottom-3 h-4 w-4 border-r border-b border-white/30"
                />

                {/* Référence technique */}
                <p
                  dir="ltr"
                  className="absolute end-6 top-6 flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.15em] text-white/70"
                >
                  <span aria-hidden className="h-1.5 w-1.5 bg-accent" />
                  {service.code}
                </p>

              </section>

              {/* Fiche technique — sous la vue en mobile, glissée par-dessus
                  depuis le bord de lecture à partir de lg. */}
              <article
                className={`border-s-4 border-accent bg-white p-6 transition-all duration-700 ease-out md:p-8 lg:absolute lg:inset-y-0 lg:start-8 lg:my-auto lg:h-fit lg:max-w-md lg:p-7 lg:delay-100 ${
                  shown
                    ? "lg:translate-x-0 lg:opacity-100"
                    : "lg:-translate-x-8 lg:opacity-0 lg:rtl:translate-x-8"
                }`}
              >
                <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
                  <p className="font-mono text-[11px] font-bold tracking-[0.1em] text-accent-dark">
                    {service.code}
                  </p>
                  <p className="font-mono text-[11px] font-bold text-line-strong" dir="ltr">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
                  </p>
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-navy">
                  {service.titre}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {service.description}
                </p>

                <p className="mt-6 font-mono text-[10px] font-bold tracking-[0.15em] text-ink-muted/70 uppercase">
                  {dict.specsLabel}
                </p>
                <ul className="mt-2.5 space-y-2 border-t border-line pt-3">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 font-mono text-xs font-medium text-ink"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          );
        })}
      </div>

      {/* Progression — le segment actif se remplit pendant la temporisation */}
      <div className="mt-1 flex gap-2">
        {items.map((service, index) => (
          <button
            key={service.code}
            type="button"
            onClick={() => goTo(index)}
            aria-label={dict.goToAria.replace("{n}", String(index + 1))}
            aria-current={index === active}
            className="group flex-1 py-3"
          >
            <span className="relative block h-[3px] w-full overflow-hidden bg-line-strong transition-colors group-hover:bg-ink-muted">
              {index === active &&
                (autoplay ? (
                  <span
                    className="absolute inset-y-0 start-0 bg-accent"
                    style={{
                      animationName: "carousel-progress",
                      animationDuration: `${AUTOPLAY_MS}ms`,
                      animationTimingFunction: "linear",
                      animationFillMode: "forwards",
                      animationPlayState: running ? "running" : "paused",
                    }}
                  />
                ) : (
                  <span className="absolute inset-0 bg-accent" />
                ))}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

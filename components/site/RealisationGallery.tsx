"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type GalleryImage = { src: string; alt: string };

type RealisationGalleryProps = {
  images: GalleryImage[];
  refCode: string;
  dict: Dictionary["realisations"]["gallery"];
};

export default function RealisationGallery({
  images,
  refCode,
  dict,
}: RealisationGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + images.length - 1) % images.length)),
    [images.length]
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    function onKeyDown(event: KeyboardEvent) {
      // En arabe la lecture est inversée : flèche gauche = photo suivante.
      const rtl = document.documentElement.dir === "rtl";
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") (rtl ? next : prev)();
      if (event.key === "ArrowRight") (rtl ? prev : next)();
    }
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, prev, next]);

  return (
    <>
      <div className="grid h-full grid-cols-2 gap-px bg-line">
        {images.map((img, i) => {
          const fullWidth = i === 0 || (i === images.length - 1 && images.length % 2 === 0);
          return (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={dict.zoomAria.replace("{alt}", img.alt)}
            className={`group relative cursor-zoom-in overflow-hidden bg-white ${
              fullWidth ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={fullWidth ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            />
            <span className="absolute end-0 bottom-0 bg-navy/80 px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.1em] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {dict.zoom}
            </span>
          </button>
          );
        })}
      </div>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={images[openIndex].alt}
          className="fixed inset-0 z-[100] flex flex-col bg-navy/90 p-4 md:p-8"
          onClick={close}
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between pb-4">
            <p className="font-mono text-[11px] font-bold tracking-[0.15em] text-white/70 uppercase">
              {refCode} · {dict.photo} {openIndex + 1} / {images.length}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label={dict.closeAria}
              className="border border-white/40 px-4 py-2 font-mono text-[12px] font-bold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {dict.close}
            </button>
          </div>

          <div
            className="relative mx-auto min-h-0 w-full max-w-6xl flex-1"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[openIndex].src}
              alt={images[openIndex].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />

            <button
              type="button"
              onClick={prev}
              aria-label={dict.prevAria}
              className="absolute top-1/2 start-2 -translate-y-1/2 border border-white/40 bg-navy/70 px-3.5 py-2.5 font-mono text-lg font-bold text-white transition-colors hover:bg-navy"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={dict.nextAria}
              className="absolute top-1/2 end-2 -translate-y-1/2 border border-white/40 bg-navy/70 px-3.5 py-2.5 font-mono text-lg font-bold text-white transition-colors hover:bg-navy"
            >
              ›
            </button>
          </div>

          <p
            className="mx-auto w-full max-w-6xl pt-4 text-center text-sm text-white/80"
            onClick={(e) => e.stopPropagation()}
          >
            {images[openIndex].alt}
          </p>
        </div>
      )}
    </>
  );
}

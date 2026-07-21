"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { flags } from "./FlagIcons";
import {
  isLocale,
  localeNames,
  localeShortNames,
  locales,
  type Locale,
} from "@/lib/i18n/config";

/**
 * Menu déroulant de langue. Remplace le segment de langue du chemin courant ;
 * la mémorisation du choix est faite par le proxy, qui pose le cookie
 * NEXT_LOCALE sur la nouvelle URL.
 */
export default function LanguageSwitcher({
  lang,
  label,
  className = "",
}: {
  lang: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent | TouchEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function switchTo(target: Locale) {
    setOpen(false);
    if (target === lang) return;

    const segments = pathname.split("/");
    if (isLocale(segments[1])) {
      segments[1] = target;
    } else {
      segments.splice(1, 0, target);
    }

    router.push(segments.join("/") || `/${target}`);
    router.refresh();
  }

  const CurrentFlag = flags[lang];

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 border border-line bg-surface px-2.5 py-2 font-mono text-[12px] font-bold text-ink transition-colors hover:border-line-strong hover:bg-surface-low"
      >
        <CurrentFlag className="h-3.5 w-5 shrink-0 border border-black/10" />
        <span>{localeShortNames[lang]}</span>
        <svg
          viewBox="0 0 10 6"
          aria-hidden
          className={`h-1.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path
            d="M1,1 L5,5 L9,1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          className="absolute end-0 top-full z-50 mt-1 min-w-[170px] border border-line bg-surface shadow-[0_8px_24px_rgba(0,14,36,0.12)]"
        >
          {locales.map((locale) => {
            const Flag = flags[locale];
            const active = locale === lang;
            return (
              <button
                key={locale}
                type="button"
                role="menuitem"
                lang={locale}
                onClick={() => switchTo(locale)}
                className={`flex w-full items-center gap-3 border-b border-line px-3 py-2.5 text-start text-sm transition-colors last:border-b-0 ${
                  active
                    ? "bg-navy font-semibold text-white"
                    : "text-ink hover:bg-surface-low"
                }`}
              >
                <Flag className="h-3.5 w-5 shrink-0 border border-black/10" />
                <span className="flex-1">{localeNames[locale]}</span>
                {active && (
                  <svg viewBox="0 0 12 10" aria-hidden className="h-2.5 w-3">
                    <path
                      d="M1,5 L4.5,8.5 L11,1.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

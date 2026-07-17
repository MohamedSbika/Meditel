"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "#services", label: "Services" },
  { href: "#fibre-optique", label: "Fibre optique" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#expertise", label: "Expertise" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-12">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo-meditel.png"
            alt="MEDITEL"
            width={132}
            height={72}
            className="h-10 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[13px] font-medium tracking-wide text-ink-muted transition-colors hover:text-navy"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="border border-navy bg-navy px-5 py-2.5 font-mono text-[13px] font-bold tracking-wide text-white transition-colors hover:bg-navy-800"
          >
            Demander un devis
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-line md:hidden"
        >
          <span
            className={`block h-0.5 w-5 bg-navy transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`block h-0.5 w-5 bg-navy ${open ? "opacity-0" : ""}`} />
          <span
            className={`block h-0.5 w-5 bg-navy transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-surface md:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line px-4 py-4 font-mono text-sm font-medium text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="block bg-navy px-4 py-4 font-mono text-sm font-bold text-white"
          >
            Demander un devis
          </a>
        </nav>
      )}
    </header>
  );
}

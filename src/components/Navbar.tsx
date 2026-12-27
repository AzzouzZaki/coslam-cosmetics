"use client";

import { BRAND_INFO } from "@/data/coslam";
import { CoslamMark } from "./CoslamMark";

export function Navbar({
  onOpenOrder,
}: {
  onOpenOrder: (preset?: {
    product?: string;
    mode?: "Particulier" | "Salon / Professionnel";
  }) => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#accueil"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum"
          aria-label="Coslam Cosmetics Accueil"
        >
          <CoslamMark />
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 text-sm font-medium text-ink md:flex"
        >
          <a href="#la-marque" className="transition-colors hover:text-plum">
            La Marque
          </a>
          <a href="#particuliers" className="transition-colors hover:text-cocoa">
            Boutique Particuliers
          </a>
          <a href="#professionnels" className="transition-colors hover:text-plum">
            Gamme Salons (1L)
          </a>
          <a href="#espace-pro" className="transition-colors hover:text-plum">
            Tarifs Pro
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${BRAND_INFO.phoneE164}`}
            className="tabular-nums-clean hidden text-sm font-semibold text-ink transition-colors hover:text-plum xl:inline-block"
          >
            {BRAND_INFO.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => onOpenOrder({ mode: "Particulier" })}
            className="cursor-pointer rounded-[4px] bg-plum px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-plum-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum sm:px-5 sm:text-sm"
          >
            Commander en direct
          </button>
        </div>
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import { AudienceChannel, PRODUCTS, ProductItem } from "@/data/coslam";

export function ProductCatalog({
  onOrderProduct,
}: {
  onOrderProduct: (product: ProductItem, suggestedMode: "Particulier" | "Salon / Professionnel") => void;
}) {
  const [filter, setFilter] = useState<AudienceChannel>("all");

  const visibleProducts = PRODUCTS.filter((p) => {
    if (filter === "all") return true;
    return p.channels.includes(filter);
  });

  return (
    <section id="catalogue" className="border-t border-border bg-bg py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(1.85rem,4vw,3rem)] leading-[1.12] tracking-[-0.02em] text-ink">
              Catalogue officiel Salons &amp; Particuliers
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-muted">
              Sélectionnez votre profil pour afficher les formats 1 Litre destinés aux professionnels
              ou les soins d&apos;entretien capillaire à domicile.
            </p>
          </div>

          {/* Dual-Channel Filter Tabs */}
          <div
            role="group"
            aria-label="Filtrer par profil client"
            className="inline-flex flex-wrap gap-2"
          >
            {(
              [
                { key: "all", label: " toute la gamme" },
                { key: "particulier", label: "Particuliers" },
                { key: "pro", label: "Salons & Pro" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`cursor-pointer rounded-[4px] border px-4 py-2.5 text-xs font-semibold capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum sm:text-sm ${
                    active
                      ? "border-plum bg-plum text-white"
                      : "border-border bg-surface text-ink hover:border-plum/50"
                  }`}
                >
                  {tab.label.trim()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid using auto-fit responsive layout */}
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => {
            const isCoco = product.line === "Coco-Rice";
            const suggestedMode: "Particulier" | "Salon / Professionnel" =
              filter === "pro" || (product.channels.length === 1 && product.channels[0] === "pro")
                ? "Salon / Professionnel"
                : "Particulier";

            return (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-[4px] border border-border bg-bg"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span
                      className={`rounded-[3px] px-2.5 py-1 text-xs font-bold text-white ${
                        isCoco ? "bg-cocoa" : "bg-plum"
                      }`}
                    >
                      {product.line}
                    </span>
                    {product.stepBadge ? (
                      <span className="rounded-[3px] bg-ink px-2.5 py-1 text-xs font-semibold text-white">
                        {product.stepBadge}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-muted">
                    <span>{product.format}</span>
                    <span>{product.audienceLabel}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl leading-[1.22] text-ink sm:text-2xl">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm leading-[1.6] text-muted">
                    {product.description}
                  </p>

                  {/* Formulation Clean Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.freeFrom.map((badge) => (
                      <span
                        key={badge}
                        className={`rounded-[3px] px-2.5 py-1 text-[11px] font-semibold ${
                          isCoco
                            ? "bg-cocoa-tint text-cocoa"
                            : "bg-plum-soft text-plum"
                        }`}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => onOrderProduct(product, suggestedMode)}
                      className={`w-full cursor-pointer rounded-[4px] px-4 py-3 text-center text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isCoco
                          ? "bg-cocoa hover:opacity-92 focus-visible:outline-cocoa"
                          : "bg-plum hover:bg-plum-hover focus-visible:outline-plum"
                      }`}
                    >
                      Commander / Demander le prix
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

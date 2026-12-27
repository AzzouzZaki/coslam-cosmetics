"use client";

import { PARTICULIER_PRODUCTS, PRO_PRODUCTS, ProProduct, RetailProduct } from "@/data/coslam";

export function ProductCatalog({
  onOrderRetail,
  onOrderPro,
}: {
  onOrderRetail: (product: RetailProduct) => void;
  onOrderPro: (product: ProProduct) => void;
}) {
  return (
    <>
      {/* =====================================================================
          CATALOGUE 1 — BOUTIQUE PARTICULIERS (B2C : VENTE AU DÉTAIL & MAISON)
          ===================================================================== */}
      <section id="particuliers" className="border-t border-border bg-cocoa-tint py-16 sm:py-22 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-cocoa/20 pb-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-[3px] bg-cocoa px-3 py-1 text-xs font-bold text-white">
                Espace Particuliers : Vente à l&apos;unité
              </span>
              <h2 className="mt-3.5 font-display text-[clamp(1.85rem,4vw,2.95rem)] leading-[1.12] tracking-[-0.02em] text-ink">
                Boutique soins &amp; routine capillaire à domicile
              </h2>
              <p className="mt-2.5 max-w-[62ch] text-base leading-[1.65] text-ink/80">
                Commandez directement auprès de notre laboratoire sans minimum d&apos;achat.
                Expédition rapide à domicile ou en bureau de livraison dans les 58 wilayas.
              </p>
            </div>

            <div className="rounded-[4px] border border-cocoa/25 bg-bg px-4 py-3 text-xs leading-[1.55] text-ink sm:max-w-xs">
              <p className="font-bold text-cocoa">Vous êtes un salon de coiffure ?</p>
              <p className="mt-0.5 text-muted">
                Consultez plus bas notre{" "}
                <a href="#professionnels" className="font-semibold text-plum underline underline-offset-2">
                  gamme professionnelle 1 Litre
                </a>{" "}
                à tarifs salons.
              </p>
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PARTICULIER_PRODUCTS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-[4px] border border-border bg-bg"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute top-3 left-3 rounded-[3px] bg-cocoa px-2.5 py-1 text-[11px] font-bold text-white">
                    {item.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold text-cocoa">{item.format}</p>
                  <h3 className="mt-1.5 font-display text-lg leading-[1.24] text-ink sm:text-xl">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-ink/75">{item.hairType}</p>

                  <p className="mt-2.5 text-sm leading-[1.58] text-muted">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.freeFrom.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[3px] bg-cocoa-tint px-2 py-0.5 text-[11px] font-semibold text-cocoa"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => onOrderRetail(item)}
                      className="w-full cursor-pointer rounded-[4px] bg-cocoa px-4 py-3 text-center text-xs font-semibold text-white transition-opacity hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa sm:text-sm"
                    >
                      Commander à l&apos;unité
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CATALOGUE 2 — GAMME PROFESSIONNELLE SALONS & DISTRIBUTEURS (B2B)
          ===================================================================== */}
      <section id="professionnels" className="border-t border-border bg-bg py-16 sm:py-22 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-border pb-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-[3px] bg-plum px-3 py-1 text-xs font-bold text-white">
                Espace Professionnels : Salons, Coiffeuses &amp; Grossistes
              </span>
              <h2 className="mt-3.5 font-display text-[clamp(1.85rem,4vw,2.95rem)] leading-[1.12] tracking-[-0.02em] text-ink">
                Formats cabine 1 Litre &amp; packs professionnels
              </h2>
              <p className="mt-2.5 max-w-[62ch] text-base leading-[1.65] text-muted">
                Approvisionnement direct depuis notre unité d&apos;Oran pour les salons de coiffure
                et distributeurs. Flacons pompe 1 Litre à haut rendement et grille tarifaire Pro.
              </p>
            </div>

            <a
              href="#espace-pro"
              className="inline-flex shrink-0 items-center justify-center rounded-[4px] border border-plum px-4 py-2.5 text-xs font-semibold text-plum transition-colors hover:bg-plum-soft sm:text-sm"
            >
              Demander la grille tarifaire complète
            </a>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRO_PRODUCTS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-[4px] border border-border bg-surface"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute top-3 left-3 rounded-[3px] bg-plum px-2.5 py-1 text-[11px] font-bold text-white">
                    {item.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold text-plum">{item.format}</p>
                  <h3 className="mt-1.5 font-display text-lg leading-[1.24] text-ink sm:text-xl">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-ink/80">{item.yieldNote}</p>

                  <p className="mt-2.5 text-sm leading-[1.58] text-muted">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.freeFrom.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[3px] bg-plum-soft px-2 py-0.5 text-[11px] font-semibold text-plum"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => onOrderPro(item)}
                      className="w-full cursor-pointer rounded-[4px] bg-plum px-4 py-3 text-center text-xs font-semibold text-white transition-colors hover:bg-plum-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum sm:text-sm"
                    >
                      Demander le tarif Salon
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

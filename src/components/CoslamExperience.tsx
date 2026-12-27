"use client";

import { useState } from "react";
import {
  BRAND_INFO,
  PARTICULIER_PRODUCTS,
  PRO_PRODUCTS,
  ProProduct,
  RetailProduct,
} from "@/data/coslam";
import { CoslamMark } from "./CoslamMark";
import { Navbar } from "./Navbar";
import { ProductCatalog } from "./ProductCatalog";
import { ProtocolInteractive } from "./ProtocolInteractive";
import { SalonProSection } from "./SalonProSection";
import { OrderDrawer } from "./OrderDrawer";

export function CoslamExperience() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(
    PARTICULIER_PRODUCTS[0].name
  );
  const [selectedMode, setSelectedMode] = useState<
    "Particulier" | "Salon / Professionnel"
  >("Particulier");

  function openOrder(preset?: {
    product?: string;
    mode?: "Particulier" | "Salon / Professionnel";
  }) {
    const nextMode = preset?.mode ?? "Particulier";
    setSelectedMode(nextMode);
    if (preset?.product) {
      setSelectedProduct(preset.product);
    } else {
      setSelectedProduct(
        nextMode === "Salon / Professionnel"
          ? PRO_PRODUCTS[0].name
          : PARTICULIER_PRODUCTS[0].name
      );
    }
    setDrawerOpen(true);
  }

  function handleRetailOrder(item: RetailProduct) {
    setSelectedMode("Particulier");
    setSelectedProduct(item.name);
    setDrawerOpen(true);
  }

  function handleProOrder(item: ProProduct) {
    setSelectedMode("Salon / Professionnel");
    setSelectedProduct(item.name);
    setDrawerOpen(true);
  }

  return (
    <div id="accueil" className="min-h-screen bg-bg text-ink">
      <Navbar onOpenOrder={openOrder} />

      <main>
        {/* =================================================================
            SECTION 1 — BRAND IDENTITY HERO + EXPLICIT B2C vs B2B PORTAL CARDS
            ================================================================= */}
        <section className="bg-bg pt-6 pb-14 sm:py-14 lg:py-18">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:items-center lg:gap-12">
              {/* Left — Clear Brand Identity: Who is Coslam Cosmetics? */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-[3px] bg-plum-soft px-3 py-1 text-xs font-semibold text-plum">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-plum" aria-hidden="true" />
                  <span>Marque &amp; Laboratoire algérien à Oran, Boutique officielle</span>
                </div>

                <h1 className="mt-4 font-display text-[clamp(2rem,5.4vw,3.85rem)] leading-[1.08] tracking-[-0.02em] text-ink sm:mt-5">
                  Coslam Cosmetics, fabricant algérien de soins capillaires en vente directe
                </h1>

                <p className="mt-4 max-w-[62ch] text-sm leading-[1.68] text-muted sm:text-lg">
                  Nous formulons et fabriquons à Oran (Zone Industrielle Sidi Chami) nos propres
                  gammes capillaires sans formol ni sulfates :{" "}
                  <strong className="font-semibold text-ink">Novaliss Cysteine</strong> et{" "}
                  <strong className="font-semibold text-ink">Coco-Rice</strong>. Vous commandez ici
                  en direct auprès du laboratoire, que ce soit à l&apos;unité pour votre routine
                  maison ou en format 1 Litre pour votre salon de coiffure.
                </p>

                {/* Mobile Hero Visual showing the full laboratory brand family */}
                <div className="mt-5 lg:hidden">
                  <div className="overflow-hidden rounded-[4px] border border-border bg-surface">
                    <img
                      src="/images/lab-lineup-hd.jpg"
                      alt="Les gammes Novaliss et Coco-Rice au laboratoire Coslam Cosmetics d'Oran"
                      className="aspect-[4/3] w-full object-cover object-[center_42%]"
                    />
                  </div>
                </div>

                {/* EXPLICIT 2-WORLD PORTAL SPLIT RIGHT IN THE HERO */}
                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Card A: Particuliers (B2C Retail) */}
                  <div className="flex flex-col justify-between rounded-[4px] border border-cocoa/35 bg-cocoa-tint p-5">
                    <div>
                      <span className="inline-block rounded-[3px] bg-cocoa px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Particuliers
                      </span>
                      <h2 className="mt-2.5 font-display text-lg text-ink">
                        Boutique &amp; Routine Maison
                      </h2>
                      <p className="mt-1 text-xs leading-[1.55] text-ink/80">
                        Achat à l&apos;unité sans minimum (shampoing 400 ml, masque, soin lissant).
                        Livraison à domicile dans les 58 wilayas.
                      </p>
                    </div>
                    <a
                      href="#particuliers"
                      className="mt-4 inline-flex w-full items-center justify-center rounded-[4px] bg-cocoa px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-92 sm:text-sm"
                    >
                      Accéder à la boutique détail
                    </a>
                  </div>

                  {/* Card B: Professionnels & Salons (B2B Wholesale) */}
                  <div className="flex flex-col justify-between rounded-[4px] border border-plum/35 bg-surface p-5">
                    <div>
                      <span className="inline-block rounded-[3px] bg-plum px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Salons &amp; Professionnels
                      </span>
                      <h2 className="mt-2.5 font-display text-lg text-ink">
                        Formats Cabine 1L &amp; Gros
                      </h2>
                      <p className="mt-1 text-xs leading-[1.55] text-muted">
                        Flacons pompe 1 Litre pour coiffeuses, coffrets complets Novaliss et lots de
                        revente à tarifs professionnels directs usine.
                      </p>
                    </div>
                    <a
                      href="#professionnels"
                      className="mt-4 inline-flex w-full items-center justify-center rounded-[4px] bg-plum px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-plum-hover sm:text-sm"
                    >
                      Voir l&apos;espace professionnel
                    </a>
                  </div>
                </div>
              </div>

              {/* Desktop Right — Full Laboratory Brand Showcase */}
              <div className="hidden lg:col-span-5 lg:block">
                <figure className="overflow-hidden rounded-[4px] border border-border bg-surface">
                  <img
                    src="/images/lab-lineup-hd.jpg"
                    alt="Gammes complètes Novaliss Cysteine et Coco-Rice au laboratoire Coslam Cosmetics à Oran"
                    className="aspect-[3/4] w-full object-cover object-center"
                  />
                  <figcaption className="bg-plum-deep px-5 py-3.5 text-xs leading-[1.55] text-white/90">
                    <strong className="font-semibold text-white">
                      Unité de formulation Coslam Cosmetics (Oran)
                    </strong>{" "}
                    : nos gammes officielles Novaliss Cysteine (1L) et Coco-Rice (0% Sulfate).
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 2 — BRAND IDENTITY PILLARS ("QUI SOMMES-NOUS ?")
            ================================================================= */}
        <section id="la-marque" className="border-t border-border bg-surface py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              <div className="rounded-[4px] border border-border bg-bg p-6">
                <p className="text-xs font-bold text-plum">Fabricant algérien à Oran</p>
                <h2 className="mt-2 font-display text-xl leading-[1.25] text-ink">
                  Un laboratoire cosmétique, pas un simple revendeur
                </h2>
                <p className="mt-2 text-sm leading-[1.62] text-muted">
                  Basée en Zone Industrielle de Sidi Chami à Oran, la marque Coslam Cosmetics conçoit
                  et contrôle chaque lot de ses soins capillaires avant expédition.
                </p>
              </div>

              <div className="rounded-[4px] border border-border bg-bg p-6">
                <p className="text-xs font-bold text-plum">Formules propres 0%</p>
                <h2 className="mt-2 font-display text-xl leading-[1.25] text-ink">
                  Sans formol, sans acide glyoxylique, sans sulfates
                </h2>
                <p className="mt-2 text-sm leading-[1.62] text-muted">
                  Nos soins misent sur la cystéine, la kératine, le lait de coco et les protéines de
                  riz pour traiter et lisser le cheveu sans fumée toxique ni dessèchement.
                </p>
              </div>

              <div className="rounded-[4px] border border-border bg-bg p-6">
                <p className="text-xs font-bold text-plum">Boutique directe 58 wilayas</p>
                <h2 className="mt-2 font-display text-xl leading-[1.25] text-ink">
                  Commande en ligne directe pour particuliers et salons
                </h2>
                <p className="mt-2 text-sm leading-[1.62] text-muted">
                  Nous expédions depuis Oran vers toutes les wilayas d&apos;Algérie : au détail pour
                  les clientes particulières et en colis professionnels pour les salons partenaires.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTIONS 3 & 4 — CLEARLY SEPARATED B2C & B2B CATALOGUES
            ================================================================= */}
        <ProductCatalog
          onOrderRetail={handleRetailOrder}
          onOrderPro={handleProOrder}
        />

        {/* =================================================================
            SECTION 5 — BELOW THE CATALOGUE: VISUAL SYNERGY GUIDE (AT A GLANCE)
            ================================================================= */}
        <ProtocolInteractive
          onOrderCoffret={() =>
            openOrder({
              product: PRO_PRODUCTS[0].name,
              mode: "Salon / Professionnel",
            })
          }
        />

        {/* =================================================================
            SECTION 6 — B2B SALON & DISTRIBUTOR WHOLESALE TARIFF FORM
            ================================================================= */}
        <SalonProSection />
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/15 bg-plum-deep pt-12 pb-28 text-white md:py-14">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div>
            <CoslamMark inverted />
            <p className="mt-3 max-w-md text-sm leading-[1.6] text-white/78">
              {BRAND_INFO.originDetail}. Fabrication et vente directe en ligne de soins capillaires
              pour particuliers (vente à l&apos;unité) et salons de coiffure (formats 1 Litre).
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm text-white/85 sm:items-end">
            <p className="font-semibold text-white">
              Commandes &amp; Service Pro ({BRAND_INFO.contactPerson})
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href={`tel:${BRAND_INFO.phoneE164}`}
                className="tabular-nums-clean font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                {BRAND_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => openOrder({ mode: "Particulier" })}
                className="cursor-pointer font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                Boutique Particulier
              </button>
              <button
                type="button"
                onClick={() => openOrder({ mode: "Salon / Professionnel" })}
                className="cursor-pointer font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                Tarifs Salons
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* STICKY PHONE-FIRST BOTTOM BAR WITH EXPLICIT PARTICULIER vs SALON PRO ACTIONS */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => openOrder({ mode: "Particulier" })}
            className="flex cursor-pointer items-center justify-center rounded-[4px] bg-cocoa py-3 text-xs font-semibold text-white"
          >
            Commande Particulier
          </button>
          <button
            type="button"
            onClick={() => openOrder({ mode: "Salon / Professionnel" })}
            className="flex cursor-pointer items-center justify-center rounded-[4px] bg-plum py-3 text-xs font-semibold text-white"
          >
            Tarifs Salon / Pro
          </button>
        </div>
      </div>

      <OrderDrawer
        open={drawerOpen}
        initialProduct={selectedProduct}
        initialMode={selectedMode}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

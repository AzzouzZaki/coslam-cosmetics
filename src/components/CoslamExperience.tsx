"use client";

import { useState } from "react";
import { BRAND_INFO, ProductItem } from "@/data/coslam";
import { CoslamMark } from "./CoslamMark";
import { Navbar } from "./Navbar";
import { ProtocolInteractive } from "./ProtocolInteractive";
import { ProductCatalog } from "./ProductCatalog";
import { SalonProSection } from "./SalonProSection";
import { OrderDrawer } from "./OrderDrawer";

export function CoslamExperience() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(
    "Novaliss Cysteine Treatment"
  );
  const [selectedMode, setSelectedMode] = useState<
    "Particulier" | "Salon / Professionnel"
  >("Particulier");

  function openOrder(preset?: {
    product?: string;
    mode?: "Particulier" | "Salon / Professionnel";
  }) {
    if (preset?.product) setSelectedProduct(preset.product);
    if (preset?.mode) setSelectedMode(preset.mode);
    setDrawerOpen(true);
  }

  function handleCatalogOrder(
    product: ProductItem,
    suggestedMode: "Particulier" | "Salon / Professionnel"
  ) {
    setSelectedProduct(product.name);
    setSelectedMode(suggestedMode);
    setDrawerOpen(true);
  }

  return (
    <div id="accueil" className="min-h-screen bg-bg text-ink">
      <Navbar onOpenOrder={openOrder} />

      <main>
        {/* FOLD 1 — PURE CLINICAL WHITE & MULBERRY-PLUM ARCHITECTURAL HERO */}
        <section className="bg-bg pt-5 pb-12 sm:py-16 lg:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-[3px] bg-plum-soft px-3 py-1 text-xs font-semibold text-plum">
                <span className="h-2 w-2 shrink-0 rounded-full bg-plum" aria-hidden="true" />
                <span>Laboratoire capillaire à Oran, Salons &amp; Particuliers</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(1.9rem,6.8vw,4.1rem)] leading-[1.07] tracking-[-0.02em] text-ink sm:mt-5">
                Le lissage organique à la cystéine qui respecte la fibre capillaire
              </h1>

              <p className="mt-3.5 max-w-[60ch] text-sm leading-[1.65] text-muted sm:mt-5 sm:text-lg">
                Formulé par Coslam Cosmetics à base de cystéine, kératine, protéines et acides
                aminés. Zéro formol, zéro acide glyoxylique : une chevelure souple, hydratée et
                brillante dès la première séance, en salon comme à la maison.
              </p>

              {/* Mobile-first Hero Image right above primary CTAs */}
              <div className="mt-5 lg:hidden">
                <div className="overflow-hidden rounded-[4px] border border-border bg-surface">
                  <img
                    src="/images/beach-cysteine-hd.jpg"
                    alt="Flacon 1 Litre Novaliss Cysteine Treatment Step 2 de Coslam Cosmetics à côté d'une chevelure soyeuse"
                    className="aspect-[16/10] w-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openOrder({
                      product: "Novaliss Cysteine Treatment",
                      mode: "Particulier",
                    })
                  }
                  className="w-full cursor-pointer rounded-[4px] bg-plum px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-plum-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum sm:w-auto"
                >
                  Commander pour particulier
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openOrder({
                      product: "Protocole Complet Novaliss Cysteine",
                      mode: "Salon / Professionnel",
                    })
                  }
                  className="w-full cursor-pointer rounded-[4px] border border-ink bg-bg px-6 py-3.5 text-center text-sm font-semibold text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum sm:w-auto"
                >
                  Tarifs Salons &amp; Coiffeurs
                </button>
              </div>

              {/* Clean Formulation Facts read verbatim from the Novaliss bottle */}
              <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-4">
                <div>
                  <dt className="text-xs text-muted">Formol</dt>
                  <dd className="tabular-nums-clean mt-1 text-sm font-bold text-plum">
                    0% Garanti
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Acide glyoxylique</dt>
                  <dd className="tabular-nums-clean mt-1 text-sm font-bold text-plum">
                    0% Sans fumée
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Actifs clés</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    Cystéine &amp; Kératine
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Expédition</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    58 wilayas
                  </dd>
                </div>
              </dl>
            </div>

            {/* Desktop Hero Product Visual with Bottle-Inspired Mulberry Signature Band */}
            <div className="hidden lg:col-span-6 lg:block">
              <div className="overflow-hidden rounded-[4px] border border-border bg-surface">
                <img
                  src="/images/beach-cysteine-hd.jpg"
                  alt="Flacon 1 Litre Novaliss Cysteine Treatment Step 2 de Coslam Cosmetics à côté d'une chevelure blonde lissée"
                  className="aspect-[3/2] w-full object-cover object-center"
                />
                <div className="flex items-center justify-between gap-4 bg-plum px-6 py-4 text-white">
                  <div>
                    <p className="font-display text-lg text-white">
                      Novaliss Cysteine Treatment (Step 2)
                    </p>
                    <p className="mt-0.5 text-xs text-white/84">
                      Hydratation, fixation et brillance en format professionnel 1 Litre (33.81 fl oz)
                    </p>
                  </div>
                  <span className="shrink-0 rounded-[3px] bg-white px-2.5 py-1 text-xs font-bold text-plum">
                    0% Formol
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOLD 2 — INTERACTIVE 3-STEP NOVALISS PROTOCOL WITH LAB BENCH PHOTO */}
        <ProtocolInteractive
          onSelectStepProduct={(productName) =>
            openOrder({ product: productName, mode: "Salon / Professionnel" })
          }
        />

        {/* FOLD 3 — DEDICATED COCO-RICE HOME-CARE & POST-SMOOTHING SPOTLIGHT */}
        <section id="coco-rice" className="border-t border-border bg-cocoa-tint py-16 sm:py-22 lg:py-26">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-9 px-5 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[4px] border border-border bg-bg">
                <img
                  src="/images/coco-rice-duo.jpg"
                  alt="Shampoing 400 ml à bouchon doré et masque nutritif Coco-Rice par Coslam Cosmetics"
                  className="aspect-[4/5] w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-block rounded-[3px] bg-cocoa px-3 py-1 text-xs font-bold text-white">
                Gamme Coco-Rice 0% Sulfate
              </span>

              <h2 className="mt-4 font-display text-[clamp(1.85rem,4vw,3.05rem)] leading-[1.12] tracking-[-0.02em] text-ink">
                La routine nutritive coco &amp; protéines de riz pour cheveux secs, abîmés et cassants
              </h2>

              <p className="mt-4 max-w-[60ch] text-base leading-[1.7] text-ink/82">
                Un lissage à la cystéine dure deux fois plus longtemps lorsqu&apos;il est entretenu
                sans sulfates décapants. Le Shampoing Coco-Rice (400 ml) et son Masque Nutritif
                réparent les longueurs fragilisées tout en préservant l&apos;éclat du lissage à la
                maison.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[4px] border border-border bg-bg p-4">
                  <h3 className="text-sm font-bold text-cocoa">
                    Shampoing Coco-Rice 400 ml
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.6] text-muted">
                    Formule douce 0% Sulfate qui lave sans ouvrir les écailles ni retirer la
                    kératine et la cystéine fixées dans le cheveu.
                  </p>
                </div>

                <div className="rounded-[4px] border border-border bg-bg p-4">
                  <h3 className="text-sm font-bold text-cocoa">
                    Masque Réparateur Coco-Rice
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.6] text-muted">
                    Soin profond au lait de coco et riz pour nourrir les pointes cassantes, assouplir
                    instantanément et faciliter le coiffage.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() =>
                    openOrder({
                      product: "Duo Réparateur Coco-Rice",
                      mode: "Particulier",
                    })
                  }
                  className="cursor-pointer rounded-[4px] bg-cocoa px-6 py-3.5 text-center text-sm font-semibold text-white transition-opacity hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa"
                >
                  Commander le Duo Coco-Rice
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openOrder({
                      product: "Duo Réparateur Coco-Rice",
                      mode: "Salon / Professionnel",
                    })
                  }
                  className="cursor-pointer rounded-[4px] border border-cocoa bg-bg px-6 py-3.5 text-center text-sm font-semibold text-cocoa transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa"
                >
                  Tarif revente pour salons
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FOLD 4 — DUAL B2C + B2B FILTERABLE PRODUCT CATALOG */}
        <ProductCatalog onOrderProduct={handleCatalogOrder} />

        {/* FOLD 5 — DRENCHED MULBERRY-PLUM B2B SALONS & DISTRIBUTORS HUB */}
        <SalonProSection />
      </main>

      {/* FOOTER (extra bottom clearance on mobile for sticky action bar) */}
      <footer className="border-t border-white/15 bg-plum-deep pt-12 pb-28 text-white md:py-14">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div>
            <CoslamMark inverted />
            <p className="mt-3 max-w-md text-sm leading-[1.6] text-white/78">
              {BRAND_INFO.originDetail}. Solutions capillaires professionnelles Novaliss Cysteine et
              soins réparateurs Coco-Rice pour salons de coiffure et particuliers.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm text-white/85 sm:items-end">
            <p className="font-semibold text-white">
              Service Commercial &amp; Commandes ({BRAND_INFO.contactPerson})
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
                onClick={() => openOrder()}
                className="cursor-pointer font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                WhatsApp Direct
              </button>
              <span className="text-white/70">{BRAND_INFO.deliveryScope}</span>
            </div>
          </div>
        </div>
      </footer>

      {/* STICKY PHONE-FIRST BOTTOM ACTION BAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-5 gap-2.5">
          <a
            href={`tel:${BRAND_INFO.phoneE164}`}
            className="col-span-2 flex items-center justify-center rounded-[4px] border border-ink py-3 text-xs font-semibold text-ink active:bg-surface"
          >
            Appeler
          </a>
          <button
            type="button"
            onClick={() => openOrder()}
            className="col-span-3 flex cursor-pointer items-center justify-center rounded-[4px] bg-plum py-3 text-xs font-semibold text-white active:bg-plum-hover"
          >
            Commander sur WhatsApp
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

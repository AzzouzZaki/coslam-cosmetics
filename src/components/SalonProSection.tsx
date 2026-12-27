"use client";

import { FormEvent, useState } from "react";
import { BRAND_INFO, WILAYAS_DZ, buildWhatsAppOrderUrl } from "@/data/coslam";

export function SalonProSection() {
  const [contactName, setContactName] = useState("");
  const [salonName, setSalonName] = useState("");
  const [wilaya, setWilaya] = useState("31 - Oran");
  const [packVolume, setPackVolume] = useState("Kit découverte salon (Coffret 3 × 1L)");
  const [productFocus, setProductFocus] = useState(
    "Protocole Novaliss Cysteine + Revente Coco-Rice"
  );

  function handleProSubmit(e: FormEvent) {
    e.preventDefault();
    const url = buildWhatsAppOrderUrl({
      clientType: "Salon / Professionnel",
      fullName: contactName.trim(),
      salonName: salonName.trim(),
      wilaya,
      productName: productFocus,
      quantity: packVolume,
      notes: "Demande de grille tarifaire professionnelle",
    });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="espace-pro" className="bg-plum-deep py-16 text-white sm:py-22 lg:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-8">
        {/* Left Editorial Pitch for Salons & Distributors */}
        <div className="lg:col-span-6">
          <span className="inline-block rounded-[3px] bg-white/12 px-3 py-1 text-xs font-semibold text-white">
            Espace Salons de Coiffure &amp; Distributeurs
          </span>

          <h2 className="mt-4 font-display text-[clamp(1.9rem,4.2vw,3.15rem)] leading-[1.12] tracking-[-0.02em] text-white">
            Travaillez avec un lissage cystéine performant directement depuis notre unité à Oran
          </h2>

          <p className="mt-4 max-w-[58ch] text-base leading-[1.72] text-white/84">
            Coslam Cosmetics accompagne les salons de coiffure, instituts spécialisés et grossistes
            dans les 58 wilayas avec des tarifs professionnels dégressifs et un suivi direct avec{" "}
            {BRAND_INFO.contactPerson}.
          </p>

          <dl className="mt-8 space-y-5 border-t border-white/16 pt-7">
            <div>
              <dt className="text-base font-semibold text-white">
                Confort total au salon, sans fumée piquante
              </dt>
              <dd className="mt-1 text-sm leading-[1.65] text-white/78">
                Formulation certifiée 0% Formol et 0% Acide glyoxylique : aucune irritation pour
                vos coiffeuses ni pour vos clientes pendant le passage des plaques.
              </dd>
            </div>

            <div>
              <dt className="text-base font-semibold text-white">
                Rentabilité élevée en flacons pompe 1 Litre
              </dt>
              <dd className="mt-1 text-sm leading-[1.65] text-white/78">
                Le coffret professionnel 3 × 1 Litre couvre plusieurs prestations complètes en salon
                avec un dosage précis à la pompe.
              </dd>
            </div>

            <div>
              <dt className="text-base font-semibold text-white">
                Gamme d&apos;entretien Coco-Rice prête pour la revente cliente
              </dt>
              <dd className="mt-1 text-sm leading-[1.65] text-white/78">
                Proposez à vos clientes le duo Shampoing 400 ml 0% Sulfate et Masque Coco-Rice
                juste après leur lissage pour prolonger le résultat chez elles.
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Embedded Pro Quote Form -> WhatsApp */}
        <div className="lg:col-span-6">
          <form
            onSubmit={handleProSubmit}
            className="rounded-[4px] bg-bg p-6 text-ink sm:p-8"
          >
            <h3 className="font-display text-2xl leading-[1.2] text-ink">
              Recevoir la grille tarifaire Salons &amp; Gros
            </h3>
            <p className="mt-1.5 text-sm leading-[1.6] text-muted">
              Remplissez ces informations pour ouvrir directement votre demande de devis auprès de{" "}
              {BRAND_INFO.contactPerson} sur WhatsApp ({BRAND_INFO.phoneDisplay}).
            </p>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="pro-name" className="block text-xs font-semibold text-ink">
                    Votre nom
                  </label>
                  <input
                    id="pro-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Ex. Amira Benali"
                    className="mt-1.5 w-full rounded-[4px] border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-plum focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="pro-salon" className="block text-xs font-semibold text-ink">
                    Nom du salon ou boutique
                  </label>
                  <input
                    id="pro-salon"
                    type="text"
                    required
                    value={salonName}
                    onChange={(e) => setSalonName(e.target.value)}
                    placeholder="Ex. Studio Beauté Oran"
                    className="mt-1.5 w-full rounded-[4px] border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-plum focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pro-wilaya" className="block text-xs font-semibold text-ink">
                  Wilaya de livraison
                </label>
                <select
                  id="pro-wilaya"
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                  className="mt-1.5 w-full rounded-[4px] border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-plum focus:outline-none"
                >
                  {WILAYAS_DZ.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="pro-focus" className="block text-xs font-semibold text-ink">
                  Gamme souhaitée
                </label>
                <select
                  id="pro-focus"
                  value={productFocus}
                  onChange={(e) => setProductFocus(e.target.value)}
                  className="mt-1.5 w-full rounded-[4px] border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-plum focus:outline-none"
                >
                  <option value="Protocole Novaliss Cysteine + Revente Coco-Rice">
                    Protocole Novaliss Cysteine + Revente Coco-Rice
                  </option>
                  <option value="Protocole Complet Novaliss Cysteine (Steps 1, 2, 3)">
                    Protocole Complet Novaliss Cysteine (Steps 1, 2, 3)
                  </option>
                  <option value="Novaliss Cysteine Treatment Step 2 (1 Litre)">
                    Novaliss Cysteine Treatment Step 2 (1 Litre)
                  </option>
                  <option value="Gamme Coco-Rice (Shampoing 400ml & Masque)">
                    Gamme Coco-Rice (Shampoing 400ml &amp; Masque)
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="pro-volume" className="block text-xs font-semibold text-ink">
                  Volume envisagé
                </label>
                <select
                  id="pro-volume"
                  value={packVolume}
                  onChange={(e) => setPackVolume(e.target.value)}
                  className="mt-1.5 w-full rounded-[4px] border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-plum focus:outline-none"
                >
                  <option value="Kit découverte salon (Coffret 3 × 1L)">
                    Kit découverte salon (Coffret 3 × 1L)
                  </option>
                  <option value="Réassort salon (3 à 5 coffrets)">
                    Réassort salon (3 à 5 coffrets)
                  </option>
                  <option value="Distribution / Grossiste (10+ unités)">
                    Distribution / Grossiste (10+ unités)
                  </option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full cursor-pointer rounded-[4px] bg-plum px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-plum-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
            >
              Demander les tarifs Pro sur WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

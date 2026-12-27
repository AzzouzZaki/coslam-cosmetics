"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  BRAND_INFO,
  PARTICULIER_PRODUCTS,
  PRO_PRODUCTS,
  WILAYAS_DZ,
  buildWhatsAppOrderUrl,
} from "@/data/coslam";

export function OrderDrawer({
  open,
  initialProduct,
  initialMode,
  onClose,
}: {
  open: boolean;
  initialProduct: string;
  initialMode: "Particulier" | "Salon / Professionnel";
  onClose: () => void;
}) {
  const [clientType, setClientType] = useState<"Particulier" | "Salon / Professionnel">(
    initialMode
  );
  const [fullName, setFullName] = useState("");
  const [salonName, setSalonName] = useState("");
  const [wilaya, setWilaya] = useState("31 - Oran");
  const [productName, setProductName] = useState(
    initialProduct || PARTICULIER_PRODUCTS[0].name
  );
  const [quantity, setQuantity] = useState("1 unité");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setClientType(initialMode);
    if (initialProduct) {
      setProductName(initialProduct);
    } else {
      setProductName(
        initialMode === "Salon / Professionnel"
          ? PRO_PRODUCTS[0].name
          : PARTICULIER_PRODUCTS[0].name
      );
    }
    setQuantity(
      initialMode === "Salon / Professionnel"
        ? "1 coffret salon (3 × 1L)"
        : "1 unité"
    );
  }, [initialMode, initialProduct, open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const activeList =
    clientType === "Particulier" ? PARTICULIER_PRODUCTS : PRO_PRODUCTS;

  function handleModeSwitch(mode: "Particulier" | "Salon / Professionnel") {
    setClientType(mode);
    if (mode === "Particulier") {
      setProductName(PARTICULIER_PRODUCTS[0].name);
      setQuantity("1 unité");
    } else {
      setProductName(PRO_PRODUCTS[0].name);
      setQuantity("1 coffret salon (3 × 1L)");
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const url = buildWhatsAppOrderUrl({
      clientType,
      fullName: fullName.trim(),
      salonName: salonName.trim(),
      wilaya,
      productName,
      quantity,
      notes: notes.trim(),
    });
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-bg p-6 text-ink sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2 id="drawer-title" className="font-display text-2xl leading-[1.2] text-ink">
              {clientType === "Particulier"
                ? "Commande Particulier"
                : "Commande & Tarifs Salon"}
            </h2>
            <p className="mt-1 text-xs text-muted">
              Vente directe laboratoire Coslam ({BRAND_INFO.contactPerson} :{" "}
              {BRAND_INFO.phoneDisplay}), livraison 58 wilayas.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-[4px] border border-border px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink"
          >
            Fermer
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-1 flex-col gap-4">
          {/* Clear Separation Toggle inside Drawer */}
          <div>
            <span className="block text-xs font-semibold text-ink">Choisissez votre espace</span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleModeSwitch("Particulier")}
                className={`cursor-pointer rounded-[4px] border px-3 py-2.5 text-xs font-semibold transition-colors ${
                  clientType === "Particulier"
                    ? "border-cocoa bg-cocoa text-white"
                    : "border-border bg-surface text-ink hover:border-cocoa/50"
                }`}
              >
                Particulier (Détail)
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch("Salon / Professionnel")}
                className={`cursor-pointer rounded-[4px] border px-3 py-2.5 text-xs font-semibold transition-colors ${
                  clientType === "Salon / Professionnel"
                    ? "border-plum bg-plum text-white"
                    : "border-border bg-surface text-ink hover:border-plum/50"
                }`}
              >
                Salon / Professionnel
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="order-product" className="block text-xs font-semibold text-ink">
              {clientType === "Particulier"
                ? "Soin à commander à l'unité"
                : "Format professionnel choisi"}
            </label>
            <select
              id="order-product"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="mt-1.5 w-full rounded-[4px] border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-plum focus:outline-none"
            >
              {activeList.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} ({p.format})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="order-name" className="block text-xs font-semibold text-ink">
                Votre nom
              </label>
              <input
                id="order-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex. Sarah"
                className="mt-1.5 w-full rounded-[4px] border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-plum focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="order-qty" className="block text-xs font-semibold text-ink">
                Quantité
              </label>
              <select
                id="order-qty"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="mt-1.5 w-full rounded-[4px] border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-plum focus:outline-none"
              >
                {clientType === "Particulier" ? (
                  <>
                    <option value="1 unité">1 unité</option>
                    <option value="2 unités">2 unités</option>
                    <option value="Duo Shampoing + Masque">Duo Shampoing + Masque</option>
                  </>
                ) : (
                  <>
                    <option value="1 coffret salon (3 × 1L)">1 coffret salon (3 × 1L)</option>
                    <option value="3 coffrets salon">3 coffrets salon</option>
                    <option value="5 coffrets salon">5 coffrets salon</option>
                    <option value="Lot revente / Grossiste (+10 unités)">
                      Lot revente / Grossiste (+10 unités)
                    </option>
                  </>
                )}
              </select>
            </div>
          </div>

          {clientType === "Salon / Professionnel" ? (
            <div>
              <label htmlFor="order-salon" className="block text-xs font-semibold text-ink">
                Nom du salon ou de la boutique
              </label>
              <input
                id="order-salon"
                type="text"
                required
                value={salonName}
                onChange={(e) => setSalonName(e.target.value)}
                placeholder="Ex. Salon Élégance Oran"
                className="mt-1.5 w-full rounded-[4px] border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-plum focus:outline-none"
              />
            </div>
          ) : null}

          <div>
            <label htmlFor="order-wilaya" className="block text-xs font-semibold text-ink">
              Wilaya de livraison
            </label>
            <select
              id="order-wilaya"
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
            <label htmlFor="order-notes" className="block text-xs font-semibold text-ink">
              Adresse ou précision sur vos cheveux (optionnel)
            </label>
            <textarea
              id="order-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                clientType === "Particulier"
                  ? "Ex. Livraison à domicile, cheveux secs..."
                  : "Ex. Demande grille tarifaire salon partenaire..."
              }
              className="mt-1.5 w-full rounded-[4px] border border-border bg-bg px-3.5 py-2 text-sm text-ink placeholder:text-muted focus:border-plum focus:outline-none"
            />
          </div>

          <div className="mt-auto pt-4">
            <button
              type="submit"
              className={`w-full cursor-pointer rounded-[4px] px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors ${
                clientType === "Particulier"
                  ? "bg-cocoa hover:opacity-92"
                  : "bg-plum hover:bg-plum-hover"
              }`}
            >
              {clientType === "Particulier"
                ? "Finaliser ma commande sur WhatsApp"
                : "Recevoir les tarifs Pro sur WhatsApp"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

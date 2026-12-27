"use client";

import { useState } from "react";
import { PROTOCOL_STEPS } from "@/data/coslam";

export function ProtocolInteractive({
  onSelectStepProduct,
}: {
  onSelectStepProduct: (productName: string) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(1); // Default to Step 2 Cysteine Treatment
  const current = PROTOCOL_STEPS[activeIdx];

  return (
    <section id="protocole" className="border-t border-border bg-surface py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.85rem,4vw,3rem)] leading-[1.12] tracking-[-0.02em] text-ink">
            Le protocole de lissage Novaliss en trois étapes complémentaires
          </h2>
          <p className="mt-3.5 max-w-[62ch] text-base leading-[1.65] text-muted">
            Développé à Oran pour offrir aux salons comme aux utilisatrices exigeantes un lissage
            organique à la cystéine, sans formol ni acide glyoxylique.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Interactive 3-Step Selector Column */}
          <div className="lg:col-span-7">
            <div role="tablist" aria-label="Étapes du protocole Novaliss" className="grid grid-cols-3 gap-2.5">
              {PROTOCOL_STEPS.map((step, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIdx(idx)}
                    className={`cursor-pointer rounded-[4px] border px-3.5 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum sm:px-4 sm:py-4 ${
                      isSelected
                        ? "border-plum bg-plum text-white"
                        : "border-border bg-bg text-ink hover:border-plum/50"
                    }`}
                  >
                    <span
                      className={`block text-xs font-bold tracking-[0.08em] ${
                        isSelected ? "text-white" : "text-plum"
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <span
                      className={`mt-1 block text-xs font-semibold sm:text-sm ${
                        isSelected ? "text-white" : "text-ink"
                      }`}
                    >
                      {step.bottleName}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Formulation Detail Panel */}
            <div className="mt-5 rounded-[4px] border border-border bg-bg p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <span className="inline-block rounded-[3px] bg-plum px-2.5 py-1 text-xs font-bold tracking-[0.06em] text-white">
                    {current.stepNumber}
                  </span>
                  <h3 className="mt-2.5 font-display text-2xl leading-[1.18] tracking-[-0.015em] text-ink sm:text-3xl">
                    Novaliss {current.bottleName}
                  </h3>
                </div>
                <span className="rounded-[3px] bg-surface-strong px-3 py-1.5 text-xs font-semibold text-ink">
                  {current.durationHint}
                </span>
              </div>

              <p className="mt-5 text-base font-semibold text-ink sm:text-lg">
                {current.phaseTitle}
              </p>

              <p className="mt-2.5 max-w-[62ch] text-sm leading-[1.7] text-muted sm:text-base">
                {current.technicalDetail}
              </p>

              <div className="mt-6 rounded-[4px] bg-surface p-4">
                <p className="text-xs font-semibold text-plum">Garantie de formulation sur flacon</p>
                <p className="mt-1 text-sm font-medium text-ink">{current.actionSummary}</p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => onSelectStepProduct(`Novaliss ${current.bottleName} (${current.stepNumber})`)}
                  className="cursor-pointer rounded-[4px] bg-plum px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-plum-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
                >
                  Demander le tarif {current.stepNumber}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectStepProduct("Protocole Complet Novaliss Cysteine (Pack 3 × 1L)")}
                  className="cursor-pointer rounded-[4px] border border-ink px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
                >
                  Commander le coffret 3 × 1L
                </button>
              </div>
            </div>
          </div>

          {/* Real Laboratory Bench Photograph Column */}
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-[4px] border border-border bg-bg">
              <div className="aspect-[3/4] w-full overflow-hidden bg-surface">
                <img
                  src="/images/lab-lineup-hd.jpg"
                  alt="Gamme complète Coslam Cosmetics Novaliss Step 1, Step 2, Step 3 et soins Coco-Rice photographiée en laboratoire"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="border-t border-border px-4 py-3.5 text-xs leading-[1.55] text-muted sm:px-5">
                Flacons professionnels 1 Litre à pompe doseuse et gamme d&apos;entretien Coco-Rice
                formulés par Coslam Cosmetics à Oran.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

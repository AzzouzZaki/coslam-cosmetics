"use client";

export function ProtocolInteractive({
  onOrderCoffret,
}: {
  onOrderCoffret: () => void;
}) {
  return (
    <section id="synergie-novaliss" className="border-t border-border bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Visual — Sunlit Result & Novaliss Cysteine Bottle */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[4px] border border-border bg-bg">
              <img
                src="/images/beach-cysteine-hd.jpg"
                alt="Flacon Novaliss Cysteine Treatment 1 Litre par Coslam Cosmetics à côté d'une chevelure lisse et brillante"
                className="aspect-[3/2] w-full object-cover object-center lg:aspect-[4/5]"
              />
            </div>
          </div>

          {/* Right — Scannable All-At-Once Explanation of Why Novaliss Works */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.14] tracking-[-0.02em] text-ink">
              Pourquoi notre lissage à la cystéine ne pique pas et n&apos;abîme pas le cheveu
            </h2>

            <p className="mt-3.5 max-w-[62ch] text-base leading-[1.68] text-muted">
              Contrairement aux lissages classiques au formol ou à l&apos;acide glyoxylique qui
              dégagent une fumée irritante au passage des plaques, la formule Novaliss s&apos;appuie
              sur la cystéine naturelle, la kératine et les acides aminés.
            </p>

            {/* Clean 3-phase summary visible in one glance (no hidden tabs) */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-[4px] border border-border bg-bg p-4">
                <p className="text-xs font-bold text-plum">1. Préparation douce</p>
                <p className="mt-1.5 text-sm font-semibold text-ink">Shampoing Préparateur</p>
                <p className="mt-1.5 text-xs leading-[1.6] text-muted">
                  Purifie le cheveu sans sulfate et ouvre délicatement les écailles avant le soin.
                </p>
              </div>

              <div className="rounded-[4px] border border-plum/35 bg-bg p-4">
                <p className="text-xs font-bold text-plum">2. Coeur du soin</p>
                <p className="mt-1.5 text-sm font-semibold text-ink">Cysteine Treatment</p>
                <p className="mt-1.5 text-xs leading-[1.6] text-muted">
                  Infuse cystéine, protéines et kératine (0% Formol) pour détendre et hydrater la fibre.
                </p>
              </div>

              <div className="rounded-[4px] border border-border bg-bg p-4">
                <p className="text-xs font-bold text-plum">3. Scellement durable</p>
                <p className="mt-1.5 text-sm font-semibold text-ink">Masque Fixateur</p>
                <p className="mt-1.5 text-xs leading-[1.6] text-muted">
                  Referme la cuticule après le lissage pour verrouiller la brillance plusieurs mois.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOrderCoffret}
                className="cursor-pointer rounded-[4px] bg-plum px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-plum-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              >
                Commander le protocole Novaliss
              </button>
              <span className="text-xs font-medium text-muted">
                Conseil d&apos;application fourni sur WhatsApp avec chaque commande.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

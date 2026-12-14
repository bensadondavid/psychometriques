"use client";

// Les mêmes formules servent sur la vitrine et dans le compte. Le montant
// saisonnier est recalculé côté serveur au moment du paiement.
import { useState } from "react";
import Link from "next/link";

import { getAuthUrl } from "@/lib/offers/selection";

type PublishedPeriod = { key: string; title: string; eur: number; ils: number };
type SeasonPeriod = PublishedPeriod & { label: string };
const money = (minor: number, currency: "EUR" | "ILS") =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(minor / 100);

export function OfferCard({ monthly, season, context = "public" }: {
  monthly: PublishedPeriod;
  season: SeasonPeriod | null;
  context?: "public" | "account";
}) {
  const [period, setPeriod] = useState<"month" | "season">("month");
  const seasonal = period === "season" && !!season;
  const selected = seasonal ? season : monthly;

  return (
    <article className="flex flex-col border border-[#d8cbbc] bg-white p-6">
      <h2 className="font-serif text-2xl text-[#45121d]">{selected.title}</h2>
      <div role="group" aria-label={`Formule ${selected.title}`} className="mt-5 grid grid-cols-2 gap-2">
        <button type="button" aria-pressed={!seasonal} onClick={() => setPeriod("month")}
          className={`border px-3 py-2 text-sm font-semibold ${!seasonal ? "border-[#45121d] bg-[#45121d] text-white" : "border-[#d8cbbc] text-[#45121d]"}`}>
          Mensuel
        </button>
        <button type="button" aria-pressed={seasonal} disabled={!season} onClick={() => setPeriod("season")}
          className={`border px-3 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${seasonal ? "border-[#45121d] bg-[#45121d] text-white" : "border-[#d8cbbc] text-[#45121d]"}`}>
          Septembre–juillet
        </button>
      </div>
      {seasonal && (
        <p className="mt-4 text-sm font-semibold text-[#705020]">Paiement unique · jusqu’au 31 juillet {season.label.slice(-4)}</p>
      )}
      <div className="mt-5 space-y-3 text-sm text-[#524344]" aria-live="polite">
        {(["EUR", "ILS"] as const).map((currency) => (
          <p key={currency}>
            <span className="font-semibold text-[#45121d]">{money(currency === "EUR" ? selected.eur : selected.ils, currency)}</span>
            {seasonal ? " pour la période restante" : " / mois"}
          </p>
        ))}
      </div>
      {seasonal && <p className="mt-3 text-xs leading-5 text-[#524344]">La période complète de 11 mois coûte 10 mensualités. Le montant affiché tient compte des jours restants et sera recalculé avant paiement.</p>}
      <Link href={context === "account"
        ? `/account/abonnement?offer=${encodeURIComponent(selected.key)}`
        : getAuthUrl("/sign-up", selected.key)}
        className="mt-6 inline-flex min-h-11 items-center justify-center bg-[#45121d] px-4 py-2 text-sm font-semibold text-white">
        {context === "account" ? "Choisir cette formule" : "Essayer 3 jours sans carte"}
      </Link>
    </article>
  );
}

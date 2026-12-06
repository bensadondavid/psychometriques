"use client";

// Une carte conserve le pack choisi pendant le changement de durée et n'envoie
// vers l'inscription que la clé exacte de l'offre publiée.
import { useState } from "react";
import Link from "next/link";

import { annualSavingsPercent, hasOneMonthFree } from "@/lib/billing/annual-savings";
import { getAuthUrl } from "@/lib/offers/selection";

type PublishedPeriod = {
  key: string;
  title: string;
  eur: number;
  ils: number;
};

const money = (minor: number, currency: "EUR" | "ILS") =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(minor / 100);
const percent = (value: number) =>
  new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);

export function OfferCard({ monthly, annual }: { monthly: PublishedPeriod | null; annual: PublishedPeriod | null }) {
  const [period, setPeriod] = useState<"month" | "year">(monthly ? "month" : "year");
  const selected = (period === "month" ? monthly : annual) ?? monthly ?? annual;
  if (!selected) return null;
  const annualSelected = period === "year";
  const oneMonthFree = monthly && annual &&
    hasOneMonthFree(monthly.eur, annual.eur) && hasOneMonthFree(monthly.ils, annual.ils);

  return (
    <article className="flex flex-col border border-[#d8cbbc] bg-white p-6">
      <h2 className="font-serif text-2xl text-[#45121d]">{selected.title}</h2>
      <div role="group" aria-label={`Durée de l’abonnement ${selected.title}`} className="mt-5 grid grid-cols-2 gap-2">
        <button
          type="button"
          aria-pressed={!annualSelected}
          disabled={!monthly}
          onClick={() => setPeriod("month")}
          className={`border px-3 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${!annualSelected ? "border-[#45121d] bg-[#45121d] text-white" : "border-[#d8cbbc] text-[#45121d]"}`}
        >
          Mensuel
        </button>
        <button
          type="button"
          aria-pressed={annualSelected}
          disabled={!annual}
          onClick={() => setPeriod("year")}
          className={`border px-3 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${annualSelected ? "border-[#45121d] bg-[#45121d] text-white" : "border-[#d8cbbc] text-[#45121d]"}`}
        >
          Annuel
        </button>
      </div>
      {annualSelected && oneMonthFree && (
        <p className="mt-4 text-sm font-semibold text-[#705020]">1 mois offert · −8,3 %</p>
      )}
      <div className="mt-5 space-y-3 text-sm text-[#524344]" aria-live="polite">
        {(["EUR", "ILS"] as const).map((currency) => {
          const amount = currency === "EUR" ? selected.eur : selected.ils;
          const monthlyAmount = currency === "EUR" ? monthly?.eur : monthly?.ils;
          const saving = annualSelected && monthlyAmount
            ? annualSavingsPercent(monthlyAmount, amount)
            : null;
          return (
            <p key={currency}>
              <span className="font-semibold text-[#45121d]">{money(amount, currency)}</span> / {annualSelected ? "an" : "mois"}
              {saving !== null && !oneMonthFree && (
                <span className="block text-xs">Économie de {percent(saving)} % face à 12 mensualités.</span>
              )}
            </p>
          );
        })}
      </div>
      <Link
        href={getAuthUrl("/sign-up", selected.key)}
        className="mt-6 inline-flex min-h-11 items-center justify-center bg-[#45121d] px-4 py-2 text-sm font-semibold text-white"
      >
        Essayer 3 jours sans carte
      </Link>
    </article>
  );
}

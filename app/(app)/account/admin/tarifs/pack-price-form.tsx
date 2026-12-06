"use client";

// L'administrateur saisit deux montants mensuels ; l'année affichée et
// enregistrée vaut exactement onze mensualités dans chaque devise.
import { useState } from "react";

import { annualAmountFromMonthly } from "@/lib/billing/annual-savings";
import { parseMoneyAmount } from "@/lib/billing/catalog-rules";
import { updateBillingOffer } from "./actions";

const programs = [
  { slug: "psychometriques", label: "Psychométriques" },
  { slug: "amirnet", label: "AMIRNET" },
  { slug: "yaelnet", label: "YAELNET" },
];

type Props = {
  packKey: string;
  title: string;
  initialEur: string;
  initialIls: string;
  programSlugs: string[];
  locked: boolean;
  hasDraft: boolean;
  published: boolean;
  partiallyPublished: boolean;
  pendingChanges: boolean;
  canPublish: boolean;
  stripeConfigured: boolean;
};

const formatAmount = (minor: number, currency: "EUR" | "ILS") =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(minor / 100);

export function PackPriceForm(props: Props) {
  const [title, setTitle] = useState(props.title);
  const [selectedPrograms, setSelectedPrograms] = useState(props.programSlugs);
  const [eur, setEur] = useState(props.initialEur);
  const [ils, setIls] = useState(props.initialIls);
  const eurMonthly = parseMoneyAmount(eur);
  const ilsMonthly = parseMoneyAmount(ils);
  const eurAnnual = eurMonthly === null ? null : annualAmountFromMonthly(eurMonthly);
  const ilsAnnual = ilsMonthly === null ? null : annualAmountFromMonthly(ilsMonthly);
  const amountsChanged = eur !== props.initialEur || ils !== props.initialIls;
  const identityChanged = title !== props.title ||
    selectedPrograms.length !== props.programSlugs.length ||
    selectedPrograms.some((slug) => !props.programSlugs.includes(slug));

  return (
    <section className="border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="font-serif text-2xl text-primary">{props.title}</h2>
        <span className="text-xs text-muted-foreground">
          {props.pendingChanges ? "Nouveaux montants à publier" : props.published ? "Mensuel et annuel publiés" : props.partiallyPublished
            ? "Une seule durée publiée" : props.hasDraft ? "Brouillon enregistré" : "Aucun brouillon"}
        </span>
      </div>
      <form action={updateBillingOffer} className="mt-5 grid gap-4 sm:grid-cols-2">
        <input type="hidden" name="key" value={props.packKey} />
        <label className="grid gap-1 text-sm sm:col-span-2">
          Nom affiché
          <input name="title" value={title} onChange={(event) => setTitle(event.target.value)}
            maxLength={80} required disabled={props.locked}
            className="h-10 border border-border bg-background px-3" />
          {props.locked && <input type="hidden" name="title" value={props.title} />}
        </label>
        <fieldset className="sm:col-span-2">
          <legend className="text-sm">Programmes accessibles</legend>
          <div className="mt-2 flex flex-wrap gap-5">
            {programs.map((program) => (
              <label key={program.slug} className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="programs" value={program.slug}
                  checked={selectedPrograms.includes(program.slug)} disabled={props.locked}
                  onChange={(event) => setSelectedPrograms((current) => event.target.checked
                    ? [...current, program.slug]
                    : current.filter((slug) => slug !== program.slug))} />
                {program.label}
              </label>
            ))}
          </div>
          {props.locked && props.programSlugs.map((slug) => (
            <input key={slug} type="hidden" name="programs" value={slug} />
          ))}
        </fieldset>
        <label className="grid gap-1 text-sm">
          Prix mensuel EUR (€)
          <input name="eur" inputMode="decimal" required value={eur} onChange={(event) => setEur(event.target.value)}
            placeholder="Ex. 25,00" className="h-10 border border-border bg-background px-3" />
        </label>
        <label className="grid gap-1 text-sm">
          Prix mensuel ILS (₪)
          <input name="ils" inputMode="decimal" required value={ils} onChange={(event) => setIls(event.target.value)}
            placeholder="Ex. 95,00" className="h-10 border border-border bg-background px-3" />
        </label>
        <div className="rounded border border-border bg-muted/50 p-4 text-sm sm:col-span-2" aria-live="polite">
          <p className="font-semibold text-primary">Annuel : 11 mensualités · 1 mois offert · −8,3 %</p>
          <p className="mt-2 text-muted-foreground">
            {eurAnnual === null ? "EUR : saisissez le prix mensuel" : `EUR : ${formatAmount(eurAnnual, "EUR")} / an`}
            {" · "}
            {ilsAnnual === null ? "ILS : saisissez le prix mensuel" : `ILS : ${formatAmount(ilsAnnual, "ILS")} / an`}
          </p>
        </div>
        {props.locked && (
          <p className="text-xs text-muted-foreground sm:col-span-2">
            Le nom et les programmes sont figés après la première création de produit Stripe.
          </p>
        )}
        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <button name="operation" value="save" className="border border-primary px-4 py-2 text-sm text-primary">
            Enregistrer le brouillon
          </button>
          <button name="operation" value="publish" formNoValidate
            disabled={!props.canPublish || !props.stripeConfigured || amountsChanged || identityChanged}
            className="bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-40">
            Publier mensuel et annuel sur Stripe
          </button>
          {(props.published || props.partiallyPublished) && (
            <button name="operation" value="disable" formNoValidate className="border border-border px-4 py-2 text-sm">
              Retirer les deux durées de la vente
            </button>
          )}
        </div>
        {!props.stripeConfigured && (
          <p className="text-xs text-muted-foreground sm:col-span-2">
            Publication indisponible : la clé secrète Stripe n&apos;est pas configurée sur ce serveur.
          </p>
        )}
        {(amountsChanged || identityChanged) && (
          <p className="text-xs text-muted-foreground sm:col-span-2">
            Enregistrez les nouveaux montants avant de publier.
          </p>
        )}
      </form>
    </section>
  );
}

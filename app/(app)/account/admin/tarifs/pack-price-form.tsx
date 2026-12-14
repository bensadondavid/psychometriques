"use client";

// L'administrateur saisit les montants mensuels ; la saison est un paiement
// unique calculé depuis ces montants à la date de l'achat.
import { useState } from "react";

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
  const eurFullSeason = eurMonthly === null ? null : eurMonthly * 10;
  const ilsFullSeason = ilsMonthly === null ? null : ilsMonthly * 10;
  const amountsChanged = eur !== props.initialEur || ils !== props.initialIls;
  const identityChanged = title !== props.title ||
    selectedPrograms.length !== props.programSlugs.length ||
    selectedPrograms.some((slug) => !props.programSlugs.includes(slug));

  return (
    <section className="border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="font-serif text-2xl text-primary">{props.title}</h2>
        <span className="text-xs text-muted-foreground">
          {props.pendingChanges ? "Nouveaux montants à publier" : props.published ? "Mensuel et période publiés" : props.hasDraft ? "Brouillon enregistré" : "Aucun brouillon"}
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
          <p className="font-semibold text-primary">Période septembre–juillet : 11 mois d’accès au prix de 10, puis prorata des jours restants</p>
          <p className="mt-2 text-muted-foreground">
            {eurFullSeason === null ? "EUR : saisissez le prix mensuel" : `EUR : ${formatAmount(eurFullSeason, "EUR")} pour la période complète`}
            {" · "}
            {ilsFullSeason === null ? "ILS : saisissez le prix mensuel" : `ILS : ${formatAmount(ilsFullSeason, "ILS")} pour la période complète`}
          </p>
        </div>
        {props.locked && (
          <p className="text-xs text-muted-foreground sm:col-span-2">
            Le nom et les programmes sont figés tant que l’offre est publiée ou utilisée par un abonnement existant.
          </p>
        )}
        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <button name="operation" value="save" className="border border-primary px-4 py-2 text-sm text-primary">
            Enregistrer le brouillon
          </button>
          <button name="operation" value="publish" formNoValidate
            disabled={!props.canPublish || !props.stripeConfigured || amountsChanged || identityChanged}
            className="bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-40">
            Publier le tarif mensuel
          </button>
          {props.published && (
            <button name="operation" value="disable" formNoValidate className="border border-border px-4 py-2 text-sm">
              Retirer la formule de la vente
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

// Ces clés préservent le choix pendant l'authentification. Les prix historiques
// ne sont plus une offre validée et ne doivent pas alimenter Stripe Checkout.
export const baseOffers = {
  amirnet: { title: "AMIRNET" },
  psychometriques: { title: "Psychométriques" },
  yaelnet: { title: "YAELNET" },
  langues: { title: "Préparation langues" },
  complet: { title: "Préparation complète" },
} as const;

// Les clés historiques restent valides, même si leur brouillon était annuel.
// Les suffixes identifient la seconde durée sans modifier les prix déjà liés.
export const selectableOffers = {
  ...baseOffers,
  "amirnet-month": { title: "AMIRNET · mensuel" },
  "amirnet-year": { title: "AMIRNET · annuel" },
  "psychometriques-month": { title: "Psychométriques · mensuel" },
  "psychometriques-year": { title: "Psychométriques · annuel" },
  "yaelnet-month": { title: "YAELNET · mensuel" },
  "yaelnet-year": { title: "YAELNET · annuel" },
  "langues-month": { title: "Préparation langues · mensuel" },
  "langues-year": { title: "Préparation langues · annuel" },
  "complet-month": { title: "Préparation complète · mensuel" },
  "complet-year": { title: "Préparation complète · annuel" },
  // La nouvelle période fixe est un achat unique ; les clés -year restent
  // acceptées uniquement pour interpréter les abonnements historiques.
  "amirnet-season": { title: "AMIRNET · septembre–juillet" },
  "psychometriques-season": { title: "Psychométriques · septembre–juillet" },
  "yaelnet-season": { title: "YAELNET · septembre–juillet" },
  "langues-season": { title: "Préparation langues · septembre–juillet" },
  "complet-season": { title: "Préparation complète · septembre–juillet" },
} as const;

export type BaseOfferKey = keyof typeof baseOffers;
export type SelectableOfferKey = keyof typeof selectableOffers;

export function parseBaseOffer(value: FormDataEntryValue | null): BaseOfferKey | null {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(baseOffers, value)
    ? value as BaseOfferKey
    : null;
}

export function offerKeyMatchesInterval(key: SelectableOfferKey, interval: "month" | "year") {
  return key.endsWith("-month") ? interval === "month" : key.endsWith("-year") ? interval === "year" : true;
}

export function offerKeyForInterval(base: BaseOfferKey, interval: "month" | "year", historicalInterval?: string) {
  return historicalInterval === interval || (!historicalInterval && interval === "month")
    ? base
    : (`${base}-${interval}` as SelectableOfferKey);
}

export function parseSelectableOffer(
  value: string | string[] | null | undefined,
): SelectableOfferKey | null {
  if (typeof value !== "string") return null;

  return Object.prototype.hasOwnProperty.call(selectableOffers, value)
    ? (value as SelectableOfferKey)
    : null;
}

export function getPostAuthDestination(
  value: string | string[] | null | undefined,
) {
  const offer = parseSelectableOffer(value);

  return offer
    ? `/account/abonnement?offer=${encodeURIComponent(offer)}`
    : "/account";
}

export function getAuthUrl(
  path: "/sign-in" | "/sign-up",
  value: string | string[] | null | undefined,
) {
  const offer = parseSelectableOffer(value);

  return offer ? `${path}?offer=${encodeURIComponent(offer)}` : path;
}

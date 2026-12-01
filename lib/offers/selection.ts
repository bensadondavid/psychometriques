// Ces clés préservent le choix pendant l'authentification. Les prix historiques
// ne sont plus une offre validée et ne doivent pas alimenter Stripe Checkout.
export const selectableOffers = {
  amirnet: { title: "AMIRNET" },
  psychometriques: { title: "Psychométriques" },
  yaelnet: { title: "YAELNET" },
  langues: { title: "Pack langues" },
  complet: { title: "Pack complet" },
} as const;

export type SelectableOfferKey = keyof typeof selectableOffers;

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
    : "/account/home";
}

export function getAuthUrl(
  path: "/sign-in" | "/sign-up",
  value: string | string[] | null | undefined,
) {
  const offer = parseSelectableOffer(value);

  return offer ? `${path}?offer=${encodeURIComponent(offer)}` : path;
}

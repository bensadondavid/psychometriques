import { parseSelectableOffer, type SelectableOfferKey } from "@/lib/offers/selection";

export type BillingCurrency = "EUR" | "ILS";
export type StripeOffer = {
  key: SelectableOfferKey;
  programSlugs: string[];
  prices: Record<BillingCurrency, string>;
};

const allowedPrograms = new Set(["psychometriques", "amirnet", "yaelnet"]);

/** Le catalogue approuvé est fourni par le serveur : le navigateur ne choisit jamais un prix Stripe ou des droits. */
export function readStripeCatalog(raw = process.env.STRIPE_OFFER_CATALOG_JSON): StripeOffer[] {
  if (!raw) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("STRIPE_OFFER_CATALOG_JSON invalide");
  }
  if (!Array.isArray(parsed)) throw new Error("Le catalogue Stripe doit être une liste");
  const offers: StripeOffer[] = [];
  const keys = new Set<string>();
  const prices = new Set<string>();
  for (const item of parsed) {
    if (!item || typeof item !== "object") throw new Error("Offre Stripe invalide");
    const value = item as Record<string, unknown>;
    const key = typeof value.key === "string" ? parseSelectableOffer(value.key) : null;
    const programSlugs = value.programSlugs;
    const candidate = value.prices as Record<string, unknown> | undefined;
    if (!key || keys.has(key) || !Array.isArray(programSlugs) || !programSlugs.length ||
        !programSlugs.every((slug) => typeof slug === "string" && allowedPrograms.has(slug)) ||
        new Set(programSlugs).size !== programSlugs.length ||
        !candidate || typeof candidate !== "object" ||
        ![candidate.EUR, candidate.ILS].every((id) => typeof id === "string" && /^price_[A-Za-z0-9]+$/.test(id)) ||
        prices.has(candidate.EUR as string) || prices.has(candidate.ILS as string) || candidate.EUR === candidate.ILS) {
      throw new Error("Catalogue Stripe incomplet ou incohérent");
    }
    keys.add(key);
    prices.add(candidate.EUR as string);
    prices.add(candidate.ILS as string);
    offers.push({ key, programSlugs, prices: { EUR: candidate.EUR as string, ILS: candidate.ILS as string } });
  }
  return offers;
}

export function findOfferByPrice(priceId: string, catalog: StripeOffer[]) {
  for (const offer of catalog) {
    if (offer.prices.EUR === priceId) return { offer, currency: "EUR" as const };
    if (offer.prices.ILS === priceId) return { offer, currency: "ILS" as const };
  }
  return null;
}

export function isStripeCheckoutReady() {
  try {
    return process.env.STRIPE_CHECKOUT_ENABLED === "true" &&
      Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_WEBHOOK_SECRET && process.env.STRIPE_CHECKOUT_BASE_URL) &&
      readStripeCatalog().length > 0;
  } catch {
    return false;
  }
}

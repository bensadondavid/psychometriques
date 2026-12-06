// Catalogue des offres actuellement vendables, lu depuis la base.
// Les prix historiques restent dans BillingPrice pour les renouvellements.
import { prisma } from "@/lib/database/prisma";
import type { SelectableOfferKey } from "@/lib/offers/selection";
import { toPublicOffer } from "./catalog-rules";

export type BillingCurrency = "EUR" | "ILS";
export type StripeOffer = {
  key: SelectableOfferKey;
  interval: "month" | "year";
  programSlugs: string[];
  prices: Record<BillingCurrency, string>;
};

/** Seules les offres publiées avec deux prix Stripe deviennent achetables. */
export async function readStripeCatalog(): Promise<StripeOffer[]> {
  // Les brouillons et offres retirées ne sont jamais proposés à Checkout.
  const offers = await prisma.billingOffer.findMany({
    where: {
      published: true,
      interval: "month",
      currentEurPrice: { not: null },
      currentIlsPrice: { not: null },
    },
    select: {
      key: true,
      interval: true,
      published: true,
      programSlugs: true,
      currentEurPrice: true,
      currentIlsPrice: true,
    },
    take: 20,
  });
  return offers.flatMap((offer) => {
    // Une seconde validation protège contre une ligne incomplète ou incohérente.
    const result = toPublicOffer(offer);
    return result ? [result] : [];
  });
}

/** Disponibilité technique ; la publication d'une offre est contrôlée séparément en base. */
export function isStripeCheckoutReady() {
  // Ce commutateur n'active aucune offre à lui seul : chaque offre doit aussi
  // être publiée dans la base.
  return (
    process.env.STRIPE_CHECKOUT_ENABLED === "true" &&
    Boolean(
      process.env.STRIPE_SECRET_KEY &&
      process.env.STRIPE_WEBHOOK_SECRET &&
      process.env.STRIPE_CHECKOUT_BASE_URL,
    )
  );
}

// Libellé de prix présenté à l'élève : il vient de Stripe et reste en cache
// cinq minutes. La route Checkout relit le prix avant chaque achat.
import { unstable_cache } from "next/cache";
import { getStripeClient } from "./stripe-client";
import type { BillingCurrency } from "./stripe-catalog";

/** Prix publics mis en cache cinq minutes ; Checkout vérifie toujours le prix réel avant de créer la session. */
export const getStripeDisplayPrice = unstable_cache(
  async (priceId: string, currency: BillingCurrency) => {
    // Si un prix a été désactivé directement chez Stripe, ne pas l'afficher.
    const price = await getStripeClient().prices.retrieve(priceId);
    if (
      !price.active ||
      price.currency.toUpperCase() !== currency ||
      price.type !== "recurring" ||
      !price.unit_amount
    )
      return null;
    const amount = new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency,
    }).format(price.unit_amount / 100);
    const period =
      price.recurring?.interval === "month"
        ? "mois"
        : price.recurring?.interval === "year"
          ? "an"
          : price.recurring?.interval;
    return { currency, label: `${amount} / ${period}` };
  },
  ["stripe-display-price"],
  { revalidate: 300 },
);

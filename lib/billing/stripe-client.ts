// Configuration Stripe utilisée uniquement côté serveur par Checkout,
// le portail, la publication des prix et le traitement des événements.
import Stripe from "stripe";

/** Client serveur unique ; aucune clé privée n'entre dans le bundle du navigateur. */
export function getStripeClient() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY absente");
  return new Stripe(key, { maxNetworkRetries: 2, timeout: 15_000 });
}

/** L'URL de retour est fixée par le déploiement, pas par l'en-tête Host de la requête. */
export function getStripeBaseUrl() {
  const raw = process.env.STRIPE_CHECKOUT_BASE_URL;
  if (!raw) throw new Error("STRIPE_CHECKOUT_BASE_URL absente");
  const url = new URL(raw);
  if (
    url.protocol !== "https:" &&
    !(process.env.NODE_ENV !== "production" && url.hostname === "localhost")
  ) {
    throw new Error("L'URL de retour Stripe doit utiliser HTTPS");
  }
  return url.origin;
}

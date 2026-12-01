import * as Sentry from "@sentry/nextjs";
import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/database/prisma";
import { getStripeBaseUrl, getStripeClient } from "@/lib/billing/stripe-client";
import { isStripeCheckoutReady, readStripeCatalog } from "@/lib/billing/stripe-catalog";

export const runtime = "nodejs";

const json = (message: string, status: number) => Response.json({ error: message }, {
  status, headers: { "Cache-Control": "no-store" },
});

/** Checkout n'accepte qu'une clé d'offre et une devise ; prix et programmes viennent du serveur. */
export async function POST(request: Request) {
  if (!isStripeCheckoutReady()) return json("Paiement indisponible.", 503);
  const baseUrl = getStripeBaseUrl();
  if (request.headers.get("origin") !== baseUrl) return json("Origine refusée.", 403);
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return json("Connexion requise.", 401);
  const user = await prisma.user.findUnique({
    where: { id: session.user.id }, select: { id: true, email: true, banned: true },
  });
  if (!user || user.banned) return json("Compte indisponible.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded") &&
      !request.headers.get("content-type")?.startsWith("multipart/form-data")) return json("Formulaire requis.", 415);
  const form = await request.formData();
  const key = form.get("offer");
  const currency = form.get("currency");
  const offer = readStripeCatalog().find((item) => item.key === key);
  if (!offer || (currency !== "EUR" && currency !== "ILS")) return json("Offre ou devise indisponible.", 400);
  const back = (reason: string) => Response.redirect(`${baseUrl}/account/abonnement?offer=${offer.key}&checkout=${reason}`, 303);

  const activeAccess = await prisma.programAccess.findFirst({
    where: { userId: user.id, program: { slug: { in: offer.programSlugs } }, revokedAt: null, endsAt: { gt: new Date() } },
    select: { id: true },
  });
  if (activeAccess) return back("deja-actif");

  try {
    const stripe = getStripeClient();
    const priceId = offer.prices[currency];
    const price = await stripe.prices.retrieve(priceId);
    if (!price.active || price.currency.toUpperCase() !== currency || price.type !== "recurring" || !price.unit_amount || price.unit_amount <= 0) {
      return back("erreur");
    }
    let customer = await prisma.stripeCustomer.findUnique({ where: { userId: user.id } });
    if (!customer) {
      const created = await stripe.customers.create({ email: user.email, metadata: { userId: user.id } }, {
        idempotencyKey: `customer:${user.id}`,
      });
      customer = await prisma.stripeCustomer.upsert({
        where: { userId: user.id }, create: { userId: user.id, stripeCustomerId: created.id }, update: {},
      });
    }
    // Un double clic ou une page rouverte ne doit pas créer plusieurs abonnements simultanés.
    const openSessions = await stripe.checkout.sessions.list({ customer: customer.stripeCustomerId, status: "open", limit: 10 });
    if (openSessions.has_more) return back("en-cours");
    const open = openSessions.data.find((item) => item.mode === "subscription");
    if (open) {
      if (open.metadata?.offerKey === offer.key && open.currency?.toUpperCase() === currency && open.url) {
        return Response.redirect(open.url, 303);
      }
      return back("en-cours");
    }
    const subscriptions = await stripe.subscriptions.list({ customer: customer.stripeCustomerId, status: "all", limit: 100 });
    if (subscriptions.has_more) return back("erreur");
    const catalog = readStripeCatalog();
    if (subscriptions.data.some((sub) => ["active", "trialing", "past_due", "unpaid"].includes(sub.status) &&
      sub.items.data.some((item) => {
        const matching = catalog.find((candidate) => candidate.prices.EUR === item.price.id || candidate.prices.ILS === item.price.id);
        return matching?.programSlugs.some((slug) => offer.programSlugs.includes(slug));
      }))) return back("deja-actif");
    const checkout = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: customer.stripeCustomerId,
      client_reference_id: user.id,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${baseUrl}/account/abonnement?offer=${offer.key}&checkout=retour`,
      cancel_url: `${baseUrl}/account/abonnement?offer=${offer.key}&checkout=annule`,
      metadata: { userId: user.id, offerKey: offer.key },
      subscription_data: { metadata: { userId: user.id, offerKey: offer.key } },
    }, { idempotencyKey: `checkout:${user.id}:${offer.key}:${currency}:${Math.floor(Date.now() / 300_000)}` });
    if (!checkout.url) throw new Error("Stripe Checkout n'a pas fourni d'URL");
    return Response.redirect(checkout.url, 303);
  } catch (error) {
    // Stripe et la base peuvent échouer après authentification ; aucune donnée de formulaire n'est jointe.
    Sentry.captureException(error);
    return back("erreur");
  }
}

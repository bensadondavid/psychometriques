// Entrée HTTP du paiement : valide l'élève et l'offre avant de demander à
// Stripe une session Checkout. Les droits sont accordés plus tard par webhook.
import * as Sentry from "@sentry/nextjs";
import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/database/prisma";
import { getStripeBaseUrl, getStripeClient } from "@/lib/billing/stripe-client";
import {
  isStripeCheckoutReady,
  readStripeCatalog,
} from "@/lib/billing/stripe-catalog";

export const runtime = "nodejs";

const json = (message: string, status: number) =>
  Response.json(
    { error: message },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    },
  );

/** Checkout n'accepte qu'une clé d'offre et une devise ; prix et programmes viennent du serveur. */
export async function POST(request: Request) {
  // 1. Refuser Checkout si la configuration, l'origine ou le compte ne convient pas.
  if (!isStripeCheckoutReady()) return json("Paiement indisponible.", 503);
  const baseUrl = getStripeBaseUrl();
  if (request.headers.get("origin") !== baseUrl)
    return json("Origine refusée.", 403);
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return json("Connexion requise.", 401);
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, email: true, banned: true },
  });
  if (!user || user.banned) return json("Compte indisponible.", 403);
  if (
    !request.headers
      .get("content-type")
      ?.startsWith("application/x-www-form-urlencoded") &&
    !request.headers.get("content-type")?.startsWith("multipart/form-data")
  )
    return json("Formulaire requis.", 415);
  const form = await request.formData();
  // 2. Le formulaire ne transmet qu'une clé d'offre et une devise.
  // Le prix réel et les droits viennent du catalogue côté serveur.
  const key = form.get("offer");
  const currency = form.get("currency");
  const offer = (await readStripeCatalog()).find((item) => item.key === key);
  if (!offer || (currency !== "EUR" && currency !== "ILS"))
    return json("Offre ou devise indisponible.", 400);
  const back = (reason: string) =>
    Response.redirect(
      `${baseUrl}/account/abonnement?offer=${offer.key}&checkout=${reason}`,
      303,
    );

  const activeAccess = await prisma.programAccess.findFirst({
    where: {
      userId: user.id,
      program: { slug: { in: offer.programSlugs } },
      revokedAt: null,
      endsAt: { gt: new Date() },
    },
    select: { id: true },
  });
  if (activeAccess) return back("deja-actif");
  const seasonalAccess = await prisma.seasonPurchase.findFirst({
    where: { userId: user.id, status: "PAID", seasonEndsAt: { gt: new Date() },
      programSlugs: { hasSome: offer.programSlugs } }, select: { id: true },
  });
  if (seasonalAccess) return back("deja-actif");

  try {
    // 3. Relire le prix chez Stripe pour ne pas faire payer un prix désactivé.
    const stripe = getStripeClient();
    const priceId = offer.prices[currency];
    const price = await stripe.prices.retrieve(priceId);
    if (
      !price.active ||
      price.currency.toUpperCase() !== currency ||
      price.type !== "recurring" ||
      price.recurring?.interval !== offer.interval ||
      !price.unit_amount ||
      price.unit_amount <= 0
    ) {
      return back("erreur");
    }
    let customer = await prisma.stripeCustomer.findUnique({
      where: { userId: user.id },
    });
    if (!customer) {
      // La clé d'idempotence évite deux clients Stripe pour un même élève.
      const created = await stripe.customers.create(
        { email: user.email, metadata: { userId: user.id } },
        {
          idempotencyKey: `customer:${user.id}`,
        },
      );
      customer = await prisma.stripeCustomer.upsert({
        where: { userId: user.id },
        create: { userId: user.id, stripeCustomerId: created.id },
        update: {},
      });
    }
    // 4. Un double clic ou une page rouverte ne crée pas plusieurs abonnements.
    const openSessions = await stripe.checkout.sessions.list({
      customer: customer.stripeCustomerId,
      status: "open",
      limit: 10,
    });
    if (openSessions.has_more) return back("en-cours");
    const open = openSessions.data.find((item) => item.mode === "subscription");
    if (open) {
      if (
        open.metadata?.offerKey === offer.key &&
        open.metadata?.priceId === priceId &&
        open.currency?.toUpperCase() === currency &&
        open.url
      ) {
        return Response.redirect(open.url, 303);
      }
      return back("en-cours");
    }
    // 5. Refuser un nouvel achat si un abonnement déjà actif couvre le programme.
    // Les prix historiques sont nécessaires après une modification des tarifs.
    const subscriptions = await stripe.subscriptions.list({
      customer: customer.stripeCustomerId,
      status: "all",
      limit: 100,
    });
    if (subscriptions.has_more) return back("erreur");
    const historicalPrices = await prisma.billingPrice.findMany({
      where: {
        stripePriceId: {
          in: subscriptions.data.flatMap((sub) =>
            sub.items.data.map((item) => item.price.id),
          ),
        },
      },
      select: { stripePriceId: true, programSlugs: true },
    });
    if (
      subscriptions.data.some(
        (sub) =>
          ["active", "trialing", "past_due", "unpaid"].includes(sub.status) &&
          sub.items.data.some((item) => {
            const matching = historicalPrices.find(
              (candidate) => candidate.stripePriceId === item.price.id,
            );
            return matching?.programSlugs.some((slug) =>
              offer.programSlugs.includes(slug),
            );
          }),
      )
    )
      return back("deja-actif");
    // 6. Une publication concurrente peut remplacer le prix pendant ces appels.
    const latest = await prisma.billingOffer.findUnique({
      where: { key: offer.key },
      select: { published: true, currentEurPrice: true, currentIlsPrice: true },
    });
    if (
      !latest?.published ||
      (currency === "EUR" ? latest.currentEurPrice : latest.currentIlsPrice) !==
        priceId
    )
      return back("erreur");
    // 7. Créer la session Stripe ; le retour navigateur ne donne aucun droit.
    const checkout = await stripe.checkout.sessions.create(
      {
        mode: "subscription",
        customer: customer.stripeCustomerId,
        client_reference_id: user.id,
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: `${baseUrl}/account/abonnement?offer=${offer.key}&checkout=retour`,
        cancel_url: `${baseUrl}/account/abonnement?offer=${offer.key}&checkout=annule`,
        metadata: { userId: user.id, offerKey: offer.key, priceId },
        subscription_data: {
          metadata: { userId: user.id, offerKey: offer.key },
        },
      },
      {
        idempotencyKey: `checkout:${user.id}:${offer.key}:${currency}:${priceId}:${Math.floor(Date.now() / 300_000)}`,
      },
    );
    if (!checkout.url) throw new Error("Stripe Checkout n'a pas fourni d'URL");
    return Response.redirect(checkout.url, 303);
  } catch (error) {
    // Stripe et la base peuvent échouer après authentification ; aucune donnée de formulaire n'est jointe.
    Sentry.captureException(error);
    // Managed Payments exige un code fiscal sur le produit. Montrer un état
    // exploitable sans exposer le message brut du fournisseur au navigateur.
    return back(error instanceof Error && error.message.includes("product tax code is missing")
      ? "configuration-fiscale" : "erreur");
  }
}

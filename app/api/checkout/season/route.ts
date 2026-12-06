// Achat unique d'une période septembre-juillet. Le prix et la fin d'accès
// sont figés avant Stripe ; seul le webhook pourra confirmer le droit.
import { randomUUID } from "node:crypto";
import * as Sentry from "@sentry/nextjs";

import { auth } from "@/lib/auth/auth";
import { readSeasonCatalog } from "@/lib/billing/season-catalog";
import { seasonPrice } from "@/lib/billing/season";
import { getStripeBaseUrl, getStripeClient } from "@/lib/billing/stripe-client";
import { isStripeCheckoutReady } from "@/lib/billing/stripe-catalog";
import { prisma } from "@/lib/database/prisma";

export const runtime = "nodejs";
const json = (message: string, status: number) =>
  Response.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (!isStripeCheckoutReady()) return json("Paiement indisponible.", 503);
  const baseUrl = getStripeBaseUrl();
  if (request.headers.get("origin") !== baseUrl) return json("Origine refusée.", 403);
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return json("Connexion requise.", 401);
  const user = await prisma.user.findUnique({ where: { id: session.user.id },
    select: { id: true, email: true, banned: true } });
  if (!user || user.banned) return json("Compte indisponible.", 403);
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.startsWith("application/x-www-form-urlencoded") &&
      !contentType.startsWith("multipart/form-data")) return json("Formulaire requis.", 415);
  const form = await request.formData();
  const key = form.get("offer");
  const currency = form.get("currency");
  if (typeof key !== "string" || (currency !== "EUR" && currency !== "ILS"))
    return json("Offre ou devise indisponible.", 400);
  const offer = (await readSeasonCatalog()).find((item) => item.key === key);
  const now = new Date();
  const quoted = offer ? seasonPrice(offer.monthlyMinor[currency], now) : null;
  if (!offer || !quoted) return json("Période indisponible à cette date.", 400);
  const back = (reason: string) => Response.redirect(
    `${baseUrl}/account/abonnement?offer=${encodeURIComponent(offer.key)}&checkout=${reason}`, 303);

  // Le paiement saisonnier ne doit pas être racheté pendant un droit payant.
  const [subscriptionAccess, seasonAccess] = await Promise.all([
    prisma.programAccess.findFirst({ where: { userId: user.id, revokedAt: null,
      endsAt: { gt: now }, program: { slug: { in: offer.programSlugs } } }, select: { id: true } }),
    prisma.seasonPurchase.findFirst({ where: { userId: user.id, status: "PAID",
      seasonEndsAt: { gt: now }, programSlugs: { hasSome: offer.programSlugs } }, select: { id: true } }),
  ]);
  if (subscriptionAccess || seasonAccess) return back("deja-actif");

  try {
    const stripe = getStripeClient();
    let customer = await prisma.stripeCustomer.findUnique({ where: { userId: user.id } });
    if (!customer) {
      const created = await stripe.customers.create(
        { email: user.email, metadata: { userId: user.id } },
        { idempotencyKey: `customer:${user.id}` },
      );
      customer = await prisma.stripeCustomer.upsert({
        where: { userId: user.id },
        create: { userId: user.id, stripeCustomerId: created.id }, update: {},
      });
    }
    const pending = await prisma.seasonPurchase.findFirst({
      where: { userId: user.id, offerKey: offer.key, currency, status: "PENDING",
        amountMinor: quoted.amountMinor, seasonEndsAt: quoted.endsAt,
        stripeSessionId: { not: null }, createdAt: { gt: new Date(now.getTime() - 30 * 60_000) } },
      orderBy: { createdAt: "desc" }, select: { stripeSessionId: true },
    });
    if (pending?.stripeSessionId) {
      const prior = await stripe.checkout.sessions.retrieve(pending.stripeSessionId);
      if (prior.status === "open" && prior.url) return Response.redirect(prior.url, 303);
    }

    const id = randomUUID();
    await prisma.seasonPurchase.create({ data: {
      id, userId: user.id, stripeCustomerId: customer.stripeCustomerId,
      offerKey: offer.key, programSlugs: offer.programSlugs, currency,
      amountMinor: quoted.amountMinor, seasonStartsAt: quoted.startsAt,
      seasonEndsAt: quoted.endsAt,
    } });
    const checkout = await stripe.checkout.sessions.create({
      mode: "payment", customer: customer.stripeCustomerId,
      client_reference_id: user.id,
      line_items: [{ price_data: { currency: currency.toLowerCase(),
        unit_amount: quoted.amountMinor, product: offer.stripeProductId }, quantity: 1 }],
      success_url: `${baseUrl}/account/abonnement?offer=${offer.key}&checkout=retour`,
      cancel_url: `${baseUrl}/account/abonnement?offer=${offer.key}&checkout=annule`,
      metadata: { purchaseId: id },
    }, { idempotencyKey: `season:${id}` });
    if (!checkout.url) throw new Error("Session Stripe saison sans URL");
    await prisma.seasonPurchase.update({ where: { id }, data: { stripeSessionId: checkout.id } });
    return Response.redirect(checkout.url, 303);
  } catch (error) {
    // L'erreur est captée une fois ; ni montant, formulaire, ni identité ne sont joints.
    Sentry.captureException(error);
    return back(error instanceof Error && error.message.includes("product tax code is missing")
      ? "configuration-fiscale" : "erreur");
  }
}

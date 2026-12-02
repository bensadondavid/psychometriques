// Point d'entrée HTTP de Stripe : vérifie la signature, puis délègue les règles métier
// à lib/billing/stripe-webhook.ts. Cette route ne décide jamais seule des droits.
import * as Sentry from "@sentry/nextjs";
import { getStripeClient } from "@/lib/billing/stripe-client";
import {
  applyStripeEvent,
  prepareStripeEvent,
  recordStripeEventFailure,
} from "@/lib/billing/stripe-webhook";
import { prisma } from "@/lib/database/prisma";

export const runtime = "nodejs";
const MAX_EVENT_BYTES = 1_000_000;

/** La signature porte sur le corps brut ; aucun cookie ni retour Checkout ne peut attribuer un accès. */
export async function POST(request: Request) {
  // 1. Refuser une requête impossible à authentifier ou trop volumineuse.
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");
  if (!secret || !process.env.STRIPE_SECRET_KEY)
    return new Response("Webhook non configuré", { status: 503 });
  if (!signature) return new Response("Signature absente", { status: 400 });
  if (Number(request.headers.get("content-length") ?? 0) > MAX_EVENT_BYTES)
    return new Response("Événement trop volumineux", { status: 413 });
  // 2. Lire les octets exacts envoyés par Stripe. Parser le JSON ici modifierait
  // potentiellement le corps. La limite vaut même sans Content-Length.
  const reader = request.body?.getReader();
  if (!reader) return new Response("Corps absent", { status: 400 });
  const chunks: Buffer[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_EVENT_BYTES) {
      await reader.cancel();
      return new Response("Événement trop volumineux", { status: 413 });
    }
    chunks.push(Buffer.from(value));
  }
  const raw = Buffer.concat(chunks);
  const stripe = getStripeClient();
  let event;

  // 3. Accepter uniquement un événement signé avec notre secret webhook.
  try {
    event = stripe.webhooks.constructEvent(raw, signature, secret);
  } catch {
    return new Response("Signature invalide", { status: 400 });
  }
  try {
    // 4. Éviter un retraitement inutile, puis préparer et appliquer l'événement.
    // Le service revérifie l'idempotence dans sa transaction SQL.
    const previous = await prisma.stripeWebhookEvent.findUnique({
      where: { id: event.id },
      select: { status: true },
    });
    if (previous?.status === "PROCESSED")
      return new Response("ok", { status: 200 });
    const prepared = await prepareStripeEvent(event, stripe);
    await applyStripeEvent(event, prepared);
    return new Response("ok", { status: 200 });
  } catch (error) {
    // 5. Répondre 500 pour que Stripe réessaie. Aucun corps de requête ni donnée
    // d'élève n'est ajouté à l'erreur envoyée à Sentry.
    Sentry.captureException(error);
    await recordStripeEventFailure(event);
    return new Response("Traitement différé", { status: 500 });
  }
}

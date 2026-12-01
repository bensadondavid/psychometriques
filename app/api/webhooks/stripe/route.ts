import * as Sentry from "@sentry/nextjs";
import { getStripeClient } from "@/lib/billing/stripe-client";
import { applyStripeEvent, prepareStripeEvent, recordStripeEventFailure } from "@/lib/billing/stripe-webhook";
import { prisma } from "@/lib/database/prisma";

export const runtime = "nodejs";
const MAX_EVENT_BYTES = 1_000_000;

/** La signature porte sur le corps brut ; aucun cookie ni retour Checkout ne peut attribuer un accès. */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");
  if (!secret || !process.env.STRIPE_SECRET_KEY) return new Response("Webhook non configuré", { status: 503 });
  if (!signature) return new Response("Signature absente", { status: 400 });
  if (Number(request.headers.get("content-length") ?? 0) > MAX_EVENT_BYTES) return new Response("Événement trop volumineux", { status: 413 });
  // La limite est appliquée pendant la lecture, même sans en-tête Content-Length.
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
  try {
    event = stripe.webhooks.constructEvent(raw, signature, secret);
  } catch {
    return new Response("Signature invalide", { status: 400 });
  }
  try {
    // Évite des appels Stripe coûteux pour un événement déjà traité ; la transaction revérifie après verrouillage.
    const previous = await prisma.stripeWebhookEvent.findUnique({ where: { id: event.id }, select: { status: true } });
    if (previous?.status === "PROCESSED") return new Response("ok", { status: 200 });
    const prepared = await prepareStripeEvent(event, stripe);
    await applyStripeEvent(event, prepared);
    return new Response("ok", { status: 200 });
  } catch (error) {
    // Stripe renverra l'événement ; Sentry retire les données de l'exception avant transmission.
    Sentry.captureException(error);
    await recordStripeEventFailure(event);
    return new Response("Traitement différé", { status: 500 });
  }
}

// Ouvre le portail Stripe pour le propriétaire du compte actuellement connecté.
// Aucun identifiant client fourni par le navigateur n'est accepté.
import * as Sentry from "@sentry/nextjs";
import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/database/prisma";
import { getStripeBaseUrl, getStripeClient } from "@/lib/billing/stripe-client";

export const runtime = "nodejs";

/** Le portail Stripe permet au propriétaire du compte de gérer annulation et moyen de paiement. */
export async function POST(request: Request) {
  // Le retour doit aller vers notre origine configurée, jamais vers un Host reçu.
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_CHECKOUT_BASE_URL)
    return new Response("Portail indisponible", { status: 503 });
  const baseUrl = getStripeBaseUrl();
  if (request.headers.get("origin") !== baseUrl)
    return new Response("Origine refusée", { status: 403 });
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return new Response("Connexion requise", { status: 401 });
  const customer = await prisma.stripeCustomer.findUnique({
    where: { userId: session.user.id },
  });
  if (!customer)
    return new Response("Aucun abonnement Stripe", { status: 404 });
  try {
    // La session du portail est créée pour le client Stripe trouvé en base.
    const portal = await getStripeClient().billingPortal.sessions.create({
      customer: customer.stripeCustomerId,
      return_url: `${baseUrl}/account/abonnement`,
    });
    return Response.redirect(portal.url, 303);
  } catch (error) {
    // Une erreur récupérée reste visible dans Sentry sans exposer le client.
    Sentry.captureException(error);
    return new Response("Portail indisponible", { status: 502 });
  }
}

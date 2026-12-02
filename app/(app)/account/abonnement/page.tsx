// Résumé de l'offre choisie après connexion. Les montants viennent de Stripe,
// tandis que le formulaire ne transmet qu'une devise à la route Checkout.
import * as Sentry from "@sentry/nextjs";
import { Check, CreditCard } from "lucide-react";
import Link from "next/link";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import {
  isStripeCheckoutReady,
  readStripeCatalog,
} from "@/lib/billing/stripe-catalog";
import { getStripeDisplayPrice } from "@/lib/billing/stripe-prices";
import { prisma } from "@/lib/database/prisma";
import { parseSelectableOffer, selectableOffers } from "@/lib/offers/selection";

type SubscriptionPageProps = {
  searchParams: Promise<{ offer?: string | string[]; checkout?: string }>;
};

export default async function SubscriptionPage({
  searchParams,
}: SubscriptionPageProps) {
  const params = await searchParams;
  const offerKey = parseSelectableOffer(params.offer);
  const ready = isStripeCheckoutReady();
  const configuredOffer = ready
    ? (await readStripeCatalog()).find((item) => item.key === offerKey)
    : null;
  const sessionPromise = getCurrentSession();
  // Les montants affichés proviennent de Stripe et sont vérifiés à nouveau
  // lors de la création de Checkout. Les deux lectures peuvent être parallèles.
  const pricesPromise = configuredOffer
    ? Promise.all(
        ["EUR", "ILS"].map(async (currency) => {
          try {
            const id = configuredOffer.prices[currency as "EUR" | "ILS"];
            return await getStripeDisplayPrice(id, currency as "EUR" | "ILS");
          } catch (error) {
            // Un échec de lecture masque le bouton de paiement et doit être
            // visible dans Sentry pour éviter une panne silencieuse.
            Sentry.captureException(error);
            return null;
          }
        }),
      )
    : Promise.resolve([]);
  const session = await sessionPromise;
  const [customer, activeAccess, prices] = await Promise.all([
    session
      ? prisma.stripeCustomer.findUnique({
          where: { userId: session.user.id },
          select: { stripeCustomerId: true },
        })
      : null,
    session && configuredOffer
      ? prisma.programAccess.findFirst({
          where: {
            userId: session.user.id,
            program: { slug: { in: configuredOffer.programSlugs } },
            revokedAt: null,
            endsAt: { gt: new Date() },
          },
          select: { id: true },
        })
      : null,
    pricesPromise,
  ]);

  if (!offerKey) {
    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b7a48]">
          Abonnement
        </p>
        <h1 className="mt-3 font-serif text-4xl text-primary sm:text-5xl">
          Choisissez votre préparation
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
          Aucun pack n’a encore été sélectionné. Consultez les formules pour
          poursuivre votre inscription.
        </p>
        <Link
          href="/tarifs"
          className="mt-8 inline-flex h-11 items-center justify-center bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Voir les packs
        </Link>
        {customer && (
          <form action="/api/billing/portal" method="post" className="mt-5">
            <button className="text-sm text-primary underline">
              Gérer mon abonnement sur Stripe
            </button>
          </form>
        )}
      </main>
    );
  }

  const offer = selectableOffers[offerKey];

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b7a48]">
          Votre choix
        </p>
        <h1 className="mt-3 font-serif text-4xl text-primary sm:text-5xl">
          Votre pack a bien été conservé.
        </h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          {configuredOffer && prices.every(Boolean)
            ? "Choisissez la devise du paiement. Le montant exact sera confirmé sur Stripe Checkout."
            : "Vous pourrez poursuivre vers le paiement depuis cette page lorsque celui-ci sera activé."}
        </p>
      </header>

      <section className="mt-9 border border-border bg-card p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#9b7a48]">
              Pack sélectionné
            </p>
            <h2 className="mt-2 font-serif text-3xl text-primary">
              {offer.title}
            </h2>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="size-4 text-primary" aria-hidden="true" />{" "}
              Abonnement gérable depuis votre compte
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            {prices.every(Boolean) && prices.length === 2
              ? prices.map((price) => price?.label).join(" · ")
              : "Prix EUR et ILS à définir"}
          </p>
        </div>
        <div className="mt-8 flex items-center gap-3 border-t border-border pt-6 text-sm text-muted-foreground">
          <CreditCard className="size-5 text-primary" aria-hidden="true" />
          {configuredOffer && prices.every(Boolean)
            ? "Paiement sécurisé par Stripe Checkout."
            : "Le paiement n’est pas encore activé."}
        </div>
        {activeAccess && (
          <p className="mt-4 text-sm text-primary">
            Un accès actif existe déjà pour cette préparation.
          </p>
        )}
        {params.checkout === "retour" && !activeAccess && (
          <p className="mt-4 text-sm text-muted-foreground">
            Retour de Stripe reçu. Votre accès sera mis à jour après
            confirmation du paiement par Stripe.
          </p>
        )}
        {params.checkout === "annule" && (
          <p className="mt-4 text-sm text-muted-foreground">
            Le paiement a été interrompu. Aucun nouvel accès n’a été accordé.
          </p>
        )}
        {params.checkout === "deja-actif" && !activeAccess && (
          <p className="mt-4 text-sm text-muted-foreground">
            Un abonnement Stripe existe déjà pour cette préparation. Consultez
            le portail pour le gérer.
          </p>
        )}
        {params.checkout === "en-cours" && (
          <p className="mt-4 text-sm text-muted-foreground">
            Un paiement est déjà en cours. Terminez-le ou attendez son
            expiration avant de recommencer.
          </p>
        )}
        {params.checkout === "erreur" && (
          <p className="mt-4 text-sm text-muted-foreground">
            Le paiement n’a pas pu démarrer. Réessayez plus tard.
          </p>
        )}
        {!activeAccess &&
          configuredOffer &&
          prices.length === 2 &&
          prices.every(Boolean) && (
            <div className="mt-5 flex flex-wrap gap-3">
              {prices.map(
                (price) =>
                  price && (
                    <form
                      key={price.currency}
                      action="/api/checkout/stripe"
                      method="post"
                    >
                      <input type="hidden" name="offer" value={offerKey} />
                      <button
                        name="currency"
                        value={price.currency}
                        className="border border-primary bg-primary px-4 py-2 text-sm text-primary-foreground"
                      >
                        Payer {price.label}
                      </button>
                    </form>
                  ),
              )}
            </div>
          )}
        {customer && (
          <form action="/api/billing/portal" method="post" className="mt-5">
            <button className="text-sm text-primary underline">
              Gérer mon abonnement sur Stripe
            </button>
          </form>
        )}
      </section>
    </main>
  );
}

// Résumé de l'offre choisie après connexion. Les montants viennent de Stripe,
// tandis que le formulaire ne transmet qu'une devise à la route Checkout.
import * as Sentry from "@sentry/nextjs";
import { Check, CreditCard } from "lucide-react";
import Link from "next/link";

import { OfferCard } from "@/components/billing/offer-card";
import { getCurrentSession } from "@/lib/auth/get-current-session";
import { getPublishedOfferCards } from "@/lib/billing/published-offers";
import {
  isStripeCheckoutReady,
  readStripeCatalog,
} from "@/lib/billing/stripe-catalog";
import { getStripeDisplayPrice } from "@/lib/billing/stripe-prices";
import { readSeasonCatalog } from "@/lib/billing/season-catalog";
import { seasonPrice } from "@/lib/billing/season";
import { prisma } from "@/lib/database/prisma";
import { isActiveTrial } from "@/lib/billing/program-trial";
import { parseSelectableOffer, selectableOffers } from "@/lib/offers/selection";
import { startProgramTrial } from "./actions";

type SubscriptionPageProps = {
  searchParams: Promise<{ offer?: string | string[]; checkout?: string; trial?: string; acces?: string }>;
};

export default async function SubscriptionPage({
  searchParams,
}: SubscriptionPageProps) {
  const params = await searchParams;
  const offerKey = parseSelectableOffer(params.offer);
  const ready = isStripeCheckoutReady();
  // L'essai n'a besoin que d'une offre publiée, même si Checkout est désactivé.
  const [monthlyCatalog, seasonCatalog] = offerKey
    ? await Promise.all([readStripeCatalog(), readSeasonCatalog()]) : [[], []];
  const monthlyOffer = monthlyCatalog.find((item) => item.key === offerKey);
  const seasonCandidate = seasonCatalog.find((item) => item.key === offerKey);
  const now = new Date();
  const seasonEur = seasonCandidate ? seasonPrice(seasonCandidate.monthlyMinor.EUR, now) : null;
  const seasonIls = seasonCandidate ? seasonPrice(seasonCandidate.monthlyMinor.ILS, now) : null;
  const seasonOffer = seasonEur && seasonIls ? seasonCandidate : null;
  const publishedOffer = monthlyOffer ?? seasonOffer;
  const configuredOffer = ready ? publishedOffer : null;
  const cardsPromise = offerKey ? Promise.resolve([]) : getPublishedOfferCards(now);
  const sessionPromise = getCurrentSession();
  // Les montants affichés proviennent de Stripe et sont vérifiés à nouveau
  // lors de la création de Checkout. Les deux lectures peuvent être parallèles.
  const pricesPromise = ready && monthlyOffer
    ? Promise.all(
        ["EUR", "ILS"].map(async (currency) => {
          try {
            const id = monthlyOffer.prices[currency as "EUR" | "ILS"];
            return await getStripeDisplayPrice(id, currency as "EUR" | "ILS");
          } catch (error) {
            // Un échec de lecture masque le bouton de paiement et doit être
            // visible dans Sentry pour éviter une panne silencieuse.
            Sentry.captureException(error);
            return null;
          }
        }),
      )
    : Promise.resolve(ready && seasonOffer && seasonEur && seasonIls
        ? ([{ currency: "EUR" as const, label: `${new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(seasonEur.amountMinor / 100)} jusqu’au 31 juillet` },
            { currency: "ILS" as const, label: `${new Intl.NumberFormat("fr-FR", { style: "currency", currency: "ILS" }).format(seasonIls.amountMinor / 100)} jusqu’au 31 juillet` }])
        : []);
  const session = await sessionPromise;
  const [customer, activeSubscription, activeSeason, trial, prices] = await Promise.all([
    session
      ? prisma.stripeCustomer.findUnique({
          where: { userId: session.user.id },
          select: { stripeCustomerId: true },
        })
      : null,
    session && publishedOffer
      ? prisma.programAccess.findFirst({
          where: {
            userId: session.user.id,
            program: { slug: { in: publishedOffer.programSlugs } },
            revokedAt: null,
            endsAt: { gt: new Date() },
          },
          select: { id: true },
        })
      : null,
    session && publishedOffer ? prisma.seasonPurchase.findFirst({
      where: { userId: session.user.id, status: "PAID", seasonEndsAt: { gt: now },
        programSlugs: { hasSome: publishedOffer.programSlugs } }, select: { id: true } }) : null,
    session ? prisma.programTrial.findUnique({ where: { userId: session.user.id },
      select: { startedAt: true, endsAt: true, revokedAt: true, offerKey: true } }) : null,
    pricesPromise,
  ]);
  const activeAccess = activeSubscription || activeSeason;
  const trialActive = isActiveTrial(trial, new Date());

  if (!offerKey) {
    const cards = await cardsPromise;
    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b7a48]">
          Offres et accès
        </p>
        <h1 className="mt-3 font-serif text-4xl text-primary sm:text-5xl">
          Choisissez votre préparation
        </h1>
        {params.acces === "necessaire" && (
          <p role="status" className="mt-6 border border-primary/30 bg-primary/5 p-4 text-sm">
            Votre essai est terminé ou vous n’avez pas encore d’accès actif. Votre compte et votre résultat de découverte restent accessibles ; choisissez une formule pour ouvrir l’espace de préparation.
          </p>
        )}
        <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
          {cards.length
            ? "Choisissez une préparation mensuelle ou jusqu’au 31 juillet. L’essai gratuit de 72 heures, sans carte, peut être commencé depuis le détail d’une formule si vous y êtes éligible."
            : "Aucune formule n’est publiée pour le moment. Vos résultats restent disponibles dans votre compte."}
        </p>
        {cards.length > 0 && <div className="mt-8 grid gap-4 md:grid-cols-2">
          {cards.map((card) => <OfferCard key={card.key} monthly={card.monthly} season={card.season} context="account" />)}
        </div>}
        {customer && (
          <form action="/api/billing/portal" method="post" className="mt-5">
            <button className="text-sm text-primary underline">
              Gérer mon abonnement sur Stripe
            </button>
          </form>
        )}
        {trialActive && (
          <p className="mt-5 text-sm text-primary">
            Essai gratuit actif jusqu’au {new Intl.DateTimeFormat("fr-FR", {
              dateStyle: "long", timeStyle: "short", timeZone: "Asia/Jerusalem",
            }).format(trial!.endsAt)} (heure d’Israël). <Link href="/account/programmes" className="underline">Ouvrir mes programmes</Link>
          </p>
        )}
      </main>
    );
  }

  const offer = selectableOffers[offerKey];

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/account/abonnement" className="text-sm text-primary underline underline-offset-4">Voir toutes les formules</Link>
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b7a48]">
          Votre choix
        </p>
        <h1 className="mt-3 font-serif text-4xl text-primary sm:text-5xl">
          Votre formule
        </h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          {trialActive
            ? "Votre essai est en cours. Vous pouvez souscrire quand vous le souhaitez."
            : configuredOffer && prices.every(Boolean)
            ? "Choisissez la devise du paiement. Le montant exact sera confirmé sur Stripe Checkout."
            : publishedOffer
              ? "Vous pouvez commencer l’essai sans carte. Le paiement sera proposé quand Checkout sera activé."
              : "Cette formule n’est pas publiée. Consultez les offres disponibles dans votre compte."}
        </p>
      </header>

      <section className="mt-9 border border-border bg-card p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#9b7a48]">
              Formule sélectionnée
            </p>
            <h2 className="mt-2 font-serif text-3xl text-primary">
              {offer.title}
            </h2>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="size-4 text-primary" aria-hidden="true" />{" "}
              {seasonOffer ? "Paiement unique, sans renouvellement automatique" : "Abonnement gérable depuis votre compte"}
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
            Un accès actif existe déjà pour cette préparation. <Link href="/account/programmes" className="underline">Ouvrir mes programmes</Link>
          </p>
        )}
        {trialActive && (
          <p className="mt-4 text-sm text-primary">
            Essai gratuit pour {selectableOffers[trial!.offerKey as keyof typeof selectableOffers]?.title ?? "votre préparation"} actif jusqu’au {new Intl.DateTimeFormat("fr-FR", {
              dateStyle: "long", timeStyle: "short", timeZone: "Asia/Jerusalem",
            }).format(trial!.endsAt)} (heure d’Israël). <Link href="/account/programmes" className="underline">Ouvrir mes programmes</Link>
          </p>
        )}
        {trial && !trialActive && (
          <p className="mt-4 text-sm text-muted-foreground">Votre essai gratuit est terminé ou a été désactivé. Il ne se renouvelle pas automatiquement.</p>
        )}
        {params.trial === "commence" && trialActive && (
          <p className="mt-4 text-sm text-primary">Votre essai de 3 jours a commencé, sans carte bancaire.</p>
        )}
        {params.trial === "deja-utilise" && (
          <p className="mt-4 text-sm text-muted-foreground">Un essai a déjà été utilisé ou un accès payant existe pour ce compte.</p>
        )}
        {params.trial === "email" && (
          <p className="mt-4 text-sm text-muted-foreground">Vérifiez votre adresse e-mail pour démarrer l’essai.</p>
        )}
        {params.trial === "compte" && (
          <p className="mt-4 text-sm text-muted-foreground">Ce compte ne peut pas démarrer l’essai. Contactez l’assistance si nécessaire.</p>
        )}
        {(params.trial === "indisponible" || params.trial === "erreur") && (
          <p className="mt-4 text-sm text-muted-foreground">L’essai n’a pas pu démarrer pour cette formule. Réessayez plus tard.</p>
        )}
        {!trial && !activeAccess && publishedOffer && session && (
          <form action={startProgramTrial} className="mt-6">
            <input type="hidden" name="offer" value={offerKey} />
            <button className="border border-primary bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
              Commencer 3 jours gratuits
            </button>
            <p className="mt-2 text-xs text-muted-foreground">Sans carte bancaire. Aucun prélèvement automatique. Un seul essai par compte.</p>
          </form>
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
            Un accès payant existe déjà pour cette préparation.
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
        {params.checkout === "configuration-fiscale" && (
          <p className="mt-4 text-sm text-muted-foreground">
            Le paiement est momentanément indisponible : la configuration fiscale du produit Stripe doit être complétée.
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
                      action={seasonOffer ? "/api/checkout/season" : "/api/checkout/stripe"}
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

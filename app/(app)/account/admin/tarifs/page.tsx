// Le tarif mensuel publié sert de base au paiement unique de la saison.
// Les anciens prix annuels restent lisibles pour l'historique des paiements.
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { prisma } from "@/lib/database/prisma";
import { baseOffers, offerKeyForInterval, type BaseOfferKey } from "@/lib/offers/selection";
import { PackPriceForm } from "./pack-price-form";

export const metadata: Metadata = { title: "Tarifs | Administration" };
const messages: Record<string, string> = {
  enregistre: "Brouillon mensuel enregistré.",
  publie: "Tarif mensuel publié. La période septembre–juillet est calculée depuis ce tarif.",
  desactive: "La formule a été retirée des nouveaux achats.",
  invalide: "Vérifiez le titre, les programmes et les montants mensuels.",
  configuration: "Enregistrez le brouillon et configurez Stripe avant publication.",
  erreur: "La modification a échoué. L'erreur a été signalée ; vérifiez Stripe avant de réessayer.",
};

export default async function AdminTarifsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const session = await getCurrentSession();
  if (!session || !(await isActiveAdmin(session.user.id))) redirect("/account/home");
  // La clé historique du pack peut avoir été utilisée par l'ancien annuel.
  const [offers, params] = await Promise.all([
    prisma.billingOffer.findMany({ take: 20 }),
    searchParams,
  ]);
  const byKey = new Map(offers.map((offer) => [offer.key, offer]));
  const used = await prisma.stripeSubscription.groupBy({
    by: ["offerKey"], where: { offerKey: { in: offers.map((offer) => offer.key) } },
  });
  const usedKeys = new Set(used.map((item) => item.offerKey));
  const currentPriceIds = offers.flatMap((offer) =>
    [offer.currentEurPrice, offer.currentIlsPrice].filter((id): id is string => !!id),
  );
  const currentPrices = currentPriceIds.length
    ? await prisma.billingPrice.findMany({
        where: { stripePriceId: { in: currentPriceIds } },
        select: { stripePriceId: true, amountMinor: true },
        take: 40,
      })
    : [];
  const currentAmountById = new Map(currentPrices.map((price) => [price.stripePriceId, price.amountMinor]));

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Administration</p>
      <h1 className="mt-2 font-serif text-4xl text-primary">Tarifs</h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
        Saisissez le prix mensuel en EUR et en ILS. La période du 1er septembre au 31 juillet
        est payée une seule fois : 11 mois d’accès coûtent 10 mensualités, avec un prorata
        selon les jours restants si l’élève rejoint la période en cours. Aucun achat saisonnier
        n’est proposé en août. Les anciens abonnements annuels gardent leurs prix historiques.
      </p>
      {params.status && messages[params.status] && (
        <p role="status" className="mt-5 border border-border bg-card p-3 text-sm">
          {messages[params.status]}
        </p>
      )}
      <div className="mt-8 grid gap-6">
        {(Object.entries(baseOffers) as [BaseOfferKey, { title: string }][]).map(([packKey, definition]) => {
          const historicalInterval = byKey.get(packKey)?.interval;
          const monthly = byKey.get(offerKeyForInterval(packKey, "month", historicalInterval));
          const initialEur = monthly?.eurAmountMinor;
          const initialIls = monthly?.ilsAmountMinor;
          return (
            <PackPriceForm
              key={packKey}
              packKey={packKey}
              title={monthly?.title ?? definition.title}
              initialEur={initialEur ? (initialEur / 100).toFixed(2) : ""}
              initialIls={initialIls ? (initialIls / 100).toFixed(2) : ""}
              programSlugs={monthly?.programSlugs ?? []}
              locked={!!monthly?.published || (monthly ? usedKeys.has(monthly.key) : false)}
              hasDraft={!!monthly}
              published={!!monthly?.published}
              pendingChanges={!!monthly?.published &&
                (currentAmountById.get(monthly.currentEurPrice ?? "") !== monthly.eurAmountMinor ||
                 currentAmountById.get(monthly.currentIlsPrice ?? "") !== monthly.ilsAmountMinor)}
              canPublish={!!monthly?.eurAmountMinor && !!monthly?.ilsAmountMinor}
              stripeConfigured={!!process.env.STRIPE_SECRET_KEY}
            />
          );
        })}
      </div>
    </main>
  );
}

// Un pack a une seule saisie mensuelle. Les deux lignes de prix en base
// conservent leurs clés historiques pour les abonnements et les webhooks.
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { annualAmountFromMonthly } from "@/lib/billing/annual-savings";
import { prisma } from "@/lib/database/prisma";
import { baseOffers, offerKeyForInterval, type BaseOfferKey } from "@/lib/offers/selection";
import { PackPriceForm } from "./pack-price-form";

export const metadata: Metadata = { title: "Tarifs | Administration" };
const messages: Record<string, string> = {
  enregistre: "Brouillon mensuel et annuel enregistré.",
  publie: "Les deux durées ont été publiées sur Stripe.",
  desactive: "Les deux durées ont été retirées des nouveaux achats.",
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
  // Au plus deux durées par pack, avec quelques anciennes clés possibles.
  const [offers, params] = await Promise.all([
    prisma.billingOffer.findMany({ take: 20 }),
    searchParams,
  ]);
  const byKey = new Map(offers.map((offer) => [offer.key, offer]));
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
        Saisissez le prix mensuel en EUR et en ILS. Le prix annuel est calculé automatiquement
        à onze mensualités : un mois offert, soit 8,3 % de réduction. Après enregistrement,
        la publication crée les deux durées sur Stripe. Les anciens abonnements gardent leurs prix.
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
          const annual = byKey.get(offerKeyForInterval(packKey, "year", historicalInterval));
          const source = monthly ?? annual;
          const compatible = !!monthly && !!annual && !!monthly.eurAmountMinor && !!monthly.ilsAmountMinor &&
            annual.eurAmountMinor === annualAmountFromMonthly(monthly.eurAmountMinor) &&
            annual.ilsAmountMinor === annualAmountFromMonthly(monthly.ilsAmountMinor) &&
            monthly.title === annual.title &&
            monthly.programSlugs.length === annual.programSlugs.length &&
            monthly.programSlugs.every((slug) => annual.programSlugs.includes(slug));
          const initialEur = monthly?.eurAmountMinor
            ?? (annual?.eurAmountMinor && annual.eurAmountMinor % 11 === 0 ? annual.eurAmountMinor / 11 : null);
          const initialIls = monthly?.ilsAmountMinor
            ?? (annual?.ilsAmountMinor && annual.ilsAmountMinor % 11 === 0 ? annual.ilsAmountMinor / 11 : null);
          return (
            <PackPriceForm
              key={packKey}
              packKey={packKey}
              title={source?.title ?? definition.title}
              initialEur={initialEur ? (initialEur / 100).toFixed(2) : ""}
              initialIls={initialIls ? (initialIls / 100).toFixed(2) : ""}
              programSlugs={source?.programSlugs ?? []}
              locked={!!monthly?.stripeProductId || !!annual?.stripeProductId}
              hasDraft={!!source}
              published={!!monthly?.published && !!annual?.published}
              partiallyPublished={!!monthly?.published !== !!annual?.published}
              pendingChanges={[monthly, annual].some((offer) => offer?.published &&
                (currentAmountById.get(offer.currentEurPrice ?? "") !== offer.eurAmountMinor ||
                 currentAmountById.get(offer.currentIlsPrice ?? "") !== offer.ilsAmountMinor))}
              canPublish={compatible}
              stripeConfigured={!!process.env.STRIPE_SECRET_KEY}
            />
          );
        })}
      </div>
    </main>
  );
}

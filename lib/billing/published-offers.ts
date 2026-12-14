// Liste des formules effectivement publiées, commune à la vitrine et au
// compte. Les prix sont ceux figés lors de la publication, pas les brouillons.
import { prisma } from "@/lib/database/prisma";
import { baseOffers, parseSelectableOffer, type BaseOfferKey } from "@/lib/offers/selection";
import { toPublicOffer } from "./catalog-rules";
import { seasonPrice } from "./season";

export async function getPublishedOfferCards(now = new Date()) {
  // Une formule publiée peut ouvrir l'essai même si Checkout est désactivé.
  const offers = await prisma.billingOffer.findMany({
    where: {
      published: true,
      currentEurPrice: { not: null },
      currentIlsPrice: { not: null },
      interval: "month",
    },
    select: {
      key: true,
      title: true,
      currentEurPrice: true,
      currentIlsPrice: true,
      interval: true,
      published: true,
      programSlugs: true,
      stripeProductId: true,
    },
    take: 20,
  });
  const prices = offers.length
    ? await prisma.billingPrice.findMany({
        where: { stripePriceId: { in: offers.flatMap((offer) =>
          [offer.currentEurPrice, offer.currentIlsPrice].filter((id): id is string => !!id)) } },
        select: { stripePriceId: true, amountMinor: true },
        take: 40,
      })
    : [];
  const priceById = new Map(prices.map((price) => [price.stripePriceId, price.amountMinor]));
  const visible = offers.flatMap((offer) => {
    const eur = priceById.get(offer.currentEurPrice ?? "");
    const ils = priceById.get(offer.currentIlsPrice ?? "");
    const publicOffer = toPublicOffer(offer);
    return publicOffer && eur !== undefined && ils !== undefined
      ? [{ ...offer, eur, ils }]
      : [];
  });
  return (Object.keys(baseOffers) as BaseOfferKey[]).flatMap((baseKey) => {
    const matching = visible.filter((offer) =>
      offer.key === baseKey || offer.key === `${baseKey}-month` || offer.key === `${baseKey}-year`);
    const monthly = matching.find((offer) => offer.interval === "month") ?? null;
    if (!monthly) return [];
    const eur = seasonPrice(monthly.eur, now);
    const ils = seasonPrice(monthly.ils, now);
    const seasonKey = parseSelectableOffer(`${baseKey}-season`);
    const title = baseOffers[baseKey].title;
    const season = monthly.stripeProductId && eur && ils && seasonKey
      ? { key: seasonKey, title, eur: eur.amountMinor, ils: ils.amountMinor,
          label: eur.label }
      : null;
    return [{ key: baseKey, monthly: { ...monthly, title }, season }];
  });
}

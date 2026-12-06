// La formule septembre-juillet est dérivée du pack mensuel publié. Elle n'a
// aucun prix Stripe récurrent : Checkout reçoit le montant unique figé.
import { prisma } from "@/lib/database/prisma";
import { baseOffers, parseSelectableOffer, type SelectableOfferKey } from "@/lib/offers/selection";

export type SeasonOffer = {
  key: SelectableOfferKey;
  title: string;
  programSlugs: string[];
  stripeProductId: string;
  monthlyMinor: { EUR: number; ILS: number };
};

export async function readSeasonCatalog(): Promise<SeasonOffer[]> {
  const offers = await prisma.billingOffer.findMany({
    where: { published: true, interval: "month", stripeProductId: { not: null },
      currentEurPrice: { not: null }, currentIlsPrice: { not: null } },
    select: { key: true, title: true, programSlugs: true, stripeProductId: true,
      currentEurPrice: true, currentIlsPrice: true },
    take: 20,
  });
  const prices = await prisma.billingPrice.findMany({
    where: { stripePriceId: { in: offers.flatMap((offer) =>
      [offer.currentEurPrice, offer.currentIlsPrice].filter((id): id is string => !!id)) } },
    select: { stripePriceId: true, offerKey: true, currency: true,
      programSlugs: true, amountMinor: true }, take: 40,
  });
  const priceById = new Map(prices.map((price) => [price.stripePriceId, price]));
  return offers.flatMap((offer) => {
    const base = offer.key.endsWith("-month") ? offer.key.slice(0, -6) : offer.key;
    if (!Object.prototype.hasOwnProperty.call(baseOffers, base)) return [];
    const key = parseSelectableOffer(`${base}-season`);
    const eur = priceById.get(offer.currentEurPrice ?? "");
    const ils = priceById.get(offer.currentIlsPrice ?? "");
    // Un ancien prix rattaché à d'autres programmes ne peut pas ouvrir les
    // droits du pack actuel, même si son identifiant figure dans l'offre.
    const matchesOffer = (price: typeof eur, currency: "EUR" | "ILS") =>
      price?.offerKey === offer.key && price.currency === currency &&
      price.amountMinor > 0 && price.programSlugs.length === offer.programSlugs.length &&
      price.programSlugs.every((slug) => offer.programSlugs.includes(slug));
    if (!key || !offer.stripeProductId || !matchesOffer(eur, "EUR") ||
        !matchesOffer(ils, "ILS") || !offer.programSlugs.length ||
        new Set(offer.programSlugs).size !== offer.programSlugs.length ||
        offer.programSlugs.some((slug) => !["psychometriques", "amirnet", "yaelnet"].includes(slug)))
      return [];
    return [{ key, title: offer.title, programSlugs: offer.programSlugs,
      stripeProductId: offer.stripeProductId, monthlyMinor: { EUR: eur!.amountMinor, ILS: ils!.amountMinor } }];
  });
}

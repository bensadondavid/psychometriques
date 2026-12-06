// Règles pures du catalogue : seuls les prix complets et les programmes connus sont exposés.
import { offerKeyMatchesInterval, parseSelectableOffer } from "@/lib/offers/selection";

const allowedPrograms = new Set(["psychometriques", "amirnet", "yaelnet"]);

/** Montant fixe en centimes, sans arrondi d'une valeur flottante à plus de deux décimales. */
export function parseMoneyAmount(value: string | null) {
  if (value === null || !/^\d+(?:[.,]\d{1,2})?$/.test(value.trim()))
    return null;
  const [whole, fraction = ""] = value.trim().replace(",", ".").split(".");
  const minor = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(minor) && minor >= 100 && minor <= 10_000_000
    ? minor
    : null;
}

export function toPublicOffer(value: {
  key: string;
  interval: string;
  published: boolean;
  programSlugs: string[];
  currentEurPrice: string | null;
  currentIlsPrice: string | null;
}) {
  // Oulpan ne fait pas partie de cette plateforme et deux devises ne doivent
  // jamais pointer vers le même objet Stripe.
  const key = parseSelectableOffer(value.key);
  if (
    !key ||
    (value.interval !== "month" && value.interval !== "year") ||
    !offerKeyMatchesInterval(key, value.interval as "month" | "year") ||
    !value.published ||
    !value.currentEurPrice ||
    !value.currentIlsPrice ||
    value.currentEurPrice === value.currentIlsPrice ||
    !value.programSlugs.length ||
    value.programSlugs.some((slug) => !allowedPrograms.has(slug)) ||
    new Set(value.programSlugs).size !== value.programSlugs.length
  )
    return null;
  return {
    key,
    interval: value.interval as "month" | "year",
    programSlugs: value.programSlugs,
    prices: { EUR: value.currentEurPrice, ILS: value.currentIlsPrice },
  };
}

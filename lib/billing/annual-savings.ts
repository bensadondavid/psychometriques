// Le pourcentage public compare un paiement annuel à douze mensualités dans
// la même devise ; un prix annuel plus élevé ne devient pas une promotion.
export function annualAmountFromMonthly(monthlyMinor: number) {
  const annual = monthlyMinor * 11;
  return Number.isSafeInteger(monthlyMinor) && monthlyMinor > 0 && annual <= 10_000_000
    ? annual
    : null;
}

export function annualSavingsPercent(monthlyMinor: number, annualMinor: number) {
  if (!Number.isSafeInteger(monthlyMinor) || !Number.isSafeInteger(annualMinor) ||
      monthlyMinor <= 0 || annualMinor <= 0) return null;
  const twelveMonths = monthlyMinor * 12;
  if (annualMinor >= twelveMonths) return null;
  return Math.round((1 - annualMinor / twelveMonths) * 1000) / 10;
}

export function hasOneMonthFree(monthlyMinor: number, annualMinor: number) {
  return Number.isSafeInteger(monthlyMinor) && monthlyMinor > 0 &&
    Number.isSafeInteger(annualMinor) && annualMinor === monthlyMinor * 11;
}

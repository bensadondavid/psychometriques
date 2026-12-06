// La période commerciale commune à tous les packs court du 1er septembre
// inclus au 1er août exclu, dans le fuseau du site (Israël).
const zone = "Asia/Jerusalem";
const calendar = new Intl.DateTimeFormat("en-CA", {
  timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit",
});
const offsetFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: zone, timeZoneName: "shortOffset",
});

function localParts(at: Date) {
  const parts = Object.fromEntries(calendar.formatToParts(at).map((part) => [part.type, part.value]));
  return { year: Number(parts.year), month: Number(parts.month) };
}

function monthStart(year: number, month: number) {
  const utc = Date.UTC(year, month - 1, 1);
  // Midi UTC est loin du changement d'heure israélien, qui ne tombe pas
  // au premier jour des mois de cette période commerciale.
  const label = offsetFormat.formatToParts(new Date(utc + 12 * 60 * 60 * 1000))
    .find((part) => part.type === "timeZoneName")?.value;
  const offset = /^GMT([+-])(\d{1,2})(?::(\d{2}))?$/.exec(label ?? "");
  if (!offset) throw new Error("Décalage horaire Israël indisponible");
  const minutes = (Number(offset[2]) * 60 + Number(offset[3] ?? 0)) * (offset[1] === "+" ? 1 : -1);
  return new Date(utc - minutes * 60_000);
}

export function currentSeason(at: Date) {
  const { year, month } = localParts(at);
  // Aucun nouveau paiement saisonnier en août ; le mensuel reste disponible.
  if (month === 8) return null;
  const startYear = month >= 9 ? year : year - 1;
  return {
    startsAt: monthStart(startYear, 9),
    endsAt: monthStart(startYear + 1, 8),
    label: `${startYear}–${startYear + 1}`,
  };
}

export function seasonPrice(monthlyMinor: number, at: Date) {
  const season = currentSeason(at);
  if (!season || !Number.isSafeInteger(monthlyMinor) || monthlyMinor <= 0 ||
      at < season.startsAt || at >= season.endsAt) return null;
  const { year, month } = localParts(at);
  const next = month === 12 ? monthStart(year + 1, 1) : monthStart(year, month + 1);
  const current = monthStart(year, month);
  const remainingWholeMonths = month >= 9 ? 12 - month + 7 : 7 - month;
  const currentMonthFraction = (next.getTime() - at.getTime()) / (next.getTime() - current.getTime());
  // La remise d'un mois sur onze est proportionnelle au temps restant.
  // À l'ouverture de la saison : 11 mois d'accès coûtent 10 mensualités.
  const amountMinor = Math.round(monthlyMinor * (10 / 11) *
    (remainingWholeMonths + currentMonthFraction));
  return amountMinor >= 100 && Number.isSafeInteger(amountMinor)
    ? { ...season, amountMinor, fullAmountMinor: monthlyMinor * 10 }
    : null;
}

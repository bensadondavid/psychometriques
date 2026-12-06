// Les prix testent les frontières du calendrier d'Israël et le prorata.
import assert from "node:assert/strict";
import test from "node:test";

import { currentSeason, seasonPrice } from "../lib/billing/season.ts";

test("la période complète septembre-juillet coûte dix mensualités", () => {
  const at = new Date("2026-08-31T21:00:00.000Z"); // 1er septembre, minuit à Jérusalem
  const price = seasonPrice(2500, at);
  assert.equal(price?.amountMinor, 25_000);
  assert.equal(price?.endsAt.toISOString(), "2027-07-31T21:00:00.000Z");
  assert.equal(currentSeason(new Date(at.getTime() - 1)), null);
});

test("le montant diminue dans le mois et la période disparaît en août", () => {
  const julyStart = seasonPrice(2500, new Date("2027-06-30T21:00:00.000Z"));
  const julyMiddle = seasonPrice(2500, new Date("2027-07-15T09:00:00.000Z"));
  assert.equal(julyStart?.amountMinor, 2273);
  assert.ok(julyMiddle && julyMiddle.amountMinor < julyStart.amountMinor);
  assert.equal(seasonPrice(2500, new Date("2027-07-31T21:00:00.000Z")), null);
});

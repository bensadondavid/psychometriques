// Vérifie les bornes temporelles du droit d'essai, sans dépendance à une base ou à Stripe.
import assert from "node:assert/strict";
import test from "node:test";

import { isActiveTrial, trialEndsAt } from "../lib/billing/program-trial.ts";

test("l'essai dure exactement 72 heures et expire à la borne", () => {
  const startedAt = new Date("2026-12-06T09:00:00.000Z");
  const endsAt = trialEndsAt(startedAt);
  const trial = { startedAt, endsAt, revokedAt: null };
  assert.equal(endsAt.toISOString(), "2026-12-09T09:00:00.000Z");
  assert.equal(isActiveTrial(trial, new Date(startedAt.getTime() - 1)), false);
  assert.equal(isActiveTrial(trial, startedAt), true);
  assert.equal(isActiveTrial(trial, new Date(endsAt.getTime() - 1)), true);
  assert.equal(isActiveTrial(trial, endsAt), false);
  assert.equal(isActiveTrial({ ...trial, revokedAt: startedAt }, startedAt), false);
  assert.equal(isActiveTrial(null, startedAt), false);
});

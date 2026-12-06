// La promesse commerciale doit refléter exactement les prix de chaque devise.
import assert from "node:assert/strict";
import test from "node:test";
import { annualAmountFromMonthly, annualSavingsPercent, hasOneMonthFree } from "../lib/billing/annual-savings.ts";

test("onze mensualités payées sur douze donnent un mois offert et 8,3 %", () => {
  assert.equal(hasOneMonthFree(2500, 27500), true);
  assert.equal(annualAmountFromMonthly(2500), 27500);
  assert.equal(annualSavingsPercent(2500, 27500), 8.3);
});

test("une réduction différente ne promet pas un mois offert", () => {
  assert.equal(hasOneMonthFree(2500, 28000), false);
  assert.equal(annualSavingsPercent(2500, 28000), 6.7);
  assert.equal(annualSavingsPercent(2500, 30000), null);
  assert.equal(annualSavingsPercent(0, 1000), null);
  assert.equal(annualAmountFromMonthly(0), null);
  assert.equal(annualAmountFromMonthly(1_000_000), null);
});

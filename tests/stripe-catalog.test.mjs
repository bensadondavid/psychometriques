// Les brouillons et les catalogues incomplets ne sont jamais proposés à Checkout.
import assert from "node:assert/strict";
import test from "node:test";
import { parseMoneyAmount, toPublicOffer } from "../lib/billing/catalog-rules.ts";

const valid = { key: "psychometriques", interval: "month", published: true, programSlugs: ["psychometriques"],
  currentEurPrice: "price_eur", currentIlsPrice: "price_ils" };

test("seule une offre publiée avec deux prix distincts apparaît", () => {
  assert.deepEqual(toPublicOffer(valid)?.prices, { EUR: "price_eur", ILS: "price_ils" });
  assert.equal(toPublicOffer({ ...valid, published: false }), null);
  assert.equal(toPublicOffer({ ...valid, currentIlsPrice: null }), null);
  assert.equal(toPublicOffer({ ...valid, currentIlsPrice: "price_eur" }), null);
});

test("le même pack peut exposer séparément les durées mensuelle et annuelle", () => {
  assert.equal(toPublicOffer(valid)?.interval, "month");
  assert.equal(toPublicOffer({ ...valid, key: "psychometriques-year", interval: "year" })?.interval, "year");
  assert.equal(toPublicOffer({ ...valid, key: "psychometriques-year" }), null);
  // Une ancienne offre annuelle sans suffixe garde sa clé et ses abonnements.
  assert.equal(toPublicOffer({ ...valid, interval: "year" })?.key, "psychometriques");
});

test("les programmes hors plateforme et les doublons sont exclus", () => {
  assert.equal(toPublicOffer({ ...valid, programSlugs: ["oulpan"] }), null);
  assert.equal(toPublicOffer({ ...valid, programSlugs: ["amirnet", "amirnet"] }), null);
});

test("les montants sont bornés et convertis sans arrondi implicite", () => {
  assert.equal(parseMoneyAmount("25,50"), 2550);
  assert.equal(parseMoneyAmount("25.5"), 2550);
  assert.equal(parseMoneyAmount("0,99"), null);
  assert.equal(parseMoneyAmount("25,555"), null);
  assert.equal(parseMoneyAmount("100000,01"), null);
});

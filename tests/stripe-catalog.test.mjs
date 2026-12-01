// Le catalogue borne les prix et les programmes accordés par les webhooks Stripe.
import assert from "node:assert/strict";
import test from "node:test";
import { findOfferByPrice, readStripeCatalog } from "../lib/billing/stripe-catalog.ts";

const configured = JSON.stringify([{ key: "psychometriques", programSlugs: ["psychometriques"],
  prices: { EUR: "price_EUR123", ILS: "price_ILS123" } }]);

test("un prix EUR et un prix ILS identifient la même offre sans créer de conversion", () => {
  const catalog = readStripeCatalog(configured);
  assert.equal(catalog.length, 1);
  assert.deepEqual(findOfferByPrice("price_ILS123", catalog), { offer: catalog[0], currency: "ILS" });
  assert.equal(findOfferByPrice("price_unknown", catalog), null);
});

test("un catalogue ambigu ou un programme étranger est refusé", () => {
  assert.throws(() => readStripeCatalog("not-json"));
  assert.throws(() => readStripeCatalog(JSON.stringify([{ key: "complet", programSlugs: ["oulpan"],
    prices: { EUR: "price_EUR123", ILS: "price_ILS123" } }])));
  assert.throws(() => readStripeCatalog(JSON.stringify([JSON.parse(configured)[0], JSON.parse(configured)[0]])));
  assert.throws(() => readStripeCatalog(JSON.stringify([{ key: "psychometriques", programSlugs: ["psychometriques"],
    prices: { EUR: "price_same", ILS: "price_same" } }])));
});

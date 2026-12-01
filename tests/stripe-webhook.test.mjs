// Des objets Stripe simulés vérifient le refus d'une facture non acquittée et la période réellement payée.
import assert from "node:assert/strict";
import test from "node:test";
import { prepareStripeEvent } from "../lib/billing/stripe-webhook.ts";

const subscription = { id: "sub_1", customer: "cus_1", items: { data: [{ price: { id: "price_EUR123" } }] } };
const invoice = { id: "in_1", status: "paid", amount_paid: 1000, currency: "eur", customer: "cus_1",
  parent: { subscription_details: { subscription: "sub_1" } } };
const stripe = {
  invoices: { retrieve: async () => invoice, listLineItems: async () => ({ has_more: false, data: [
    { pricing: { price_details: { price: "price_EUR123" } }, period: { start: 100, end: 200 } },
  ] }) },
  subscriptions: { retrieve: async () => subscription },
  invoicePayments: { list: async () => ({ has_more: false, data: [
    { status: "paid", amount_paid: 1000, currency: "eur", payment: { type: "payment_intent", payment_intent: "pi_1" } },
  ] }) },
  paymentIntents: { retrieve: async () => ({ status: "succeeded", currency: "eur", latest_charge: "ch_1" }) },
  charges: { retrieve: async () => ({ id: "ch_1", paid: true, amount: 1000, amount_refunded: 0,
    currency: "eur", payment_intent: "pi_1", balance_transaction: { id: "txn_1", currency: "eur", amount: 1000 } }) },
};

test("une facture payée produit une période et une charge à vérifier en transaction", async () => {
  const result = await prepareStripeEvent({ type: "invoice.paid", data: { object: { id: "in_1" } } }, stripe);
  assert.equal(result.kind, "subscription");
  assert.deepEqual(result.paidPeriod, { start: 100, end: 200 });
  assert.equal(result.payment.id, "pi_1");
  assert.equal(result.payment.balance.amount, 1000);
});

test("une facture non payée ne fournit aucun droit", async () => {
  const unpaidStripe = { ...stripe, invoices: { ...stripe.invoices, retrieve: async () => ({ ...invoice, status: "open" }) } };
  const result = await prepareStripeEvent({ type: "invoice.paid", data: { object: { id: "in_1" } } }, unpaidStripe);
  assert.equal(result.kind, "subscription");
  assert.equal(result.paidPeriod, undefined);
  assert.equal(result.payment, undefined);
});

test("plusieurs paiements d'une facture exigent un rapprochement plutôt qu'un total incomplet", async () => {
  const multipleStripe = { ...stripe, invoicePayments: { list: async () => ({ has_more: false, data: [
    { status: "paid", amount_paid: 500 }, { status: "paid", amount_paid: 500 },
  ] }) } };
  await assert.rejects(() => prepareStripeEvent({ type: "invoice.paid", data: { object: { id: "in_1" } } }, multipleStripe));
});

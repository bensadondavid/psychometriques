// Traitement métier des événements Stripe : relecture chez le fournisseur,
// vérification des paiements, puis mise à jour transactionnelle des droits.
// La réception HTTP se trouve dans app/api/webhooks/stripe/route.ts.
import type Stripe from "stripe";
import { prisma } from "@/lib/database/prisma";

// Stripe transmet les dates en secondes ; Prisma attend des objets Date.
const date = (seconds: number) => new Date(seconds * 1000);

// Certains champs Stripe contiennent un identifiant ou un objet développé.
const idOf = (value: string | { id: string } | null | undefined) =>
  typeof value === "string" ? value : (value?.id ?? null);

type SubscriptionSync = {
  kind: "subscription";
  subscription: Stripe.Subscription;
  paidPeriod?: { start: number; end: number };
  payment?: {
    id: string;
    invoiceId: string;
    amount: number;
    currency: string;
    charge: Stripe.Charge;
    balance: Stripe.BalanceTransaction | null;
  };
};
type RefundSync = {
  kind: "refund";
  charge: Stripe.Charge;
  paymentId: string;
  latestInvoiceId: string | null;
  refundedSettledEurMinor: number | null;
};
type SeasonSync = {
  kind: "season";
  purchaseId: string;
  sessionId: string;
  paymentId: string;
  charge: Stripe.Charge;
  balance: Stripe.BalanceTransaction | null;
};
type SeasonRefundSync = {
  kind: "seasonRefund";
  purchaseId: string;
  paymentId: string;
  charge: Stripe.Charge;
  refundedSettledEurMinor: number | null;
};

// Résultat de la phase de lecture : les écritures en base sont faites ensuite
// par applyStripeEvent, sous verrou et dans une seule transaction.
type Prepared = SubscriptionSync | RefundSync | SeasonSync | SeasonRefundSync | { kind: "ignored" };

/** Prépare les faits vérifiés : les webhooks peuvent arriver en retard ou dans le désordre. */
export async function prepareStripeEvent(
  event: Stripe.Event,
  stripe: Stripe,
): Promise<Prepared> {
  if (event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded") {
    const received = event.data.object as Stripe.Checkout.Session;
    if (received.mode === "payment") {
      // La ligne PENDING précède la session : elle fige le montant et les
      // programmes, même si le tarif est modifié entre achat et webhook.
      const session = await stripe.checkout.sessions.retrieve(received.id);
      const purchaseId = session.metadata?.purchaseId;
      if (!purchaseId) return { kind: "ignored" };
      const purchase = await prisma.seasonPurchase.findUnique({ where: { id: purchaseId } });
      if (!purchase) throw new Error("Achat saisonnier préparé introuvable");
      const paymentId = idOf(session.payment_intent);
      if (session.payment_status !== "paid" || !paymentId) return { kind: "ignored" };
      if ((purchase.stripeSessionId && purchase.stripeSessionId !== session.id) ||
          session.customer !== purchase.stripeCustomerId ||
          session.client_reference_id !== purchase.userId ||
          session.amount_total !== purchase.amountMinor ||
          session.currency?.toUpperCase() !== purchase.currency)
        throw new Error("Session saisonnière Stripe incohérente");
      const intent = await stripe.paymentIntents.retrieve(paymentId);
      if (intent.status !== "succeeded" || intent.amount_received !== purchase.amountMinor ||
          intent.currency.toUpperCase() !== purchase.currency)
        throw new Error("Paiement saisonnier Stripe non confirmé");
      const chargeId = idOf(intent.latest_charge);
      if (!chargeId) throw new Error("Charge saisonnière absente");
      const charge = await stripe.charges.retrieve(chargeId, { expand: ["balance_transaction"] });
      if (!charge.paid || charge.amount !== purchase.amountMinor ||
          charge.currency.toUpperCase() !== purchase.currency ||
          idOf(charge.payment_intent) !== paymentId)
        throw new Error("Charge saisonnière incohérente");
      return { kind: "season", purchaseId, sessionId: session.id, paymentId, charge,
        balance: typeof charge.balance_transaction === "object" ? charge.balance_transaction : null };
    }
  }
  if (
    [
      "checkout.session.completed",
      "customer.subscription.created",
      "customer.subscription.updated",
      "customer.subscription.deleted",
      "customer.subscription.paused",
      "customer.subscription.resumed",
      "invoice.payment_failed",
      "invoice.paid",
    ].includes(event.type)
  ) {
    // L'événement indique quelle souscription relire. Son contenu peut être ancien.
    let subscriptionId: string | null = null;
    let invoiceId: string | null = null;
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      subscriptionId = idOf(session.subscription);
    } else if (event.type.startsWith("customer.subscription.")) {
      subscriptionId = (event.data.object as Stripe.Subscription).id;
    } else {
      invoiceId = (event.data.object as Stripe.Invoice).id;
      const invoice = await stripe.invoices.retrieve(invoiceId);
      subscriptionId = idOf(invoice.parent?.subscription_details?.subscription);
    }
    if (!subscriptionId) return { kind: "ignored" };
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    if (event.type !== "invoice.paid" || !invoiceId)
      return { kind: "subscription", subscription };

    // Une facture marquée payée ne suffit pas : vérifier sa période et sa charge.
    const invoice = await stripe.invoices.retrieve(invoiceId);
    if (
      invoice.status !== "paid" ||
      invoice.amount_paid <= 0 ||
      idOf(invoice.parent?.subscription_details?.subscription) !==
        subscription.id ||
      idOf(invoice.customer) !== idOf(subscription.customer)
    )
      return { kind: "subscription", subscription };
    const lines = await stripe.invoices.listLineItems(invoice.id, {
      limit: 100,
    });
    if (lines.has_more)
      throw new Error("Facture Stripe trop longue pour être vérifiée");
    const priceId = subscription.items.data[0]?.price.id;
    const line = lines.data.find(
      (item) => item.pricing?.price_details?.price === priceId,
    );
    if (!line || line.period.end <= line.period.start)
      throw new Error("Période facturée introuvable");

    const payments = await stripe.invoicePayments.list({
      invoice: invoice.id,
      limit: 100,
    });
    if (payments.has_more)
      throw new Error("Paiements de facture Stripe trop nombreux");
    const confirmedPayments = payments.data.filter(
      (item) => item.status === "paid" && (item.amount_paid ?? 0) > 0,
    );
    if (confirmedPayments.length > 1)
      throw new Error(
        "Facture Stripe avec plusieurs paiements : rapprochement manuel requis",
      );
    const paid = confirmedPayments[0];
    if (
      paid &&
      (paid.payment.type !== "payment_intent" || !paid.payment.payment_intent)
    )
      throw new Error("Type de paiement Stripe non pris en charge");
    if (!paid) return { kind: "subscription", subscription };
    const paymentId = idOf(paid.payment.payment_intent);
    if (!paymentId) throw new Error("PaymentIntent de facture absent");
    const intent = await stripe.paymentIntents.retrieve(paymentId);
    if (intent.status !== "succeeded" || intent.currency !== invoice.currency)
      throw new Error("Paiement Stripe non confirmé");
    const chargeId = idOf(intent.latest_charge);
    if (!chargeId) throw new Error("Charge Stripe absente");
    const charge = await stripe.charges.retrieve(chargeId, {
      expand: ["balance_transaction"],
    });
    if (
      !charge.paid ||
      charge.currency !== invoice.currency ||
      idOf(charge.payment_intent) !== paymentId ||
      charge.amount < paid.amount_paid!
    )
      throw new Error("Charge Stripe incohérente");
    const balance =
      typeof charge.balance_transaction === "object"
        ? charge.balance_transaction
        : null;
    return {
      kind: "subscription",
      subscription,
      paidPeriod: { start: line.period.start, end: line.period.end },
      payment: {
        id: paymentId,
        invoiceId: invoice.id,
        amount: paid.amount_paid!,
        currency: paid.currency,
        charge,
        balance,
      },
    };
  }
  if (event.type === "charge.refunded") {
    // Rapprocher le remboursement d'un paiement déjà enregistré localement.
    // Le montant EUR vient uniquement de la transaction de solde Stripe.
    const chargeId = (event.data.object as Stripe.Charge).id;
    const charge = await stripe.charges.retrieve(chargeId);
    const paymentId = idOf(charge.payment_intent);
    if (!paymentId) return { kind: "ignored" };
    const local = await prisma.stripePayment.findUnique({
      where: { id: paymentId },
      select: { subscriptionId: true },
    });
    const season = local && !local.subscriptionId
      ? await prisma.seasonPurchase.findUnique({ where: { stripePaymentIntentId: paymentId },
          select: { id: true } }) : null;
    if (!local?.subscriptionId && !season) return { kind: "ignored" };
    const subscription = local?.subscriptionId
      ? await stripe.subscriptions.retrieve(local.subscriptionId) : null;
    const refunds = await stripe.refunds.list({
      charge: chargeId,
      limit: 100,
      expand: ["data.balance_transaction"],
    });
    if (refunds.has_more)
      throw new Error("Trop de remboursements Stripe pour cette charge");
    const settled = refunds.data
      .filter((refund) => refund.status === "succeeded")
      .map((refund) => refund.balance_transaction);
    const refundedSettledEurMinor =
      settled.length &&
      settled.every(
        (transaction) =>
          transaction &&
          typeof transaction !== "string" &&
          transaction.currency === "eur",
      )
        ? Math.abs(
            settled.reduce(
              (total, transaction) =>
                total +
                (transaction && typeof transaction !== "string"
                  ? transaction.amount
                  : 0),
              0,
            ),
          )
        : null;
    if (season) return { kind: "seasonRefund", purchaseId: season.id, charge,
      paymentId, refundedSettledEurMinor };
    return {
      kind: "refund",
      charge,
      paymentId,
      latestInvoiceId: idOf(subscription?.latest_invoice),
      refundedSettledEurMinor,
    };
  }
  return { kind: "ignored" };
}

/** Applique les faits vérifiés : abonnement, paiement, droits et journal sont écrits ensemble. */
export async function applyStripeEvent(
  event: Stripe.Event,
  prepared: Prepared,
) {
  if (prepared.kind === "ignored") return;
  await prisma.$transaction(async (tx) => {
    // Deux livraisons simultanées du même événement ne doivent produire qu'un effet.
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${event.id}))`;
    const previous = await tx.stripeWebhookEvent.findUnique({
      where: { id: event.id },
    });
    if (previous?.status === "PROCESSED") return;

    if (prepared.kind === "subscription") {
      // Identifier l'élève et les programmes vendus avec le prix historique.
      const sub = prepared.subscription;
      const customerId = idOf(sub.customer);
      const item = sub.items.data[0];
      if (!customerId || sub.items.data.length !== 1 || !item)
        throw new Error("Abonnement Stripe inattendu");
      // Le prix historique est conservé même lorsqu'un administrateur publie un nouveau tarif.
      const historicalPrice = await tx.billingPrice.findUnique({
        where: { stripePriceId: item.price.id },
      });
      const match = historicalPrice
        ? {
            offer: {
              key: historicalPrice.offerKey,
              programSlugs: historicalPrice.programSlugs,
            },
            currency: historicalPrice.currency,
          }
        : null;
      const customer = await tx.stripeCustomer.findUnique({
        where: { stripeCustomerId: customerId },
      });
      if (
        !match ||
        !customer ||
        sub.metadata.userId !== customer.userId ||
        sub.metadata.offerKey !== match.offer.key ||
        sub.currency.toUpperCase() !== match.currency ||
        item.price.currency.toUpperCase() !== match.currency
      ) {
        throw new Error("Propriétaire, offre ou prix Stripe incohérent");
      }
      const existing = await tx.stripeSubscription.findUnique({
        where: { id: sub.id },
      });
      if (existing && existing.userId !== customer.userId)
        throw new Error("Abonnement attribué à un autre élève");

      // Seule une période réellement acquittée peut prolonger l'accès.
      const verifiedEnd =
        prepared.paidPeriod?.end &&
        prepared.payment &&
        prepared.payment.charge.amount_refunded < prepared.payment.charge.amount
          ? date(prepared.paidPeriod.end)
          : null;
      const currentEnd =
        existing?.currentPeriodEnd && verifiedEnd
          ? new Date(
              Math.max(
                existing.currentPeriodEnd.getTime(),
                verifiedEnd.getTime(),
              ),
            )
          : (verifiedEnd ?? existing?.currentPeriodEnd ?? null);
      const currentStart =
        verifiedEnd && currentEnd?.getTime() === verifiedEnd.getTime()
          ? date(prepared.paidPeriod!.start)
          : (existing?.currentPeriodStart ?? null);
      const data = {
        userId: customer.userId,
        stripeCustomerId: customerId,
        stripePriceId: item.price.id,
        offerKey: match.offer.key,
        currency: match.currency,
        status: sub.status,
        currentPeriodStart: currentStart,
        currentPeriodEnd: currentEnd,
        cancelAtPeriodEnd: sub.cancel_at_period_end,
      };
      await tx.stripeSubscription.upsert({
        where: { id: sub.id },
        create: { id: sub.id, ...data },
        update: data,
      });

      if (prepared.payment) {
        // Enregistrer le paiement dans sa devise facturée et, si Stripe le
        // fournit, dans la devise EUR réellement réglée au commerçant.
        const payment = prepared.payment;
        if (payment.currency.toUpperCase() !== match.currency)
          throw new Error("Devise de paiement incohérente");
        const priorPayment = await tx.stripePayment.findUnique({
          where: { id: payment.id },
        });
        if (
          priorPayment &&
          (priorPayment.userId !== customer.userId ||
            priorPayment.stripeInvoiceId !== payment.invoiceId)
        ) {
          throw new Error("PaymentIntent attribué à une autre facture");
        }
        const paidData = {
          userId: customer.userId,
          subscriptionId: sub.id,
          stripeInvoiceId: payment.invoiceId,
          stripeBalanceTransactionId: payment.balance?.id ?? null,
          chargedAmountMinor: payment.amount,
          chargedCurrency: match.currency,
          settledAmountEurMinor:
            payment.balance?.currency === "eur" ? payment.balance.amount : null,
          refundedAmountMinor: Math.min(
            payment.charge.amount_refunded,
            payment.amount,
          ),
          status: payment.charge.refunded
            ? ("REFUNDED" as const)
            : payment.charge.amount_refunded > 0
              ? ("PARTIALLY_REFUNDED" as const)
              : ("PAID" as const),
          confirmedAt: date(payment.charge.created),
        };
        await tx.stripePayment.upsert({
          where: { id: payment.id },
          create: { id: payment.id, ...paidData },
          update: paidData,
        });
      }

      // Révoquer ou accorder les droits selon le statut et la période acquittée.
      // Le contrôle d'accès compare aussi endsAt à maintenant.
      const latestInvoiceId = idOf(sub.latest_invoice);
      const latestPayment = latestInvoiceId
        ? await tx.stripePayment.findFirst({
            where: { subscriptionId: sub.id, stripeInvoiceId: latestInvoiceId },
            select: { status: true },
          })
        : null;
      if (
        ["canceled", "unpaid", "incomplete_expired", "paused"].includes(
          sub.status,
        ) ||
        latestPayment?.status === "REFUNDED"
      ) {
        await tx.programAccess.updateMany({
          where: { verifiedSubscriptionKey: sub.id, revokedAt: null },
          data: { revokedAt: new Date() },
        });
      } else if (
        sub.status === "active" &&
        currentEnd &&
        currentEnd > new Date()
      ) {
        const programs = await tx.program.findMany({
          where: { slug: { in: match.offer.programSlugs } },
          select: { id: true },
        });
        if (programs.length !== match.offer.programSlugs.length)
          throw new Error("Programme de l'offre introuvable");
        for (const program of programs) {
          await tx.programAccess.upsert({
            where: {
              userId_programId: {
                userId: customer.userId,
                programId: program.id,
              },
            },
            create: {
              userId: customer.userId,
              programId: program.id,
              verifiedSubscriptionKey: sub.id,
              startsAt: currentStart ?? new Date(),
              endsAt: currentEnd,
            },
            update: {
              verifiedSubscriptionKey: sub.id,
              startsAt: currentStart ?? new Date(),
              endsAt: currentEnd,
              revokedAt: null,
            },
          });
        }
      }
    } else if (prepared.kind === "season") {
      const purchase = await tx.seasonPurchase.findUnique({ where: { id: prepared.purchaseId } });
      if (!purchase || (purchase.stripeSessionId && purchase.stripeSessionId !== prepared.sessionId) ||
          (purchase.stripePaymentIntentId && purchase.stripePaymentIntentId !== prepared.paymentId))
        throw new Error("Achat saisonnier local incohérent");
      const fullyRefunded = prepared.charge.refunded ||
        prepared.charge.amount_refunded >= prepared.charge.amount;
      const existingPayment = await tx.stripePayment.findUnique({ where: { id: prepared.paymentId } });
      if (existingPayment && (existingPayment.userId !== purchase.userId || existingPayment.subscriptionId))
        throw new Error("Paiement saisonnier attribué à un autre compte");
      const paidData = {
        userId: purchase.userId,
        subscriptionId: null,
        stripeInvoiceId: null,
        stripeBalanceTransactionId: prepared.balance?.id ?? null,
        chargedAmountMinor: purchase.amountMinor,
        chargedCurrency: purchase.currency,
        settledAmountEurMinor: prepared.balance?.currency === "eur" ? prepared.balance.amount : null,
        refundedAmountMinor: Math.min(prepared.charge.amount_refunded, purchase.amountMinor),
        status: fullyRefunded ? ("REFUNDED" as const) : prepared.charge.amount_refunded > 0
          ? ("PARTIALLY_REFUNDED" as const) : ("PAID" as const),
        confirmedAt: date(prepared.charge.created),
      };
      await tx.stripePayment.upsert({ where: { id: prepared.paymentId },
        create: { id: prepared.paymentId, ...paidData }, update: paidData });
      await tx.seasonPurchase.update({ where: { id: purchase.id }, data: {
        stripeSessionId: prepared.sessionId,
        stripePaymentIntentId: prepared.paymentId,
        status: fullyRefunded || purchase.status === "REFUNDED" ? "REFUNDED" : "PAID",
        paidAt: purchase.paidAt ?? date(prepared.charge.created),
        refundedAt: fullyRefunded ? new Date() : purchase.refundedAt,
      } });
    } else if (prepared.kind === "seasonRefund") {
      const purchase = await tx.seasonPurchase.findUnique({ where: { id: prepared.purchaseId } });
      if (!purchase || purchase.stripePaymentIntentId !== prepared.paymentId)
        throw new Error("Remboursement saisonnier sans achat correspondant");
      const amount = Math.min(prepared.charge.amount_refunded, purchase.amountMinor);
      const fullyRefunded = prepared.charge.refunded || amount >= purchase.amountMinor;
      await tx.stripePayment.update({ where: { id: prepared.paymentId }, data: {
        refundedAmountMinor: amount,
        refundedSettledEurMinor: prepared.refundedSettledEurMinor,
        status: fullyRefunded ? "REFUNDED" : amount > 0 ? "PARTIALLY_REFUNDED" : "PAID",
      } });
      if (fullyRefunded) await tx.seasonPurchase.update({ where: { id: purchase.id },
        data: { status: "REFUNDED", refundedAt: new Date() } });
    } else {
      // Un remboursement total de la dernière facture retire l'accès.
      const local = await tx.stripePayment.findUnique({
        where: { id: prepared.paymentId },
      });
      if (local) {
        const amount = Math.min(
          prepared.charge.amount_refunded,
          local.chargedAmountMinor,
        );
        const fullyRefunded =
          prepared.charge.refunded ||
          prepared.charge.amount_refunded >= prepared.charge.amount;
        await tx.stripePayment.update({
          where: { id: local.id },
          data: {
            refundedAmountMinor: amount,
            refundedSettledEurMinor: prepared.refundedSettledEurMinor,
            status: fullyRefunded
              ? "REFUNDED"
              : amount > 0
                ? "PARTIALLY_REFUNDED"
                : "PAID",
          },
        });
        if (
          fullyRefunded &&
          local.subscriptionId &&
          local.stripeInvoiceId === prepared.latestInvoiceId
        ) {
          await tx.programAccess.updateMany({
            where: {
              verifiedSubscriptionKey: local.subscriptionId,
              revokedAt: null,
            },
            data: { revokedAt: new Date() },
          });
        }
      }
    }
    // Journaliser PROCESSED dans la même transaction que les droits.
    await tx.stripeWebhookEvent.upsert({
      where: { id: event.id },
      create: {
        id: event.id,
        type: event.type,
        status: "PROCESSED",
        processedAt: new Date(),
      },
      update: { status: "PROCESSED", processedAt: new Date(), errorCode: null },
    });
  });
}

/** Une erreur reste rejouable par Stripe ; son texte n'est jamais stocké dans le journal. */
export async function recordStripeEventFailure(event: Stripe.Event) {
  try {
    await prisma.stripeWebhookEvent.create({
      data: {
        id: event.id,
        type: event.type,
        status: "FAILED",
        errorCode: "PROCESSING_ERROR",
      },
    });
  } catch {
    // Une première tentative a pu écrire le journal pendant notre requête.
    // Ne jamais repasser à FAILED un événement déjà traité en parallèle.
    await prisma.stripeWebhookEvent
      .updateMany({
        where: { id: event.id, status: { not: "PROCESSED" } },
        data: { status: "FAILED", errorCode: "PROCESSING_ERROR" },
      })
      .catch(() => undefined);
  }
}

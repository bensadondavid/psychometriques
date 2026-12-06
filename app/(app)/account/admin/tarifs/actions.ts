"use server";

// Une seule saisie mensuelle alimente les deux durées du pack. La publication
// prépare les quatre prix Stripe puis rend les deux durées visibles ensemble.
import * as Sentry from "@sentry/nextjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { annualAmountFromMonthly } from "@/lib/billing/annual-savings";
import { parseMoneyAmount } from "@/lib/billing/catalog-rules";
import { getStripeClient } from "@/lib/billing/stripe-client";
import { prisma } from "@/lib/database/prisma";
import { offerKeyForInterval, parseBaseOffer } from "@/lib/offers/selection";

const base = "/account/admin/tarifs";
const paths = [base, "/account/abonnement", "/tarifs"];
const slugs = ["psychometriques", "amirnet", "yaelnet"];
type Offer = NonNullable<Awaited<ReturnType<typeof prisma.billingOffer.findUnique>>>;

// Une reprise après un échec partiel réutilise le produit et les prix créés.
// Les prix historiques restent liés à leur durée pour les abonnements actifs.
async function prepareStripeOffer(offer: Offer, stripe: ReturnType<typeof getStripeClient>) {
  const product = offer.stripeProductId
    ? await stripe.products.retrieve(offer.stripeProductId)
    : await stripe.products.create(
        { name: offer.title, metadata: { offerKey: offer.key } },
        { idempotencyKey: `billing-product:${offer.key}` },
      );
  if (product.deleted) throw new Error("Produit Stripe archivé");
  if (!offer.stripeProductId) {
    await prisma.billingOffer.update({
      where: { key: offer.key },
      data: { stripeProductId: product.id },
    });
  }

  const current = await prisma.billingPrice.findMany({
    where: {
      stripePriceId: {
        in: [offer.currentEurPrice, offer.currentIlsPrice].filter((id): id is string => !!id),
      },
    },
  });
  const ensurePrice = async (currency: "EUR" | "ILS", wanted: number, priorId: string | null) => {
    const prior = current.find((item) => item.stripePriceId === priorId);
    if (prior?.amountMinor === wanted) {
      const oldPrice = await stripe.prices.retrieve(prior.stripePriceId);
      if (oldPrice.active && oldPrice.currency.toUpperCase() === currency &&
          oldPrice.unit_amount === wanted && oldPrice.recurring?.interval === offer.interval) {
        return prior.stripePriceId;
      }
    }
    const created = await stripe.prices.create(
      {
        product: product.id,
        currency: currency.toLowerCase(),
        unit_amount: wanted,
        recurring: { interval: offer.interval as "month" | "year" },
        metadata: { offerKey: offer.key },
      },
      {
        idempotencyKey: `billing-price:${offer.key}:${product.id}:${currency}:${offer.interval}:${wanted}:${priorId ?? "first"}`,
      },
    );
    await prisma.billingPrice.upsert({
      where: { stripePriceId: created.id },
      create: {
        stripePriceId: created.id,
        offerKey: offer.key,
        currency,
        amountMinor: wanted,
        programSlugs: offer.programSlugs,
      },
      update: {},
    });
    return created.id;
  };
  const eurId = await ensurePrice("EUR", offer.eurAmountMinor!, offer.currentEurPrice);
  const ilsId = await ensurePrice("ILS", offer.ilsAmountMinor!, offer.currentIlsPrice);
  return { key: offer.key, productId: product.id, eurId, ilsId };
}

export async function updateBillingOffer(form: FormData) {
  // Le formulaire est appelable directement : les droits restent vérifiés ici.
  const session = await getCurrentSession();
  if (!session || !(await isActiveAdmin(session.user.id))) redirect("/account/home");
  const pack = parseBaseOffer(form.get("key"));
  const operation = form.get("operation");
  if (!pack || (operation !== "save" && operation !== "publish" && operation !== "disable"))
    redirect(`${base}?status=invalide`);

  try {
    const existing = await prisma.billingOffer.findMany({
      where: { key: { in: [pack, `${pack}-month`, `${pack}-year`] } },
    });
    const byKey = new Map(existing.map((offer) => [offer.key, offer]));
    const historicalInterval = byKey.get(pack)?.interval;
    const monthlyKey = offerKeyForInterval(pack, "month", historicalInterval);
    const annualKey = offerKeyForInterval(pack, "year", historicalInterval);
    const monthly = byKey.get(monthlyKey);
    const annual = byKey.get(annualKey);

    if (operation === "disable") {
      await prisma.billingOffer.updateMany({
        where: { key: { in: [monthlyKey, annualKey] } },
        data: { published: false },
      });
    } else if (operation === "save") {
      const title = typeof form.get("title") === "string" ? String(form.get("title")).trim() : "";
      const selected = form.getAll("programs").map(String).filter((slug) => slugs.includes(slug));
      const eur = parseMoneyAmount(typeof form.get("eur") === "string" ? String(form.get("eur")) : null);
      const ils = parseMoneyAmount(typeof form.get("ils") === "string" ? String(form.get("ils")) : null);
      const annualEur = eur === null ? null : annualAmountFromMonthly(eur);
      const annualIls = ils === null ? null : annualAmountFromMonthly(ils);
      const fixedIdentity = [monthly, annual].some((offer) => offer?.stripeProductId);
      if (!title || title.length > 80 || !selected.length ||
          new Set(selected).size !== selected.length || annualEur === null || annualIls === null ||
          (fixedIdentity && [monthly, annual].some((offer) => offer?.stripeProductId &&
            (offer.title !== title || offer.programSlugs.length !== selected.length ||
             selected.some((slug) => !offer.programSlugs.includes(slug)))))) {
        redirect(`${base}?status=invalide`);
      }
      await prisma.$transaction([
        prisma.billingOffer.upsert({
          where: { key: monthlyKey },
          create: { key: monthlyKey, title, programSlugs: selected, interval: "month", eurAmountMinor: eur!, ilsAmountMinor: ils! },
          update: { title, programSlugs: selected, eurAmountMinor: eur!, ilsAmountMinor: ils! },
        }),
        prisma.billingOffer.upsert({
          where: { key: annualKey },
          create: { key: annualKey, title, programSlugs: selected, interval: "year", eurAmountMinor: annualEur, ilsAmountMinor: annualIls },
          update: { title, programSlugs: selected, eurAmountMinor: annualEur, ilsAmountMinor: annualIls },
        }),
      ]);
    } else {
      // Les deux brouillons doivent refléter une seule offre commerciale.
      if (!monthly || !annual || !monthly.eurAmountMinor || !monthly.ilsAmountMinor ||
          annual.eurAmountMinor !== annualAmountFromMonthly(monthly.eurAmountMinor) ||
          annual.ilsAmountMinor !== annualAmountFromMonthly(monthly.ilsAmountMinor) ||
          monthly.title !== annual.title || monthly.programSlugs.length !== annual.programSlugs.length ||
          monthly.programSlugs.some((slug) => !annual.programSlugs.includes(slug)) ||
          !process.env.STRIPE_SECRET_KEY) {
        redirect(`${base}?status=configuration`);
      }
      const programs = await prisma.program.findMany({
        where: { slug: { in: monthly.programSlugs } },
        select: { slug: true },
      });
      if (programs.length !== monthly.programSlugs.length)
        redirect(`${base}?status=configuration`);
      const stripe = getStripeClient();
      const preparedMonthly = await prepareStripeOffer(monthly, stripe);
      const preparedAnnual = await prepareStripeOffer(annual, stripe);
      // La vente des deux durées devient visible dans une seule transaction.
      await prisma.$transaction([
        prisma.billingOffer.update({
          where: { key: preparedMonthly.key },
          data: { stripeProductId: preparedMonthly.productId, currentEurPrice: preparedMonthly.eurId,
            currentIlsPrice: preparedMonthly.ilsId, published: true },
        }),
        prisma.billingOffer.update({
          where: { key: preparedAnnual.key },
          data: { stripeProductId: preparedAnnual.productId, currentEurPrice: preparedAnnual.eurId,
            currentIlsPrice: preparedAnnual.ilsId, published: true },
        }),
      ]);
    }
  } catch (error) {
    // Une erreur Stripe ou base est captée une fois, sans champs du formulaire.
    if (error instanceof Error && error.message === "NEXT_REDIRECT") throw error;
    Sentry.captureException(error);
    redirect(`${base}?status=erreur`);
  }
  for (const path of paths) revalidatePath(path);
  redirect(`${base}?status=${operation === "save" ? "enregistre" : operation === "publish" ? "publie" : "desactive"}`);
}

"use server";

// Le tarif mensuel publié sert aussi de base au prix unique septembre-juillet.
// Les anciens prix annuels restent en base pour interpréter l'historique.
import * as Sentry from "@sentry/nextjs";
import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { parseMoneyAmount } from "@/lib/billing/catalog-rules";
import { getStripeClient, STRIPE_PRODUCT_TAX_CODE } from "@/lib/billing/stripe-client";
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
        { name: offer.title, tax_code: STRIPE_PRODUCT_TAX_CODE,
          metadata: { offerKey: offer.key } },
        { idempotencyKey: `billing-product:${offer.key}` },
      );
  if (product.deleted) throw new Error("Produit Stripe archivé");
  if (product.name !== offer.title || product.tax_code !== STRIPE_PRODUCT_TAX_CODE) {
    // Le code fiscal est fixé sur le produit, partagé par le mensuel et la
    // saison. Les anciens prix gardent leur instantané de programmes.
    await stripe.products.update(product.id, {
      name: offer.title, tax_code: STRIPE_PRODUCT_TAX_CODE,
    });
  }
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
    const samePrograms = prior?.programSlugs.length === offer.programSlugs.length &&
      prior.programSlugs.every((slug) => offer.programSlugs.includes(slug));
    if (prior?.amountMinor === wanted && samePrograms) {
      const oldPrice = await stripe.prices.retrieve(prior.stripePriceId);
      if (oldPrice.active && oldPrice.currency.toUpperCase() === currency &&
          oldPrice.unit_amount === wanted && oldPrice.recurring?.interval === offer.interval) {
        return prior.stripePriceId;
      }
    }
    const programVersion = createHash("sha256").update([...offer.programSlugs].sort().join("|")).digest("hex").slice(0, 12);
    const created = await stripe.prices.create(
      {
        product: product.id,
        currency: currency.toLowerCase(),
        unit_amount: wanted,
        recurring: { interval: offer.interval as "month" | "year" },
        metadata: { offerKey: offer.key },
      },
      {
        idempotencyKey: `billing-price:${offer.key}:${product.id}:${currency}:${offer.interval}:${wanted}:${programVersion}:${priorId ?? "first"}`,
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
    const monthly = byKey.get(monthlyKey);
    const oldAnnualKey = offerKeyForInterval(pack, "year", historicalInterval);

    if (operation === "disable") {
      await prisma.billingOffer.updateMany({
        where: { key: { in: [monthlyKey, oldAnnualKey] } },
        data: { published: false },
      });
    } else if (operation === "save") {
      const title = typeof form.get("title") === "string" ? String(form.get("title")).trim() : "";
      const selected = form.getAll("programs").map(String).filter((slug) => slugs.includes(slug));
      const eur = parseMoneyAmount(typeof form.get("eur") === "string" ? String(form.get("eur")) : null);
      const ils = parseMoneyAmount(typeof form.get("ils") === "string" ? String(form.get("ils")) : null);
      const historicalUse = await prisma.stripeSubscription.count({ where: { offerKey: monthlyKey } });
      const fixedIdentity = !!monthly?.published || historicalUse > 0;
      if (!title || title.length > 80 || !selected.length ||
          new Set(selected).size !== selected.length || eur === null || ils === null ||
          (fixedIdentity && (monthly?.title !== title || monthly.programSlugs.length !== selected.length ||
            selected.some((slug) => !monthly.programSlugs.includes(slug))))) {
        redirect(`${base}?status=invalide`);
      }
      await prisma.$transaction(async (tx) => {
        await tx.billingOffer.upsert({
          where: { key: monthlyKey },
          create: { key: monthlyKey, title, programSlugs: selected, interval: "month", eurAmountMinor: eur, ilsAmountMinor: ils },
          update: { title, programSlugs: selected, eurAmountMinor: eur, ilsAmountMinor: ils },
        });
        await tx.billingOffer.updateMany({ where: { key: oldAnnualKey }, data: { published: false } });
      });
    } else {
      if (!monthly || !monthly.eurAmountMinor || !monthly.ilsAmountMinor || !process.env.STRIPE_SECRET_KEY) {
        redirect(`${base}?status=configuration`);
      }
      const programs = await prisma.program.findMany({
        where: { slug: { in: monthly.programSlugs } },
        select: { slug: true },
      });
      if (programs.length !== monthly.programSlugs.length)
        redirect(`${base}?status=configuration`);
      const stripe = getStripeClient();
      const prepared = await prepareStripeOffer(monthly, stripe);
      // Le prix unique saisonnier est calculé à la demande depuis ce prix
      // mensuel publié ; aucun second prix récurrent n'est créé chez Stripe.
      await prisma.$transaction(async (tx) => {
        await tx.billingOffer.update({
          where: { key: prepared.key },
          data: { stripeProductId: prepared.productId, currentEurPrice: prepared.eurId,
            currentIlsPrice: prepared.ilsId, published: true },
        });
        await tx.billingOffer.updateMany({ where: { key: oldAnnualKey }, data: { published: false } });
      });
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

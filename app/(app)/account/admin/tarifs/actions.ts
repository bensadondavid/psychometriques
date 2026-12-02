"use server";

// Mutation du catalogue administrateur.
// « save » garde un brouillon local ; « publish » crée les prix chez Stripe ;
// « disable » empêche seulement les nouveaux achats, sans effacer l'historique.
import * as Sentry from "@sentry/nextjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { getStripeClient } from "@/lib/billing/stripe-client";
import { parseMoneyAmount } from "@/lib/billing/catalog-rules";
import { prisma } from "@/lib/database/prisma";
import { parseSelectableOffer } from "@/lib/offers/selection";

const paths = ["/account/admin/tarifs", "/account/abonnement", "/tarifs"];
const slugs = ["psychometriques", "amirnet", "yaelnet"];
const base = "/account/admin/tarifs";

export async function updateBillingOffer(form: FormData) {
  // Une Server Action est appelable directement par HTTP : le layout admin
  // ne suffit pas, on revérifie le rôle et la suspension ici.
  const session = await getCurrentSession();
  if (!session || !(await isActiveAdmin(session.user.id)))
    redirect("/account/home");
  const key = parseSelectableOffer(form.get("key")?.toString());
  const operation = form.get("operation")?.toString();
  if (!key || !["save", "publish", "disable"].includes(operation ?? ""))
    redirect(`${base}?status=invalide`);
  const offerKey = key!;
  const op = operation!;

  try {
    const existing = await prisma.billingOffer.findUnique({
      where: { key: offerKey },
    });
    if (op === "disable") {
      // Les abonnements en cours restent liés à leurs prix historiques.
      if (existing)
        await prisma.billingOffer.update({
          where: { key: offerKey },
          data: { published: false },
        });
    } else if (op === "save") {
      // Le navigateur ne décide ni de la devise ni des programmes autorisés.
      // Les montants sont convertis en centimes avec au plus deux décimales.
      const title = form.get("title")?.toString().trim() ?? "";
      const selected = form
        .getAll("programs")
        .map(String)
        .filter((slug) => slugs.includes(slug));
      const eur = parseMoneyAmount(
        typeof form.get("eur") === "string" ? String(form.get("eur")) : null,
      );
      const ils = parseMoneyAmount(
        typeof form.get("ils") === "string" ? String(form.get("ils")) : null,
      );
      const interval = form.get("interval")?.toString();
      if (
        !title ||
        title.length > 80 ||
        !selected.length ||
        new Set(selected).size !== selected.length ||
        eur === null ||
        ils === null ||
        !["month", "year"].includes(interval ?? "") ||
        (existing?.stripeProductId &&
          (existing.title !== title ||
            existing.interval !== interval ||
            selected.length !== existing.programSlugs.length ||
            selected.some((slug) => !existing.programSlugs.includes(slug))))
      ) {
        redirect(`${base}?status=invalide`);
      }

      // Après création d'un produit Stripe, son nom, sa durée et ses droits
      // sont figés : les changer modifierait le sens des anciens achats.
      await prisma.billingOffer.upsert({
        where: { key: offerKey },
        create: {
          key: offerKey,
          title,
          programSlugs: selected,
          interval: interval!,
          eurAmountMinor: eur,
          ilsAmountMinor: ils,
        },
        update: {
          title,
          programSlugs: selected,
          interval: interval!,
          eurAmountMinor: eur,
          ilsAmountMinor: ils,
        },
      });
    } else {
      // Publication en deux temps : vérifier le brouillon et les programmes,
      // puis créer ou réutiliser le produit et les prix chez Stripe.
      if (
        !existing?.eurAmountMinor ||
        !existing.ilsAmountMinor ||
        !existing.programSlugs.length ||
        !process.env.STRIPE_SECRET_KEY
      ) {
        redirect(`${base}?status=configuration`);
      }
      const programs = await prisma.program.findMany({
        where: { slug: { in: existing.programSlugs } },
        select: { slug: true },
      });
      if (programs.length !== existing.programSlugs.length)
        redirect(`${base}?status=configuration`);
      const stripe = getStripeClient();
      // L'identifiant du produit est stable pour une offre donnée.
      const product = existing.stripeProductId
        ? await stripe.products.retrieve(existing.stripeProductId)
        : await stripe.products.create(
            { name: existing.title, metadata: { offerKey } },
            { idempotencyKey: `billing-product:${offerKey}` },
          );
      if (product.deleted) throw new Error("Produit Stripe archivé");
      if (!existing.stripeProductId)
        await prisma.billingOffer.update({
          where: { key: offerKey },
          data: { stripeProductId: product.id },
        });

      // Les anciens prix restent en base : Stripe peut encore facturer un
      // abonnement existant avec eux après un changement de tarif.
      const current = await prisma.billingPrice.findMany({
        where: {
          stripePriceId: {
            in: [existing.currentEurPrice, existing.currentIlsPrice].filter(
              (id): id is string => !!id,
            ),
          },
        },
      });
      const ensurePrice = async (
        currency: "EUR" | "ILS",
        wanted: number,
        priorId: string | null,
      ) => {
        // Si le prix courant est toujours valable, ne créer aucun objet Stripe.
        const prior = current.find((item) => item.stripePriceId === priorId);
        if (prior?.amountMinor === wanted) {
          const stripePrice = await stripe.prices.retrieve(prior.stripePriceId);
          if (
            stripePrice.active &&
            stripePrice.currency.toUpperCase() === currency &&
            stripePrice.unit_amount === wanted &&
            stripePrice.recurring?.interval === existing.interval
          )
            return prior.stripePriceId;
        }
        const created = await stripe.prices.create(
          {
            product: product.id,
            currency: currency.toLowerCase(),
            unit_amount: wanted,
            recurring: { interval: existing.interval as "month" | "year" },
            metadata: { offerKey },
          },
          {
            idempotencyKey: `billing-price:${offerKey}:${product.id}:${currency}:${existing.interval}:${wanted}:${priorId ?? "first"}`,
          },
        );
        await prisma.billingPrice.upsert({
          where: { stripePriceId: created.id },
          create: {
            stripePriceId: created.id,
            offerKey,
            currency,
            amountMinor: wanted,
            programSlugs: existing.programSlugs,
          },
          update: {},
        });
        return created.id;
      };
      const eurId = await ensurePrice(
        "EUR",
        existing.eurAmountMinor,
        existing.currentEurPrice,
      );
      const ilsId = await ensurePrice(
        "ILS",
        existing.ilsAmountMinor,
        existing.currentIlsPrice,
      );
      // La mise en vente devient visible seulement quand les deux prix sont
      // enregistrés localement ; un échec partiel peut être rejoué sans perte.
      await prisma.billingOffer.update({
        where: { key: offerKey },
        data: {
          stripeProductId: product.id,
          currentEurPrice: eurId,
          currentIlsPrice: ilsId,
          published: true,
        },
      });
    }
  } catch (error) {
    // Les erreurs externes sont signalées sans montants de formulaire, jetons ni données d'élève.
    if (error instanceof Error && error.message === "NEXT_REDIRECT")
      throw error;
    Sentry.captureException(error);
    redirect(`${base}?status=erreur`);
  }
  // Les pages concernées relisent le catalogue après la mutation.
  for (const path of paths) revalidatePath(path);
  redirect(
    `${base}?status=${op === "save" ? "enregistre" : op === "publish" ? "publie" : "desactive"}`,
  );
}

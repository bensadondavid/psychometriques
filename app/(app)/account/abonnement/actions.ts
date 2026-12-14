"use server";

// L'essai est activé dans notre base sans créer de client, abonnement ou
// moyen de paiement Stripe. La clé primaire userId interdit un second essai.
import * as Sentry from "@sentry/nextjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { readStripeCatalog } from "@/lib/billing/stripe-catalog";
import { readSeasonCatalog } from "@/lib/billing/season-catalog";
import { seasonPrice } from "@/lib/billing/season";
import { trialEndsAt } from "@/lib/billing/program-trial";
import { prisma } from "@/lib/database/prisma";
import { parseSelectableOffer } from "@/lib/offers/selection";

export async function startProgramTrial(form: FormData) {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  const rawOffer = form.get("offer");
  const key = parseSelectableOffer(typeof rawOffer === "string" ? rawOffer : null);
  if (!key) redirect("/account/abonnement?trial=indisponible");
  const destination = `/account/abonnement?offer=${encodeURIComponent(key)}`;
  let result = "erreur";

  try {
    // Seules les formules publiées, avec leurs deux prix validés, ouvrent un essai.
    // Les droits sont une copie figée de l'offre au moment de l'activation.
    const [monthly, seasonal] = await Promise.all([readStripeCatalog(), readSeasonCatalog()]);
    const offer = [...monthly, ...seasonal.filter((candidate) =>
      seasonPrice(candidate.monthlyMinor.EUR, new Date()) &&
      seasonPrice(candidate.monthlyMinor.ILS, new Date()))]
      .find((candidate) => candidate.key === key);
    if (!offer) result = "indisponible";
    else {
      result = await prisma.$transaction(async (tx) => {
        const now = new Date();
        const [user, previousTrial, activeAccess, previousPayment, programs] = await Promise.all([
          tx.user.findUnique({ where: { id: session.user.id },
            select: { banned: true, emailVerified: true } }),
          tx.programTrial.findUnique({ where: { userId: session.user.id }, select: { userId: true } }),
          tx.programAccess.findFirst({ where: { userId: session.user.id, revokedAt: null,
            endsAt: { gt: now }, program: { slug: { in: offer.programSlugs } } }, select: { id: true } }),
          tx.stripePayment.findFirst({ where: { userId: session.user.id,
            status: { in: ["PAID", "PARTIALLY_REFUNDED"] } }, select: { id: true } }),
          tx.program.findMany({ where: { slug: { in: offer.programSlugs }, status: "PUBLISHED" },
            select: { slug: true } }),
        ]);
        // L'administrateur peut aussi tester l'essai sur son propre compte ;
        // son rôle ne transforme pas une adresse vérifiée en refus d'e-mail.
        if (!user || user.banned) return "compte";
        if (!user.emailVerified) return "email";
        if (previousTrial || activeAccess || previousPayment) return "deja-utilise";
        if (programs.length !== offer.programSlugs.length) return "indisponible";
        await tx.programTrial.create({
          data: { userId: session.user.id, offerKey: key,
            programSlugs: offer.programSlugs, startedAt: now, endsAt: trialEndsAt(now) },
        });
        return "commence";
      });
    }
  } catch (error) {
    // Deux clics concurrents peuvent rencontrer la contrainte unique : c'est
    // un refus métier attendu, sans événement Sentry ni deuxième droit.
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002")
      result = "deja-utilise";
    else Sentry.captureException(new Error("program_trial_start_failed"));
  }

  if (result === "commence") {
    // Le menu du layout doit refléter immédiatement le nouveau droit d'essai.
    revalidatePath("/account", "layout");
    for (const path of ["/account/abonnement", "/account/programmes", "/account/lecons",
      "/account/exercices", "/account/tests", "/account/home"])
      revalidatePath(path);
  }
  redirect(`${destination}&trial=${result}`);
}

import * as Sentry from "@sentry/nextjs";
import { prisma } from "@/lib/database/prisma";
import { publicPrograms } from "@/lib/content/catalog";
import { isActiveTrial } from "@/lib/billing/program-trial";

/** Programs visible in the signed-in account, based on current verified access. */
export async function getAccessiblePrograms(userId: string) {
  const now = new Date();

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { role: true, banned: true },
    });
    if (!user || user.banned) return [];

    // L'essai est lu pour ce seul compte ; son contenu n'entre jamais dans un
    // cache partagé. Sa date de fin est recontrôlée à chaque requête.
    const [trial, seasonal] = user.role === "admin" ? [null, []] : await Promise.all([
      prisma.programTrial.findUnique({ where: { userId },
        select: { startedAt: true, endsAt: true, revokedAt: true, programSlugs: true } }),
      prisma.seasonPurchase.findMany({ where: { userId, status: "PAID",
        seasonStartsAt: { lte: now }, seasonEndsAt: { gt: now } },
        select: { programSlugs: true }, take: 20 }),
    ]);
    const trialSlugs = trial && isActiveTrial(trial, now) ? trial.programSlugs : [];
    const seasonSlugs = seasonal.flatMap((purchase) => purchase.programSlugs);
    return await prisma.program.findMany({
      where: {
        slug: { in: publicPrograms.map((program) => program.slug) },
        ...(user.role === "admin"
          ? {}
          : {
              status: "PUBLISHED" as const,
              OR: [
                { accesses: { some: {
                  userId,
                  startsAt: { lte: now },
                  endsAt: { gt: now },
                  revokedAt: null,
                } } },
                { slug: { in: trialSlugs } },
                { slug: { in: seasonSlugs } },
              ],
            }),
      },
      select: { id: true, slug: true, name: true, status: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    });
  } catch (error) {
    // Un échec de lecture ferme l'accès ; il doit néanmoins être visible en surveillance.
    Sentry.captureException(error);
    console.error("Accessible programs lookup failed", error);
    return [];
  }
}

/** Resolve the current database role, then the effective program entitlement. */
export async function getProgramAuthorization(
  userId: string,
  programSlug: string,
) {
  const now = new Date();

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { role: true, banned: true },
    });
    if (!user || user.banned) return { allowed: false, isAdmin: false };
    if (user.role === "admin") return { allowed: true, isAdmin: true };

    const [access, trial, season] = await Promise.all([
      prisma.programAccess.findFirst({
      where: {
        userId,
        program: { slug: programSlug, status: "PUBLISHED" },
        startsAt: { lte: now },
        endsAt: { gt: now },
        revokedAt: null,
      },
      select: { id: true },
      }),
      prisma.programTrial.findUnique({
        where: { userId },
        select: { startedAt: true, endsAt: true, revokedAt: true, programSlugs: true },
      }),
      prisma.seasonPurchase.findFirst({ where: { userId, status: "PAID",
        seasonStartsAt: { lte: now }, seasonEndsAt: { gt: now },
        programSlugs: { has: programSlug } }, select: { id: true } }),
    ]);
    if (access) return { allowed: true, isAdmin: false };
    if (season) {
      const published = await prisma.program.findFirst({ where: { slug: programSlug, status: "PUBLISHED" },
        select: { id: true } });
      if (published) return { allowed: true, isAdmin: false };
    }
    if (trial && isActiveTrial(trial, now) && trial.programSlugs.includes(programSlug)) {
      const published = await prisma.program.findFirst({
        where: { slug: programSlug, status: "PUBLISHED" },
        select: { id: true },
      });
      if (published) return { allowed: true, isAdmin: false };
    }

    return { allowed: false, isAdmin: false };
  } catch (error) {
    // A missing migration or database outage must never expose paid content.
    Sentry.captureException(error);
    console.error("Program access lookup failed", error);
    return { allowed: false, isAdmin: false };
  }
}

export async function hasProgramAccess(userId: string, programSlug: string) {
  return (await getProgramAuthorization(userId, programSlug)).allowed;
}

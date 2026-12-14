"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getCurrentSession } from "@/lib/auth/get-current-session";
import { getPublicProgram } from "@/lib/content/catalog";
import { getOwnedDiscovery } from "@/lib/discovery/attempt";
import { prisma } from "@/lib/database/prisma";

export async function saveDiscovery(slug: string) {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  if (!getPublicProgram(slug)) redirect("/account/decouverte");
  const attempt = await getOwnedDiscovery(slug);
  if (!attempt || attempt.status !== "COMPLETED") redirect("/account/decouverte?examen=" + slug);
  if (attempt.userId && attempt.userId !== session.user.id) redirect("/account/home");
  // La contrainte unique en base tranche aussi deux enregistrements simultanés.
  const existing = await prisma.discoveryAttempt.findUnique({
    where: { userId_programId: { userId: session.user.id, programId: attempt.programId } },
    select: { id: true },
  });
  if (existing && existing.id !== attempt.id) redirect(`/account/decouverte?examen=${slug}&enregistre=1`);
  if (!attempt.userId) {
    let claimed;
    try {
      claimed = await prisma.discoveryAttempt.updateMany({
        where: { id: attempt.id, userId: null, status: "COMPLETED",
          claimExpiresAt: { gt: new Date() } },
        data: { userId: session.user.id, claimTokenHash: null, claimExpiresAt: null },
      });
    } catch (error) {
      // Une autre requête a pu rattacher la découverte pendant ce traitement.
      if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
        redirect(`/account/decouverte?examen=${slug}&enregistre=1`);
      }
      throw error;
    }
    if (claimed.count !== 1) {
      const current = await prisma.discoveryAttempt.findUnique({
        where: { id: attempt.id }, select: { userId: true },
      });
      if (current?.userId !== session.user.id) redirect("/account/home");
    }
  }
  (await cookies()).delete(`discovery_${slug}`);
  redirect(`/account/decouverte?examen=${slug}&enregistre=1`);
}

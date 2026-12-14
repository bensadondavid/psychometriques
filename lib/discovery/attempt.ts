import { createHash } from "node:crypto";
import { cookies } from "next/headers";

import { prisma } from "@/lib/database/prisma";
import { getPublicProgram } from "@/lib/content/catalog";
import { getCurrentSession } from "@/lib/auth/get-current-session";
import { parseDiscoverySnapshot, type DiscoverySnapshot } from "./snapshot";

function cookieName(slug: string) { return `discovery_${slug}`; }
function hash(token: string) { return createHash("sha256").update(token).digest("hex"); }

export async function getDiscoverySeries(slug: string) {
  if (!getPublicProgram(slug)) return null;
  return prisma.exercise.findFirst({
    where: { kind: "DISCOVERY", status: "PUBLISHED", program: { slug, status: "PUBLISHED" } },
    select: { id: true, title: true, programId: true, questions: {
      orderBy: { position: "asc" },
      select: { question: { select: {
        id: true, version: true, status: true, programId: true, statement: true,
        explanation: true, language: true, imagePath: true,
        chapter: { select: { name: true } },
        passage: { select: { title: true, text: true, language: true, status: true } },
        options: { orderBy: { position: "asc" }, select: { id: true, text: true, isCorrect: true } },
      } } },
    } },
  });
}

export function isReadyDiscoverySeries(series: NonNullable<Awaited<ReturnType<typeof getDiscoverySeries>>>) {
  return series.questions.length === 20 && series.questions.every(({ question }) =>
    question.programId === series.programId && question.status === "PUBLISHED" &&
    (!question.passage || question.passage.status === "PUBLISHED") &&
    !question.imagePath && // Figure rendering is not yet part of this reader.
    question.options.length === 4 && question.options.filter((option) => option.isCorrect).length === 1);
}

// La découverte appartient à l'élève dès la première question. Le jeton
// historique sert seulement à récupérer une tentative commencée auparavant.
export async function startDiscovery(slug: string): Promise<"started" | "existing" | "unavailable" | "unauthenticated"> {
  const session = await getCurrentSession();
  if (!session) return "unauthenticated";
  const saved = await prisma.discoveryAttempt.findFirst({
    where: { userId: session.user.id, program: { slug } },
    select: { id: true },
  });
  if (saved) return "existing";
  const current = await getOwnedDiscovery(slug);
  if (current && !current.userId) {
    try {
      const claimed = await prisma.discoveryAttempt.updateMany({
        where: { id: current.id, userId: null, claimExpiresAt: { gt: new Date() } },
        data: { userId: session.user.id, claimTokenHash: null, claimExpiresAt: null },
      });
      if (claimed.count === 1) {
        (await cookies()).delete(cookieName(slug));
        return current.status === "COMPLETED" ? "existing" : "started";
      }
    } catch (error) {
      if (error && typeof error === "object" && "code" in error && error.code === "P2002") return "existing";
      throw error;
    }
  }
  const series = await getDiscoverySeries(slug);
  if (!series || !isReadyDiscoverySeries(series)) return "unavailable";
  try {
    await prisma.discoveryAttempt.create({
      data: {
        userId: session.user.id, exerciseId: series.id, programId: series.programId, mode: "EXAM",
      questions: { create: series.questions.map(({ question }, index) => ({
        questionId: question.id, position: index + 1, questionVersion: question.version,
        snapshot: {
          statement: question.statement, explanation: question.explanation,
          language: question.language, chapter: question.chapter.name,
          passage: question.passage ? { title: question.passage.title, text: question.passage.text,
            language: question.passage.language } : null,
          options: question.options.map((option) => ({ id: option.id, text: option.text,
            isCorrect: option.isCorrect })),
        } satisfies DiscoverySnapshot,
      })) },
      },
    });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") return "existing";
    throw error;
  }
  return "started";
}

export async function getOwnedDiscovery(slug: string) {
  if (!getPublicProgram(slug)) return null;
  const session = await getCurrentSession();
  if (!session) return null;
  const selection = { id: true, status: true, claimExpiresAt: true, userId: true, programId: true,
    exercise: { select: { title: true, kind: true, program: { select: { slug: true } } } },
    questions: { orderBy: { position: "asc" as const }, select: {
      id: true, position: true, snapshot: true, answer: { select: { value: true, isCorrect: true } },
    } },
  } as const;
  const owned = await prisma.discoveryAttempt.findFirst({
    where: { userId: session.user.id, program: { slug }, exercise: { kind: "DISCOVERY" } },
    select: selection,
  });
  if (owned) {
    const questions = owned.questions.map((question) => ({ ...question, snapshot: parseDiscoverySnapshot(question.snapshot) }));
    if (questions.some((question) => !question.snapshot)) return null;
    return { ...owned, questions: questions as (typeof questions[number] & { snapshot: DiscoverySnapshot })[] };
  }
  const token = (await cookies()).get(cookieName(slug))?.value;
  if (!token || token.length > 100) return null;
  const attempt = await prisma.discoveryAttempt.findUnique({
    where: { claimTokenHash: hash(token) },
    select: selection,
  });
  if (!attempt || attempt.claimExpiresAt === null || attempt.claimExpiresAt <= new Date() ||
      attempt.exercise.kind !== "DISCOVERY" || attempt.exercise.program.slug !== slug) return null;
  if (attempt.userId && session.user.id !== attempt.userId) return null;
  const questions = attempt.questions.map((question) => ({
    ...question, snapshot: parseDiscoverySnapshot(question.snapshot),
  }));
  if (questions.some((question) => !question.snapshot)) return null;
  return { ...attempt, questions: questions as (typeof questions[number] & { snapshot: DiscoverySnapshot })[] };
}

export async function answerDiscovery(slug: string, questionId: string, optionId: string) {
  const session = await getCurrentSession();
  if (!session) return false;
  const attempt = await getOwnedDiscovery(slug);
  if (!attempt || attempt.userId !== session.user.id || attempt.status !== "IN_PROGRESS") return false;
  const next = attempt.questions.find((question) => !question.answer);
  if (!next || next.id !== questionId || next.answer ||
      !next.snapshot.options.some((option) => option.id === optionId)) return false;
  const correct = next.snapshot.options.find((option) => option.id === optionId)!.isCorrect;
  try {
    await prisma.$transaction(async (tx) => {
      await tx.discoveryAttemptAnswer.create({
        data: { attemptQuestionId: next.id, value: { optionId }, isCorrect: correct },
      });
      if (next.position === attempt.questions.length) {
        await tx.discoveryAttempt.updateMany({
          where: { id: attempt.id, status: "IN_PROGRESS" },
          data: { status: "COMPLETED", completedAt: new Date() },
        });
      }
    });
  } catch (error) {
    // A concurrent double submission cannot replace an existing answer.
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") return false;
    throw error;
  }
  return true;
}

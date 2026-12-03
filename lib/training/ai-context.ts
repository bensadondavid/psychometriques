// Contrat neutre pour une future IA pédagogique. Ce service ne fait aucun appel
// externe et sépare les faits calculés des hypothèses qu'une IA pourra proposer.
import { getProgramAuthorization } from "@/lib/auth/has-program-access";
import { prisma } from "@/lib/database/prisma";
import { getOwnedExerciseAttempt } from "./attempt";

export type PedagogicalContext = {
  attemptId: string;
  observations: {
    firstCorrect: number;
    firstAnswered: number;
    questions: {
      questionId: string;
      competencyIds: string[];
      firstCorrect: boolean;
      hintUsed: boolean;
      durationSeconds: number | null;
      statement: string;
      explanation: string;
    }[];
  };
  approvedLessons: {
    id: string;
    title: string;
    excerpt: string;
    anchor: string | null;
  }[];
};

/** Prépare au plus 20 questions et 5 extraits de leçons publiées. */
export async function buildPedagogicalContext(
  userId: string,
  attemptId: string,
): Promise<PedagogicalContext | null> {
  const attempt = await getOwnedExerciseAttempt(userId, attemptId);
  if (!attempt || attempt.status !== "COMPLETED") return null;
  const competencyIds = [
    ...new Set(attempt.questions.flatMap((item) => item.parsed.competencyIds)),
  ];
  const lessonLinks = competencyIds.length
    ? await prisma.competencyLesson.findMany({
        where: {
          competencyId: { in: competencyIds },
          lesson: { status: "PUBLISHED" },
        },
        select: {
          anchor: true,
          lesson: {
            select: { id: true, title: true, content: true, programId: true },
          },
        },
        take: 5,
      })
    : [];
  // L'accès aux leçons Psychométriques est établi ; les autres programmes
  // attendent leur règle de droits éditoriale et ne fournissent pas d'extrait.
  const mayReadLessons =
    attempt.program.slug === "psychometriques" &&
    (await getProgramAuthorization(userId, "psychometriques")).allowed;
  return {
    attemptId,
    observations: {
      firstCorrect: attempt.result?.firstCorrect ?? 0,
      firstAnswered: attempt.result?.firstAnswered ?? 0,
      questions: attempt.questions.slice(0, 20).map((item) => ({
        questionId: item.questionId,
        competencyIds: item.parsed.competencyIds,
        firstCorrect: item.answers[0]?.isCorrect === true,
        hintUsed: item.helps.some((help) => help.kind === "HINT"),
        durationSeconds: item.answers[0]?.durationSeconds ?? null,
        statement: item.parsed.statement.slice(0, 2000),
        explanation: item.parsed.explanation.slice(0, 2000),
      })),
    },
    approvedLessons: mayReadLessons
      ? lessonLinks
          .filter((link) => link.lesson.programId === attempt.programId)
          .map((link) => ({
            id: link.lesson.id,
            title: link.lesson.title,
            excerpt: (link.lesson.content ?? "").slice(0, 2500),
            anchor: link.anchor,
          }))
      : [],
  };
}

/** À utiliser avant d'afficher une proposition de question venue d'un fournisseur IA. */
export async function validateSuggestedQuestion(
  userId: string,
  programSlug: string,
  questionId: string,
) {
  if (!(await getProgramAuthorization(userId, programSlug)).allowed)
    return false;
  const program = await prisma.program.findUnique({
    where: { slug: programSlug },
    select: { id: true },
  });
  if (!program) return false;
  const question = await prisma.question.findFirst({
    where: {
      id: questionId,
      programId: program.id,
      status: "PUBLISHED",
      editorialReviewedAt: { not: null },
    },
    select: { id: true },
  });
  return !!question;
}

/** Vérifie aussi les liens de leçon suggérés avant qu'ils atteignent l'élève. */
export async function validateSuggestedLesson(
  userId: string,
  programSlug: string,
  lessonId: string,
) {
  if (
    programSlug !== "psychometriques" ||
    !(await getProgramAuthorization(userId, programSlug)).allowed
  )
    return false;
  const program = await prisma.program.findUnique({
    where: { slug: programSlug },
    select: { id: true },
  });
  if (!program) return false;
  const lesson = await prisma.lesson.findFirst({
    where: { id: lessonId, programId: program.id, status: "PUBLISHED" },
    select: { id: true },
  });
  return !!lesson;
}

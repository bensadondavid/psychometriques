// Proposition et tirage pédagogique sans fournisseur IA. Les seuils sont
// regroupés ici pour pouvoir être ajustés après observation de vraies séries.
import { prisma } from "@/lib/database/prisma";
import { getProgramAuthorization } from "@/lib/auth/has-program-access";
import { loadReadyQuestions } from "./catalog";
import { loadCandidateWindow, selectTrainingQuestions } from "./selection";

export const trainingRules = {
  desiredQuestions: 20,
  minimumQuestions: 1,
  candidateLimit: 160,
  recentHistoryLimit: 200,
  minimumEvidence: 5,
  minimumDistinct: 4,
  difficultyThreshold: 0.6,
  reviewAfterDays: 7,
} as const;

/** Retourne une prochaine action explicable, sans déclarer une maîtrise certaine. */
export async function recommendNextExercise(
  userId: string,
  programSlug: string,
) {
  if (!(await getProgramAuthorization(userId, programSlug)).allowed)
    return null;
  const program = await prisma.program.findUnique({
    where: { slug: programSlug },
    select: { id: true },
  });
  if (!program) return null;
  const progress = await prisma.competencyProgress.findMany({
    where: {
      userId,
      competency: { programId: program.id, status: "PUBLISHED" },
    },
    select: {
      firstAttempts: true,
      firstCorrect: true,
      recentQuestionIds: true,
      lastPracticedAt: true,
      competency: { select: { chapterId: true, title: true } },
    },
    orderBy: { lastPracticedAt: "desc" },
    take: 40,
  });
  const enough = progress.filter(
    (item) =>
      item.firstAttempts >= trainingRules.minimumEvidence &&
      item.recentQuestionIds.length >= trainingRules.minimumDistinct,
  );
  const difficulty = enough.find(
    (item) =>
      item.firstCorrect / item.firstAttempts <
      trainingRules.difficultyThreshold,
  );
  if (difficulty)
    return {
      kind: "personalized" as const,
      chapterId: difficulty.competency.chapterId,
      objective: `Revoir ${difficulty.competency.title}`,
      reason:
        "Plusieurs réponses initiales indiquent une difficulté possible sur cette notion.",
      targetMinutes: 20,
    };
  const overdue = enough.find(
    (item) =>
      Date.now() - item.lastPracticedAt.getTime() >
      trainingRules.reviewAfterDays * 86_400_000,
  );
  if (overdue)
    return {
      kind: "personalized" as const,
      chapterId: overdue.competency.chapterId,
      objective: `Réviser ${overdue.competency.title}`,
      reason: "Cette notion n'a pas été travaillée récemment.",
      targetMinutes: 20,
    };
  const prepared = await prisma.exercise.findFirst({
    where: {
      programId: program.id,
      status: "PUBLISHED",
      kind: { in: ["PREPARED", "LESSON_PRACTICE"] },
      questions: { some: {} },
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: { id: true, title: true, objective: true, targetMinutes: true },
  });
  return prepared
    ? {
        kind: "prepared" as const,
        seriesId: prepared.id,
        objective: prepared.objective ?? prepared.title,
        reason:
          "Une série préparée permet de poursuivre la progression sans diagnostic prématuré.",
        targetMinutes: prepared.targetMinutes ?? 20,
      }
    : null;
}

/** Une série personnalisée est composée uniquement au clic de démarrage. */
export async function startChapterExercise(
  userId: string,
  chapterId: string,
  requestKey: string,
  mode: "LEARNING" | "EXAM",
  targetCompetencyId?: string,
) {
  if (!/^[a-f0-9-]{36}$/.test(requestKey)) return null;
  const chapter = await prisma.questionChapter.findUnique({
    where: { id: chapterId },
    select: {
      id: true,
      programId: true,
      name: true,
      program: { select: { slug: true } },
    },
  });
  if (
    !chapter ||
    !(await getProgramAuthorization(userId, chapter.program.slug)).allowed
  )
    return null;
  const startKey = `${userId}:${requestKey}`;
  const prior = await prisma.trainingAttempt.findUnique({
    where: { startKey },
    select: { id: true, userId: true },
  });
  if (prior) return prior.userId === userId ? prior.id : null;

  // L'historique et la fenêtre de candidats restent bornés pour Neon.
  const recent = await prisma.trainingAttemptQuestion.findMany({
    where: { chapterId, attempt: { userId, kind: "EXERCISE" } },
    orderBy: [{ attempt: { startedAt: "desc" } }, { position: "asc" }],
    take: trainingRules.recentHistoryLimit,
    select: {
      questionId: true,
      attemptId: true,
      difficulty: true,
      answers: { where: { number: 1 }, take: 1, select: { isCorrect: true } },
    },
  });
  const previousAttemptId = recent[0]?.attemptId;
  const previousQuestionIds = new Set(
    recent
      .filter((item) => item.attemptId === previousAttemptId)
      .map((item) => item.questionId),
  );
  const seenQuestionIds = new Set(recent.map((item) => item.questionId));
  const missedQuestionIds = new Set(
    recent
      .filter((item) => item.answers[0]?.isCorrect === false)
      .map((item) => item.questionId),
  );
  // Read the passage ID for the restart point only.
  const cursor = recent[0]
    ? await prisma.question.findUnique({
        where: { id: recent[0].questionId },
        select: { id: true, passageId: true },
      })
    : null;
  const where = {
    chapterId,
    ...(targetCompetencyId ? { competencies: { some: { competencyId: targetCompetencyId, isPrimary: true, competency: { status: "PUBLISHED" as const } } } } : {}),
    status: "PUBLISHED" as const,
    editorialReviewedAt: { not: null },
    OR: [{ passageId: null }, { passage: { status: "PUBLISHED" as const } }],
  };
  const select = {
    id: true,
    chapterId: true,
    passageId: true,
    difficulty: true,
    competencies: {
      where: { competency: { status: "PUBLISHED" as const } },
      select: { competencyId: true },
    },
  } as const;
  const candidates = await loadCandidateWindow(
    (page) =>
      prisma.question.findMany({
        ...page,
        where: { ...where, AND: page.where },
        select,
      }),
    previousQuestionIds,
    cursor ?? undefined,
    trainingRules.candidateLimit,
    trainingRules.desiredQuestions,
  );
  if (!candidates.length) return null;

  // Un bord de fenêtre peut couper un groupe de questions liées à un texte.
  // Les groupes incomplets sont écartés en une seule requête groupée.
  const passageIds = [
    ...new Set(
      candidates
        .map((item) => item.passageId)
        .filter((id): id is string => !!id),
    ),
  ];
  const counts = passageIds.length
    ? await prisma.question.groupBy({
        by: ["passageId"],
        where: {
          chapterId,
          status: "PUBLISHED",
          passageId: { in: passageIds },
        },
        _count: { id: true },
      })
    : [];
  const expected = new Map(counts.map((row) => [row.passageId, row._count.id]));
  const present = new Map<string, number>();
  for (const candidate of candidates)
    if (candidate.passageId)
      present.set(
        candidate.passageId,
        (present.get(candidate.passageId) ?? 0) + 1,
      );
  const complete = candidates.filter(
    (item) =>
      !item.passageId ||
      present.get(item.passageId) === expected.get(item.passageId),
  );
  const progress = await prisma.competencyProgress.findMany({
    where: { userId, competency: { chapterId, status: "PUBLISHED" } },
    select: {
      competencyId: true,
      firstAttempts: true,
      firstCorrect: true,
      recentQuestionIds: true,
      lastPracticedAt: true,
    },
    take: 80,
  });
  const enough = progress.filter(
    (item) =>
      item.firstAttempts >= trainingRules.minimumEvidence &&
      item.recentQuestionIds.length >= trainingRules.minimumDistinct,
  );
  const priority = new Set(
    enough
      .filter(
        (item) =>
          item.firstCorrect / item.firstAttempts <
          trainingRules.difficultyThreshold,
      )
      .map((item) => item.competencyId),
  );
  const review = new Set(
    enough
      .filter(
        (item) =>
          Date.now() - item.lastPracticedAt.getTime() >
          trainingRules.reviewAfterDays * 86_400_000,
      )
      .map((item) => item.competencyId),
  );
  // Le niveau recule après des erreurs et avance d’un cran après des réussites
  // initiales répétées ; une seule réponse ne modifie pas ce réglage.
  const graded = recent.slice(0, 10).filter((item) => item.answers.length);
  const meanDifficulty = graded.length
    ? graded.reduce((sum, item) => sum + item.difficulty, 0) / graded.length
    : 2;
  const successRate = graded.length
    ? graded.filter((item) => item.answers[0].isCorrect).length / graded.length
    : null;
  const targetDifficulty =
    successRate === null
      ? 2
      : successRate < 0.5
        ? Math.max(1, Math.floor(meanDifficulty))
        : successRate > 0.8
          ? Math.min(5, Math.ceil(meanDifficulty) + 1)
          : Math.round(meanDifficulty);
  const selected = selectTrainingQuestions({
    candidates: complete.map((item) => ({
      id: item.id,
      chapterId: item.chapterId,
      passageId: item.passageId,
      difficulty: item.difficulty,
      competencyIds: item.competencies.map((link) => link.competencyId),
    })),
    previousQuestionIds,
    seenQuestionIds,
    missedQuestionIds,
    priorityCompetencyIds: priority,
    reviewCompetencyIds: review,
    targetDifficulty,
    count: trainingRules.desiredQuestions,
  });
  if (selected.length < trainingRules.minimumQuestions) return null;
  const snapshots = await loadReadyQuestions(
    chapter.programId,
    selected.map((item) => item.id),
  );
  if (!snapshots) return null;
  const reason = targetCompetencyId
    ? `Entraînement sur la compétence choisie dans ${chapter.name}.`
    : priority.size
    ? `Travail ciblé sur ${chapter.name} après plusieurs difficultés observées.`
    : review.size
      ? `Révision de ${chapter.name} après une période sans pratique.`
      : `Progression dans ${chapter.name}, avec priorité aux questions inédites.`;
  try {
    const attempt = await prisma.trainingAttempt.create({
      data: {
        userId,
        programId: chapter.programId,
        startKey,
        kind: "EXERCISE",
        source: "PERSONALIZED",
        mode,
        deadlineAt: mode === "EXAM" ? new Date(Date.now() + 20 * 60_000) : null,
        selectionReason: reason,
        questions: { create: snapshots },
      },
      select: { id: true },
    });
    return attempt.id;
  } catch (error) {
    const existing = await prisma.trainingAttempt.findUnique({
      where: { startKey },
      select: { id: true, userId: true },
    });
    if (existing?.userId === userId) return existing.id;
    throw error;
  }
}


// Keep the existing snapshot, access checks, question history and idempotency
// logic; narrow only the candidate set to the selected primary competency.
export async function startCompetencyExercise(userId: string, competencyId: string, requestKey: string, mode: "LEARNING" | "EXAM") {
  if (!competencyId || competencyId.length > 100) return null;
  const competency = await prisma.competency.findFirst({
    where: { id: competencyId, status: "PUBLISHED", chapter: { domain: "QUANTITATIVE" } },
    select: { id: true, chapterId: true },
  });
  if (!competency) return null;
  return startChapterExercise(userId, competency.chapterId, requestKey, mode, competency.id);
}

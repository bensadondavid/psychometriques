// Lecture et mutations des tentatives d'exercice. Chaque fonction reçoit l'élève
// authentifié et revérifie la propriété et le droit avant d'accéder aux réponses.
import * as Sentry from "@sentry/nextjs";
import { prisma } from "@/lib/database/prisma";
import { getProgramAuthorization } from "@/lib/auth/has-program-access";
import { parseTrainingSnapshot } from "./snapshot";

async function canOpen(userId: string, attemptId: string) {
  const attempt = await prisma.trainingAttempt.findFirst({
    where: { id: attemptId, userId, kind: "EXERCISE" },
    select: { program: { select: { slug: true } } },
  });
  return (
    !!attempt &&
    (await getProgramAuthorization(userId, attempt.program.slug)).allowed
  );
}

/** La page ne reçoit que la tentative de son propriétaire actuel. */
export async function getOwnedExerciseAttempt(
  userId: string,
  attemptId: string,
) {
  if (!(await canOpen(userId, attemptId))) return null;
  const attempt = await prisma.trainingAttempt.findUnique({
    where: { id: attemptId },
    select: {
      id: true,
      userId: true,
      programId: true,
      mode: true,
      status: true,
      source: true,
      selectionReason: true,
      startedAt: true,
      completedAt: true,
      deadlineAt: true,
      exercise: { select: { title: true, objective: true } },
      program: { select: { slug: true, name: true } },
      result: {
        select: { firstCorrect: true, firstAnswered: true, rawPercent: true },
      },
      questions: {
        orderBy: { position: "asc" },
        select: {
          id: true,
          questionId: true,
          position: true,
          chapterId: true,
          snapshot: true,
          snapshotData: { select: { content: true } },
          answers: {
            orderBy: { number: "asc" },
            select: {
              number: true,
              value: true,
              isCorrect: true,
              durationSeconds: true,
            },
          },
          helps: { select: { kind: true, referenceId: true, shownAt: true } },
        },
      },
    },
  });
  if (!attempt || attempt.userId !== userId) return null;
  const questions = attempt.questions.map((question) => ({
    ...question,
    parsed: parseTrainingSnapshot(
      question.snapshotData?.content ?? question.snapshot,
    ),
  }));
  if (questions.some((question) => !question.parsed)) {
    // Une tentative corrompue est masquée à l'élève, mais suivie sans son contenu.
    Sentry.captureException(new Error("Instantané d'exercice illisible"));
    return null;
  }
  return {
    ...attempt,
    questions: questions as ((typeof questions)[number] & {
      parsed: NonNullable<(typeof questions)[number]["parsed"]>;
    })[],
  };
}

/** Une réponse est identifiée par son rang : un double envoi ne crée pas un essai supplémentaire. */
export async function submitExerciseAnswer(
  userId: string,
  attemptId: string,
  questionId: string,
  optionId: string,
  expectedNumber: number,
  durationSeconds: number | null,
) {
  if (!(await canOpen(userId, attemptId)) || ![1, 2].includes(expectedNumber))
    return false;
  return prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${attemptId}))`;
    const attempt = await tx.trainingAttempt.findUnique({
      where: { id: attemptId },
      select: { status: true, userId: true, mode: true, deadlineAt: true },
    });
    if (
      !attempt ||
      attempt.userId !== userId ||
      attempt.status !== "IN_PROGRESS" ||
      (attempt.mode === "EXAM" &&
        attempt.deadlineAt &&
        attempt.deadlineAt <= new Date())
    )
      return false;
    const question = await tx.trainingAttemptQuestion.findFirst({
      where: { id: questionId, attemptId },
      select: {
        id: true,
        snapshot: true,
        snapshotData: { select: { content: true } },
        answers: {
          orderBy: { number: "asc" },
          select: { number: true, value: true, isCorrect: true },
        },
      },
    });
    const snapshot = parseTrainingSnapshot(
      question?.snapshotData?.content ?? question?.snapshot,
    );
    if (
      !question ||
      !snapshot ||
      !snapshot.options.some((option) => option.id === optionId)
    )
      return false;
    const duplicate = question.answers.find(
      (answer) => answer.number === expectedNumber,
    );
    if (duplicate)
      return (duplicate.value as { optionId?: string })?.optionId === optionId;
    if (
      question.answers.length !== expectedNumber - 1 ||
      (attempt.mode === "EXAM" && expectedNumber === 2) ||
      (expectedNumber === 2 && question.answers[0]?.isCorrect !== false)
    )
      return false;
    const correct = snapshot.options.find(
      (option) => option.id === optionId,
    )!.isCorrect;
    await tx.trainingAnswer.create({
      data: {
        attemptQuestionId: question.id,
        number: expectedNumber,
        value: { optionId },
        isCorrect: correct,
        durationSeconds:
          durationSeconds !== null &&
          Number.isInteger(durationSeconds) &&
          durationSeconds >= 1 &&
          durationSeconds <= 900
            ? durationSeconds
            : null,
      },
    });
    if (expectedNumber === 1 && attempt.mode === "LEARNING") {
      // En mode apprentissage seulement, la correction devient visible après la réponse.
      await tx.trainingHelp.create({
        data: { attemptQuestionId: question.id, kind: "CORRECTION" },
      });
    }
    return true;
  });
}

/** Un indice consulté avant la première réponse est compté une seule fois. */
export async function showExerciseHint(
  userId: string,
  attemptId: string,
  questionId: string,
  hintId: string,
) {
  if (!(await canOpen(userId, attemptId))) return false;
  return prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${attemptId}))`;
    const attempt = await tx.trainingAttempt.findUnique({
      where: { id: attemptId },
      select: { status: true, userId: true, mode: true },
    });
    if (
      !attempt ||
      attempt.userId !== userId ||
      attempt.status !== "IN_PROGRESS" ||
      attempt.mode !== "LEARNING"
    )
      return false;
    const question = await tx.trainingAttemptQuestion.findFirst({
      where: { id: questionId, attemptId },
      select: {
        snapshot: true,
        snapshotData: { select: { content: true } },
        answers: { take: 1, select: { id: true } },
        helps: {
          where: { kind: "HINT", referenceId: hintId },
          select: { id: true },
        },
      },
    });
    const snapshot = parseTrainingSnapshot(
      question?.snapshotData?.content ?? question?.snapshot,
    );
    if (
      !question ||
      question.answers.length ||
      !snapshot?.hints.some((hint) => hint.id === hintId)
    )
      return false;
    if (!question.helps.length)
      await tx.trainingHelp.create({
        data: {
          attemptQuestionId: questionId,
          kind: "HINT",
          referenceId: hintId,
        },
      });
    return true;
  });
}

/** Finalise une seule fois, puis met à jour les résumés par compétence. */
export async function finishExercise(userId: string, attemptId: string) {
  if (!(await canOpen(userId, attemptId))) return false;
  return prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${attemptId}))`;
    const attempt = await tx.trainingAttempt.findUnique({
      where: { id: attemptId },
      select: {
        userId: true,
        programId: true,
        status: true,
        mode: true,
        questions: {
          select: {
            questionId: true,
            snapshot: true,
            snapshotData: { select: { content: true } },
            answers: {
              orderBy: { number: "asc" },
              select: { isCorrect: true, number: true },
            },
            helps: { select: { kind: true } },
          },
        },
      },
    });
    if (!attempt || attempt.userId !== userId) return false;
    if (attempt.status === "COMPLETED") return true;
    if (
      attempt.status !== "IN_PROGRESS" ||
      !attempt.questions.length ||
      (attempt.mode === "LEARNING" &&
        attempt.questions.some(
          (question) => !question.answers.some((answer) => answer.number === 1),
        ))
    )
      return false;
    const now = new Date();
    const correct = attempt.questions.filter(
      (question) => question.answers[0]?.isCorrect === true,
    ).length;
    await tx.trainingAttemptResult.create({
      data: {
        attemptId,
        userId,
        programId: attempt.programId,
        firstCorrect: correct,
        firstAnswered: attempt.questions.filter((question) =>
          question.answers.some((answer) => answer.number === 1),
        ).length,
        rawPercent: ((correct * 100) / attempt.questions.length).toFixed(2),
        scoringVersion: "exercise-first-answer-v1",
      },
    });

    // Charger les résumés touchés en lot, puis faire au plus une écriture par compétence.
    const evidence = new Map<
      string,
      {
        attempts: number;
        correct: number;
        helped: number;
        ids: string[];
        mistake: boolean;
      }
    >();
    for (const question of attempt.questions) {
      if (!question.answers.some((answer) => answer.number === 1)) continue;
      const snapshot = parseTrainingSnapshot(
        question.snapshotData?.content ?? question.snapshot,
      );
      if (!snapshot) throw new Error("Instantané d'exercice invalide");
      for (const competencyId of snapshot.competencyIds) {
        const row = evidence.get(competencyId) ?? {
          attempts: 0,
          correct: 0,
          helped: 0,
          ids: [],
          mistake: false,
        };
        row.attempts += 1;
        row.correct += Number(question.answers[0]?.isCorrect === true);
        row.helped += Number(
          question.helps.some((help) => help.kind === "HINT"),
        );
        row.ids.push(question.questionId);
        row.mistake ||= question.answers[0]?.isCorrect !== true;
        evidence.set(competencyId, row);
      }
    }
    const existing = await tx.competencyProgress.findMany({
      where: { userId, competencyId: { in: [...evidence.keys()] } },
    });
    const byId = new Map(existing.map((row) => [row.competencyId, row]));
    for (const [competencyId, row] of evidence) {
      const prior = byId.get(competencyId);
      const recent = [
        ...new Set([...row.ids, ...(prior?.recentQuestionIds ?? [])]),
      ].slice(0, 60);
      await tx.competencyProgress.upsert({
        where: { userId_competencyId: { userId, competencyId } },
        create: {
          userId,
          competencyId,
          firstAttempts: row.attempts,
          firstCorrect: row.correct,
          helpedQuestions: row.helped,
          recentQuestionIds: recent,
          lastPracticedAt: now,
          lastMistakeAt: row.mistake ? now : null,
        },
        update: {
          firstAttempts: (prior?.firstAttempts ?? 0) + row.attempts,
          firstCorrect: (prior?.firstCorrect ?? 0) + row.correct,
          helpedQuestions: (prior?.helpedQuestions ?? 0) + row.helped,
          recentQuestionIds: recent,
          lastPracticedAt: now,
          lastMistakeAt: row.mistake ? now : prior?.lastMistakeAt,
        },
      });
    }
    await tx.trainingAttempt.update({
      where: { id: attemptId },
      data: { status: "COMPLETED", completedAt: now },
    });
    return true;
  });
}

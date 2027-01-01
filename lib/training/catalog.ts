// Catalogue et démarrage des séries : seules les questions publiées et relues
// sont figées une fois par contenu ; les tentatives gardent une empreinte légère.
import { createHash } from "node:crypto";
import { prisma } from "@/lib/database/prisma";
import type { Prisma } from "@/lib/database/prisma/client";
import { getProgramAuthorization } from "@/lib/auth/has-program-access";
import type { TrainingSnapshot } from "./snapshot";

const trainingKinds = ["PREPARED", "LESSON_PRACTICE"] as const;

export async function listPreparedExercises(
  userId: string,
  programSlug: string,
) {
  if (!(await getProgramAuthorization(userId, programSlug)).allowed) return [];
  return prisma.exercise.findMany({
    where: {
      program: { slug: programSlug },
      status: "PUBLISHED",
      kind: { in: [...trainingKinds] },
    },
    select: {
      id: true,
      title: true,
      objective: true,
      targetMinutes: true,
      kind: true,
      chapter: { select: { name: true } },
      course: { select: { name: true } },
      lesson: { select: { title: true } },
      _count: { select: { questions: true } },
    },
    orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    take: 60,
  });
}

export async function loadReadyQuestions(programId: string, ids: string[]) {
  if (!ids.length || ids.length > 20 || new Set(ids).size !== ids.length)
    return null;
  const questions = await prisma.question.findMany({
    where: {
      id: { in: ids },
      programId,
      status: "PUBLISHED",
      editorialReviewedAt: { not: null },
    },
    select: {
      id: true,
      programId: true,
      chapterId: true,
      domain: true,
      difficulty: true,
      version: true,
      statement: true,
      explanation: true,
      language: true,
      imagePath: true,
      imageAlt: true,
      chapter: { select: { name: true } },
      passage: {
        select: { title: true, text: true, language: true, status: true },
      },
      options: {
        orderBy: { position: "asc" },
        select: { id: true, text: true, isCorrect: true },
      },
      hints: {
        where: { status: "PUBLISHED" },
        orderBy: { position: "asc" },
        select: { id: true, content: true },
      },
      competencies: {
        where: { competency: { status: "PUBLISHED" } },
        select: { competencyId: true },
      },
    },
  });
  if (
    questions.length !== ids.length ||
    questions.some(
      (question) =>
        (question.passage && question.passage.status !== "PUBLISHED") ||
        question.options.length !== 4 ||
        question.options.filter((option) => option.isCorrect).length !== 1,
    )
  )
    return null;

  // Une seule requête rapporte les SVG effectivement nécessaires à ces 20 questions.
  const paths = [
    ...new Set(
      questions
        .map((question) => question.imagePath)
        .filter((path): path is string => !!path),
    ),
  ];
  const figures = paths.length
    ? await prisma.questionFigure.findMany({
        where: { programId, path: { in: paths } },
        select: { path: true, svg: true },
      })
    : [];
  const figureByPath = new Map(
    figures.map((figure) => [figure.path, figure.svg]),
  );
  if (paths.some((path) => !figureByPath.has(path))) return null;
  const byId = new Map(questions.map((question) => [question.id, question]));

  const prepared = ids.map((id, index) => {
    const question = byId.get(id)!;
    const snapshot: TrainingSnapshot = {
      statement: question.statement,
      explanation: question.explanation,
      language: question.language,
      chapter: question.chapter.name,
      passage: question.passage
        ? {
            title: question.passage.title,
            text: question.passage.text,
            language: question.passage.language,
          }
        : null,
      figure: question.imagePath
        ? {
            svg: figureByPath.get(question.imagePath)!,
            alt: question.imageAlt ?? "Figure de la question",
          }
        : null,
      options: question.options,
      competencyIds: question.competencies
        .map((link) => link.competencyId)
        .sort(),
      hints: question.hints,
    };
    const hash = createHash("sha256")
      .update(JSON.stringify(snapshot))
      .digest("hex");
    return {
      questionId: id,
      programId,
      chapterId: question.chapterId,
      domain: question.domain,
      difficulty: question.difficulty,
      position: index + 1,
      questionVersion: question.version,
      snapshotHash: hash,
      snapshot: { snapshotHash: hash } as Prisma.InputJsonValue,
      content: snapshot as unknown as Prisma.InputJsonValue,
    };
  });
  const existing = await prisma.trainingQuestionSnapshot.findMany({
    where: { hash: { in: prepared.map((item) => item.snapshotHash) } },
    select: { hash: true },
  });
  const known = new Set(existing.map((item) => item.hash));
  const missing = prepared.filter((item) => !known.has(item.snapshotHash));
  if (missing.length)
    await prisma.trainingQuestionSnapshot.createMany({
      data: missing.map((item) => ({
        hash: item.snapshotHash,
        content: item.content,
      })),
      skipDuplicates: true,
    });
  // In a nested attempt.questions.create, Prisma copies programId from the
  // parent composite relation; passing it again is an unknown nested argument.
  return prepared.map((item) => ({
    questionId: item.questionId,
    chapterId: item.chapterId,
    domain: item.domain,
    difficulty: item.difficulty,
    position: item.position,
    questionVersion: item.questionVersion,
    snapshotHash: item.snapshotHash,
    snapshot: item.snapshot,
  }));
}

/** Démarre une série préparée ; un même jeton de formulaire donne la même tentative. */
export async function startPreparedExercise(
  userId: string,
  seriesId: string,
  requestKey: string,
  mode: "LEARNING" | "EXAM",
  selectionReason?: string,
) {
  if (!/^[a-f0-9-]{36}$/.test(requestKey)) return null;
  const series = await prisma.exercise.findUnique({
    where: { id: seriesId },
    select: {
      id: true,
      programId: true,
      kind: true,
      status: true,
      targetMinutes: true,
      program: { select: { slug: true } },
      questions: {
        orderBy: { position: "asc" },
        select: { questionId: true, question: { select: { passageId: true } } },
      },
    },
  });
  if (
    !series ||
    series.status !== "PUBLISHED" ||
    !trainingKinds.includes(series.kind as (typeof trainingKinds)[number]) ||
    !(await getProgramAuthorization(userId, series.program.slug)).allowed
  )
    return null;
  const ids = series.questions.map((item) => item.questionId);
  if (ids.length !== 20) return null;

  // Une série préparée ne peut couper un groupe de questions partageant un texte.
  const passages = [
    ...new Set(
      series.questions
        .map((item) => item.question.passageId)
        .filter((id): id is string => !!id),
    ),
  ];
  if (passages.length) {
    const counts = await prisma.question.groupBy({
      by: ["passageId"],
      where: {
        programId: series.programId,
        status: "PUBLISHED",
        passageId: { in: passages },
      },
      _count: { id: true },
    });
    if (
      counts.some(
        (row) =>
          series.questions.filter(
            (item) => item.question.passageId === row.passageId,
          ).length !== row._count.id,
      )
    )
      return null;
  }
  const startKey = `${userId}:${requestKey}`;
  const prior = await prisma.trainingAttempt.findUnique({
    where: { startKey },
    select: { id: true, userId: true },
  });
  if (prior) return prior.userId === userId ? prior.id : null;
  const snapshots = await loadReadyQuestions(series.programId, ids);
  if (!snapshots) return null;
  try {
    const attempt = await prisma.trainingAttempt.create({
      data: {
        userId,
        programId: series.programId,
        exerciseId: series.id,
        kind: "EXERCISE",
        source: "PREPARED",
        mode,
        startKey,
        selectionReason,
        deadlineAt:
          mode === "EXAM"
            ? new Date(Date.now() + (series.targetMinutes ?? 20) * 60_000)
            : null,
        questions: { create: snapshots },
      },
      select: { id: true },
    });
    return attempt.id;
  } catch (error) {
    // Deux envois simultanés du même formulaire peuvent rencontrer la clé unique.
    const existing = await prisma.trainingAttempt.findUnique({
      where: { startKey },
      select: { id: true, userId: true },
    });
    if (existing?.userId === userId) return existing.id;
    throw error;
  }
}

"use server";

// Composition éditoriale des séries préparées. Une série est un brouillon avant
// contrôle et publication ; ses 20 questions sont des références, pas des copies.
import * as Sentry from "@sentry/nextjs";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { prisma } from "@/lib/database/prisma";

const destination = "/account/admin/series";

async function requireAdmin() {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  if (!(await isActiveAdmin(session.user.id))) redirect("/account/home");
}

async function validQuestions(
  programId: string,
  chapterId: string,
  ids: string[],
) {
  if (ids.length !== 20 || new Set(ids).size !== 20) return false;
  const questions = await prisma.question.findMany({
    where: {
      id: { in: ids },
      programId,
      chapterId,
      status: "PUBLISHED",
      editorialReviewedAt: { not: null },
    },
    select: {
      id: true,
      passageId: true,
      imagePath: true,
      passage: { select: { status: true } },
      options: { select: { isCorrect: true } },
    },
  });
  if (
    questions.length !== 20 ||
    questions.some(
      (question) =>
        (question.passage && question.passage.status !== "PUBLISHED") ||
        question.options.length !== 4 ||
        question.options.filter((option) => option.isCorrect).length !== 1,
    )
  )
    return false;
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
        select: { path: true },
      })
    : [];
  if (figures.length !== paths.length) return false;
  const passageIds = [
    ...new Set(
      questions
        .map((question) => question.passageId)
        .filter((id): id is string => !!id),
    ),
  ];
  if (!passageIds.length) return true;
  const counts = await prisma.question.groupBy({
    by: ["passageId"],
    where: {
      programId,
      chapterId,
      status: "PUBLISHED",
      passageId: { in: passageIds },
    },
    _count: { id: true },
  });
  return counts.every(
    (row) =>
      questions.filter((question) => question.passageId === row.passageId)
        .length === row._count.id,
  );
}

export async function createPreparedSeries(form: FormData) {
  await requireAdmin();
  const programId = form.get("programId")?.toString() ?? "";
  const chapterId = form.get("chapterId")?.toString() ?? "";
  const lessonId = form.get("lessonId")?.toString() || null;
  const title = form.get("title")?.toString().trim() ?? "";
  const objective = form.get("objective")?.toString().trim() ?? "";
  const minutes = Number(form.get("targetMinutes"));
  const ids = form.getAll("questionIds").map(String);
  const ranks = ids.map((id) => Number(form.get(`order-${id}`)));
  const orderedIds = ids
    .map((id, index) => ({ id, rank: ranks[index] }))
    .sort((a, b) => a.rank - b.rank)
    .map((item) => item.id);
  const requestKey = form.get("requestKey")?.toString() ?? "";
  if (
    !programId ||
    !chapterId ||
    !title ||
    title.length > 120 ||
    !objective ||
    objective.length > 300 ||
    !Number.isInteger(minutes) ||
    minutes < 5 ||
    minutes > 120 ||
    !/^[a-f0-9-]{36}$/.test(requestKey) ||
    ranks.some((rank) => !Number.isInteger(rank) || rank < 1 || rank > 200) ||
    new Set(ranks).size !== ranks.length
  )
    redirect(`${destination}?erreur=saisie`);
  let target = `${destination}?erreur=serveur`;
  try {
    const [chapter, lesson] = await Promise.all([
      prisma.questionChapter.findFirst({
        where: { id: chapterId, programId },
        select: { courseId: true },
      }),
      lessonId
        ? prisma.lesson.findFirst({
            where: { id: lessonId, programId, status: "PUBLISHED" },
            select: { id: true },
          })
        : null,
    ]);
    if (
      !chapter ||
      (lessonId && !lesson) ||
      !(await validQuestions(programId, chapterId, ids))
    )
      target = `${destination}?erreur=questions`;
    else {
      const slug = `serie-${requestKey}`;
      const existing = await prisma.exercise.findUnique({
        where: { programId_slug: { programId, slug } },
        select: { id: true },
      });
      if (existing) target = `${destination}?brouillon=${existing.id}`;
      else {
        const created = await prisma.exercise.create({
          data: {
            programId,
            courseId: chapter.courseId,
            chapterId,
            lessonId,
            kind: lessonId ? "LESSON_PRACTICE" : "PREPARED",
            slug,
            title,
            objective,
            targetMinutes: minutes,
            status: "DRAFT",
            questions: {
              create: orderedIds.map((questionId, index) => ({
                programId,
                questionId,
                position: index + 1,
              })),
            },
          },
          select: { id: true },
        });
        revalidatePath(destination);
        target = `${destination}?brouillon=${created.id}`;
      }
    }
  } catch (error) {
    // Une erreur de base récupérée ne doit pas devenir une série incomplète invisible.
    Sentry.captureException(error);
  }
  redirect(target);
}

export async function publishPreparedSeries(form: FormData) {
  await requireAdmin();
  const id = form.get("seriesId")?.toString();
  if (!id) redirect(`${destination}?erreur=saisie`);
  let target = `${destination}?erreur=serveur`;
  try {
    const series = await prisma.exercise.findUnique({
      where: { id },
      select: {
        id: true,
        status: true,
        kind: true,
        programId: true,
        chapterId: true,
        objective: true,
        questions: {
          orderBy: { position: "asc" },
          select: { questionId: true },
        },
      },
    });
    if (
      !series ||
      series.status !== "DRAFT" ||
      !series.chapterId ||
      !series.objective ||
      !["PREPARED", "LESSON_PRACTICE"].includes(series.kind) ||
      !(await validQuestions(
        series.programId,
        series.chapterId,
        series.questions.map((item) => item.questionId),
      ))
    )
      target = `${destination}?erreur=questions`;
    else {
      await prisma.exercise.update({
        where: { id },
        data: { status: "PUBLISHED" },
      });
      revalidatePath(destination);
      revalidatePath("/account/exercices");
      target = `${destination}?publie=${id}`;
    }
  } catch (error) {
    Sentry.captureException(error);
  }
  redirect(target);
}

// UUID généré sur le serveur pour que deux envois du même formulaire réutilisent
// le même slug de brouillon, sans demander de valeur métier à l'administrateur.
export async function preparedSeriesRequestKey() {
  await requireAdmin();
  return randomUUID();
}

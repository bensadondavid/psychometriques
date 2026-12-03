"use server";

// Annotation manuelle des compétences : aucune étiquette ni cause d'erreur
// n'est déduite automatiquement des questions ou des réponses des élèves.
import * as Sentry from "@sentry/nextjs";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { prisma } from "@/lib/database/prisma";

const page = "/account/admin/competences";

async function requireAdmin() {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  if (!(await isActiveAdmin(session.user.id))) redirect("/account/home");
}

export async function createCompetencyAction(form: FormData) {
  await requireAdmin();
  const chapterId = String(form.get("chapterId") ?? "");
  const title = String(form.get("title") ?? "").trim();
  const lessonId = String(form.get("lessonId") ?? "");
  const questionIds = form.getAll("questionIds").map(String);
  const primaryIds = new Set(form.getAll("primaryIds").map(String));
  if (
    !chapterId ||
    !title ||
    title.length > 120 ||
    questionIds.length > 200 ||
    new Set(questionIds).size !== questionIds.length ||
    [...primaryIds].some((id) => !questionIds.includes(id))
  )
    redirect(`${page}?erreur=saisie`);
  let destination = `${page}?erreur=serveur`;
  try {
    const chapter = await prisma.questionChapter.findUnique({
      where: { id: chapterId },
      select: { programId: true },
    });
    const questions = chapter
      ? await prisma.question.findMany({
          where: {
            id: { in: questionIds },
            chapterId,
            programId: chapter.programId,
          },
          select: { id: true },
        })
      : [];
    const lesson =
      lessonId && chapter
        ? await prisma.lesson.findFirst({
            where: { id: lessonId, programId: chapter.programId },
            select: { id: true },
          })
        : null;
    const conflicts = primaryIds.size
      ? await prisma.questionCompetency.findMany({
          where: {
            questionId: { in: [...primaryIds] },
            isPrimary: true,
          },
          select: { questionId: true },
        })
      : [];
    if (
      !chapter ||
      questions.length !== questionIds.length ||
      (lessonId && !lesson) ||
      conflicts.length
    )
      destination = `${page}?erreur=liens`;
    else {
      await prisma.$transaction(async (tx) => {
        const competency = await tx.competency.create({
          data: {
            programId: chapter.programId,
            chapterId,
            title,
            slug: `competence-${randomUUID()}`,
            status: "DRAFT",
            questions: {
              create: questionIds.map((questionId) => ({
                questionId,
                programId: chapter.programId,
                chapterId,
                isPrimary: primaryIds.has(questionId),
              })),
            },
          },
          select: { id: true },
        });
        if (lesson)
          await tx.competencyLesson.create({
            data: {
              competencyId: competency.id,
              lessonId: lesson.id,
              programId: chapter.programId,
            },
          });
      });
      revalidatePath(page);
      destination = `${page}?enregistre=1`;
    }
  } catch (error) {
    Sentry.captureException(error);
  }
  redirect(destination);
}

export async function publishCompetencyAction(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id") ?? "");
  let destination = `${page}?erreur=serveur`;
  try {
    const item = await prisma.competency.findUnique({
      where: { id },
      select: {
        id: true,
        status: true,
        questions: { select: { questionId: true } },
      },
    });
    if (!item || item.status !== "DRAFT" || !item.questions.length)
      destination = `${page}?erreur=liens`;
    else {
      await prisma.competency.update({
        where: { id },
        data: { status: "PUBLISHED" },
      });
      revalidatePath(page);
      destination = `${page}?publie=1`;
    }
  } catch (error) {
    Sentry.captureException(error);
  }
  redirect(destination);
}

/** Corrige les liens éditoriaux sans altérer les instantanés des tentatives passées. */
export async function updateCompetencyAction(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id") ?? "");
  const title = String(form.get("title") ?? "").trim();
  const lessonId = String(form.get("lessonId") ?? "");
  const questionIds = form.getAll("questionIds").map(String);
  const primaryIds = new Set(form.getAll("primaryIds").map(String));
  if (
    !id ||
    !title ||
    title.length > 120 ||
    questionIds.length > 200 ||
    new Set(questionIds).size !== questionIds.length ||
    [...primaryIds].some((questionId) => !questionIds.includes(questionId))
  )
    redirect(`${page}?erreur=saisie`);
  let destination = `${page}?erreur=serveur`;
  try {
    const item = await prisma.competency.findUnique({
      where: { id },
      select: { programId: true, chapterId: true },
    });
    const questions = item
      ? await prisma.question.findMany({
          where: {
            id: { in: questionIds },
            programId: item.programId,
            chapterId: item.chapterId,
          },
          select: { id: true },
        })
      : [];
    const lesson =
      item && lessonId
        ? await prisma.lesson.findFirst({
            where: {
              id: lessonId,
              programId: item.programId,
            },
            select: { id: true },
          })
        : null;
    const conflicts = primaryIds.size
      ? await prisma.questionCompetency.findMany({
          where: {
            questionId: { in: [...primaryIds] },
            isPrimary: true,
            competencyId: { not: id },
          },
          select: { questionId: true },
        })
      : [];
    if (
      !item ||
      questions.length !== questionIds.length ||
      (lessonId && !lesson) ||
      conflicts.length
    )
      destination = `${page}?erreur=liens`;
    else {
      await prisma.$transaction(async (tx) => {
        await tx.competency.update({ where: { id }, data: { title } });
        await tx.questionCompetency.deleteMany({ where: { competencyId: id } });
        if (questionIds.length)
          await tx.questionCompetency.createMany({
            data: questionIds.map((questionId) => ({
              questionId,
              competencyId: id,
              programId: item.programId,
              chapterId: item.chapterId,
              isPrimary: primaryIds.has(questionId),
            })),
          });
        await tx.competencyLesson.deleteMany({ where: { competencyId: id } });
        if (lesson)
          await tx.competencyLesson.create({
            data: {
              competencyId: id,
              programId: item.programId,
              lessonId: lesson.id,
            },
          });
      });
      revalidatePath(page);
      destination = `${page}?modifie=1`;
    }
  } catch (error) {
    Sentry.captureException(error);
  }
  redirect(destination);
}

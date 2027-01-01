import { prisma } from "@/lib/database/prisma";
import { getPublishedLesson } from "./published-lesson-cache";
export { parseLessonMarkdown } from "./lesson-markdown-parser";
export type { LessonSection } from "./lesson-markdown-parser";

export async function getNombresLesson(includeUnpublished = false) {
  if (!includeUnpublished)
    return getPublishedLesson("quant-nombres", { programSlug: "psychometriques" });
  return prisma.lesson.findFirst({
    where: {
      sourceId: "quant-nombres",
      ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
      course: {
        ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
        program: {
          slug: "psychometriques",
          ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
        },
      },
    },
    select: { id: true, title: true, content: true, status: true },
  });
}

export async function getDivisibiliteLesson(includeUnpublished = false) {
  if (!includeUnpublished)
    return getPublishedLesson("quant-divisibilite", { programSlug: "psychometriques" });
  return prisma.lesson.findFirst({
    where: {
      sourceId: "quant-divisibilite",
      ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
      course: {
        ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
        program: {
          slug: "psychometriques",
          ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
        },
      },
    },
    select: { id: true, title: true, content: true, status: true },
  });
}

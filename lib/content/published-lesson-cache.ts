// Les leçons publiées sont communes aux abonnés, mais les droits sont vérifiés
// par les routes avant ces lectures. Les brouillons administrateur restent hors cache.
import { createHash } from "node:crypto";
import { unstable_cache } from "next/cache";

import { prisma } from "@/lib/database/prisma";

type LessonScope = {
  programSlug: string;
  courseSlug?: string;
};

function publishedWhere(scope: LessonScope) {
  return {
    status: "PUBLISHED" as const,
    course: {
      status: "PUBLISHED" as const,
      ...(scope.courseSlug ? { slug: scope.courseSlug } : {}),
      program: {
        slug: scope.programSlug,
        status: "PUBLISHED" as const,
      },
    },
  };
}

// Le contrôle léger de révision précède chaque accès au cache. Une modification
// ou un retrait en base change la clé ou retire la leçon dès la requête suivante.
// Les erreurs remontent à onRequestError/Sentry ; aucun contenu n'est journalisé.
export async function getPublishedLesson(sourceId: string, scope: LessonScope) {
  const where = { sourceId, ...publishedWhere(scope) };
  const current = await prisma.lesson.findFirst({
    where,
    select: { id: true, updatedAt: true },
  });
  if (!current) return null;

  return unstable_cache(
    () =>
      prisma.lesson.findFirst({
        where: { id: current.id, updatedAt: current.updatedAt, ...publishedWhere(scope) },
        select: { id: true, title: true, content: true, status: true },
      }),
    ["published-lesson", current.id, current.updatedAt.toISOString()],
    { revalidate: 3600 },
  )();
}

export async function getPublishedLessons(
  sourceIds: readonly string[],
  scope: LessonScope,
) {
  const where = {
    sourceId: { in: [...sourceIds] },
    ...publishedWhere(scope),
  };
  const revisions = await prisma.lesson.findMany({
    where,
    select: { id: true, updatedAt: true },
    orderBy: { id: "asc" as const },
  });
  const revisionKey = createHash("sha256")
    .update(revisions.map(({ id, updatedAt }) => `${id}:${updatedAt.toISOString()}`).join("|"))
    .digest("hex");

  return unstable_cache(
    () =>
      prisma.lesson.findMany({
        where,
        select: { id: true, sourceId: true, title: true, content: true },
      }),
    ["published-lessons", scope.programSlug, scope.courseSlug ?? "", revisionKey],
    { revalidate: 3600 },
  )();
}

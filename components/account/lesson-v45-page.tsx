// Server-only bridge: resolve the actual competency identities from the existing
// lesson relationships. Client lesson components never receive a DB credential.
import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/database/prisma";
import { startExerciseAction } from "@/app/(app)/account/exercices/actions";
import type { LessonV45 } from "@/lib/content/lesson-v45";
import { LessonV45View } from "./lesson-v45-view";

export async function LessonV45Page({ lessonId, lesson, slug, preview }: {
  lessonId: string; lesson: LessonV45; slug: string; preview: boolean;
}) {
  const links = await prisma.competencyLesson.findMany({
    where: { lessonId, competency: { status: "PUBLISHED", chapter: { domain: "QUANTITATIVE" } } },
    select: { competency: { select: { id: true, slug: true } } },
  });
  const ids = new Map(links.map(({ competency }) => [competency.slug, competency.id]));
  const practiceActions = Object.fromEntries(lesson.skills.flatMap(skill => {
    const id = ids.get(skill.slug);
    if (!id || preview) return [];
    return [[skill.slug, (
      <form action={startExerciseAction} key={id}>
        <input type="hidden" name="kind" value="competency" />
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="key" value={randomUUID()} />
        <input type="hidden" name="mode" value="LEARNING" />
        <button className="v45-practice-button" type="submit">S’entraîner sur cette compétence</button>
      </form>
    )]];
  }));
  return <LessonV45View lesson={lesson} slug={slug} practiceActions={practiceActions} preview={preview} />;
}

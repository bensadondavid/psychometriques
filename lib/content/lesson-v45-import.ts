import { createHash } from "node:crypto";
import { readFile, access } from "node:fs/promises";
import path from "node:path";
import releaseManifest from "@/content/lessons/v45-release.json";
import { prisma } from "@/lib/database/prisma";
import { lessonV45AssetNames, parseLessonV45 } from "./lesson-v45";

export type LessonV45Release = (typeof releaseManifest)[number];
export const lessonV45Releases = releaseManifest;
export type V45ImportMode = "draft" | "publish";

const readSource = async (release: LessonV45Release) => {
  const source = await readFile(path.join(process.cwd(), "content/lessons", release.filename), "utf8");
  const lesson = parseLessonV45(source);
  if (!lesson || lesson.sourceId !== release.sourceId) throw new Error("Invalid versioned lesson source");
  const names = lessonV45AssetNames(source);
  if (names.length !== release.assets || names.some(n => !n.startsWith(release.number + "-v45-"))) throw new Error("Invalid diagram manifest");
  await Promise.all([
    ...names.map(name => access(path.join(process.cwd(), "content/lessons/assets/schemas", name))),
    access(path.join(process.cwd(), "content/lessons/assets", `fiche-revision-${release.slug}-v45.pdf`)),
    access(path.join(process.cwd(), "content/lessons/assets/apprendre-a-apprendre-psychometriques-v45.pdf")),
  ]);
  return { release, source, lesson };
};
type Prepared = Awaited<ReturnType<typeof readSource>>;

export async function validateLessonV45Sources(releases: LessonV45Release[]) {
  const prepared = await Promise.all(releases.map(readSource));
  return prepared.map(({release, source, lesson}) => ({
    sourceId: release.sourceId, slug: release.slug, chars: source.length,
    skills: lesson.skills.length, quiz: lesson.quiz.length, assets: release.assets,
  }));
}

export async function importLessonV45Batch(releases: LessonV45Release[], mode: V45ImportMode, expected?: { id: string; version: number; revision: string }) {
  if (releases.length < 1 || new Set(releases.map(r => r.sourceId)).size !== releases.length) throw new Error("Invalid set of lesson sources");
  const prepared = await Promise.all(releases.map(readSource));
  return prisma.$transaction(async tx => {
    const results: Array<{ sourceId: string; status: "DRAFT" | "PUBLISHED"; version: number; links: number }> = [];
    for (const { release, source, lesson } of prepared as Prepared[]) {
      const row = await tx.lesson.findUnique({
        where: { sourceId: release.sourceId },
        select: { id: true, slug: true, title: true, content: true, contentVersion: true, updatedAt: true, status: true, programId: true, courseId: true,
          course: { select: { slug: true, status: true, program: { select: { slug: true, status: true } } } },
          chapters: { select: { chapter: { select: { id: true, domain: true, externalId: true } } } },
        },
      });
      if (!row || row.slug !== release.slug || row.course.slug !== "reflexion-quantitative" || row.course.program.slug !== "psychometriques")
        throw new Error("Invalid lesson identity: " + release.sourceId);
      if (expected && (row.id !== expected.id || row.contentVersion !== expected.version || row.updatedAt.toISOString() !== expected.revision))
        throw new Error("The lesson changed since it was reviewed");
      if (row.status !== "DRAFT" && row.status !== "PUBLISHED") throw new Error("Lesson is not editable");
      const alreadyImported = row.content === source && row.title === lesson.title;
      if (mode === "publish" && !alreadyImported) throw new Error("Import and preview the draft before publishing");
      if (mode === "publish" && (row.course.status !== "PUBLISHED" || row.course.program.status !== "PUBLISHED"))
        throw new Error("Course and program must be published");
      if (!alreadyImported && (row.status !== "DRAFT" || row.contentVersion !== release.previousVersion ||
          createHash("md5").update(row.content ?? "").digest("hex") !== release.previousMd5))
        throw new Error("Unexpected existing content: " + release.sourceId);
      if (mode === "draft" && row.status === "PUBLISHED") throw new Error("Refusing to unpublish an existing revised lesson");
      let chapter = row.chapters.find(({chapter}) => chapter.domain === "QUANTITATIVE" && chapter.externalId === Number(release.number))?.chapter;
      // Divisibility v1 has no lesson_chapter link. Attach it only to the
      // unique existing chapter in the same program and course, never create a chapter.
      if (!chapter && mode === "draft" && row.chapters.length === 0) {
        const existingChapter = await tx.questionChapter.findFirst({
          where: { programId: row.programId, courseId: row.courseId, domain: "QUANTITATIVE", externalId: Number(release.number) },
          select: { id: true, domain: true, externalId: true },
        });
        if (existingChapter) {
          await tx.lessonChapter.create({
            data: { lessonId: row.id, chapterId: existingChapter.id, courseId: row.courseId },
          });
          chapter = existingChapter;
        }
      }
      if (!chapter) throw new Error("Missing or conflicting chapter link: " + release.sourceId);
      const skills = await tx.competency.findMany({
        where: { programId: row.programId, chapterId: chapter.id, status: "PUBLISHED", slug: { in: lesson.skills.map(s => s.slug) } },
        select: { id: true, slug: true },
      });
      if (skills.length !== lesson.skills.length) throw new Error("Missing published competency: " + release.sourceId);
      // Compare-and-swap protects concurrent admin or publication work. Never recreate the lesson.
      if (!alreadyImported || (mode === "publish" && row.status !== "PUBLISHED")) {
        const updated = await tx.lesson.updateMany({
          where: { id: row.id, contentVersion: row.contentVersion, updatedAt: row.updatedAt, status: row.status },
          data: { title: lesson.title, content: source, status: mode === "publish" ? "PUBLISHED" : "DRAFT",
            ...(!alreadyImported ? { contentVersion: { increment: 1 } } : {}) },
        });
        if (updated.count !== 1) throw new Error("Concurrent lesson update detected");
      }
      if (mode === "draft") {
        for (const skill of skills) {
          await tx.competencyLesson.upsert({
            where: { competencyId_lessonId: { competencyId: skill.id, lessonId: row.id } },
            create: { competencyId: skill.id, lessonId: row.id, programId: row.programId, anchor: `pattern-${skill.slug}` },
            update: { anchor: `pattern-${skill.slug}` },
          });
        }
      }
      const verifiedLinks = await tx.competencyLesson.findMany({
        where: { lessonId: row.id, competencyId: { in: skills.map(s => s.id) } },
        select: { competencyId: true, anchor: true },
      });
      const byId = new Map(verifiedLinks.map(s => [s.competencyId, s.anchor]));
      if (skills.some(s => byId.get(s.id) !== `pattern-${s.slug}`)) throw new Error("Missing competency anchor");
      results.push({ sourceId: release.sourceId, status: mode === "publish" ? "PUBLISHED" : "DRAFT",
        version: row.contentVersion + (alreadyImported ? 0 : 1), links: skills.length });
    }
    return results;
  }, { timeout: 60_000, maxWait: 10_000 });
}

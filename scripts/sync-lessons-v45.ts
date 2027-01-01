// Dry-run by default. Import draft and publish are intentionally separate.
import { importLessonV45Batch, lessonV45Releases, validateLessonV45Sources } from "../lib/content/lesson-v45-import";
import { prisma } from "../lib/database/prisma";

async function main() {
  const args = process.argv.slice(2);
  const mode = args.includes("--publish") ? "publish" : args.includes("--apply-draft") ? "draft" : null;
  if (args.includes("--publish") && args.includes("--apply-draft")) throw new Error("Choose only one write mode");
  const filter = args.filter(a => !a.startsWith("--"));
  const releases = filter.length ? lessonV45Releases.filter(r => filter.includes(r.slug)) : lessonV45Releases;
  if (!releases.length || (filter.length && filter.length !== releases.length)) throw new Error("Unknown lesson slug");
  console.log(JSON.stringify(await validateLessonV45Sources(releases), null, 2));
  if (mode) {
    const expectedHost = args.find(arg => arg.startsWith("--expect-host="))?.slice("--expect-host=".length);
    const url = process.env.DATABASE_POOLER_URL;
    if (!url || !expectedHost || new URL(url).hostname !== expectedHost) throw new Error("Database target does not match --expect-host");
    console.log(JSON.stringify(await importLessonV45Batch(releases, mode), null, 2));
  }
  else console.log("Validation only: no database changes.");
}
main().catch((error: unknown) => { console.error("Lesson import failed:", error instanceof Error ? error.message : "unknown error"); process.exitCode = 1; }).finally(async () => prisma.$disconnect());

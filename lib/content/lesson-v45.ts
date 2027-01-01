// Versioned Markdown envelope shared by the importer, student reader and admin preview.
import { z } from "zod";

const slug = z.string().regex(/^[a-z][a-z0-9-]{0,79}$/);
const text = z.string().trim().min(1);
const choices = z.array(text).min(2).max(4);
const question = z.object({
  level: text,
  question: text,
  options: choices,
  correct: z.number().int().min(0).max(3),
  explanation: text,
  alternate: text,
  feedback: z.array(z.string()).min(2).max(4),
  anchor: slug,
  variant: z.object({
    question: text,
    options: choices,
    correct: z.number().int().min(0).max(3),
    explanation: text,
  }),
});
const metadata = z.object({
  format: z.literal(45),
  sourceId: z.string().regex(/^quant-[a-z0-9-]+$/),
  subtitle: text,
  skills: z.array(z.object({
    slug, title: text, count: z.number().int().positive(), description: text,
  })).min(1).max(40),
  patterns: z.array(z.object({
    skill: slug, title: text, identify: text, solve: text, example: text, trap: text,
  })).min(1).max(250),
  quiz: z.array(question).min(3).max(100),
  videoSections: z.array(slug),
});

export const LESSON_V45_MARKER = "<!-- lesson-format:v45 -->";
const dataPattern = /<!-- lesson-v45-data\s*\n([\s\S]*?)\n-->\s*$/;
const sectionPattern = /^## (.+) \{#([a-z][a-z0-9-]{0,79})\}\s*$/gm;
export const V45_MAX_LENGTH = 250_000;
export type LessonV45Metadata = z.infer<typeof metadata>;
export type LessonV45Question = z.infer<typeof question>;
export type LessonV45Section = { id: string; title: string; markdown: string; video: boolean };
export type LessonV45 = LessonV45Metadata & { title: string; sections: LessonV45Section[] };

export function isLessonV45(content: string | null | undefined): boolean {
  return !!content?.includes(LESSON_V45_MARKER);
}

export function normalizeLessonLevel(level: string): "Facile" | "Intermédiaire" | "Difficile" | null {
  const key = level.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  if (key === "facile") return "Facile";
  if (key === "intermediaire") return "Intermédiaire";
  if (key === "difficile") return "Difficile";
  return null;
}

export function parseLessonV45(input: string): LessonV45 | null {
  if (!isLessonV45(input) || input.length > V45_MAX_LENGTH) return null;
  const source = input.replace(/\r\n?/g, "\n");
  const header = source.match(/^# ([^\n]+)\n+/);
  const data = source.match(dataPattern);
  if (!header || !data || data.index === undefined) return null;
  const before = source.slice(header[0].length, data.index);
  if (!before.trimStart().startsWith(LESSON_V45_MARKER)) return null;
  let raw: unknown;
  try { raw = JSON.parse(data[1]); } catch { return null; }
  const result = metadata.safeParse(raw);
  if (!result.success) return null;
  const meta = result.data;
  const content = before.replace(LESSON_V45_MARKER, "").trim();
  const headings = [...content.matchAll(sectionPattern)];
  if (!headings.length || headings[0].index !== 0) return null;
  const sections = headings.map((match, i) => ({
    id: match[2],
    title: match[1].trim(),
    markdown: content.slice((match.index ?? 0) + match[0].length, headings[i + 1]?.index ?? content.length).trim(),
    video: meta.videoSections.includes(match[2]),
  }));
  const ids = new Set(sections.map((s) => s.id));
  const reserved = new Set(["situations", "schemas", "verification", "pratique", "fiche", "apprendre"]);
  if (sections[0].id !== "definition" || sections.length < 2 || ids.size !== sections.length ||
      sections.some((s) => !s.markdown || reserved.has(s.id) || /^pattern-/.test(s.id) || /<(?:details|summary|button|input|script|iframe|form)\b/i.test(s.markdown)) ||
      meta.videoSections.some((id) => !ids.has(id))) return null;
  const skillIds = new Set(meta.skills.map((s) => s.slug));
  if (skillIds.size !== meta.skills.length ||
      meta.patterns.some((p) => !skillIds.has(p.skill)) ||
      meta.skills.some((s) => !meta.patterns.some((p) => p.skill === s.slug))) return null;
  const levels = new Set<string>();
  for (const q of meta.quiz) {
    const level = normalizeLessonLevel(q.level);
    if (!level || !ids.has(q.anchor) ||
        q.correct >= q.options.length || q.feedback.length !== q.options.length ||
        new Set(q.options).size !== q.options.length ||
        q.feedback.some((f, i) => i !== q.correct && !f.trim()) ||
        q.variant.correct >= q.variant.options.length ||
        new Set(q.variant.options).size !== q.variant.options.length) return null;
    q.level = level;
    levels.add(level);
  }
  if (levels.size !== 3) return null;
  const rank = { Facile: 0, Intermédiaire: 1, Difficile: 2 } as const;
  meta.quiz.sort((a, b) => rank[normalizeLessonLevel(a.level)!] - rank[normalizeLessonLevel(b.level)!]);
  return { title: header[1].trim(), sections, ...meta };
}

export function lessonV45AssetNames(content: string): string[] {
  return [...new Set([...content.matchAll(/\]\(assets\/([0-9]{2}-v45-[a-z]+\.svg)\)/g)].map((m) => m[1]))];
}

// All PDF entry points use the same revision-aware filename; legacy files
// remain intact so an older revision can still be restored and previewed.
export function lessonRecapFilename(slug: string, content: string, verbal = false): string {
  return `fiche-revision-${verbal ? `verbal-${slug}` : slug}${!verbal && isLessonV45(content) ? "-v45" : ""}.pdf`;
}

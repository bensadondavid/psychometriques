import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { parseLessonV45, isLessonV45, lessonV45AssetNames, lessonRecapFilename } from "../lib/content/lesson-v45.ts";
import { LessonMarkdown } from "../components/account/lesson-markdown.tsx";

const releases = JSON.parse(readFileSync(new URL("../content/lessons/v45-release.json", import.meta.url), "utf8"));
for (const release of releases) {
  test(`V4.5 ${release.slug}: real Markdown, protected assets and stable anchors`, () => {
    const source = readFileSync(new URL(`../content/lessons/${release.filename}`, import.meta.url), "utf8");
    assert(isLessonV45(source));
    const lesson = parseLessonV45(source);
    assert(lesson);
    assert.equal(lesson.sourceId, release.sourceId);
    assert.equal(lesson.sections[0].id, "definition");
    assert.equal(new Set(lesson.sections.map(section => section.id)).size, lesson.sections.length);
    assert.equal(new Set(lesson.quiz.map(q => q.level)).size, 3);
    const links = lessonV45AssetNames(source);
    assert.equal(links.length, release.assets);
    for (const file of links) assert(existsSync(new URL(`../content/lessons/assets/schemas/${file}`, import.meta.url)));
    const markup = lesson.sections.map(section => renderToStaticMarkup(createElement(LessonMarkdown, {
      markdown: section.markdown, assetBasePath: `/account/lecons/${release.slug}/schema`,
    }))).join("");
    assert.equal((markup.match(/<img\b/g) ?? []).length, release.assets, "all visual assets rendered");
    assert(!markup.includes("lesson-v45-data"));
    assert(!/<(?:button|input|script|details)\b/i.test(markup), "course is not interactive");
    for (const name of links) assert(markup.includes(`/account/lecons/${release.slug}/schema/${name}`));
    for (const q of lesson.quiz) assert(lesson.sections.some(section => section.id === q.anchor));
    assert.equal(lessonRecapFilename(release.slug, source), `fiche-revision-${release.slug}-v45.pdf`);
    assert.equal(lessonRecapFilename(release.slug, "# Legacy"), `fiche-revision-${release.slug}.pdf`);
    const pdf = readFileSync(new URL(`../content/lessons/assets/${lessonRecapFilename(release.slug, source)}`, import.meta.url));
    assert.equal(pdf.subarray(0, 4).toString(), "%PDF");
  });
}
test("V4.5 refuses malformed or interactive core Markdown", () => {
  const source = readFileSync(new URL("../content/lessons/02-divisibilite.md", import.meta.url), "utf8");
  assert.equal(parseLessonV45(source.replace("<!-- lesson-format:v45 -->", "")), null);
  assert.equal(parseLessonV45(source.replace("<!-- lesson-v45-data", "<!-- invalid-data")), null);
  assert.equal(parseLessonV45(source.replace("## ", "## ").replace("Le reste nul", "<details><summary>Impossible</summary></details>")), null);
  assert.equal(parseLessonV45(source.replace('"skill":"test"', '"skill":"nonexistent"')), null);
  assert.equal(parseLessonV45(source.replace('"correct":0', '"correct":99')), null);
});

import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
const { publicPrograms } = require("../lib/content/catalog.ts");
const Home = require("../app/(marketing)/page.tsx").default;
const Exams = require("../app/(marketing)/examens/page.tsx").default;
const FAQ = require("../app/(marketing)/faq/page.tsx").default;
const Languages = require("../app/(marketing)/langues/page.tsx").default;

test("public entry points lead to each exam before discovery", () => {
  for (const page of [Home, Exams]) {
    const html = renderToStaticMarkup(page());
    for (const { slug } of publicPrograms) {
      assert.ok(html.includes(`href="/examens/${slug}"`), slug);
    }
    assert.doesNotMatch(html, /href="\/account\/decouverte/);
    for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g)) {
      assert.ok(html.includes(`id="${anchor}"`), anchor);
    }
  }
});

test("FAQ structured data matches the questions shown to readers", () => {
  const html = renderToStaticMarkup(FAQ());
  const data = JSON.parse(
    html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1],
  );
  assert.deepEqual(
    data.mainEntity.map((item) => item.name),
    Array.from(
      html.matchAll(/<summary>(.*?)<\/summary>/g),
      (match) => match[1],
    ),
  );
});

test("the language guide isolates Hebrew examples from the French page", () => {
  const html = renderToStaticMarkup(Languages());
  assert.match(html, /<blockquote lang="he" dir="rtl">/);
  assert.match(html, /<blockquote lang="en">/);
  assert.doesNotMatch(html, /<(?:main|section)[^>]*dir="rtl"/);
});

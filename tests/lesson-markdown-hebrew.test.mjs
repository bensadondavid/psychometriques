import assert from "node:assert/strict";
import { test } from "node:test";

import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { LessonMarkdown } from "../components/account/lesson-markdown.tsx";

test("Hebrew source blocks render right to left while French stays in its normal direction", () => {
  const markdown = [
    "Consigne française.",
    '<p dir="rtl" lang="he">הספרייה סגורה היום.</p>',
    "Suite française.",
    '<div dir="rtl" lang="he"><p>המרכז פתח חדר לימוד.</p></div>',
    '<div dir="rtl" lang="he"><p><strong>P1.</strong> משפט ראשון.</p><p><strong>P2.</strong> משפט שני.</p></div>',
  ].join("\n\n");

  const html = renderToStaticMarkup(
    React.createElement(LessonMarkdown, { markdown }),
  );

  assert.match(html, /<p>Consigne française\.<\/p>/);
  assert.match(html, /<div dir="rtl" lang="he"><p>הספרייה סגורה היום\.<\/p><\/div>/);
  assert.match(html, /<p>Suite française\.<\/p>/);
  assert.match(html, /<div dir="rtl" lang="he"><p>המרכז פתח חדר לימוד\.<\/p><\/div>/);
  assert.match(
    html,
    /<div dir="rtl" lang="he"><p><strong>P1\.<\/strong> משפט ראשון\.<\/p>\s*<p><strong>P2\.<\/strong> משפט שני\.<\/p><\/div>/,
  );
  assert.doesNotMatch(html, /&lt;p dir=/);
});

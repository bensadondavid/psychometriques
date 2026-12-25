import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { parseQuestionData, QuestionStatement } from "../components/questions/question-statement.tsx";

function render(statement, props = {}) {
  return renderToStaticMarkup(createElement(QuestionStatement, {
    language: "fr", className: "mt-5", statement, ...props,
  }));
}

test("tables keep missing values, row headers, context and the final prompt", () => {
  const text = "Résultats :\r\nGroupe | Oui | Non\r\nA | 9 | ?\r\nB | 6 | 3\r\nCombien de non ?";
  const html = render(text, { as: "h2" });
  assert.equal((html.match(/scope="col"/g) ?? []).length, 3);
  assert.equal((html.match(/scope="row"/g) ?? []).length, 2);
  assert.match(html, />\?<\/td>/);
  assert.match(html, /<h2[^>]*>Combien de non \?<\/h2>/);
  assert.match(html, /Résultats/);
});

test("an uncaptioned table starts with column headers, even with an unknown x", () => {
  const data = parseQuestionData("Scores | Effectifs\n10 | 4\n16 | x\nQuelle est la valeur de x ?");
  assert.equal(data.kind, "table");
  assert.equal(data.caption, undefined);
  assert.deepEqual(data.headers, ["Scores", "Effectifs"]);
  assert.deepEqual(data.rows, [["10", "4"], ["16", "x"]]);
});

test("label and value pairs preserve units, textual quantities and the whole introduction", () => {
  const html = render("Prévu : 50. Réalisé :\nMatin : −5 °C\nSoir : deux fois plus\nQuel écart ?");
  assert.match(html, /Prévu : 50\. Réalisé :/);
  assert.match(html, /<dt>Matin<\/dt><dd[^>]*>−5 °C<\/dd>/);
  assert.match(html, /<dt>Soir<\/dt><dd[^>]*>deux fois plus<\/dd>/);
});

test("unrelated or incomplete data keeps the original text or Markdown renderer", () => {
  for (const text of ["Que vaut |x| ?", "A | B\n1 | 2\n3\nCombien ?", "A | B\n1 | 2\n3 | 4",
    "Table :\nA : 1\nB :\nTotal ?", "A | B\n1 | 2\n3 | 4 | 5\nTotal ?"]) {
    assert.equal(parseQuestionData(text), null);
    assert.equal(render(text, { children: "Markdown" }), "Markdown");
  }
  const text = "A | B\n1 | 2\n3 | 4\nTotal ?";
  assert.match(render(text, { language: "he-IL" }), /dir="rtl"/);
  assert.doesNotMatch(render(text, { language: "he-IL" }), /<table/);
  assert.doesNotMatch(render("Test :\nA : <script>\nB : 15\nTotal ?"), /<script>/);
});

// Vérifie les règles de choix sans dépendre de la base ni d'un fournisseur IA.
import assert from "node:assert/strict";
import test from "node:test";
import { selectTrainingQuestions } from "../lib/training/selection.ts";
import {
  parseTrainingSnapshot,
  publicTrainingQuestion,
} from "../lib/training/snapshot.ts";

const candidate = (id, overrides = {}) => ({
  id: String(id),
  chapterId: "c",
  passageId: null,
  difficulty: 2,
  competencyIds: [],
  ...overrides,
});
const base = (candidates, overrides = {}) => ({
  candidates,
  previousQuestionIds: new Set(),
  seenQuestionIds: new Set(),
  priorityCompetencyIds: new Set(),
  reviewCompetencyIds: new Set(),
  random: () => 0,
  ...overrides,
});

test("évite toute répétition de la série précédente si 20 autres questions existent", () => {
  const candidates = Array.from({ length: 40 }, (_, index) => candidate(index));
  const previousQuestionIds = new Set(
    candidates.slice(0, 20).map((item) => item.id),
  );
  const result = selectTrainingQuestions(
    base(candidates, { previousQuestionIds }),
  );
  assert.equal(result.length, 20);
  assert.ok(result.every((item) => !previousQuestionIds.has(item.id)));
});

test("retourne une série courte si le stock est trop faible, sans doublon", () => {
  const result = selectTrainingQuestions(
    base(Array.from({ length: 7 }, (_, index) => candidate(index))),
  );
  assert.equal(result.length, 7);
  assert.equal(new Set(result.map((item) => item.id)).size, 7);
});

test("ne coupe pas un groupe de questions d'un même passage", () => {
  const candidates = [
    candidate("a", { passageId: "texte" }),
    candidate("b", { passageId: "texte" }),
    candidate("c", { passageId: "texte" }),
    candidate("d"),
  ];
  const result = selectTrainingQuestions(base(candidates, { count: 2 }));
  assert.deepEqual(
    result.map((item) => item.id),
    ["d"],
  );
});

test("la projection navigateur exclut solution, explication, indices et compétences", () => {
  const snapshot = parseTrainingSnapshot({
    statement: "Énoncé",
    explanation: "Secret",
    language: "fr",
    chapter: "Nombres",
    passage: null,
    figure: null,
    competencyIds: ["competence"],
    hints: [{ id: "h", content: "Indice" }],
    options: [
      { id: "a", text: "A", isCorrect: true },
      { id: "b", text: "B", isCorrect: false },
      { id: "c", text: "C", isCorrect: false },
      { id: "d", text: "D", isCorrect: false },
    ],
  });
  assert.ok(snapshot);
  const publicQuestion = publicTrainingQuestion(snapshot);
  assert.equal("explanation" in publicQuestion, false);
  assert.equal("hints" in publicQuestion, false);
  assert.equal("competencyIds" in publicQuestion, false);
  assert.equal("isCorrect" in publicQuestion.options[0], false);
});

test("repropose une erreur ancienne lorsque les candidats ont déjà été vus", () => {
  const candidates = [candidate("juste"), candidate("rate")];
  const result = selectTrainingQuestions(
    base(candidates, {
      count: 1,
      seenQuestionIds: new Set(["juste", "rate"]),
      missedQuestionIds: new Set(["rate"]),
    }),
  );
  assert.equal(result[0].id, "rate");
});

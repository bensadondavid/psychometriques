// Vérifie les règles de choix sans dépendre de la base ni d'un fournisseur IA.
import assert from "node:assert/strict";
import test from "node:test";
import {
  loadCandidateWindow,
  selectTrainingQuestions,
} from "../lib/training/selection.ts";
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

// Model the database order, cursor and exclusions before running the selector.
function reader(rows) {
  return async ({ where, orderBy, take }) => {
    assert.deepEqual(orderBy, [{ passageId: "asc" }, { id: "asc" }]);
    const sorted = [...rows].sort(
      (a, b) =>
        Number(a.passageId === null) - Number(b.passageId === null) ||
        (a.passageId ?? "").localeCompare(b.passageId ?? "") ||
        a.id.localeCompare(b.id),
    );
    return sorted
      .filter(
        (q) =>
          !where.OR ||
          q.passageId === null ||
          q.passageId > where.OR[0].passageId.gt,
      )
      .filter(
        (q) => where.passageId === undefined || q.passageId === where.passageId,
      )
      .filter((q) => !where.id.gt || q.id > where.id.gt)
      .filter((q) => !where.id.notIn.includes(q.id))
      .slice(0, take);
  };
}

test("scattered passage IDs yield four whole texts, including after wraparound", async () => {
  // ID order alone gives the first two or three questions of each text.
  const rows = Array.from({ length: 320 }, (_, index) =>
    candidate(String(index).padStart(3, "0"), {
      passageId: String(index % 64).padStart(2, "0"),
    }),
  );
  for (const cursor of [undefined, rows[7], rows[319]]) {
    const previous = new Set(
      rows.filter((q) => q.passageId === cursor?.passageId).map((q) => q.id),
    );
    const window = await loadCandidateWindow(
      reader(rows),
      previous,
      cursor,
      160,
      20,
    );
    assert.equal(window.length, 160);
    assert.equal(window[0].passageId, cursor === rows[7] ? "08" : "00");
    assert.equal(new Set(window.map((q) => q.id)).size, 160);
    assert.ok(window.every((q) => !previous.has(q.id)));
    const selected = selectTrainingQuestions(
      base(window, { previousQuestionIds: previous }),
    );
    assert.equal(selected.length, 20);
    const groups = Map.groupBy(selected, (q) => q.passageId);
    assert.equal(groups.size, 4);
    for (const group of groups.values()) assert.equal(group.length, 5);
  }
});

test("standalone questions wrap without repetition and small pools reuse only as needed", async () => {
  const rows = Array.from({ length: 43 }, (_, i) =>
    candidate(String(i).padStart(2, "0")),
  );
  const previous = new Set(rows.slice(20, 40).map((q) => q.id));
  const window = await loadCandidateWindow(
    reader(rows),
    previous,
    rows[39],
    160,
    20,
  );
  assert.deepEqual(window, [...rows.slice(40), ...rows.slice(0, 20)]);
  const limited = await loadCandidateWindow(
    reader(rows.slice(0, 19)),
    new Set(["18"]),
    rows[18],
    160,
    20,
  );
  assert.equal(limited.length, 19);
  assert.equal(new Set(limited.map((q) => q.id)).size, 19);
});

test("a standalone cursor advances through the null partition before wrapping", async () => {
  const rows = [
    candidate("a"),
    candidate("b"),
    candidate("c"),
    candidate("d", { passageId: "p" }),
    candidate("e", { passageId: "p" }),
  ];
  const window = await loadCandidateWindow(
    reader(rows),
    new Set(["a"]),
    rows[0],
    4,
    4,
  );
  assert.deepEqual(
    window.map((row) => row.id),
    ["b", "c", "d", "e"],
  );
});

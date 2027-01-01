import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  examples,
  exams,
  recommendation,
} from "../components/marketing/accueil/examples.ts";

import {
  tuesdayExamples,
  wednesdayPlan,
} from "../components/marketing/accueil/study-plans.ts";

const sets = JSON.parse(
  readFileSync(
    new URL("../components/marketing/accueil/practice.json", import.meta.url),
    "utf8",
  ),
);

test("The homepage covers four subjects with three distinct follow-up lessons each", () => {
  assert.equal(examples.length, 4);
  for (const example of examples) {
    const { choices, ok, probe } = example;
    assert.ok(choices[ok] && probe.choices[probe.ok]);
    assert.equal(new Set(probe.next).size, 3);
    assert.equal(probe.practice.length, 3);
    for (const first of [null, "revealed", ...choices.keys()]) {
      for (const check of [null, ...probe.choices.keys()]) {
        const result = recommendation(example, first, check);
        if (check !== probe.ok) assert.equal(result, 0);
        else if (first !== ok) assert.equal(result, 1);
        else assert.equal(result, 2);
      }
    }
  }
});
test("Each incorrect homepage choice has a distinct explanation and every branch has a review skill", () => {
  for (const { choices, feedback, ok, probe } of examples) {
    assert.equal(feedback.length, choices.length);
    assert.equal(feedback[ok], null);
    assert.equal(new Set(feedback).size, choices.length);
    for (const i of choices.keys()) {
      if (i !== ok) assert.ok(feedback[i]?.trim());
    }
    assert.equal(probe.revisit.length, probe.next.length);
    assert.ok(probe.revisit.every((skill) => skill.trim()));
  }
});

test("Public samples are fixed, complete and include a difficult exercise for every exam", () => {
  assert.deepEqual(Object.keys(sets).sort(), Object.keys(exams).sort());
  for (const questions of Object.values(sets)) {
    assert.equal(questions.length, 5);
    assert.equal(new Set(questions.map((q) => q.source)).size, 5);
    assert.ok(questions.some((q) => q.level >= 4));
    for (const q of questions) {
      assert.equal(q.choices.length, 4);
      assert.ok(
        q.skill &&
          q.explanation &&
          q.choices[q.correct] &&
          q.simple &&
          q.alternate,
      );
      assert.equal(q.feedback.length, q.choices.length);
      if (q.source.includes("-RC-")) assert.ok(q.passage);
    }
  }
  const price = sets.psy.find((q) => q.source === "Q-PCT-040");
  assert.equal(price.choices[price.correct], "60 €");
});

test("Both Tuesday examples isolate the wrong denominator before Wednesday’s brief review", () => {
  assert.deepEqual(
    tuesdayExamples.map(({ initial, final }) => [
      final - initial,
      final,
      initial,
    ]),
    [
      [10, 50, 40],
      [30, 90, 60],
    ],
  );
  assert.deepEqual(
    wednesdayPlan.map(({ minutes }) => minutes),
    [10, 50],
  );
  assert.equal(wednesdayPlan[1].activity, "Probabilités");
});

test("AMIRNET discovery covers all three formats and gives a focused recap", () => {
  const count = (type) => sets.amir.filter((q) => q.source.includes("-" + type + "-")).length;
  assert.deepEqual(["SC", "RS", "RC"].map(count), [2, 2, 1]);
  assert.ok(sets.amir.every((q) => q.block === 2 && q.skill.endsWith(".")));
  assert.equal(new Set(sets.amir.map((q) => q.skill)).size, 5);
});

test("YAELNET sample contrasts two different reasoning skills and fits one short passage", () => {
  const restatements = sets.yael.filter(q => q.source.includes("-RS-"));
  assert.equal(restatements.length, 2);
  assert.equal(new Set(restatements.map(q => q.skill)).size, 2);
  const reading = sets.yael.filter(q => q.passage);
  assert.equal(reading.length, 1);
  assert.ok(reading[0].passage.trim().split(/\s+/).length <= 65);
  assert.equal(reading[0].level, 4);
  assert.ok(sets.yael.every(q => q.block === 3 && q.choices.every(value => /[א-ת]/.test(value))));
});

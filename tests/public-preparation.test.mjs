import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { practice } from "../components/marketing/vitrine/exercises.ts";
import { weekPlan } from "../components/marketing/vitrine/schedule.ts";
test("Each exam has three worked examples with feedback for every choice", () => {
  assert.equal(practice.length, 3);
  for (const examples of practice) {
    assert.equal(examples.length, 3);
    for (const [
      label,
      skill,
      prompt,
      choices,
      correct,
      answer,
      feedback,
    ] of examples) {
      assert.ok(label && skill && prompt && answer && choices[correct]);
      assert.equal(new Set(choices).size, choices.length);
      assert.equal(feedback.length, choices.length);
      assert.ok(feedback.every((x) => x.trim()));
    }
  }
});
test("The Tuesday outcome changes the next sessions without changing the daily budget", () => {
  const first = weekPlan(false),
    second = weekPlan(true);
  assert.deepEqual(first.slice(0, 2), second.slice(0, 2));
  assert.notDeepEqual(first[2], second[2]);
  assert.deepEqual(first, weekPlan(false));
  for (const week of [first, second]) {
    assert.equal(week.length, 7);
    for (const [day, title, reason, tasks, minutes] of week) {
      assert.ok(day && title && reason);
      assert.equal(tasks.length, minutes.length);
      assert.ok(minutes.every((m) => m > 0));
      assert.equal(
        minutes.reduce((s, x) => s + x, 0),
        60,
      );
    }
  }
});
test("The public catalogue has a single entry per skill and matches the published totals", () => {
  const rows = JSON.parse(
    readFileSync(
      new URL(
        "../components/marketing/vitrine/catalogue.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  assert.equal(rows.length, 187);
  assert.equal(
    new Set(rows.map((x) => [x.exam, x.domain, x.chapter, x.skill].join("/")))
      .size,
    187,
  );
  for (const [exam, expected] of Object.entries({
    psychometriques: 13040,
    amirnet: 1472,
    yaelnet: 1630,
  })) {
    assert.equal(
      rows.filter((x) => x.exam === exam).reduce((sum, x) => sum + x.n, 0),
      expected,
    );
  }
});

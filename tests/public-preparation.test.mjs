import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { practice } from "../components/marketing/vitrine/exercises.ts";
import {
  exams,
  schedule,
  days,
  sessionLengths,
  duration,
} from "../components/marketing/vitrine/schedule.ts";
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
test("Method preview respects every nonempty combination of days, priorities and durations", () => {
  assert.equal(exams.length, 3);
  assert.equal(days.length, 7);
  assert.deepEqual(sessionLengths, [30, 45, 60]);
  for (const exam of exams)
    for (const fast of [true, false])
      for (const minutes of sessionLengths) {
        for (let mask = 1; mask < 128; mask++) {
          const selected = days
            .map((_, index) => index)
            .filter((index) => mask & (1 << index));
          const plan = schedule(exam, fast, minutes, selected);
          assert.deepEqual(
            plan.map((item) => item.day),
            selected,
          );
          assert(plan.every((item) => item.title?.trim()));
          const adjusted = plan.filter((item) => item.adjustment);
          assert.equal(adjusted.length, 1);
          assert.equal(
            adjusted[0].day,
            selected[Math.min(2, selected.length - 1)],
          );
          assert.equal(adjusted[0].title, fast ? exam.quick : exam.fix);
          assert.equal(
            adjusted[0].adjustment.reason,
            fast ? exam.delay : exam.flaw,
          );
          assert(
            adjusted[0].adjustment.minutes > 0 &&
              adjusted[0].adjustment.minutes < minutes,
          );
        }
      }
});
test("The weekly time budget includes minutes left over after whole hours", () => {
  assert.equal(duration(30), "30 min");
  assert.equal(duration(60), "1 h");
  assert.equal(duration(5 * 45), "3 h 45");
  assert.equal(duration(7 * 60), "7 h");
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

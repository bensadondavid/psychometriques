import { Hero } from "./hero";
import { Sample } from "./sample";
import { Lexicon, Facts } from "./exam-overview";
import { Workshop, Lesson } from "./workshop";
import { Program } from "./program";
import { examSlugs, examNames, type ExamIndex } from "./shared";
import catalogue from "./catalogue.json";
export function Exam({ index: i }: { index: ExamIndex }) {
  const all = catalogue.filter((row) => row.exam === examSlugs[i]);
  return (
    <main className="vitrine">
      {i === 0 ? <Hero geo /> : <Lexicon he={i === 2} />}
      <Facts idx={i} />
      <Workshop idx={i} />
      {i === 0 && <Lesson />}
      <Program idx={i} all={all} />
      <Sample exam={i} title={"Essayer la série " + examNames[i]} />
    </main>
  );
}

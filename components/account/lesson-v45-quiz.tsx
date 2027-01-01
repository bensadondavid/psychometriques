"use client";

import { useState } from "react";
import type { LessonV45Question } from "@/lib/content/lesson-v45";

function Options({ options, correct, chosen, onChoose }: {
  options: string[];
  correct: number;
  chosen: number | null;
  onChoose: (choice: number) => void;
}) {
  return (
    <div className="v45-options">
      {options.map((option, i) => (
        <button type="button" key={i} disabled={chosen !== null} onClick={() => onChoose(i)}
          className={chosen === null ? "" : i === correct ? "v45-correct" : i === chosen ? "v45-wrong" : ""}>
          {String.fromCharCode(65 + i)}. {option}
        </button>
      ))}
    </div>
  );
}

function Question({ question: q, index, total, sectionTitle }: {
  question: LessonV45Question; index: number; total: number; sectionTitle: string;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const [showAlternate, setShowAlternate] = useState(false);
  const [showVariant, setShowVariant] = useState(false);
  const [variantChoice, setVariantChoice] = useState<number | null>(null);
  return (
    <article className="v45-quiz-card">
      <p className="v45-quiz-context">Question {index + 1} sur {total} <span className="v45-level">{q.level}</span></p>
      <h3>{q.question}</h3>
      <p className="v45-muted">Notion : {sectionTitle}</p>
      <Options options={q.options} correct={q.correct} chosen={choice} onChoose={setChoice} />
      {choice !== null && (
        <div className="v45-answer" aria-live="polite">
          <strong>{choice === q.correct ? "Bonne réponse." : "À revoir."}</strong>
          {choice !== q.correct && <p>{q.feedback[choice]}</p>}
          <p>{q.explanation}</p>
          <button type="button" className="v45-text-button" onClick={() => setShowAlternate(!showAlternate)} aria-expanded={showAlternate}>
            {showAlternate ? "Masquer la deuxième explication" : "Comprendre autrement"}
          </button>
          {showAlternate && <p>{q.alternate}</p>}
          <p><a href={`#${q.anchor}`}>Revoir le passage précis de la leçon</a></p>
          <button type="button" className="v45-text-button" onClick={() => setShowVariant(!showVariant)} aria-expanded={showVariant}>
            {showVariant ? "Masquer la question de reprise" : "Essayer une nouvelle question"}
          </button>
          {showVariant && (
            <div className="v45-variant">
              <strong>Question de reprise</strong>
              <p>{q.variant.question}</p>
              <Options options={q.variant.options} correct={q.variant.correct} chosen={variantChoice} onChoose={setVariantChoice} />
              {variantChoice !== null && <p aria-live="polite">{variantChoice === q.variant.correct ? "Bonne réponse. " : "À revoir. "}{q.variant.explanation}</p>}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export function LessonV45Quiz({ questions, sectionTitles }: { questions: LessonV45Question[]; sectionTitles: Record<string, string> }) {
  return (
    <div className="v45-quiz">
      {questions.map((q, i) => <Question key={`${q.anchor}-${i}`} question={q} index={i} total={questions.length} sectionTitle={sectionTitles[q.anchor] ?? q.anchor} />)}
    </div>
  );
}

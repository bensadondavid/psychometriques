import { useRef, useState } from "react";
import Link from "next/link";
import type { Exam } from "./examples";
import sets from "./practice.json";

function Localized({ value }: { value: string }) {
  return value
    .split(/([\u0590-\u05ff]+(?: [\u0590-\u05ff]+)*)/)
    .map((part, i) =>
      i % 2 ? (
        <bdi key={i} dir="rtl" lang="he">
          {part}
        </bdi>
      ) : (
        part
      ),
    );
}

export default function TrialQuestions({
  exam,
  dismiss,
}: {
  exam: Exam;
  dismiss: () => void;
}) {
  const questions = sets[exam];
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const q = questions[index];
  const selected = answers[index];
  const missed = questions.filter((q, i) => answers[i] !== q.correct);
  const score = questions.length - missed.length;
  const lang =
    exam === "yael"
      ? { lang: "he", dir: "rtl" }
      : exam === "amir"
        ? { lang: "en" }
        : { lang: "fr" };
  const instruction = q?.source.startsWith("ANA-")
    ? "Quel couple présente la même relation ?"
    : exam === "psy"
      ? "Choisissez la bonne réponse."
      : q?.source.includes("-SC-")
        ? "Complétez la phrase."
        : q?.source.includes("-RS-")
          ? "Choisissez la reformulation fidèle."
          : "Répondez à partir du texte.";
  function next() {
    setIndex(index + 1);
    requestAnimationFrame(() => {
      panel.current?.focus({ preventScroll: true });
      panel.current
        ?.closest("dialog")
        ?.scrollTo({ top: 0, behavior: "instant" });
    });
  }
  function grade(n: number) {
    if (selected !== undefined) return;
    setAnswers([...answers, n]);
    requestAnimationFrame(() => {
      const feedback = document.getElementById("feedback");
      feedback?.focus({ preventScroll: true });
      feedback?.scrollIntoView({ block: "nearest" });
    });
  }
  return (
    <div id="trialInside" ref={panel} tabIndex={-1}>
      {q ? (
        <div key={q.source}>
          <div className="progressText">
            <span>Question {index + 1} sur 5</span>
            <span>
              {["Quantitatif", "Verbal", "Anglais", "Hébreu"][q.block]}
            </span>
          </div>
          <div className="pills">
            {questions.map((item, i) => (
              <i className={i <= index ? "full" : ""} key={item.source} />
            ))}
          </div>
          <p className="instruction">{instruction}</p>
          {q.passage && (
            <details className="passage" open>
              <summary>Texte de référence</summary>
              <p {...lang}>{q.passage}</p>
            </details>
          )}
          <h3 className="trialStem" {...lang}>
            {q.stem}
          </h3>
          <div id="trialChoices">
            {q.choices.map((choice, i) => (
              <button
                key={choice}
                data-answer={i}
                onClick={() => grade(i)}
                className={
                  selected === undefined
                    ? ""
                    : i === q.correct
                      ? "right"
                      : i === selected
                        ? "wrong"
                        : ""
                }
                disabled={selected !== undefined}
              >
                <b>{"ABCD"[i]}</b>
                <span {...lang}>{choice}</span>
              </button>
            ))}
          </div>
          {selected !== undefined && (
            <div id="feedback" tabIndex={-1}>
              <h3>
                {selected === q.correct
                  ? "Bonne réponse"
                  : "Réponse attendue · " + "ABCD"[q.correct]}
              </h3>
              <p>
                <Localized value={q.explanation} />
              </p>
              {selected !== q.correct && (
                <p>
                  <b>Votre choix · {"ABCD"[selected]}</b>{" "}
                  <Localized value={q.feedback[selected]} />
                </p>
              )}
              <details>
                <summary>Une explication plus simple</summary>
                <p>
                  <Localized value={q.simple} />
                </p>
              </details>
              <details>
                <summary>
                  <Localized value={q.alternateTitle} />
                </summary>
                <p>
                  <Localized value={q.alternate} />
                </p>
              </details>
              <button className="solid" id="trialNext" onClick={next}>
                {index === 4 ? "Voir mon bilan" : "Question suivante"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <p className="over">Votre découverte</p>
          <h2>
            {score} bonne{score === 1 ? "" : "s"} réponse
            {score === 1 ? "" : "s"} sur 5
          </h2>
          {missed.length > 0 && (
            <>
              <p>
                {exam !== "psy" ? "Pistes de révision" : "Notions à revoir"}
              </p>
              <ul>
                {Array.from(new Set(missed.map((q) => q.skill))).map(
                  (skill) => (
                    <li key={skill}>{skill}</li>
                  ),
                )}
              </ul>
            </>
          )}
          {exam !== "psy" ? (
            <p>
              Ces cinq questions vous donnent un aperçu{" "}
              {exam === "yael" ? "du YAELNET" : "de l’AMIRNET"}. Créez votre
              compte pour faire le bilan complet et obtenir votre programme
              personnalisé.
            </p>
          ) : (
            <p>
              Ces cinq questions donnent un aperçu des exercices. Il faut
              plusieurs questions par compétence pour établir un diagnostic.
            </p>
          )}
          <div className="endTrial">
            <Link className="solid" href="/sign-up">
              Créer mon compte
            </Link>
            <button className="linebtn" id="backHome" onClick={dismiss}>
              {exam !== "psy" ? "Fermer le bilan" : "Revenir à l’accueil"}
            </button>
          </div>
        </>
      )}
      <p id="trialNote">Série de démonstration · Aucun résultat enregistré</p>
    </div>
  );
}

"use client";
import { useState, useRef, type ReactNode } from "react";
import {
  examples,
  recommendation,
  type Exam,
  type Answer,
  type Example,
} from "./examples";
import {
  CheckDrawing,
  LessonDrawing,
  Geometry,
  PhaseDrawing,
} from "./sketches";
import { Discovery } from "./discovery";

const stages = [
  [
    "Le diagnostic",
    "Vous indiquez votre objectif. Un premier test repère les notions à vérifier.",
    "Voir la vérification",
  ],
  [
    "La vérification",
    "Des questions ciblées permettent de savoir si la difficulté se répète.",
    "Voir la séance",
  ],
  [
    "La séance du jour",
    "Votre programme vous indique la leçon à reprendre et les exercices à faire.",
    "Voir le bilan",
  ],
  [
    "Le bilan quotidien",
    "Vos nouvelles réponses s’ajoutent aux précédentes pour ajuster la prochaine séance.",
    "Revenir au diagnostic",
  ],
];
const letters = "ABCD";
type Attempt = { first: Answer; check: number | null };
const empty: Attempt = { first: null, check: null };

function show(id: string, block: ScrollLogicalPosition = "nearest") {
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block });
  });
}

function AnswerPanel({
  item,
  first,
  answer,
}: {
  item: Example;
  first: Answer;
  answer: (value: Answer) => void;
}) {
  const answered = first !== null;
  const lang =
    item.exam === "yael"
      ? { lang: "he", dir: "rtl" }
      : item.exam === "amir"
        ? { lang: "en" }
        : {};
  const result =
    first === "revealed"
      ? "Corrigé"
      : first === item.ok
        ? "Bonne réponse"
        : typeof first === "number"
          ? "Votre choix " + letters[first] + " · Bonne réponse"
          : "";
  return (
    <div className="answers">
      {!answered ? (
        <div id="quiz">
          <h3>À vous de répondre</h3>
          <p>Choisissez une réponse pour découvrir le raisonnement.</p>
          <div id="choices">
            {item.choices.map((choice, index) => (
              <button
                key={choice}
                className="choice"
                id={"option-" + index}
                onClick={() => answer(index)}
              >
                <span className="letter">{letters[index]}</span>
                <span
                  className={
                    item.tab === "Verbal" ? "response long" : "response"
                  }
                  {...lang}
                >
                  {choice}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div id="correction" tabIndex={-1} className="refresh">
          <p className="over">
            {result} · {letters[item.ok]}
          </p>
          <h3>{item.tip}</h3>
          {item.tab === "Verbal" && (
            <p>
              <strong>{item.choices[item.ok]}</strong>
            </p>
          )}
          {item.sol.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {item.tab !== "Verbal" && (
            <div className="result" {...lang}>
              {"formula" in item ? item.formula : item.choices[item.ok]}
            </div>
          )}
        </div>
      )}
      <div className="actions">
        <button
          className="linebtn"
          id="reveal"
          onClick={() => answer(answered ? null : "revealed")}
        >
          {answered ? "Revoir les choix" : "Voir le corrigé"}
        </button>
        {answered && (
          <a className="solid" href="#copies" id="compare">
            Faire la vérification
          </a>
        )}
      </div>
    </div>
  );
}

function FollowUp({
  subject,
  branch,
  check,
  pick,
  open,
}: {
  subject: number;
  branch: number;
  check: number | null;
  pick: (value: number | null) => void;
  open: () => void;
}) {
  const pr = examples[subject].probe;
  return (
    <div id="copies" aria-labelledby="proofTitle" tabIndex={-1}>
      <div className="proofHeader">
        <h3 id="proofTitle">
          Que faut-il <em>vraiment revoir&nbsp;?</em>
        </h3>
        <p id="common">{pr.intro}</p>
      </div>
      <div className="probe">
        <div className="sketch8" aria-hidden="true">
          <CheckDrawing subject={subject} />
        </div>
        <div className="probeMain">
          <p className="over">Une vérification ciblée</p>
          <h4 id="miniStem">{pr.q}</h4>
          <div id="miniChoices" role="group" aria-labelledby="miniStem">
            {pr.choices.map((c, i) => (
              <button
                className={
                  check !== null && i === pr.ok
                    ? "probeChoice right"
                    : "probeChoice"
                }
                key={c}
                id={"probe-" + i}
                data-probe={i}
                disabled={check !== null}
                aria-pressed={check === i}
                onClick={() => pick(i)}
              >
                {c}
              </button>
            ))}
          </div>
          {check !== null && (
            <>
              <div id="miniFeedback" tabIndex={-1} aria-live="polite">
                <p>
                  <b>
                    {check === pr.ok
                      ? "Exact. "
                      : "La bonne réponse est « " + pr.choices[pr.ok] + " ». "}
                  </b>
                  {pr.reason}
                </p>
                <p>{pr.notes[branch]}</p>
                <p className="suggestion">
                  <span>Séance proposée</span>
                  <strong>{pr.next[branch]}</strong>
                </p>
              </div>
              <div id="miniActions">
                <button id="viewSession" className="solid" onClick={open}>
                  Voir ma séance
                </button>
                <button id="restartProbe" onClick={() => pick(null)}>
                  Changer ma réponse
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Notebook({
  subject,
  branch,
  attempt,
  stage,
  turn,
}: {
  subject: number;
  branch: number;
  attempt: Attempt;
  stage: number;
  turn: (n: number) => void;
}) {
  const { first, check } = attempt;
  const item = examples[subject],
    pr = item.probe;
  const result =
    typeof first !== "number"
      ? "Le diagnostic compare plusieurs réponses pour déterminer les premières notions à travailler."
      : first === item.ok
        ? "Vous avez trouvé la bonne réponse à la première question. Un second exercice permet de vérifier votre méthode."
        : "Votre réponse à la première question donne une piste. Avant de choisir une leçon, on vérifie une étape du raisonnement.";
  const [heading, text, subtitle, practice] = [
    [
      "Vos premières priorités",
      result,
      "Ce que vous précisez",
      "Votre examen, votre objectif et vos jours de travail permettent de construire votre première semaine.",
    ],
    [
      pr.skill,
      check === null ? pr.q : pr.reason,
      "Pourquoi cette étape ?",
      check === null
        ? "On teste un point à la fois pour mieux choisir la suite des exercices."
        : pr.notes[branch],
    ],
    [
      pr.next[branch],
      pr.teach[branch],
      "À mettre en pratique",
      pr.practice[branch],
    ],
    [
      "La prochaine révision",
      "Un nouvel exercice vérifie si vous savez refaire le raisonnement sans aide.",
      "Deux suites possibles",
      "Si vos résultats se confirment, les révisions sur " +
        pr.revisit[branch] +
        " s’espacent. Si la difficulté revient, vous reprenez ce point sur un autre exemple.",
    ],
  ][stage];
  return (
    <section id="suivi" aria-labelledby="solTitle">
      <div className="frame">
        <div className="soltop">
          <div className="ornament" aria-hidden="true">
            <span />
          </div>
          <p className="over">Le suivi quotidien</p>
          <h2 id="solTitle">
            Un programme qui évolue
            <br /> <em>avec vos résultats.</em>
          </h2>
          <p className="principle">
            Le diagnostic fixe vos premières priorités. Chaque jour, un court
            bilan tient compte de vos réponses précédentes pour vous proposer
            une leçon et des exercices ciblés.
          </p>
        </div>
        <div id="methode" tabIndex={-1}>
          <div className="timeline">
            <div className="methodtop">
              <p className="over">La méthode en pratique</p>
              <h3>
                Comment se construit <em>votre programme&nbsp;?</em>
              </h3>
            </div>
            <div className="steps" role="group" aria-label="Étapes du suivi">
              {stages.map(([label, detail], n) => (
                <button
                  key={label}
                  className="phase"
                  data-stage={n}
                  aria-pressed={stage === n}
                  aria-controls="journal"
                  onClick={() => turn(n)}
                >
                  <span className="number">0{n + 1}</span>
                  <span>
                    <strong>{label}</strong>
                    <span className="what">{detail}</span>
                  </span>
                  <span className="etching">
                    <PhaseDrawing index={n} />
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div id="demo" tabIndex={-1}>
            <div id="captionDemo">
              {check === null
                ? "Exemple de programme · " + item.tab
                : "Aperçu adapté à vos réponses"}
            </div>
            <article
              className="journal"
              id="journal"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="ribbon" aria-hidden="true" />
              <div id="folio" className="refresh" key={stage}>
                <p className="over" id="journalLabel">
                  {stages[stage][0]}
                </p>
                <h3 id="focus">{heading}</h3>
                <div id="engraved" aria-hidden="true">
                  {stage === 2 ? (
                    <LessonDrawing subject={subject} branch={branch} />
                  ) : stage === 1 ? (
                    <CheckDrawing subject={subject} />
                  ) : (
                    <PhaseDrawing index={stage} />
                  )}
                </div>
                <div className="lesson">
                  <p id="task">{text}</p>
                  <p id="why">
                    <strong>{subtitle}</strong>
                    {practice}
                  </p>
                </div>
                <div className="journalFoot">
                  <span id="folioName">{item.section} · Simulation</span>
                  <span id="folioNr">0{stage + 1} / 04</span>
                </div>
              </div>
            </article>
            <div className="flip">
              <button
                id="advance"
                onClick={() => turn((stage + 1) % stages.length)}
              >
                {stages[stage][2]}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Walkthrough({ children }: { children: ReactNode }) {
  const [subject, setSubject] = useState(0);
  const [exam, setExam] = useState<Exam>("psy");
  const [all, setAll] = useState<Attempt[]>(() => examples.map(() => empty));
  const [stage, setStage] = useState(2);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const item = examples[subject],
    attempt = all[subject];
  const branch = recommendation(item, attempt.first, attempt.check);
  const select = (i: number, keyboard = false) => {
    const n = (i + examples.length) % examples.length;
    setSubject(n);
    setExam(examples[n].exam);
    setStage(2);
    if (keyboard) document.getElementById("t" + n)?.focus();
  };
  const change = (value: Attempt) => {
    setAll((prev) => prev.map((a, i) => (i === subject ? value : a)));
    setStage(2);
  };
  const turn = (n: number, open = false) => {
    setStage(n);
    if (matchMedia("(max-width:850px)").matches) show("demo", "start");
    else if (open) show("methode", "start");
  };
  return (
    <>
      <section
        id="exemple"
        aria-roledescription="carrousel"
        aria-label="Questions types des trois examens"
        className="wine"
      >
        <div className="frame">
          <div className="switcher">
            <div className="tabs" role="tablist" aria-label="Matière">
              {examples.map(({ tab }, i) => (
                <button
                  key={tab}
                  role="tab"
                  id={"t" + i}
                  aria-controls="question"
                  aria-selected={subject === i}
                  tabIndex={subject === i ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => {
                    const dest: Record<string, number> = {
                      ArrowRight: i + 1,
                      ArrowLeft: i - 1,
                      Home: 0,
                      End: examples.length - 1,
                    };
                    if (Object.hasOwn(dest, e.key)) {
                      e.preventDefault();
                      select(dest[e.key], true);
                    }
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="arrows">
              <button
                id="prev"
                aria-label="Question précédente"
                onClick={() => select(subject - 1)}
              >
                <svg aria-hidden="true">
                  <use href="#chev" />
                </svg>
              </button>
              <span id="position">0{subject + 1} / 04</span>
              <button
                id="next"
                aria-label="Question suivante"
                onClick={() => select(subject + 1)}
              >
                <svg aria-hidden="true">
                  <use href="#chev" />
                </svg>
              </button>
            </div>
          </div>
          <div
            role="tabpanel"
            key={item.tab}
            id="question"
            aria-labelledby={"t" + subject}
            className={attempt.first === null ? "refresh" : "resolved refresh"}
            onTouchStart={(e) => {
              const t = e.touches[0];
              touch.current =
                e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
            }}
            onTouchEnd={(e) => {
              const start = touch.current;
              touch.current = null;
              if (!start) return;
              const t = e.changedTouches[0],
                dx = t.clientX - start.x;
              if (
                Math.abs(dx) > 65 &&
                Math.abs(dx) > Math.abs(t.clientY - start.y) * 1.8
              )
                select(subject + (dx < 0 ? 1 : -1));
            }}
          >
            <div className="statement">
              <p className="over" id="subject">
                {item.subject}
              </p>
              <h2 id="stem">{item.head}</h2>
              <p id="wording">{item.q}</p>
              <div id="illustration">
                {"fragment" in item ? (
                  <p
                    className="fragment"
                    lang={item.exam === "amir" ? "en" : "fr"}
                  >
                    {item.fragment}
                  </p>
                ) : "he" in item ? (
                  <p className="fragment" lang="he" dir="rtl">
                    {item.he.join(" ")}
                  </p>
                ) : (
                  <Geometry />
                )}
              </div>
            </div>
            <AnswerPanel
              item={item}
              first={attempt.first}
              answer={(first) => {
                change({ first, check: null });
                show(first === null ? "option-0" : "correction");
              }}
            />
          </div>
          <FollowUp
            subject={subject}
            branch={branch}
            check={attempt.check}
            pick={(check) => {
              change({ ...attempt, check });
              show(check === null ? "probe-0" : "miniFeedback");
              if (check !== null)
                requestAnimationFrame(() =>
                  document
                    .getElementById("miniActions")
                    ?.scrollIntoView({ block: "nearest" }),
                );
            }}
            open={() => turn(2, true)}
          />
          <p className="sr" aria-live="polite">
            {item.tab}. {item.head}
          </p>
        </div>
      </section>
      <Notebook
        subject={subject}
        branch={branch}
        attempt={attempt}
        stage={stage}
        turn={turn}
      />
      {children}
      <Discovery exam={exam} select={setExam} />
    </>
  );
}

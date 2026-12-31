"use client";
import { useState, useRef } from "react";
import {
  examples,
  recommendation,
  type Answer,
  type Example,
} from "./examples";
import { CheckDrawing, Geometry } from "./sketches";
import { Discovery } from "./discovery";

const letters = "ABCD";
type Attempt = { first: Answer; check: number | null; checking: boolean };
const empty: Attempt = { first: null, check: null, checking: false };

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
  proceed,
}: {
  item: Example;
  first: Answer;
  answer: (value: Answer) => void;
  proceed: () => void;
}) {
  const answered = first !== null;
  const feedback = typeof first === "number" ? item.feedback[first] : null;
  const lang =
    item.exam === "yael"
      ? { lang: "he", dir: "rtl" }
      : item.exam === "amir"
        ? { lang: "en" }
        : {};
  const result =
    first === item.ok
      ? "Bonne réponse · " + letters[item.ok]
      : typeof first === "number"
        ? "Votre choix " +
          letters[first] +
          " · Réponse attendue " +
          letters[item.ok]
        : "Corrigé · Réponse " + letters[item.ok];
  return (
    <div className="answers">
      {!answered ? (
        <div id="quiz">
          <h3>À vous de répondre</h3>
          <p>Choisissez une réponse pour découvrir son explication.</p>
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
          <p className="over">{result}</p>
          <h3>{item.tip}</h3>
          {item.tab === "Verbal" && (
            <p>
              <strong>{item.choices[item.ok]}</strong>
            </p>
          )}

          {typeof first === "number" && feedback && (
            <aside className="choice-note">
              <b>
                Votre réponse · <bdi {...lang}>{item.choices[first]}</bdi>
              </b>

              {feedback}
            </aside>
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
          <button className="solid" id="compare" onClick={proceed}>
            Passer à la question de contrôle
          </button>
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
}: {
  subject: number;
  branch: number;
  check: number | null;
  pick: (value: number | null) => void;
}) {
  const pr = examples[subject].probe;
  const skill = pr.revisit[branch];
  return (
    <div id="copies" aria-labelledby="proofTitle" tabIndex={-1}>
      <div className="proofHeader">
        <h3 id="proofTitle">Vérifiez votre raisonnement</h3>
        <p id="common">{pr.intro}</p>
      </div>
      <div className="probe">
        <div className="sketch8" aria-hidden="true">
          <CheckDrawing subject={subject} />
        </div>
        <div className="probeMain">
          <p className="over">Question de contrôle</p>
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
                <p>{pr.teach[branch]}</p>
                <p>
                  <b>À vous de pratiquer. </b>
                  {pr.practice[branch]}
                </p>
                <p className="review-plan">
                  <b>Au prochain bilan</b>
                  {branch === 0 ? (
                    <>
                      Vous retrouverez une question sur {skill}, sans indice. Si
                      l’erreur se répète, une autre explication vous sera
                      proposée.
                    </>
                  ) : branch === 1 ? (
                    <>
                      Vous travaillerez sur {skill} dans un nouvel exercice,
                      cette fois sans le corrigé sous les yeux.
                    </>
                  ) : (
                    <>
                      Vous retrouverez un exercice plus difficile sur {skill}.
                      Si vos réussites se confirment, les rappels s’espaceront.
                    </>
                  )}
                </p>
              </div>
              <div id="miniActions">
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

export function Walkthrough() {
  const [subject, setSubject] = useState(0);
  const [all, setAll] = useState<Attempt[]>(() => examples.map(() => empty));
  const switcher = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const item = examples[subject],
    attempt = all[subject];
  const branch = recommendation(item, attempt.first, attempt.check);
  const select = (i: number, keyboard = false) => {
    const n = (i + examples.length) % examples.length;
    setSubject(n);
    if (window.matchMedia("(max-width: 800px)").matches)
      requestAnimationFrame(() =>
        switcher.current?.scrollIntoView({ block: "start" }),
      );
    if (keyboard) document.getElementById("t" + n)?.focus();
  };
  const change = (value: Attempt) => {
    setAll((prev) => prev.map((a, i) => (i === subject ? value : a)));
  };
  return (
    <section
      id="exemple"
      aria-roledescription="carrousel"
      aria-label="Questions types des trois examens"
      className="wine"
    >
      <div className="frame">
        <div className="example-intro">
          <h2>La méthode en pratique</h2>
          <p>
            Deux questions pour comprendre comment se prépare votre prochaine
            séance.
          </p>
        </div>
        <div className="switcher" ref={switcher}>
          <label className="compactSubject">
            <span className="sr">Matière</span>
            <select
              aria-controls="question"
              value={subject}
              onChange={(e) => select(Number(e.target.value))}
            >
              {examples.map((x, i) => (
                <option key={x.tab} value={i}>
                  {x.tab}
                </option>
              ))}
            </select>
          </label>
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
          aria-label={item.tab}
          data-subject={item.tab}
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
            <h3 id="stem">{item.head}</h3>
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
            proceed={() => {
              change({ ...attempt, checking: true });
              show("copies", "start");
            }}
            first={attempt.first}
            answer={(first) => {
              change({ first, check: null, checking: false });
              show(first === null ? "option-0" : "correction");
            }}
          />
        </div>
        {attempt.first !== null && attempt.checking && (
          <FollowUp
            subject={subject}
            branch={branch}
            check={attempt.check}
            pick={(check) => {
              change({ ...attempt, check });
              show(check === null ? "probe-0" : "miniFeedback", "start");
            }}
          />
        )}
        <Discovery exam={item.exam} />
        <p className="sr" aria-live="polite">
          {item.tab}. {item.head}
        </p>
      </div>
    </section>
  );
}

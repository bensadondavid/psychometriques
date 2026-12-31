"use client";
import { useState } from "react";

const dilemmas = [
  [
    "Que réviser en priorité ?",
    "Avancer sur le chapitre prévu ou reprendre une erreur qui revient depuis trois jours ?",
  ],
  [
    "Comment travailler ?",
    "Relire la leçon, refaire un exercice ou passer à une série chronométrée ?",
  ],
  [
    "Quel support choisir ?",
    "Dans vos fiches, vos livres et vos vidéos, où trouver l’explication qui vous manque ?",
  ],
];
function StudyIcon({ index: n }: { index: number }) {
  return (
    <svg
      className="engrave"
      viewBox="0 0 64 64"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {n === 0 ? (
        <>
          <circle cx="30" cy="34" r="23" />
          <circle cx="30" cy="34" r="16" />
          <circle cx="30" cy="34" r="9" />
          <path
            d="M30 34 54 10m-10 10 1-8 8-8v8h8l-8 8Z"
            stroke="var(--etch)"
            strokeWidth="2"
          />
          <circle cx="30" cy="34" r="2" fill="currentColor" />
        </>
      ) : n === 1 ? (
        <>
          <circle cx="32" cy="35" r="22" />
          <circle cx="32" cy="35" r="18.5" />
          <path d="M29 13V9h6v4M27 9h10V5H27ZM47 18l4-5m-2-2 5 5M32 17v4m0 28v4m18-18h-4m-28 0h-4" />
          <path
            d="M32 35V18a17 17 0 0 1 14.7 25.5Z"
            fill="#c99c633d"
            stroke="var(--etch)"
          />
          <circle cx="32" cy="35" r="2" fill="currentColor" />
        </>
      ) : (
        <>
          <path d="M32 18Q23 10 8 12v35q15-2 24 5 9-7 24-5V12q-15-2-24 6v34M7 17H4v35q18-2 28 4 10-6 28-4V17h-3" />
          <path
            d="M13 20q7-1 14 3m-14 3q7-1 14 3m-14 3q7-1 14 3m-14 3q6-1 11 2m14-17q7-4 13-3m-13 9q7-4 13-3m-13 9q7-4 13-3"
            stroke="var(--etch)"
          />
        </>
      )}
    </svg>
  );
}
export function StudyProblem() {
  const [selected, select] = useState(0);
  return (
    <section id="organiser" aria-labelledby="problem-title">
      <div className="frame split">
        <div className="problemTitle">
          <p className="over">Organiser ses révisions</p>
          <h2 id="problem-title">
            Vous avez une heure devant vous. <em>Par où commencer ?</em>
          </h2>
        </div>
        <dl className="dilemmas">
          {dilemmas.map(([title, body], i) => (
            <div key={title}>
              <dt>
                <StudyIcon index={i} />
                {title}
              </dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
        <div className="mobileDilemmas">
          <div
            className="worries"
            role="group"
            aria-label="Vos choix de révision"
          >
            {["Quoi réviser ?", "Comment ?", "Avec quoi ?"].map((s, i) => (
              <button
                type="button"
                key={i}
                aria-pressed={i === selected}
                onClick={() => select(i)}
                aria-controls="worryDetail"
              >
                <StudyIcon index={i} />
                {s}
              </button>
            ))}
          </div>
          <div id="worryDetail" aria-live="polite">
            {dilemmas.map(([, body], i) => (
              <p key={i} aria-hidden={i !== selected}>
                {body}
              </p>
            ))}
          </div>
        </div>
        <div className="keyline">
          <div aria-hidden="true"></div>
          <p>
            Et demain, comment saurez‑vous <em>ce que vous avez retenu ?</em>
          </p>
        </div>
      </div>
    </section>
  );
}

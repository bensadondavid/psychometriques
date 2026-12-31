"use client";
import { useState } from "react";
import { Pills, Eyebrow, type ExamIndex } from "./shared";
import { Pen } from "./art";
const nite = "https://www.nite.org.il/";
const facts = [
  [
    [
      "2 domaines",
      "Quantitatif et verbal comptent chacun pour la moitié du score. L’anglais se passe séparément.",
    ],
    [
      "35 min",
      "Pour la rédaction en français, intégrée au verbal. Suivent cinq sections de QCM, dont une expérimentale.",
    ],
    [
      "200 à 800",
      "Échelle du score global. La rédaction représente un quart du score verbal.",
    ],
  ],
  [
    [
      "7 ou 8 sections",
      "Six sections de base, puis deux sections expérimentales ou une tâche d’écriture expérimentale.",
    ],
    [
      "4 à 15 min",
      "Par section de base. Les phrases à compléter, la lecture et les reformulations ont chacune leur rythme.",
    ],
    [
      "50 à 150",
      "Échelle du score AMIRNET. Vérifiez le niveau demandé par votre établissement.",
    ],
  ],
  [
    [
      "2 séries",
      "Deux sections de QCM de vingt minutes pour compléter, reformuler et comprendre des textes en hébreu.",
    ],
    [
      "20 min",
      "Pour rédiger la troisième partie en hébreu, directement au clavier.",
    ],
    [
      "50 à 150",
      "Échelle du score final, qui prend en compte les questions à choix multiple et la rédaction.",
    ],
  ],
];
const links = [
  [
    "two-domain-psychometric-entrance-test/format-5/",
    "two-domain-psychometric-entrance-test/faqs/",
  ],
  ["other-tests/amirnet/tips/"],
  ["other-tests/yaelnet/tips/", "other-tests/yaelnet/scores/calculation/"],
];
export function Facts({ idx }: { idx: ExamIndex }) {
  const [current, pick] = useState(0);
  return (
    <section className="facts tint">
      <div className="frame">
        <div className="factTop">
          <Eyebrow>
            {idx === 0
              ? "Le format depuis décembre 2026"
              : "L’examen sur ordinateur"}
          </Eyebrow>
          <div className="refs">
            <time dateTime="2026-12-31">31 déc. 2026</time>
            {links[idx].map((l, i) => (
              <a
                key={l}
                target="_blank"
                rel="noopener noreferrer"
                href={nite + l + "?lang=en"}
              >
                {i ? "Notation" : "Guide du NITE"}
              </a>
            ))}
          </div>
        </div>
        <div className="factRows">
          {facts[idx].map(([n, l]) => (
            <div key={n}>
              <h3>{n}</h3>
              <p>{l}</p>
            </div>
          ))}
        </div>
        <div className="factMini">
          <Pills
            items={facts[idx].map((x) => x[0])}
            value={current}
            onChange={pick}
            label="Repères de l’examen"
          />
          <p aria-live="polite">{facts[idx][current][1]}</p>
        </div>
      </div>
    </section>
  );
}
export function Lexicon({ he }: { he: boolean }) {
  const [hint, set] = useState(0);
  return (
    <section className={"languageTop " + (he ? "hebrew" : "english")}>
      <div className="frame splitV">
        <div className="lexCopy">
          <Eyebrow>{he ? "YAELNET · Hébreu" : "AMIRNET · Anglais"}</Eyebrow>
          <h1>
            {he ? (
              <>
                Lire en hébreu.<em>Comprendre les nuances.</em>
              </>
            ) : (
              <>
                L’anglais, <em>au-delà du mot.</em>
              </>
            )}
          </h1>
          <p>
            {he
              ? "Repérez les accords et les liens entre les idées. Chaque explication en français revient aux mots hébreux qui justifient la réponse."
              : "Un seul mot peut inverser le sens d’une phrase. Apprenez à suivre le raisonnement en anglais grâce à des explications en français."}
          </p>
          <a href="#atelier" className="solid">
            Essayer un exercice
          </a>
        </div>
        <div className="folio">
          <div className="leaf paper">
            <div className="bookmark" />
            <Eyebrow>
              {he ? "Carnet de lecture · עברית" : "Carnet de lecture · English"}
            </Eyebrow>
            <div
              className="sentence"
              dir={he ? "rtl" : "ltr"}
              lang={he ? "he" : "en"}
            >
              {he ? (
                <>
                  <button aria-pressed={hint === 0} onClick={() => set(0)}>
                    למרות
                  </button>{" "}
                  הגשם, הסטודנטים{" "}
                  <button aria-pressed={hint === 1} onClick={() => set(1)}>
                    הגיעו
                  </button>{" "}
                  בזמן.
                </>
              ) : (
                <>
                  <button aria-pressed={hint === 0} onClick={() => set(0)}>
                    Although
                  </button>{" "}
                  the task was difficult, she{" "}
                  <button aria-pressed={hint === 1} onClick={() => set(1)}>
                    managed
                  </button>{" "}
                  to finish it.
                </>
              )}
            </div>
            <p className="translation" aria-live="polite">
              {
                (he
                  ? [
                      "« Malgré » introduit ici un obstacle. La pluie aurait pu les retarder.",
                      "« Sont arrivés » est au pluriel. Le verbe s’accorde avec les étudiants.",
                    ]
                  : [
                      "« Bien que » annonce un contraste. La tâche est difficile, pourtant elle réussit.",
                      "« Managed to » signifie ici « a réussi à ». La difficulté a été surmontée.",
                    ])[hint]
              }
            </p>
            <p className="note">Sélectionnez un mot souligné.</p>
          </div>
          <Pen />
        </div>
      </div>
    </section>
  );
}

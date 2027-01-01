"use client";

import { useState } from "react";
import { Pen } from "@/components/marketing/vitrine/art";

const examples = [
  {
    verb: "להקשיב",
    prefix: "ל",
    translation: "Écouter le professeur",
    explanation: (
      <>
        En français, on écoute quelqu’un. En hébreu, le verbe{" "}
        <bdi lang="he">להקשיב</bdi> demande la préposition{" "}
        <bdi lang="he">ל</bdi>, attachée au mot suivant.
      </>
    ),
  },
  {
    verb: "לחכות",
    prefix: "ל",
    translation: "Attendre le professeur",
    explanation: (
      <>
        On retrouve le même <bdi lang="he">ל</bdi> après{" "}
        <bdi lang="he">לחכות</bdi>. Dans <bdi lang="he">אנחנו מחכים לך</bdi>{" "}
        (« nous t’attendons »), il se retrouve dans <bdi lang="he">לך</bdi>.
      </>
    ),
  },
  {
    verb: "להסתכל",
    prefix: "על",
    translation: "Regarder le professeur",
    explanation: (
      <>
        Avec <bdi lang="he">להסתכל</bdi>, on emploie <bdi lang="he">על</bdi>.
        Cette préposition s’écrit séparément, devant <bdi lang="he">המורה</bdi>.
      </>
    ),
  },
];

export function Notebook() {
  const [active, setActive] = useState(0);
  const current = examples[active];
  return (
    <div className="folio">
      <div className="leaf paper">
        <div className="bookmark" aria-hidden="true" />
        <p className="over">Les prépositions</p>
        <div
          className="amLines"
          role="group"
          aria-label="Comparer les trois constructions en hébreu"
        >
          {examples.map(({ verb, prefix }, i) => (
            <button
              type="button"
              key={verb}
              lang="he"
              dir="rtl"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
            >
              {verb} <mark>{prefix}</mark>
              {prefix === "ל" ? "מורה" : " המורה"}
            </button>
          ))}
        </div>
        <div className="amMeaning" aria-live="polite" aria-atomic="true">
          <strong>{current.translation}</strong>
          <p>{current.explanation}</p>
        </div>
        <p className="note">Sélectionnez une expression pour la comparer.</p>
      </div>
      <Pen />
    </div>
  );
}

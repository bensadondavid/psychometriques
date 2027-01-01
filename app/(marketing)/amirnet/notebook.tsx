"use client";

import { useState } from "react";
import { Pen } from "@/components/marketing/vitrine/art";

const readings = [
  {
    word: "may",
    label: "Une possibilité",
    meaning:
      "Le train pourrait arriver en retard. Il peut encore arriver à l’heure.",
  },
  {
    word: "will",
    label: "Une affirmation",
    meaning:
      "Le train arrivera en retard. La personne qui parle présente le retard comme certain.",
  },
];

export function Notebook() {
  const [active, setActive] = useState(0);
  const current = readings[active];
  return (
    <div className="folio">
      <div className="leaf paper">
        <div className="bookmark" aria-hidden="true" />
        <p className="over">Carnet de lecture</p>
        <div
          className="amLines"
          role="group"
          aria-label="Comparez les deux phrases"
        >
          {readings.map(({ word }, i) => (
            <button
              key={word}
              lang="en"
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
            >
              The train <mark>{word}</mark> arrive late.
            </button>
          ))}
        </div>
        <div className="amMeaning" aria-live="polite" aria-atomic="true">
          <strong>{current.label}</strong>
          <p>{current.meaning}</p>
        </div>
        <p className="note">Sélectionnez l’autre phrase pour comparer.</p>
      </div>
      <Pen />
    </div>
  );
}

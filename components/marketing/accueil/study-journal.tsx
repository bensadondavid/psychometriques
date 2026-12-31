"use client";

import { useState } from "react";
import { PhaseDrawing } from "./sketches";

// These two scenarios illustrate the schedule without evaluating or storing a visitor’s answers.
const outcomes = [
  {
    label: "Deux réussites",
    next: "Vous passez à la priorité suivante, les probabilités. Un exercice de rappel sur les remises est prévu vendredi.",
  },
  {
    label: "Même erreur",
    next: "Vous essayez une autre méthode en appliquant la remise à chaque prix proposé jusqu’à retrouver le montant payé.",
  },
] as const;

export function StudyJournal() {
  const [outcome, setOutcome] = useState(0);
  return (
    <article
      className="study-sheet journal"
      id="suivi"
      aria-labelledby="lesson-title"
    >
      <p className="over">Exemple de suivi</p>
      <h3 id="lesson-title">Les pourcentages</h3>
      <div className="study-print" aria-hidden="true">
        <PhaseDrawing index={2} />
      </div>
      <dl className="journal-days">
        <div>
          <dt>Lundi</dt>
          <dd>
            Vous savez appliquer une remise. Retrouver le prix de départ vous
            pose problème à deux reprises.
          </dd>
        </div>
        <div>
          <dt>Mardi</dt>
          <dd>
            Un schéma vous aide à refaire le calcul. Vous essayez ensuite sans
            aide sur deux autres articles.
          </dd>
        </div>
      </dl>
      <fieldset className="outcomes">
        <legend>Choisissez le résultat de mardi</legend>
        <div>
          {outcomes.map(({ label }, i) => (
            <label key={label}>
              <input
                type="radio"
                name="tuesday"
                value={i}
                checked={outcome === i}
                onChange={() => setOutcome(i)}
                aria-controls="next-session"
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <dl
        className="journal-days"
        id="next-session"
        aria-live="polite"
        aria-atomic="true"
      >
        <div>
          <dt>Mercredi</dt>
          <dd>
            {outcomes.map(({ label, next }, index) => (
              <span key={label} aria-hidden={index !== outcome}>
                {next}
              </span>
            ))}
          </dd>
        </div>
      </dl>
    </article>
  );
}

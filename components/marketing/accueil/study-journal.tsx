"use client";
import { useState } from "react";
import { studyPlans } from "./study-plans";

export function StudyJournal() {
  const [choice, choose] = useState(1);
  return (
    <div id="suivi" className="studySpread">
      <div className="tuesday">
        <p className="over">Exemple de suivi · Pourcentages</p>
        <h3>Votre séance du mardi</h3>
        <p>
          Hier, vous avez su appliquer une remise, mais pas retrouver le prix
          initial. Après un corrigé guidé, vous tentez deux nouveaux calculs
          sans aide.
        </p>
        <fieldset>
          <legend>Quel résultat obtenez-vous ?</legend>
          <div className="scenario">
            {studyPlans.map(({ label }, i) => (
              <label key={label}>
                <input
                  name="tuesday"
                  type="radio"
                  value={i}
                  checked={choice === i}
                  aria-controls="tomorrow"
                  onChange={() => choose(i)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="switchHint">
          Changez le résultat et comparez les deux programmes.
        </p>
      </div>
      <div
        className="tomorrow"
        id="tomorrow"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="ribbon" aria-hidden="true"></div>
        <div className="wedTitle">
          <span className="over">Mercredi</span>
          <span className="duration">1 heure</span>
        </div>
        <div className="planStack">
          {studyPlans.map((plan, index) => (
            <div
              key={plan.title}
              className="schedule"
              aria-hidden={choice !== index}
            >
              <h3>{plan.title}</h3>
              <div className="hour" aria-hidden="true">
                {plan.slots.map(([minutes], i) => (
                  <span key={i} style={{ flexGrow: minutes }}></span>
                ))}
              </div>
              <ol>
                {plan.slots.map(([min, name], i) => (
                  <li key={i}>
                    <span>{min} min</span>
                    {name}
                  </li>
                ))}
              </ol>
              <p className="why">
                <b>Pourquoi ce choix ?</b> {plan.why}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

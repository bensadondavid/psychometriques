"use client";
import { useState } from "react";
import { studyPlans } from "./study-plans";
import styles from "./study-method.module.css";

export function StudyJournal() {
  const [choice, choose] = useState(1);
  const plan = studyPlans[choice];
  return (
    <div className={styles.continuation}>
      <section className={styles.tuesday} aria-labelledby="tuesday-heading">
        <div className={styles.day}>
          <b>Mardi</b>
          <span />
          La vérification
        </div>
        <h4 id="tuesday-heading">Léa a‑t‑elle compris ?</h4>
        <p>
          Après le corrigé de la veille, Léa répond sans aide à deux nouvelles
          questions sur les pourcentages.
        </p>
        <fieldset>
          <legend>
            Choisissez son résultat pour voir ce qui change mercredi.
          </legend>
          <div className={styles.choices}>
            {studyPlans.map(({ label }, i) => (
              <label key={label}>
                <input
                  type="radio"
                  name="tuesday"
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
      </section>
      <section
        className={styles.wednesday}
        aria-label="Le programme du mercredi"
      >
        <div className={styles.ribbon} aria-hidden="true" />
        <div className={styles.day}>
          <b>Mercredi</b>
          <span />
          Séance de 60 min
        </div>
        <div id="tomorrow" aria-live="polite" aria-atomic="true">
          <h4>{plan.title}</h4>
          <p className={styles.reason}>{plan.why}</p>
          <div className={styles.meter} aria-hidden="true">
            {plan.slots.map(([minutes], index) => (
              <i key={index} style={{ flexGrow: minutes }} />
            ))}
          </div>
          <ol className={styles.slots}>
            {plan.slots.map(([minutes, task]) => (
              <li key={task}>
                <b>{minutes} min</b>
                <span>{task}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

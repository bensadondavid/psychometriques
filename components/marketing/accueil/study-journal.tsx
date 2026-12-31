"use client";

import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { tuesdayExamples, wednesdayPlan } from "./study-plans";
import styles from "./study-method.module.css";

export function StudyJournal() {
  const [open, setOpen] = useState(false);
  const exercise = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    exercise.current?.scrollIntoView({
      block: "nearest",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }, [open]);

  return (
    <>
      <div className={styles.continuation}>
        <section className={styles.tuesday} aria-labelledby="tuesday-heading">
          <div className={styles.day}>
            <b>Mardi</b>
            <span />
            La vérification
          </div>
          <h4 id="tuesday-heading">Deux exercices, la même erreur.</h4>
          <p>
            Après le corrigé de lundi, Léa essaie deux nouveaux exercices sans
            aide. Les deux fois, elle divise l’augmentation par{" "}
            <strong>le nombre final.</strong>
          </p>
          <table aria-label="Les deux calculs du mardi">
            <thead>
              <tr>
                <th scope="col">Nouvel énoncé</th>
                <th scope="col">Calcul de Léa</th>
                <th scope="col">Calcul attendu</th>
              </tr>
            </thead>
            <tbody>
              {tuesdayExamples.map(({ initial, final, unit }) => (
                <tr key={unit}>
                  <th scope="row">
                    De {initial} à {final} {unit}
                  </th>
                  <td>
                    {final - initial} ÷ <b>{final}</b>
                  </td>
                  <td>
                    {final - initial} ÷ <b>{initial}</b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section
          className={styles.wednesday}
          aria-labelledby="wednesday-heading"
        >
          <div className={styles.ribbon} aria-hidden="true" />
          <div className={styles.day}>
            <b>Mercredi</b>
            <span />
            Le programme ajusté
          </div>
          <h4 id="wednesday-heading">
            Seules les dix premières minutes changent.
          </h4>
          <p>
            La révision générale laisse place à un exercice pour{" "}
            <strong>repérer la valeur de départ.</strong> Léa garde ses 50
            minutes de probabilités.
          </p>
          <div className={styles.timeline}>
            {wednesdayPlan.map(({ minutes, activity }) => (
              <div key={activity} style={{ flexGrow: minutes }}>
                <b>{minutes} min</b>
                <span>{activity}</span>
              </div>
            ))}
          </div>
          <button
            type="button"
            className={styles.reveal}
            aria-controls="wednesday-exercise"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "Masquer l’exercice" : "Voir l’exercice du mercredi"}
            <Plus size={17} aria-hidden="true" />
          </button>
        </section>
      </div>
      <section
        ref={exercise}
        className={styles.exercise}
        id="wednesday-exercise"
        hidden={!open}
        aria-labelledby="exercise-heading"
      >
        <div>
          <div className={styles.eyebrow}>Extrait de la séance de Léa</div>
          <h4 id="exercise-heading">Cette fois, l’effectif baisse.</h4>
          <p>
            Un club passe de <strong>50 à 40 nageurs.</strong> Pour calculer la
            baisse en pourcentage, à quel nombre faut-il comparer les 10
            départs ?
          </p>
        </div>
        <div className={styles.solution}>
          <figure
            role="img"
            aria-label="Cinquante nageurs au départ, en cinq groupes de dix. Un groupe sur cinq s’en va, soit une baisse de 20 %."
          >
            <figcaption>50 nageurs au départ</figcaption>
            <div className={styles.blocks} aria-hidden="true">
              <i>10</i>
              <i>10</i>
              <i>10</i>
              <i>10</i>
              <i>10</i>
            </div>
            <div className={styles.legend}>
              <span>40 restent</span>
              <span>10 partent</span>
            </div>
          </figure>
          <p>
            Les 10 nageurs qui partent faisaient partie des{" "}
            <strong>50 du départ</strong>. On calcule donc{" "}
            <strong>10 ÷ 50 = 20 %</strong>.
          </p>
        </div>
        <p className={styles.transfer}>
          À la prochaine séance, un nouvel exercice permettra de vérifier si Léa
          sait choisir la bonne valeur sans aide.
        </p>
      </section>
    </>
  );
}

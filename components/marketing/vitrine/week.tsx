"use client";
import { useState } from "react";
import { Pills, Eyebrow } from "./shared";
import { weekPlan } from "./schedule";
export function Week() {
  const [day, set] = useState(2),
    [out, choose] = useState(1);
  const plan = weekPlan(out === 0);
  const [name, title, desc, slots, t] = plan[day];
  return (
    <section className="pad tint" id="semaine">
      <div className="frame">
        <div className="stageTitle">
          <Eyebrow>Le suivi quotidien · Semaine simulée</Eyebrow>
          <h2>Et le lendemain ?</h2>
          <p>
            Modifiez le résultat du mardi pour voir la semaine de Léa s’adapter,
            puis explorez chaque journée.
          </p>
        </div>
        <div className="calendar paper">
          <div className="calendarHead">
            <h3>Les deux exercices du mardi</h3>
            <Pills
              items={["Deux réussites", "Même erreur"]}
              label="Résultat du mardi"
              onChange={(i) => {
                choose(i);
                set(2);
              }}
              value={out}
            />
          </div>
          <div className="week" role="group" aria-label="Journées">
            {plan.map(([d], i) => (
              <button
                key={i}
                aria-label={d}
                aria-pressed={i === day}
                onClick={() => set(i)}
              >
                <span>{d}</span>
                <b>{d.slice(0, 3)}</b>
                <i>
                  {
                    (out === 0
                      ? [
                          "Ratios",
                          "Contrôle",
                          "Remises",
                          "Remises",
                          "Ratios",
                          "Vitesse",
                          "Bilan",
                        ]
                      : [
                          "Ratios",
                          "Contrôle",
                          "Ratios",
                          "Partages",
                          "Rappel",
                          "Vitesse",
                          "Bilan",
                        ])[i]
                  }
                </i>
              </button>
            ))}
          </div>
          <div className="day" aria-live="polite">
            <div>
              <Eyebrow>{name} · 1 heure</Eyebrow>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
            <div>
              <div className="hours">
                {t.map((v, i) => (
                  <i key={i} style={{ flex: v }} />
                ))}
              </div>
              {slots.map((slot, i) => (
                <p className="slot" key={i}>
                  <b>{t[i]} min</b>
                  {slot}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

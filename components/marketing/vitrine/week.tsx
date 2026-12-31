"use client";
import { useState } from "react";
import { Eyebrow } from "./shared";
import { weekPlan } from "./schedule";
export function Week() {
  const [day, setDay] = useState(2);
  const [name, title, desc, slots, t] = weekPlan[day];
  return (
    <section className="pad tint" id="semaine">
      <div className="frame">
        <div className="stageTitle">
          <Eyebrow>Le suivi quotidien · Semaine simulée</Eyebrow>
          <h2>Et le lendemain ?</h2>
          <p>
            Mardi, sur deux nouveaux exercices, Léa prend encore le nombre de
            parts bleues pour le total. Mercredi, elle reprend les ratios avec
            un schéma avant de réessayer seule.
          </p>
        </div>
        <div className="calendar paper">
          <div className="calendarHead">
            <h3>Explorez la semaine de Léa</h3>
            <span>Une heure par jour</span>
          </div>
          <div className="week" role="group" aria-label="Journées">
            {weekPlan.map((entry, i) => (
              <button
                key={entry[0]}
                type="button"
                aria-label={entry[0]}
                aria-pressed={i === day}
                onClick={() => setDay(i)}
              >
                <span>{entry[0]}</span>
                <b>{entry[0].slice(0, 3)}</b>
                <i>{entry[5]}</i>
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

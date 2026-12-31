"use client";
import { useState, useEffect } from "react";
import { Pills, Eyebrow, type ExamIndex } from "./shared";
import { practice } from "./exercises";
export function Workshop({ idx }: { idx: ExamIndex }) {
  const [i, change] = useState(0),
    [ans, answer] = useState<Partial<Record<number, number>>>({}),
    [timer, toggle] = useState(false),
    [secs, tick] = useState(0);
  const [, skill, stem, options, ok, why, notes] = practice[idx][i],
    given = ans[i],
    attr = { lang: ["fr", "en", "he"][idx], dir: idx === 2 ? "rtl" : "ltr" };
  useEffect(() => {
    if (timer && given === undefined) {
      const id = setInterval(() => tick((n) => n + 1), 1000);
      return () => clearInterval(id);
    }
  }, [timer, given, i]);
  function reset() {
    answer({ ...ans, [i]: undefined });
    tick(0);
  }
  return (
    <section className="pad wine" id="atelier">
      <div className="frame">
        <div className="practiceTop">
          <h2>
            {
              [
                "Trois façons de raisonner.",
                "Read between the lines.",
                "À vous de lire.",
              ][idx]
            }
          </h2>
          <Pills
            label="Type d’exercice"
            items={practice[idx].map((t) => t[0])}
            value={i}
            onChange={(n) => {
              change(n);
              tick(0);
              toggle(false);
            }}
          />
        </div>
        <div className="demoSplit workshop">
          <div>
            <Eyebrow>{skill}</Eyebrow>
            <p className="prompt" {...attr}>
              {stem}
            </p>
            {idx === 0 && i === 2 ? (
              <p className="note">
                Exercice de préparation à l’écriture. À l’examen, vous rédigez
                un texte.
              </p>
            ) : (
              given === undefined && (
                <button
                  className="clock"
                  aria-pressed={timer}
                  onClick={() => {
                    toggle(!timer);
                    tick(0);
                  }}
                >
                  {timer
                    ? "Arrêter le chrono · " +
                      String(Math.floor(secs / 60)).padStart(2, "0") +
                      "∶" +
                      String(secs % 60).padStart(2, "0")
                    : "Activer le chronomètre"}
                </button>
              )
            )}
          </div>
          <div>
            {given === undefined ? (
              <>
                <p className="choose">
                  {idx === 0
                    ? [
                        "Sélectionnez votre réponse.",
                        "Choisissez la conclusion certaine.",
                        "Choisissez le passage le mieux argumenté.",
                      ][i]
                    : [
                        "Complétez la phrase.",
                        "Retrouvez le même sens.",
                        "Répondez d’après le texte.",
                      ][i]}
                </p>
                <div
                  className={
                    idx === 0 && i === 0 ? "vAnswers smallAnswers" : "vAnswers"
                  }
                >
                  {options.map((o, j) => (
                    <button key={j} onClick={() => answer({ ...ans, [i]: j })}>
                      <b>{"ABCD"[j]}</b>
                      <span {...attr}>{o}</span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div aria-live="polite" className="solution">
                <Eyebrow>
                  {given === ok
                    ? "Bonne réponse"
                    : "Réponse attendue · " + "ABCD"[ok]}
                  {timer ? " · " + secs + " s" : ""}
                </Eyebrow>
                <h3 {...attr}>{options[ok]}</h3>
                <p>
                  {given !== ok && (
                    <>
                      Votre réponse « <bdi {...attr}>{options[given]}</bdi>
                       ».{" "}
                    </>
                  )}
                  {notes[given]}
                </p>
                <p>{why}</p>
                <div className="buttons">
                  <button className="linebtn" onClick={reset}>
                    Recommencer
                  </button>
                  {idx === 0 && i === 0 && (
                    <a href="#lecon" className="solid">
                      Voir la leçon
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Lesson() {
  const [mode, pick] = useState(0);
  return (
    <section id="lecon" className="pad tint">
      <div className="frame spread">
        <div>
          <Eyebrow>Extrait de leçon · Ratios et proportions</Eyebrow>
          <h2>
            Mêmes parts.
            <br />
            <em>Quel est le tout ?</em>
          </h2>
          <p>
            Deux enveloppes contiennent des sommes dans le rapport 3 pour 5. On
            vous donne 24 €. Avant de calculer, identifiez ce que représentent
            ces 24 €.
          </p>
          <p>
            Comparez les deux énoncés. Observez ce qui change dans le dessin.
          </p>
        </div>
        <div className="paper envelopes">
          <Pills
            items={["Total de 24 €", "Écart de 24 €"]}
            value={mode}
            onChange={pick}
            label="Ce que représentent les 24 euros"
          />
          <div className="diagram" aria-live="polite">
            {[3, 5].map((n, i) => (
              <div key={n}>
                <span>{"AB"[i]}</span>
                {[0, 1, 2, 3, 4].map((j) => (
                  <i
                    className={j >= n ? "nothing" : mode && j < 3 ? "pale" : ""}
                    key={j}
                  >
                    {j < n ? (mode ? 12 : 3) : ""}
                  </i>
                ))}
                <b>{n * (mode ? 12 : 3)} €</b>
              </div>
            ))}
          </div>
          <h3>{mode ? "5 − 3 = 2 parts" : "3 + 5 = 8 parts"}</h3>
          <p>
            {mode
              ? "Les trois premières parts de chaque enveloppe se compensent. L’écart de 24 € couvre les deux parts restantes. Une part vaut donc 12 €."
              : "Les 24 € couvrent les huit parts réunies. Une part vaut 3 €. La première enveloppe contient 9 €, la seconde 15 €."}
          </p>
          <p className="verify">
            Vérification {mode ? "60 − 36 = 24 €" : "9 + 15 = 24 €"}
          </p>
        </div>
      </div>
    </section>
  );
}

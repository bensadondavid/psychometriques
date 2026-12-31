"use client";
import { useState } from "react";
import {
  Pills,
  Eyebrow,
  formatNumber as fmt,
  examNames,
  searchKey,
  type ExamIndex,
} from "./shared";
export type Competence = {
  domain: string;
  chapter: string;
  skill: string;
  n: number;
};
export function Program({ idx, all }: { idx: ExamIndex; all: Competence[] }) {
  const [term, type] = useState(""),
    [domain, pick] = useState(0),
    [target, set] = useState(
      idx === 0 ? "Ratios et proportions" : "Phrases à compléter",
    );
  const matches = (x: Competence) =>
      searchKey(x.chapter + " " + x.skill).includes(searchKey(term)) &&
      (idx !== 0 || !!term || x.domain === ["QUANTITATIVE", "VERBAL"][domain]),
    entries = all.filter(matches),
    chapters = [...new Set(entries.map((x) => x.chapter))],
    current = chapters.includes(target) ? target : chapters[0],
    list = entries.filter((x) => x.chapter === current);
  const count = (a: Competence[]) => a.reduce((n, x) => n + x.n, 0);
  return (
    <section className="pad" id="programme">
      <div className="frame">
        <div className="programTitle">
          <div>
            <Eyebrow>Le programme · {examNames[idx]}</Eyebrow>
            <h2>
              {all.length} compétences <em>à explorer.</em>
            </h2>
            <p>
              {fmt(count(all))} questions classées par compétence principale.
            </p>
          </div>
          <input
            value={term}
            onChange={(e) => type(e.target.value)}
            type="search"
            placeholder={
              idx === 0
                ? "Rechercher une notion…"
                : "Rechercher une compétence…"
            }
            aria-label="Rechercher une compétence"
          />
        </div>
        {idx === 0 && !term && (
          <Pills
            items={["Quantitatif", "Verbal"]}
            label="Matière"
            onChange={(n) => {
              pick(n);
              set(n ? "Analogies" : "Ratios et proportions");
            }}
            value={domain}
          />
        )}
        {chapters.length ? (
          <div className="indexGrid">
            <div role="group" aria-label="Chapitres" className="chapters">
              {chapters.map((c) => (
                <button
                  aria-pressed={current === c}
                  key={c}
                  onClick={() => set(c)}
                >
                  {c}
                  <span>{entries.filter((x) => x.chapter === c).length}</span>
                </button>
              ))}
            </div>
            <select
              aria-label="Chapitre"
              className="chapMenu"
              value={current}
              onChange={(e) => set(e.target.value)}
            >
              {chapters.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <div className="competences" aria-live="polite">
              <div>
                <h3>{current}</h3>
                <small>Questions</small>
              </div>
              {list.map((row) => (
                <p key={row.skill}>
                  <span>{row.skill}</span>
                  <b>{fmt(row.n)}</b>
                </p>
              ))}
              {current === "Ratios et proportions" && (
                <a href="#lecon" className="linebtn">
                  Voir l’extrait de la leçon
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="empty">
            Aucun résultat pour cette recherche.{" "}
            <button className="linebtn" onClick={() => type("")}>
              Tout afficher
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

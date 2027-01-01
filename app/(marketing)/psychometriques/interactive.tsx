"use client";
import { useState } from "react";

const choices = [
  [
    6,
    "La hauteur mesure 6 cm. Pour trouver l’aire, il faut aussi utiliser la base.",
  ],
  [12, "Exact."],
  [24, "24 cm², c’est l’aire du triangle ABC tout entier."],
  [48, "8 × 6 donne l’aire du rectangle qui encadre le grand triangle."],
] as const;

export function GeometryQuestion() {
  const [choice, choose] = useState<number | null>(null);
  return (
    <div className="psAside">
      <p id="areaPrompt">
        H est le milieu de [BC]. Si BC mesure 8 cm et la hauteur AH mesure 6 cm,
        quelle est l’aire du triangle hachuré AHC ?
      </p>
      <div className="psChoices" role="group" aria-labelledby="areaPrompt">
        {choices.map(([area], i) => (
          <button
            type="button"
            key={area}
            aria-pressed={choice === i}
            onClick={() => choose(i)}
          >
            {area} cm²
          </button>
        ))}
      </div>
      <div role="status">
        {choice !== null && (
          <p className="psAnswer">
            <b>{choices[choice][1]}</b> La base HC mesure la moitié de BC, soit
            4 cm. La hauteur AH reste la même. L’aire de AHC vaut donc (4 × 6) ÷
            2 = <b>12 cm²</b>.
          </p>
        )}
      </div>
    </div>
  );
}

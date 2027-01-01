"use client";
import { useState } from "react";
import { DiscoveryButton } from "../accueil/discovery";
import {
  Pills,
  Eyebrow,
  examNames,
  sampleKeys,
  type ExamIndex,
} from "./shared";
export function Sample({
  exam = 0,
  choose = false,
  tone = "wine",
  title = "À vous de jouer.",
  intro = "Cinq questions corrigées, sans inscription. Fermer la série efface vos réponses.",
}: {
  exam?: ExamIndex;
  choose?: boolean;
  tone?: "wine" | "tint";
  title?: string;
  intro?: string;
}) {
  const [i, select] = useState<number>(exam);
  return (
    <section className={"tryBlock " + tone}>
      <div className="frame">
        <div>
          <Eyebrow>La série découverte</Eyebrow>
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>
        <div className="tryAction">
          {choose && (
            <Pills
              items={examNames}
              value={i}
              onChange={select}
              label="Série à essayer"
            />
          )}
          <DiscoveryButton exam={sampleKeys[i]} />
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import {
  notionCount,
  questionCount,
  questionPrefix,
} from "@/components/marketing/vitrine/catalogue-summary";
import { Hero } from "@/components/marketing/vitrine/hero";
import {
  Diagnosis,
  RatioQuestion,
} from "@/components/marketing/vitrine/method";
import { Week } from "@/components/marketing/vitrine/week";
import { Eyebrow } from "@/components/marketing/vitrine/shared";
import { Sample } from "@/components/marketing/vitrine/sample";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Notre méthode",
  description:
    "Suivez la semaine de Léa, du bilan par compétence aux exercices corrigés, et explorez les effets de ses réponses sur sa prochaine séance.",
};
export default function Method() {
  return (
    <main className="vitrine">
      <Hero />
      <Diagnosis />
      <RatioQuestion />
      <Week />
      <section className="pad">
        <div className="frame spread standards">
          <div>
            <Eyebrow>Le travail derrière nos corrigés</Eyebrow>
            <h2>
              Pourquoi proposer <em>20 billes ?</em>
            </h2>
            <p>
              Répondre « 20 billes » suggère une confusion entre le rapport et
              le total. Un deuxième énoncé permet de vérifier cette hypothèse
              avant de modifier la séance.
            </p>
          </div>
          <div>
            <div className="metricRow">
              {[
                [questionPrefix + questionCount, "Questions"],
                [String(notionCount), "Notions à maîtriser"],
                ["3", "Examens"],
              ].map(([n, l]) => (
                <div key={n}>
                  <strong>{n}</strong>
                  {l}
                </div>
              ))}
            </div>
            <p>
              Chaque question cible une notion précise. La relecture porte sur
              la précision de l’énoncé, la validité du calcul et la logique de
              chaque proposition.
            </p>
            <Link className="linebtn" href="/psychometriques#programme">
              Explorer le programme
            </Link>
          </div>
        </div>
      </section>
      <Sample choose title="Essayez notre méthode." />
    </main>
  );
}

import type { Metadata } from "next";
import { Hero } from "@/components/marketing/vitrine/hero";
import { MethodPreview } from "@/components/marketing/vitrine/method";
import "./method.css";
export const metadata: Metadata = {
  title: "Notre méthode",
  description:
    "Simulez votre semaine de révision et découvrez comment vos résultats, votre temps de réponse et votre degré de confiance orientent vos prochaines séances.",
};
export default function Method() {
  return (
    <main className="vitrine methodPage">
      <Hero />
      <MethodPreview>
        <FollowUp />
      </MethodPreview>
    </main>
  );
}
const consequences = [
  [
    "Vous avez répondu juste en hésitant",
    "Une question différente sur la même notion revient bientôt pour vérifier que vous savez la résoudre sans aide.",
  ],
  [
    "Vous avez réussi, mais trop lentement",
    "Une courte série chronométrée vous aide à gagner en rapidité sur cette notion.",
  ],
  [
    "Vous étiez sûr d’une réponse fausse",
    "Le corrigé vous aide à retrouver l’étape qui vous a induit en erreur. Si la difficulté persiste, le passage utile de la leçon revient au programme.",
  ],
  [
    "Vous réussissez avec assurance dans le temps prévu",
    "Après plusieurs réussites, les rappels s’espacent. Vous avez plus de temps pour les notions qui vous posent encore problème.",
  ],
];

// Decorative construction lines echo the compass in the opening section.
function DraftingMark({ side }: { side: "northWest" | "southEast" }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={"draftingMark " + side}
      viewBox="0 0 360 360"
      fill="none"
      stroke="currentColor"
      strokeWidth=".9"
    >
      <circle cx="180" cy="180" r="154" strokeDasharray="1 5" />
      <circle cx="180" cy="180" r="147" />
      <circle cx="180" cy="180" r="129" />
      <circle cx="180" cy="180" r="86" strokeDasharray="7 4" />
      <path d="M0 180H360M180 0V360M22 271L338 89M22 89L338 271M180 33L307.3 253.5H52.7Z" />
      <path d="M180 51A129 129 0 0 1 291.7 244.5" strokeWidth="2.5" />
      <circle
        cx="180"
        cy="180"
        r="147"
        strokeWidth="7"
        strokeDasharray=".8 6.9"
      />
      <circle
        cx="180"
        cy="180"
        r="147"
        strokeWidth="15"
        strokeDasharray="1 37.485"
      />
      <g fill="currentColor">
        {[
          [180, 33],
          [180, 180],
          [52.7, 253.5],
          [307.3, 253.5],
        ].map(([x, y]) => (
          <circle key={x + "-" + y} cx={x} cy={y} r="3" />
        ))}
      </g>
    </svg>
  );
}

function FollowUp() {
  return (
    <section
      id="reevaluation"
      className="pad wine logic"
      aria-labelledby="dailyTitle"
    >
      <DraftingMark side="northWest" />
      <DraftingMark side="southEast" />
      <div className="frame followFlow">
        <div className="dailyIntro">
          <p className="over">La réévaluation quotidienne</p>
          <h2 id="dailyTitle">
            Comment évolue <em>votre programme ?</em>
          </h2>
          <p>
            <strong>Après chaque séance, votre programme se met à jour.</strong>{" "}
            Vos résultats, le temps passé sur chaque question et vos progrès
            depuis les séances précédentes déterminent les priorités de vos
            prochaines révisions.
          </p>
          <p>
            À la fin d’une série d’exercices ou d’un test, vous pouvez revenir
            sur chaque question et indiquer votre degré de confiance au moment
            de répondre. Étiez-vous sûr de vous ? Avez-vous hésité ou répondu au
            hasard ?
          </p>
          <p>
            Ce retour est facultatif. Il peut affiner votre programme en
            signalant les notions à vérifier, même si vous avez trouvé la bonne
            réponse par chance.
          </p>
        </div>
        <div className="outcomes">
          <div className="outcomeLabels">
            <span>Votre réponse</span>
            <span>Ce qui change pour vous</span>
          </div>
          <dl className="nextSteps">
            {consequences.map(([condition, action]) => (
              <div key={condition}>
                <dt>{condition}</dt>
                <dd>{action}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

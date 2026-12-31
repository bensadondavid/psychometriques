import { MarketingHeader } from "@/components/marketing/marketing-header";
import { Illustrations, Introduction } from "./illustrations";
import { StudyProblem } from "./study-problem";
import { StudyJournal } from "./study-journal";
import { MarketingFooter } from "../marketing-footer";
import { OpenCorrection } from "./controls";
import { Walkthrough } from "./walkthrough";
import "./home.css";

function StudyMethod() {
  return (
    <section id="methode" aria-labelledby="method-title">
      <div className="frame">
        <div className="methodIntro">
          <div>
            <p className="over">Notre méthode</p>
            <h2 id="method-title">
              Un suivi quotidien, <em>jusqu’à l’examen.</em>
            </h2>
          </div>
          <div className="methodSummary">
            <p>
              Votre premier bilan, votre score cible et le temps disponible
              jusqu’à l’examen déterminent vos priorités pour les sept prochains
              jours.
            </p>
            <p>
              <strong>Chaque jour, nous réévaluons vos acquis</strong> avec
              quelques questions ciblées. Vos résultats orientent la séance
              suivante.
            </p>
          </div>
        </div>
        <StudyJournal />
        <div className="reviewProof">
          <div className="numbers">
            <p className="over">Nos questions</p>
            <h3>
              <span>
                16 142 <small>questions</small>
              </span>
              <em>
                187 <small>compétences</small>
              </em>
            </h3>
            <p>
              Chaque question cible une compétence précise. Nous vérifions
              l’énoncé, la solution et le raisonnement qui peut conduire à
              chaque mauvaise réponse.
            </p>
          </div>
          <div className="slip">
            <div className="price" aria-hidden="true">
              <span>−10 %</span>
              <strong>54 €</strong>
              <small>prix payé</small>
            </div>
            <div>
              <p className="over">Nos corrigés</p>
              <h3>Pourquoi 59,40 € ?</h3>
              <p>
                Un article coûte 54 € après 10 % de remise. Pourquoi ajouter
                10 % ne permet-il pas de retrouver son prix initial ?
              </p>
              <OpenCorrection placement="method" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Accueil() {
  return (
    <>
      <MarketingHeader />
      <div className="exam-home" id="debut">
        <Illustrations />
        <main>
          <Introduction />
          <StudyProblem />
          <StudyMethod />
          <Walkthrough />
        </main>
        <MarketingFooter />
      </div>
    </>
  );
}

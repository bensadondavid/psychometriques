import Image from "next/image";
import Link from "next/link";
import { MarketingHeader } from "@/components/marketing/marketing-header";
import { Illustrations, Introduction } from "./illustrations";
import { StudyJournal } from "./study-journal";
import { FooterControls, OpenCorrection } from "./controls";
import { Walkthrough } from "./walkthrough";
import "./home.css";

function StudyProblem() {
  return (
    <section id="organiser" aria-labelledby="problem-title">
      <div className="frame split">
        <div>
          <p className="over">Organiser ses révisions</p>
          <h2 id="problem-title">
            Vous avez une heure devant vous. <em>Par où commencer&nbsp;?</em>
          </h2>
        </div>
        <dl className="dilemmas">
          <div>
            <dt>Que réviser en priorité&nbsp;?</dt>
            <dd>
              Reprendre le chapitre d’hier ou revenir sur une erreur qui se
              répète&nbsp;?
            </dd>
          </div>
          <div>
            <dt>Comment s’y prendre&nbsp;?</dt>
            <dd>
              Relire le cours, refaire l’exercice ou se chronométrer sur une
              série&nbsp;?
            </dd>
          </div>
          <div>
            <dt>Quel support choisir&nbsp;?</dt>
            <dd>
              Entre vos fiches, vos livres et les vidéos, où trouver
              l’explication qui vous manque&nbsp;?
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function StudyMethod() {
  return (
    <section id="methode" aria-labelledby="method-title">
      <div className="frame">
        <div className="split guidance">
          <div className="method-copy">
            <p className="over">Notre méthode</p>
            <h2 id="method-title">
              Un suivi quotidien, <em>jusqu’à l’examen.</em>
            </h2>
            <p>
              Vous indiquez le score que vous visez, la date de votre examen et
              vos disponibilités. Un premier bilan permet de fixer vos priorités
              pour les sept prochains jours.
            </p>
            <p>
              <strong>
                Chaque jour, nous réévaluons vos acquis, compétence par
                compétence.
              </strong>{" "}
              Vous répondez à quelques questions ciblées. Nous comparons vos
              réponses aux précédentes pour distinguer une erreur isolée d’une
              difficulté qui se répète.
            </p>
            <p>
              Votre programme s’ajuste après chaque séance. Les notions qui vous
              résistent reviennent avec une autre explication et des exercices
              adaptés. Quand vous réussissez sans aide sur de nouveaux exemples,
              les rappels s’espacent.
            </p>
          </div>
          <StudyJournal />
        </div>
        <div className="method-details">
          <div className="method-detail">
            <p className="over">Les questions</p>
            <h3>Repérer la difficulté</h3>
            <p>
              Nos 15 642 questions couvrent 187 compétences sur les trois
              examens. Nous vérifions les énoncés, les solutions et la
              pertinence des choix proposés. En géométrie, une réponse peut
              correspondre à un angle mal calculé, une autre à une confusion
              entre deux côtés.
            </p>
            <a className="solid" href="#exemple">
              Essayer une question
            </a>
          </div>
          <div className="method-detail">
            <p className="over">Les corrigés</p>
            <h3>Comprendre chaque choix</h3>
            <p>
              Un article coûte 54 € après une remise de 10 %. Valait-il 59,40 €
              au départ ? Le corrigé explique d’où vient ce montant et détaille
              le calcul pas à pas. Vous pouvez ensuite consulter un schéma,
              essayer une autre méthode et, si besoin, interroger le professeur
              IA.
            </p>
            <OpenCorrection placement="method" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="frame">
        <div className="footerGrid">
          <div className="brand">
            <div>
              <Image src="/logo-psychos.png" width={57} height={57} alt="" />
              Psychométriques.fr
            </div>
            <p>La réussite ne s’improvise pas.</p>
          </div>
          <nav aria-label="Examens">
            <h3 className="over">Examens</h3>
            <Link href="/examens/psychometriques">Psychométriques</Link>
            <Link href="/examens/amirnet">AMIRNET</Link>
            <Link href="/examens/yaelnet">YAELNET</Link>
          </nav>
          <nav aria-label="Découvrir">
            <h3 className="over">Découvrir</h3>
            <a href="#organiser">Organiser ses révisions</a>
            <a href="#methode">Notre méthode</a>
            <a href="#exemple">Questions types</a>
            <OpenCorrection />
          </nav>
          <nav aria-label="Informations pratiques">
            <h3 className="over">Accès</h3>
            <Link href="/sign-in">Espace personnel</Link>
            <Link href="/sign-up">Créer un compte</Link>
            <Link href="/tarifs">Tarifs et essai</Link>
            <Link href="/faq">Questions fréquentes</Link>
          </nav>
        </div>
        <div className="colophon">
          <span>© 2026 Psychométriques.fr</span>
          <FooterControls />
          <a href="#debut">Haut de page</a>
        </div>
      </div>
    </footer>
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
        <Footer />
      </div>
    </>
  );
}

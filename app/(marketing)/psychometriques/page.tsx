import type { Metadata } from "next";
import Link from "next/link";
import { Instrument } from "@/components/marketing/vitrine/art";
import { DiscoveryButton } from "@/components/marketing/accueil/discovery";
import catalogue from "@/components/marketing/vitrine/catalogue.json";
import { GeometryQuestion } from "./interactive";

import "./exam.css";

export const metadata: Metadata = {
  title: "Préparer les Psychométriques en français",
  description:
    "Préparez les Psychométriques en français. Découvrez le déroulement des épreuves, le programme et cinq questions corrigées à essayer sans inscription.",
};
const topics = catalogue.filter((row) => row.exam === "psychometriques");
const nite = "https://www.nite.org.il/two-domain-psychometric-entrance-test/";
function Format() {
  return (
    <section className="tint psBlock" aria-labelledby="format">
      <div className="frame">
        <div className="psIntro">
          <p className="over">L’examen en français · Depuis décembre 2026</p>
          <h2 id="format">
            Comprendre <em>les Psychométriques.</em>
          </h2>
          <p>
            En Israël, de nombreux établissements tiennent compte de votre score
            pour l’admission aux études supérieures. L’examen évalue votre
            capacité à raisonner à partir de textes, de nombres et de figures,
            en temps limité.
          </p>
        </div>
        <div className="psTime">
          <div>
            <span className="over">Pour commencer</span>
            <h3>
              35 min <em>de rédaction</em>
            </h3>
            <p>
              Vous défendez un point de vue en français. Cette épreuve compte
              pour un quart de votre note en verbal.
            </p>
          </div>
          <div>
            <span className="over">Puis, dans un ordre variable</span>
            <h3>
              5 sections <em>de 20 min</em>
            </h3>
            <p>
              Deux questionnaires à choix multiple (QCM) portent sur le verbal
              et deux sur le quantitatif. Une autre section est expérimentale.
              Elle ne compte pas dans le score, mais rien ne l’identifie.
            </p>
          </div>
          <div>
            <span className="over">Votre score global</span>
            <h3>
              200 <em>à</em> 800 <em>points</em>
            </h3>
            <p>
              Le verbal et le quantitatif comptent chacun pour la moitié du
              score. Prévoyez environ 2 h 30 sur place pour les épreuves et les
              consignes.
            </p>
          </div>
        </div>
        <div className="psSources">
          <p>
            <b>Et l’anglais ?</b> Il s’évalue séparément, généralement avec{" "}
            <Link href="/amirnet">AMIRNET</Link>.
          </p>
          <a
            href={nite + "format-5/?lang=en"}
            target="_blank"
            rel="noopener noreferrer"
          >
            Guide officiel du NITE (en anglais)
          </a>
        </div>
      </div>
    </section>
  );
}
function Pen() {
  return (
    <svg
      className="psDrawing"
      aria-hidden="true"
      viewBox="0 0 360 340"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <>
        <g strokeWidth=".7" opacity=".64">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M12 ${57 + i * 24}h338`} />
          ))}
          <path d="M53 24V311M59 24V311" strokeWidth="1.2" />
        </g>
        <g transform="translate(120 234) rotate(38)">
          <path
            d="M-28-114L-14-237H14L28-114Z"
            fill="currentColor"
            fillOpacity=".08"
          />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${i * 4 - 12} -237 L${i * 8 - 24} -114`} />
          ))}
          <path
            d="M-28-113H28V-98H-28Z M-27-109H27 M-27-103H27"
            fill="currentColor"
            fillOpacity=".15"
          />
          <path
            d="M0 0Q-10-43-42-63Q-30-75-26-98H26Q30-75 42-63Q10-43 0 0Z"
            strokeWidth="2.4"
            fill="#fffaf1"
            fillOpacity=".77"
          />
          <path
            d="M-25-92Q-27-77-36-64Q-12-47-3-20 M25-92Q27-77 36-64Q12-47 3-20 M0 0V-55"
            strokeWidth="1.3"
          />
          <circle cy="-60" r="5" strokeWidth="2" />
          <path d="M-17-70Q0-76 17-70M-17-76Q0-82 17-76 M-24-87H24" />
        </g>
        <path
          d="M36 257C66 244 86 213 73 212S41 272 76 247S102 222 91 238S103 246 120 234"
          strokeWidth="2"
        />
        <path d="M72 285Q187 262 275 273M128 285Q210 273 301 285" />
      </>
    </svg>
  );
}

function Triangle() {
  return (
    <svg
      className="psDrawing psTriangle"
      role="img"
      aria-label="Triangle ABC de base BC égale à 8 cm. La hauteur AH de 6 cm coupe BC en son milieu H. La moitié droite AHC est hachurée."
      viewBox="0 0 360 315"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <pattern
          id="psHatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <path d="M0 0v7" stroke="#9c6335" strokeWidth="1.6" />
        </pattern>
      </defs>
      <g stroke="#ad8047" opacity=".68">
        <circle cx="180" cy="160" r="130" />
        <circle
          cx="180"
          cy="160"
          r="140"
          strokeDasharray="1 5"
          strokeWidth="5"
        />
        <circle cx="180" cy="160" r="149" strokeWidth=".65" />
        <path d="M180 5V312M6 160H354M19 210H341" strokeDasharray="4 5" />
        <path d="M60 238V273M300 238V273M60 256H146M214 256H300" />
        <path d="M60 256l10-4v8Zm240 0-10-4v8Z" fill="#ad8047" />
      </g>
      <path d="M180 30V210H300Z" fill="#f4dfba" />
      <path d="M180 30V210H300Z" fill="url(#psHatch)" />
      <path d="M180 30L60 210H300Z M180 30V210" strokeWidth="2.6" />
      <path
        d="M180 193H163V210 M116 218L124 202 M236 218L244 202"
        strokeWidth="2.2"
      />
      <g fill="currentColor">
        {[
          [180, 30],
          [60, 210],
          [180, 210],
          [300, 210],
        ].map(([x, y]) => (
          <circle key={x + "-" + y} cx={x} cy={y} r="3.6" />
        ))}
      </g>
      <g
        className="psLetters"
        fill="currentColor"
        stroke="var(--paper)"
        strokeWidth="5"
        paintOrder="stroke"
      >
        <text x="192" y="32">
          A
        </text>
        <text x="35" y="224">
          B
        </text>
        <text x="309" y="224">
          C
        </text>
        <text x="169" y="237">
          H
        </text>
        <text className="psMeasure" x="171" y="158" textAnchor="end">
          6 cm
        </text>
        <text className="psMeasure" x="180" y="264" textAnchor="middle">
          8 cm
        </text>
      </g>
    </svg>
  );
}

function ExamAreas() {
  return (
    <section id="atelier" aria-labelledby="areasTitle">
      <div className="frame psAreasHeading">
        <p className="over">Les épreuves</p>
        <h2 id="areasTitle">
          Ce que l’on attend de vous <em>à l’examen.</em>
        </h2>
      </div>
      <article className="psArea psMath">
        <div className="frame">
          <div className="psCopy">
            <h3>Le raisonnement quantitatif</h3>
            <p>
              Vous résolvez des problèmes d’algèbre et de géométrie et vous
              interprétez des graphiques. Les connaissances nécessaires
              correspondent au niveau du Bagrout à trois unités. La difficulté
              vient souvent du temps qu’il faut pour traduire un énoncé en
              calcul.
            </p>
            <p>
              En géométrie, commencez par repérer la figure dont on vous demande
              l’aire. Dans un dessin qui contient plusieurs triangles, une même
              hauteur peut servir à chacun d’eux. C’est alors le choix de la
              base qui fait la différence.
            </p>
          </div>
          <div id="exercice">
            <Triangle />
            <GeometryQuestion />
          </div>
        </div>
      </article>
      <article className="psArea psVerbal">
        <div className="frame">
          <Pen />
          <div className="psCopy">
            <h3>
              Le raisonnement verbal <em>et la rédaction</em>
            </h3>
            <p>
              Dans les analogies, vous cherchez la relation qui unit deux mots.
              Dans les questions de logique et de compréhension, vous devez
              distinguer ce que le texte affirme de ce qu’il laisse seulement
              supposer. Un mot comme « tous » ou « certains » peut suffire à
              changer la réponse.
            </p>
            <p className="psAside">
              <b>« Tous les lauréats ont remis un dossier. »</b> Cela ne
              signifie pas que tous ceux qui ont remis un dossier ont gagné.
            </p>
            <p id="redaction">
              <strong>Pour la rédaction,</strong> vous disposez de 35 minutes
              pour défendre un point de vue. Présentez votre position, expliquez
              pourquoi vous la défendez et examinez une objection possible.
              Gardez quelques minutes pour relire votre texte et vérifier que
              chaque paragraphe fait avancer le raisonnement.
            </p>
            <p className="psAside">
              « Ouvrir la bibliothèque le dimanche permettrait aux étudiants qui
              travaillent en semaine de consulter les livres exclus du prêt. »
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}

function Preparation() {
  return (
    <section
      id="preparation"
      className="wine psTraining"
      aria-labelledby="trainingTitle"
    >
      <div className="frame">
        <div className="psTrainingTop">
          <div>
            <p className="over">Notre préparation</p>
            <h2 id="trainingTitle">
              Comment s’organisent <em>vos révisions ?</em>
            </h2>
          </div>
          <Link href="/methode" className="linebtn">
            Découvrir notre méthode
          </Link>
        </div>
        <div className="psPlan">
          <div>
            <h3>Le premier bilan</h3>
            <p>
              Un test de diagnostic repère les notions que vous maîtrisez et
              celles qui vous demandent encore du temps. Votre objectif, votre
              date d’examen et vos disponibilités déterminent le contenu de
              votre première semaine.
            </p>
          </div>
          <div>
            <h3>Au fil des séances</h3>
            <p>
              Chaque leçon part d’une situation concrète. Vous appliquez ensuite
              la méthode à des exercices de difficulté croissante. Les corrigés
              détaillent chaque étape du raisonnement. Une fiche vous permet de
              revoir l’essentiel avant la séance suivante.
            </p>
          </div>
          <div>
            <h3>En temps limité</h3>
            <p>
              Les séries chronométrées vous apprennent à décider quand passer à
              la question suivante. Les examens blancs vous permettent ensuite
              de travailler votre rythme et votre concentration sur toute la
              durée de l’épreuve.
            </p>
          </div>
        </div>
        <p className="psDaily">
          <strong>Après chaque séance, votre programme évolue.</strong> Vos
          résultats, le temps passé sur chaque question et, si vous le précisez,
          votre degré de confiance permettent d’ajuster les prochaines
          révisions.
        </p>
      </div>
    </section>
  );
}

function Programme() {
  const total = topics.reduce((sum, item) => sum + item.n, 0);
  return (
    <section
      className="psBlock psCatalogue"
      id="programme"
      aria-labelledby="programmeTitle"
    >
      <div className="frame">
        <h2 id="programmeTitle">
          Notre programme pour <em>les Psychométriques.</em>
        </h2>
        <p className="psVolume">
          <strong>{total.toLocaleString("fr-FR")}</strong> questions
          d’entraînement
        </p>
        <div className="psSubjects">
          <div>
            <h3>Quantitatif</h3>
            <p>
              Calcul et pourcentages, algèbre, géométrie, probabilités,
              résolution de problèmes et lecture de graphiques.
            </p>
          </div>
          <div>
            <h3>Verbal et rédaction</h3>
            <p>
              Analogies, logique et déduction, compréhension de textes,
              construction d’un argument et rédaction d’un texte structuré.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <main className="vitrine psy">
      <section className="leadHero geometryHero">
        <div className="frame splitV">
          <div>
            <p className="over">Examen d’entrée à l’université · Israël</p>
            <h1>
              Préparez les Psychométriques <em>en français.</em>
            </h1>
            <p>
              Comprenez les attentes de chaque épreuve, maîtrisez les
              raisonnements essentiels et apprenez à les appliquer dans le temps
              imparti.
            </p>
            <a className="solid" href="#exercice">
              Essayer un exercice
            </a>
          </div>
          <Instrument geo />
        </div>
      </section>
      <Format />
      <ExamAreas />
      <Preparation />
      <Programme />
      <section className="wine psBlock psEnd">
        <div className="frame">
          <h2>
            Essayez <em>cinq questions.</em>
          </h2>
          <p>
            Répondez à cinq questions de raisonnement quantitatif et verbal.
            Après chaque réponse, vous pouvez consulter le corrigé et demander
            une deuxième explication.
          </p>
          <DiscoveryButton exam="psy">Essayer gratuitement</DiscoveryButton>
          <span>Sans inscription</span>
        </div>
      </section>
    </main>
  );
}

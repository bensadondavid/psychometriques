import type { Metadata } from "next";
import Link from "next/link";
import { DiscoveryButton } from "@/components/marketing/accueil/discovery";
import catalogue from "@/components/marketing/vitrine/catalogue.json";
import { Notebook } from "./notebook";
import { TowerBridge } from "./tower-bridge";
import "./exam.css";

export const metadata: Metadata = {
  title: "Préparer l’AMIRNET en français",
  description:
    "Admission, dispense de cours d’anglais et déroulement de l’AMIRNET en Israël. Découvrez notre préparation en français et essayez cinq questions corrigées.",
};

const questions = catalogue.filter((row) => row.exam === "amirnet");
function count(chapter?: string) {
  return questions.reduce(
    (sum, row) => (!chapter || chapter === row.chapter ? sum + row.n : sum),
    0,
  );
}

function Format() {
  return (
    <section className="amFormat tint" aria-labelledby="format">
      <div className="frame">
        <h2 id="format">
          Qu’est-ce que <em>l’AMIRNET ?</em>
        </h2>
        <div className="amPurpose">
          <div>
            <p>
              L’AMIRNET est un examen d’anglais sur ordinateur. En Israël,
              plusieurs universités exigent un justificatif de niveau d’anglais
              dès l’admission. Votre score, compris entre 50 et 150 points,
              permet à l’université de vérifier si vous atteignez le niveau
              requis pour votre filière et de déterminer les cours d’anglais à
              suivre.
            </p>
            <p>
              Avant la réforme, les candidats pouvaient déjà passer l’AMIRNET ou
              faire valoir leur note d’anglais aux psychométriques. Depuis la
              session de décembre 2026, les psychométriques portent uniquement
              sur le raisonnement verbal et quantitatif. L’anglais s’évalue
              séparément.
            </p>
          </div>
          <aside>
            <h3>La dispense d’anglais</h3>
            <p>
              À l’université de Tel-Aviv et à l’université Bar-Ilan, un score
              d’au moins <b>134 sur 150</b> vous dispense des cours d’anglais
              langue étrangère. Votre cursus peut inclure des cours de
              spécialité enseignés en anglais.
            </p>
          </aside>
        </div>
        <div className="amFormatRow">
          <div>
            <h3>6 sections de base</h3>
            <p>
              Vous répondez à 23 questions. La première section est de
              difficulté moyenne. L’ordinateur choisit ensuite chaque section en
              fonction de vos réponses précédentes.
            </p>
          </div>
          <div>
            <h3>Le temps par section</h3>
            <p>
              Les six premières sections durent 39 minutes en tout. Chacune a
              son propre chronomètre. Vous pouvez modifier vos réponses jusqu’à
              la fin de la section. Le temps restant ne se reporte pas sur la
              suivante.
            </p>
          </div>
          <div>
            <h3>En fin d’examen</h3>
            <p>
              Vous passez ensuite deux sections expérimentales courtes, qui
              peuvent inclure de la compréhension orale, ou une épreuve de
              rédaction de 12 minutes.
            </p>
          </div>
        </div>
        <div className="amRefs">
          <span>
            Références au <time dateTime="2027-01-01">1ᵉʳ janvier 2027</time>
          </span>
          <a
            href="https://www.nite.org.il/other-tests/amirnet/tips/?lang=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            Guide du NITE
          </a>
          <a
            href="https://www.nite.org.il/news/notice-081026/?lang=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            Réforme des psychométriques
          </a>
          <a
            href="https://languages.tau.ac.il/english_courses"
            target="_blank"
            rel="noopener noreferrer"
          >
            Université de Tel-Aviv
          </a>
          <a
            href="https://efl.biu.ac.il/retraining%20course"
            target="_blank"
            rel="noopener noreferrer"
          >
            Université Bar-Ilan
          </a>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="amCategories" id="atelier" aria-labelledby="categories">
      <div className="frame">
        <h2 id="categories">
          Les trois catégories <em>à connaître</em>
        </h2>
        <article>
          <div>
            <h3>Phrases à compléter</h3>
            <span>3 sections de 4 minutes</span>
          </div>
          <div>
            <p>
              Pour chacune des quatre phrases, vous choisissez le mot qui
              convient parmi quatre propositions. Lisez la phrase jusqu’au bout.
              C’est parfois la fin qui donne le sens du mot manquant.
            </p>
            <aside>
              <p lang="en">
                The shop was <mark>closed</mark>, so we had to come back the
                next day.
              </p>
              Les clients ont dû revenir le lendemain. On comprend que le
              magasin était fermé.
            </aside>
          </div>
        </article>
        <article>
          <div>
            <h3>Reformulations</h3>
            <span>2 sections de 6 minutes</span>
          </div>
          <div>
            <p>
              Chaque section compte trois questions. Vous devez retrouver la
              phrase qui conserve exactement le sens de l’original. Faites
              attention aux petits mots qui indiquent une possibilité, une
              obligation ou une condition.
            </p>
            <aside>
              <p lang="en">
                The train <mark>may</mark> arrive late.{" "}
                <span>
                  The train <mark>could</mark> be delayed.
                </span>
              </p>
              Les deux phrases expriment une possibilité. Avec{" "}
              <i lang="en">will</i>, le retard serait annoncé comme certain.
            </aside>
          </div>
        </article>
        <article>
          <div>
            <h3>Compréhension de texte</h3>
            <span>1 section de 15 minutes</span>
          </div>
          <div>
            <p>
              Vous lisez un texte puis répondez à cinq questions. Certaines
              portent sur une information précise, d’autres sur l’idée
              principale ou sur ce que vous pouvez déduire d’un passage.
            </p>
            <aside>
              <p lang="en">
                Evening visits doubled. <mark>Total visits</mark> remained
                stable.
              </p>
              Le nombre total de visites est resté stable. Si les visites du
              soir ont doublé, il y en a nécessairement eu moins à d’autres
              heures.
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
}

function Preparation() {
  return (
    <section id="preparation" className="amPrep wine" aria-labelledby="plan">
      <div className="frame">
        <div className="amHeading">
          <div>
            <p className="over">Notre préparation</p>
            <h2 id="plan">
              Comment s’organisent <em>vos révisions ?</em>
            </h2>
          </div>
          <TowerBridge />
        </div>
        <div className="amPlan">
          <div>
            <h3>Le premier bilan</h3>
            <p>
              Vous indiquez le score visé, la date de votre examen et vos
              disponibilités. Le test de départ permet de voir où vous perdez
              des points et quelles questions vous prennent le plus de temps.
              Votre première semaine de travail s’organise autour de ces
              priorités.
            </p>
          </div>
          <div>
            <h3>Les leçons et les exercices</h3>
            <p>
              Chaque leçon s’appuie sur des phrases en anglais. Vous retrouvez
              ensuite la notion étudiée dans des exercices de difficulté
              croissante. Le corrigé en français reprend les mots qui justifient
              la réponse et explique pourquoi les autres propositions changent
              le sens.
            </p>
          </div>
          <div>
            <h3>En temps limité</h3>
            <p>
              En compréhension de texte, vous avez quinze minutes pour lire et
              répondre aux cinq questions. Les séries chronométrées vous aident
              à répartir ce temps. Lors des examens blancs, vous enchaînez les
              sections au rythme de l’épreuve.
            </p>
          </div>
        </div>
        <div className="amFollow">
          <p>
            <b>Après chaque séance, votre programme est réévalué.</b> Vous
            pouvez revenir sur vos réponses et préciser celles qui vous ont fait
            hésiter. Nous en tenons compte au même titre que de vos résultats et
            du temps passé sur chaque question pour ajuster la séance suivante.
          </p>
          <Link href="/methode" className="linebtn">
            Découvrir notre méthode
          </Link>
        </div>
      </div>
    </section>
  );
}

function Programme() {
  // Each published reading passage in the AMIRNET catalogue has five questions.
  const reading = count("Compréhension de textes");
  return (
    <section className="amProgramme" id="programme" aria-labelledby="volume">
      <div className="frame">
        <h2 id="volume">
          Notre programme <em>AMIRNET</em>
        </h2>
        <p className="amTotal">
          <strong>{count().toLocaleString("fr-FR")}</strong> questions
          d’entraînement
        </p>
        <dl>
          <div>
            <dt>{count("Phrases à compléter")} phrases à compléter</dt>
            <dd>
              Vocabulaire en contexte, expressions courantes et liens logiques.
            </dd>
          </div>
          <div>
            <dt>{count("Reformulations")} reformulations</dt>
            <dd>
              Synonymes, négations, comparaisons, conditions et nuances de sens.
            </dd>
          </div>
          <div>
            <dt>{reading / 5} textes complets</dt>
            <dd>
              Cinq questions par texte, soit {reading} questions de
              compréhension au format de l’examen.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <main className="vitrine amir languageExam">
      <section className="languageTop english">
        <div className="frame splitV">
          <div className="lexCopy">
            <p className="over">Examen d’anglais en Israël</p>
            <h1>
              Préparez l’AMIRNET <em>en français.</em>
            </h1>
            <p>
              Vous préparez votre entrée à l’université ou vous visez une
              dispense de cours d’anglais ? Entraînez-vous sur les trois
              catégories de questions de l’AMIRNET et retrouvez le détail de
              chaque réponse en français.
            </p>
            <DiscoveryButton exam="amir">
              Essayer cinq questions
            </DiscoveryButton>
          </div>
          <Notebook />
        </div>
      </section>
      <Format />
      <Categories />
      <Preparation />
      <Programme />
      <section className="wine amTry" id="decouverte">
        <div className="frame">
          <h2>
            Essayez <em>cinq questions.</em>
          </h2>
          <p>
            Deux phrases à compléter, deux reformulations et un court texte à
            lire. Vous pouvez consulter le corrigé après chaque réponse.
          </p>
          <DiscoveryButton exam="amir">Commencer la série</DiscoveryButton>
          <span>Gratuit et sans inscription</span>
        </div>
      </section>
    </main>
  );
}

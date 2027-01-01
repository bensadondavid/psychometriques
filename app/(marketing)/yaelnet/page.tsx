import type { Metadata } from "next";
import Link from "next/link";
import { DiscoveryButton } from "@/components/marketing/accueil/discovery";
import catalogue from "@/components/marketing/vitrine/catalogue.json";
import { Jerusalem } from "./jerusalem";
import { Notebook } from "./notebook";
import "@/components/marketing/vitrine/language-exam.css";
import "./exam.css";

export const metadata: Metadata = {
  title: "Préparer le YAELNET en français",
  description:
    "Comprenez les différences entre YAEL et YAELNET, le score demandé à l’université et les attentes de la rédaction. Essayez cinq questions en hébreu corrigées en français.",
};

const nite = "https://www.nite.org.il/other-tests/";
const questions = catalogue.filter((row) => row.exam === "yaelnet");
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
          Qu’est-ce que <em>le YAELNET ?</em>
        </h2>
        <div className="amPurpose">
          <div>
            <p>
              Le YAELNET est un examen d’hébreu sur ordinateur. Si vous avez
              suivi votre scolarité ou passé les psychométriques dans une autre
              langue, votre université peut vous demander de justifier votre
              niveau d’hébreu. Votre score sert à vérifier les conditions
              d’admission et à déterminer si vous devez suivre des cours
              d’hébreu.
            </p>
            <h3>YAEL ou YAELNET ?</h3>
            <p>
              Si vous passez les psychométriques en français, vous pouvez passer
              le YAEL sur papier juste après, sans frais supplémentaires. Il
              comprend trois sections de QCM et une rédaction. Pour passer
              l’examen d’hébreu séparément, vous pouvez vous inscrire au
              YAELNET. La rédaction se fait alors au clavier.
            </p>
          </div>
          <aside>
            <h3>Quel score viser ?</h3>
            <p>
              À l’université Bar-Ilan, le seuil général d’admission en licence
              est de <b>105 points</b>. Certaines filières demandent au moins{" "}
              <b>120 points</b>. À partir de <b>132 points</b>, vous êtes
              dispensé des cours d’hébreu.
            </p>
            <p>
              Ces seuils dépendent de l’établissement et de la filière. Vérifiez
              ceux de votre cursus avant de fixer votre objectif.
            </p>
          </aside>
        </div>
        <div className="amFormatRow">
          <div>
            <h3>Deux sections de QCM</h3>
            <p>
              Vous disposez de 20 minutes par section. Pour chaque question,
              vous choisissez une réponse parmi quatre. Le temps gagné sur une
              section ne se reporte pas sur la suivante.
            </p>
          </div>
          <div>
            <h3>20 minutes de rédaction</h3>
            <p>
              Vous rédigez un texte de 100 à 130 mots en hébreu sur le sujet
              affiché à l’écran. Un compteur vous indique le nombre de mots déjà
              saisis.
            </p>
          </div>
          <div>
            <h3>Un score de 50 à 150</h3>
            <p>
              Les questions à choix multiple comptent pour deux tiers de la note
              et la rédaction pour un tiers. Votre score d’hébreu est
              indépendant de votre score aux psychométriques.
            </p>
          </div>
        </div>
        <div className="amRefs">
          <span>
            Références au <time dateTime="2027-01-01">1ᵉʳ janvier 2027</time>
          </span>
          <a
            href={nite + "yael/about-the-test/?lang=en"}
            target="_blank"
            rel="noopener noreferrer"
          >
            Le YAEL sur papier
          </a>
          <a
            href={nite + "yaelnet/tips/?lang=en"}
            target="_blank"
            rel="noopener noreferrer"
          >
            Guide du YAELNET
          </a>
          <a
            href={nite + "yaelnet/scores/calculation/?lang=en"}
            target="_blank"
            rel="noopener noreferrer"
          >
            Calcul du score
          </a>
          <a
            href="https://hebrew.biu.ac.il/habaa/node/2241"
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
    <section id="atelier" className="amCategories" aria-labelledby="categories">
      <div className="frame">
        <h2 id="categories">
          Les trois catégories <em>de questions</em>
        </h2>
        <article>
          <div>
            <h3>Phrases à compléter</h3>
            <span lang="he" dir="rtl">
              השלמת משפטים
            </span>
          </div>
          <div>
            <p>
              Une phrase peut vous sembler correcte à l’oral alors qu’un accord
              vous a échappé. Repérez le sujet et les indications de temps avant
              de choisir le verbe, puis relisez la phrase avec votre réponse.
            </p>
            <aside>
              <p lang="he" dir="rtl">
                הסטודנטיות <mark>הגישו</mark> את העבודה אתמול.
              </p>
              Les étudiantes ont rendu leur travail hier. Le sujet est au
              pluriel et <bdi lang="he">אתמול</bdi> signifie « hier ». Il faut
              donc un verbe au passé pluriel.
            </aside>
          </div>
        </article>
        <article>
          <div>
            <h3>Reformulations</h3>
            <span lang="he" dir="rtl">
              ניסוח מחדש
            </span>
          </div>
          <div>
            <p>
              Vous devez retrouver la proposition qui exprime la même idée que
              la phrase de départ. Une condition peut, par exemple, être
              formulée une première fois avec « seuls », puis à l’aide d’une
              négation.
            </p>
            <aside>
              <p lang="he" dir="rtl">
                <mark>רק</mark> מי שנרשם מראש יכול להשתתף בסדנה.
                <br />
                מי <mark>שלא</mark> נרשם מראש לא יכול להשתתף בסדנה.
              </p>
              Les deux phrases imposent la même condition. Sans inscription
              préalable, on ne peut pas participer à l’atelier.
            </aside>
          </div>
        </article>
        <article>
          <div>
            <h3>Compréhension de texte</h3>
            <span lang="he" dir="rtl">
              הבנת הנקרא
            </span>
          </div>
          <div>
            <p>
              Certaines questions portent sur l’idée principale du texte.
              D’autres demandent de retrouver une information ou de faire le
              lien entre deux phrases. En hébreu, la terminaison d’un mot peut
              vous indiquer de qui ou de quoi l’auteur parle.
            </p>
            <aside>
              <p lang="he" dir="rtl">
                הספרייה קיבלה ספרים חדשים. חלק<mark>ם</mark> נכתבו בעברית.
              </p>
              La bibliothèque a reçu de nouveaux livres. Dans{" "}
              <bdi lang="he">חלקם</bdi> (« certains d’entre eux »), la
              terminaison renvoie aux livres. Le texte précise que certains
              d’entre eux sont écrits en hébreu.
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
}

function Essay() {
  return (
    <section className="yEssay" id="redaction" aria-labelledby="essay-title">
      <div className="frame">
        <div>
          <p className="over">Un tiers de la note</p>
          <h2 id="essay-title">
            La rédaction <em>en hébreu</em>
          </h2>
          <p>
            Parler hébreu au quotidien et défendre un point de vue à l’écrit
            sont deux exercices différents. En vingt minutes, vous devez
            comprendre le sujet, organiser vos arguments, rédiger au clavier et
            garder le temps de vous relire.
          </p>
          <p>
            Deux correcteurs évaluent votre copie indépendamment. Ils examinent
            le contenu, la structure du texte, la richesse de la langue et son
            exactitude.
          </p>
        </div>
        <figure>
          <figcaption>Du langage courant à l’écrit</figcaption>
          <p className="yLabel">À l’oral</p>
          <p lang="he" dir="rtl">
            לדעתי, כדאי ללמוד בקבוצה <mark>כי ככה</mark> אפשר לשמוע עוד דעות.
          </p>
          <p className="yLabel">Dans votre copie</p>
          <p lang="he" dir="rtl">
            לדעתי, כדאי ללמוד בקבוצה <mark>משום שכך</mark> אפשר להיחשף למגוון
            דעות.
          </p>
          <p className="yNote">
            L’argument reste le même. Travailler en groupe permet de découvrir
            d’autres points de vue. La seconde phrase remplace le familier{" "}
            <bdi lang="he">ככה</bdi> par <bdi lang="he">כך</bdi> et précise
            l’idée de diversité avec <bdi lang="he">מגוון דעות</bdi>.
          </p>
        </figure>
      </div>
    </section>
  );
}

function Preparation() {
  return (
    <section className="amPrep wine" id="preparation" aria-labelledby="plan">
      <div className="frame">
        <div className="amHeading">
          <div>
            <p className="over">Notre préparation</p>
            <h2 id="plan">
              Comment s’organisent <em>vos révisions ?</em>
            </h2>
          </div>
          <Jerusalem />
        </div>
        <div className="amPlan">
          <div>
            <h3>Le premier bilan</h3>
            <p>
              Vous indiquez le score que vous visez, votre date d’examen et le
              temps dont vous disposez. Le bilan repère les constructions qui
              vous font hésiter et les passages que vous mettez du temps à lire.
              Ces résultats orientent votre première semaine de travail.
            </p>
          </div>
          <div>
            <h3>Les leçons et les exercices</h3>
            <p>
              Vous étudiez une règle à partir d’une phrase en hébreu, puis vous
              la retrouvez dans d’autres contextes. Le corrigé en français
              explique l’accord, la préposition ou le mot de liaison qui permet
              de départager les réponses.
            </p>
          </div>
          <div>
            <h3>En temps limité</h3>
            <p>
              Les séries chronométrées vous apprennent à répartir les vingt
              minutes de chaque section. Pour la rédaction, vous vous entraînez
              à préparer un plan court, à développer une idée par paragraphe et
              à relire vos accords avant la fin de l’épreuve.
            </p>
          </div>
        </div>
        <div className="amFollow">
          <p>
            <b>Après chaque séance, votre programme est réévalué.</b> Vos
            résultats et le temps passé sur chaque question guident les
            prochaines révisions. Vous pouvez aussi revenir sur vos réponses et
            indiquer votre degré de confiance. Si vous trouvez régulièrement la
            bonne préposition après une longue hésitation, de nouvelles phrases
            vous permettent de la retravailler.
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
  const reading = count("Compréhension de textes");
  return (
    <section className="amProgramme" id="programme" aria-labelledby="volume">
      <div className="frame">
        <h2 id="volume">
          Notre programme <em>YAELNET</em>
        </h2>
        <dl>
          <div>
            <dt>
              <strong>{count().toLocaleString("fr-FR")}</strong> questions
              d’entraînement
            </dt>
            <dd>
              {count("Phrases à compléter")} phrases à compléter,{" "}
              {count("Reformulations")} reformulations et {reading} questions de
              compréhension.
            </dd>
          </div>
          <div>
            <dt>
              <strong>{reading / 4}</strong> textes en hébreu
            </dt>
            <dd>
              Chaque texte s’accompagne de quatre questions pour retrouver les
              informations, faire des déductions et comprendre l’intention de
              l’auteur.
            </dd>
          </div>
          <div>
            <dt>
              <strong>25</strong> leçons
            </dt>
            <dd>
              Grammaire, vocabulaire, lecture et cinq leçons consacrées à la
              rédaction, de l’analyse du sujet à la relecture de la copie.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <main className="vitrine languageExam yael">
      <section className="languageTop hebrew">
        <div className="frame splitV">
          <div className="lexCopy">
            <p className="over">Examen d’hébreu en Israël</p>
            <h1>
              Préparez le YAELNET <em>en français.</em>
            </h1>
            <p>
              Vous préparez votre entrée à l’université ou vous visez une
              dispense de cours d’hébreu ? Travaillez la grammaire, la
              compréhension de textes et la rédaction avec des explications en
              français.
            </p>
            <DiscoveryButton exam="yael">
              Essayer cinq questions
            </DiscoveryButton>
          </div>
          <Notebook />
        </div>
      </section>
      <Format />
      <Categories />
      <Essay />
      <Preparation />
      <Programme />
      <section className="wine amTry" id="decouverte">
        <div className="frame">
          <h2>
            Essayez <em>cinq questions.</em>
          </h2>
          <p>
            Deux phrases à compléter, deux reformulations et un court texte en
            hébreu. Retrouvez le corrigé en français après chaque réponse.
          </p>
          <DiscoveryButton exam="yael">Commencer la série</DiscoveryButton>
          <span>Gratuit et sans inscription</span>
        </div>
      </section>
    </main>
  );
}

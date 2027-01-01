"use client";
import { useState, type ReactNode } from "react";
import type { ExamIndex } from "./shared";
import { Week } from "./week";
import { exams } from "./schedule";
import { Sample } from "./sample";

export function MethodPreview({ children }: { children: ReactNode }) {
  const [exam, setExam] = useState<ExamIndex>(0);
  const [fast, setFast] = useState(false);
  const e = exams[exam];
  return (
    <>
      <section id="diagnostic" className="pad tint">
        <div className="frame pair">
          <div>
            <p className="over">Le premier bilan</p>
            <h2>
              Par où <em>commencer ?</em>
            </h2>
            <p>
              Vous indiquez votre objectif et vos disponibilités. Un premier
              test couvre les notions de votre examen pour repérer celles que
              vous maîtrisez et celles qui demandent du travail.
            </p>
            <p>
              Chaque question est reliée à une notion. En comparant plusieurs
              réponses, on peut distinguer une méthode mal comprise d’un
              raisonnement juste qui prend encore trop de temps.
            </p>
            <p>
              Les notions à reprendre occupent les premiers créneaux de votre
              semaine. Celles que vous maîtrisez reviennent plus tard, sous
              forme de rappels courts.
            </p>
            <aside aria-live="polite">
              <h3>Exemple de bilan</h3>
              <p>
                {fast ? e.fast : e.intro} Votre première séance porterait sur{" "}
                {e.topic}.
              </p>
            </aside>
          </div>
          <div>
            <Week exam={exam} setExam={setExam} fast={fast} setFast={setFast} />
            <p className="note disclaimer">
              Simulation sans inscription. Seul le diagnostic permet d’évaluer
              votre niveau.
            </p>
          </div>
        </div>
      </section>
      <Lesson exam={exam} />
      {children}
      <Sample
        key={exam}
        exam={exam}
        choose
        tone="tint"
        title="À vous d’essayer."
        intro="Cinq questions corrigées, sans inscription."
      />
    </>
  );
}

function Lesson({ exam }: { exam: ExamIndex }) {
  return (
    <section id="raisonnement" className="pad lesson">
      <div className="frame lessonFlow">
        <div className="lessonCopy">
          <p className="over">Dans vos leçons</p>
          <h2>
            Dans les examens, les énoncés changent,{" "}
            <em>mais le raisonnement revient.</em>
          </h2>
          <p>
            Chaque leçon part d’une situation concrète. Vous essayez de la
            résoudre, puis le corrigé explique pourquoi la méthode fonctionne.
          </p>
          <p>
            Vous apprenez ensuite à reconnaître les schémas qui reviennent à
            l’examen. Quels mots doivent vous alerter ? Quelle démarche choisir
            ? Quel piège éviter ?
          </p>
          <p>
            Pour finir, vous appliquez la méthode à des questions de difficulté
            croissante, sans indice.
          </p>
        </div>
        <WorkedPair exam={exam} />
      </div>
    </section>
  );
}

const examples = [
  {
    lead: "Comment reconnaître le raisonnement attendu à l’examen ?",
    context:
      "Prenons l’exemple d’une leçon sur les ratios. Deux questions presque identiques peuvent nécessiter des calculs différents. Notre objectif est de vous apprendre à repérer les indices qui permettent de choisir la bonne méthode.",
    prompt: (
      <>
        Un club compte <strong>2 adultes pour 3 enfants</strong>. Combien y
        a-t-il d’adultes dans chacun des deux cas ?
      </>
    ),
    cases: [
      {
        excerpt: (
          <>
            « 30 <strong>membres au total</strong> »
          </>
        ),
        meaning: <>Les 30 membres représentent les 5 parts du club.</>,
        answer: (
          <>
            30 ÷ 5 × 2 = <strong>12 adultes</strong>
          </>
        ),
      },
      {
        excerpt: (
          <>
            « 30 <strong>enfants</strong> »
          </>
        ),
        meaning: <>Le nombre 30 désigne seulement les 3 parts des enfants.</>,
        answer: (
          <>
            30 ÷ 3 × 2 = <strong>20 adultes</strong>
          </>
        ),
      },
    ],
    takeaway: (
      <>
        Repérez d’abord ce que représente le nombre donné. Dans les deux cas,
        vous cherchez la valeur d’une part, puis vous la multipliez par deux
        pour obtenir le nombre d’adultes.
      </>
    ),
  },
  {
    lead: "Comment choisir entre « donc » et « pourtant » en anglais ?",
    prompt: (
      <>
        La première phrase est la même dans les deux cas.{" "}
        <span lang="en">“The train was delayed.”</span> Le train a eu du retard.
      </>
    ),
    cases: [
      {
        excerpt: (
          <span lang="en">
            “We arrived <strong>late</strong>.”
          </span>
        ),
        meaning: (
          <>Nous sommes arrivés en retard. C’est la conséquence attendue.</>
        ),
        answer: (
          <>
            <strong lang="en">Therefore</strong> signifie « donc ».
          </>
        ),
      },
      {
        excerpt: (
          <span lang="en">
            “We arrived <strong>on time</strong>.”
          </span>
        ),
        meaning: <>Nous sommes arrivés à l’heure. Le résultat est inattendu.</>,
        answer: (
          <>
            <strong lang="en">However</strong> signifie « pourtant ».
          </>
        ),
      },
    ],
    takeaway: (
      <>
        Anticipez la suite de la première phrase. Si la seconde déjoue votre
        attente, cherchez un mot qui exprime l’opposition.
      </>
    ),
  },
  {
    lead: "Comment choisir entre « parce que » et « donc » en hébreu ?",
    prompt: (
      <>
        La pluie nous a obligés à rester chez nous. Que devient le mot de
        liaison quand on inverse les deux propositions ?
      </>
    ),
    cases: [
      {
        excerpt: (
          <bdi lang="he" dir="rtl">
            נשארנו בבית <strong>כי</strong> ירד גשם.
          </bdi>
        ),
        meaning: <>Nous sommes restés chez nous parce qu’il pleuvait.</>,
        answer: (
          <>
            <bdi lang="he">
              <strong>כי</strong>
            </bdi>{" "}
            introduit la cause.
          </>
        ),
      },
      {
        excerpt: (
          <bdi lang="he" dir="rtl">
            ירד גשם, <strong>לכן</strong> נשארנו בבית.
          </bdi>
        ),
        meaning: <>Il pleuvait, nous sommes donc restés chez nous.</>,
        answer: (
          <>
            <bdi lang="he">
              <strong>לכן</strong>
            </bdi>{" "}
            introduit la conséquence.
          </>
        ),
      },
    ],
    takeaway: (
      <>
        Regardez ce qui suit le mot de liaison. Est-ce la raison de la décision
        ou la décision elle-même ?
      </>
    ),
  },
];

function WorkedPair({ exam }: { exam: ExamIndex }) {
  const example = examples[exam];
  return (
    <article className="workedExample" aria-labelledby="lessonExampleTitle">
      <h3 id="lessonExampleTitle">{example.lead}</h3>
      {example.context && <p className="exampleContext">{example.context}</p>}
      <p className="questionText">{example.prompt}</p>
      <div className="comparison">
        {example.cases.map(({ excerpt, meaning, answer }, index) => (
          <div className="reading" key={index}>
            <p className="wording">{excerpt}</p>
            <p className="meaning">{meaning}</p>
            <p className="solution">{answer}</p>
          </div>
        ))}
      </div>
      <p className="transfer">
        <strong>Le réflexe à retenir</strong> {example.takeaway}
      </p>
    </article>
  );
}

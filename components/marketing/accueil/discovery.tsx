import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Cover } from "./sketches";
import { exams, type Exam } from "./examples";
import { Dialog } from "./dialog";

const Questions = dynamic(() => import("./trial-questions"), {
  loading: () => <p role="status">Chargement des questions…</p>,
});
const subjects = {
  psy: "Raisonnement quantitatif et verbal",
  amir: "Anglais",
  yael: "Hébreu",
};

export function Discovery({
  exam,
  select,
}: {
  exam: Exam;
  select: (choice: Exam) => void;
}) {
  const [open, setOpen] = useState(false);
  const dismiss = () => setOpen(false);
  return (
    <section id="preparations" className="wine">
      <div className="frame join">
        <div className="call">
          <p className="over">À votre tour</p>
          <h2>
            Commencez par <em>cinq questions.</em>
          </h2>
          <p>
            Choisissez votre examen et essayez nos corrigés. À la fin de la
            série, retrouvez vos résultats et les notions à revoir.
          </p>
          <fieldset>
            <legend className="sr">Choisissez votre examen</legend>
            <div className="exams">
              {(Object.keys(exams) as Exam[]).map((id) => (
                <label key={id}>
                  <input
                    type="radio"
                    name="exam"
                    value={id}
                    checked={id === exam}
                    onChange={() => select(id)}
                  />
                  <span>{exams[id]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="startRow">
            <button
              className="solid"
              id="start"
              aria-haspopup="dialog"
              onClick={() => setOpen(true)}
            >
              Essayer les 5 questions
            </button>
            <span>
              Sans inscription<span className="mobileDot"> · </span>
              <br />
              Réponses non enregistrées
            </span>
          </div>
        </div>
        <div className="deck" aria-hidden="true">
          {["05", "04", "03", "02"].map((n) => (
            <div className="card back" key={n}>
              <span>{n}</span>
            </div>
          ))}
          <div key={exam} className="card front turn">
            <div>
              <span id="coverExam">{exams[exam]}</span>
              <Image src="/logo-psychos.png" width={44} height={44} alt="" />
            </div>
            <p className="over">Série découverte</p>
            <p className="five">5 questions</p>
            <div id="coverSketch">
              {exam === "psy" ? (
                <Cover />
              ) : exam === "amir" ? (
                <span lang="en">Aa</span>
              ) : (
                <span lang="he" dir="rtl">
                  אב
                </span>
              )}
            </div>
            <div className="coverSubject" id="coverSubject">
              {subjects[exam]}
            </div>
          </div>
        </div>
      </div>
      <div className="frame post">
        <span>Prêt à commencer vos révisions&nbsp;?</span>
        <Link className="linebtn" href="/sign-up">
          Créer mon compte
        </Link>
        <p>
          Consultez les préparations et les conditions de l’essai gratuit dans
          la rubrique <Link href="/tarifs">Tarifs et essai</Link>.
        </p>
      </div>
      {open && (
        <Dialog
          id="trial"
          title={exams[exam] + " · Découverte"}
          onDismiss={dismiss}
        >
          <Questions exam={exam} dismiss={dismiss} />
        </Dialog>
      )}
    </section>
  );
}

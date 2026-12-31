import {
  notionCount,
  questionCount,
  questionPrefix,
} from "../vitrine/catalogue-summary";
import { StudyJournal } from "./study-journal";
import styles from "./study-method.module.css";

function Pawns({ count }: { count: number }) {
  return (
    <div className={styles.pawnRow} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} viewBox="0 0 16 24" fill="currentColor">
          <use href="#club-pawn" />
        </svg>
      ))}
    </div>
  );
}

export function StudyMethod() {
  return (
    <section
      className={styles.method}
      id="methode"
      aria-labelledby="method-title"
    >
      <svg
        width="0"
        height="0"
        className="sprite"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <g id="club-pawn">
            <path d="M8 .7a4.1 4.1 0 0 0-2 7.7H4.9a1.1 1.1 0 1 0 0 2.2h.6c.1 5.1-1.6 6.3-2.9 7.9h10.8c-1.3-1.6-3-2.8-2.9-7.9h.6a1.1 1.1 0 0 0 0-2.2H10A4.1 4.1 0 0 0 8 .7ZM2.7 19.4h10.6c1.4 0 2 1.6 2 3.4H.7c0-1.8.6-3.4 2-3.4Z" />
            <path
              d="M5.6 4.5a2.6 2.6 0 0 1 2.1-2.2M7 12q0 3-1.5 5"
              fill="none"
              stroke="#fff"
              strokeLinecap="round"
              opacity=".65"
              strokeWidth=".95"
            />
          </g>
        </defs>
      </svg>

      <div className={`${styles.intro} ${styles.wrap}`}>
        <div>
          <div className={styles.eyebrow}>Notre méthode</div>
          <h2 id="method-title">
            Un suivi quotidien,
            <br />
            <em>jusqu’à l’examen.</em>
          </h2>
        </div>
        <div className={styles.text}>
          <p>
            Votre premier programme de révision tient compte de votre niveau, du
            score visé et du temps qu’il vous reste.
          </p>
          <p>
            Certaines notions s’acquièrent plus vite que prévu. D’autres
            demandent une nouvelle explication.{" "}
            <strong>
              Chaque jour, nous réévaluons vos acquis et adaptons la séance
              suivante.
            </strong>
          </p>
        </div>
      </div>
      <section className={styles.example} aria-labelledby="exampleHeading">
        <div className={styles.wrap}>
          <div className={styles.caseTitle}>
            <div className={`${styles.eyebrow} ${styles.ornament}`}>
              <i></i>Exemple interactif<i></i>
            </div>
            <h3 id="exampleHeading">
              Trois jours avec <em>Léa.</em>
            </h3>
            <p>
              Léa prépare les Psychométriques une heure par jour. Mercredi, elle
              doit commencer les probabilités.{" "}
              <strong>
                Une erreur sur les pourcentages va‑t‑elle changer son
                programme ?
              </strong>
            </p>
          </div>
          <article
            className={styles.notebook}
            id="suivi"
            aria-labelledby="exampleHeading"
          >
            <section
              className={styles.monday}
              aria-label="Lundi, une erreur sur les pourcentages"
            >
              <div className={styles.question}>
                <div className={styles.day}>
                  <b>Lundi</b>
                  <span></span>La question
                </div>
                <div className={styles.problem}>
                  <div className={styles.knight} aria-hidden="true"></div>
                  <h4>
                    Un club d’échecs passe de 24 à 30 membres. Quel est le
                    pourcentage d’augmentation ?
                  </h4>
                </div>
                <div className={styles.answers}>
                  <div>
                    Réponse de Léa{" "}
                    <strong className={styles.wrong}>20 %</strong>
                  </div>
                  <div>
                    Bonne réponse{" "}
                    <strong className={styles.correct}>25 %</strong>
                  </div>
                </div>
              </div>
              <div className={styles.explanation}>
                <h4>D’où viennent les 20 % ?</h4>
                <p>
                  Léa a divisé les 6 nouveaux membres par 30. Pour mesurer la
                  hausse, il faut les comparer aux{" "}
                  <strong>24 membres du départ.</strong>
                </p>
                <figure
                  className={styles.pieces}
                  role="img"
                  aria-label="24 pions bordeaux représentent les membres du départ. Six pions dorés s’y ajoutent, soit un quart de plus."
                >
                  <div>
                    <Pawns count={24} />
                    <span>24 au départ</span>
                  </div>
                  <div>
                    <Pawns count={6} />
                    <span>6 de plus</span>
                  </div>
                </figure>
                <p className={styles.calculation}>
                  6 ÷ 24 = <em>25 %</em>
                </p>
              </div>
            </section>
            <div className={styles.divider} aria-hidden="true">
              <span></span>
            </div>
            <StudyJournal />
          </article>
        </div>
      </section>
      <section
        className={`${styles.wrap} ${styles.closer}`}
        aria-labelledby="scopeHeading"
      >
        <div>
          <div className={styles.eyebrow}>Nos questions</div>
          <h3 id="scopeHeading">
            Ce suivi s’applique à <em>tout le programme.</em>
          </h3>
          <p>
            Quelle valeur prendre pour calculer une hausse ? Comment repérer
            l’idée principale d’un texte ? Chaque question cible une notion
            précise que nous suivons au fil de vos séances.
          </p>
        </div>
        <div className={styles.numbers}>
          <div>
            <b>
              <small>{questionPrefix}</small>
              {questionCount}
            </b>
            questions
          </div>
          <div>
            <b>{notionCount}</b>notions à maîtriser
          </div>
        </div>
      </section>
    </section>
  );
}

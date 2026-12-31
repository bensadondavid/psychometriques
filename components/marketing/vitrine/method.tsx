"use client";
import { useState } from "react";
import Link from "next/link";
import { Eyebrow, Pills } from "./shared";
const marks: [string, number, string, string][] = [
  [
    "Fractions",
    90,
    "Entretenir",
    "Léa compare les fractions avec aisance. Quelques rappels espacés suffiront pour vérifier que le réflexe reste acquis.",
  ],
  [
    "Proportionnalité",
    75,
    "Gagner en rapidité",
    "Léa trouve la bonne opération. Elle peut maintenant s’entraîner à la choisir plus vite en variant les énoncés.",
  ],
  [
    "Ratios",
    45,
    "Choisir le bon total",
    "Léa lit correctement « deux pour trois ». Elle hésite encore quand il faut passer du rapport à une fraction du total.",
  ],
  [
    "Prix avant remise",
    30,
    "Retrouver la base",
    "Léa applique une remise, mais ajoute le même pourcentage au prix réduit pour revenir en arrière. Le prochain exercice portera sur le prix de départ.",
  ],
];
export function Diagnosis() {
  const [active, pick] = useState(2);
  return (
    <section className="tint pad" id="diagnostic">
      <div className="frame">
        <div className="spread">
          <div>
            <Eyebrow>Le premier bilan · Profil fictif</Eyebrow>
            <h2>
              Que sait déjà Léa ?
              <br />
              <em>Où hésite-t-elle ?</em>
            </h2>
            <p>
              Elle vise 650 aux Psychométriques. Il lui reste huit semaines, à
              raison d’une heure par jour. Son premier bilan distingue les
              calculs qu’elle maîtrise des raisonnements à reprendre.
            </p>
            <div className="metricRow">
              {[
                ["650", "Score visé"],
                ["8", "Semaines"],
                ["1 h", "Par jour"],
              ].map(([x, y]) => (
                <div key={x}>
                  <strong>{x}</strong>
                  {y}
                </div>
              ))}
            </div>
          </div>
          <div className="marks paper">
            <div className="bookmark" />
            <Eyebrow>Maîtrise estimée · Extrait</Eyebrow>
            <p className="note">Sélectionnez une compétence.</p>
            <div role="group" aria-label="Extrait du bilan">
              {marks.map(([label, level], i) => (
                <button
                  key={label}
                  className="markRow"
                  aria-pressed={active === i}
                  onClick={() => pick(i)}
                >
                  <span>{label}</span>
                  <i>
                    <b style={{ width: level + "%" }} />
                  </i>
                  <strong>{level} %</strong>
                </button>
              ))}
            </div>
            <div className="advice" aria-live="polite">
              <h3>{marks[active][2]}</h3>
              <p>{marks[active][3]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const choiceText = [
  [
    "Vous avez partagé les billes en cinq parts égales et retenu les deux parts rouges.",
    "Vérifiez maintenant le résultat en retrouvant le rapport de départ.",
  ],
  [
    "Vous avez calculé le nombre de billes bleues. Le premier nombre du rapport correspond aux rouges.",
    "Relisez les couleurs dans l’ordre où elles apparaissent.",
  ],
  [
    "Vous avez probablement pris les deux tiers de 30. Le 3 désigne les parts bleues. Le total, lui, compte cinq parts.",
    "Cherchez d’abord ce que représente le nombre 30.",
  ],
  [
    "Six, c’est le nombre de billes dans une seule part. Les rouges occupent deux de ces parts.",
    "Multipliez la valeur d’une part par le nombre de parts rouges.",
  ],
];
function Marbles() {
  return (
    <div
      className="marbles"
      role="img"
      aria-label="Deux colonnes de six billes rouges, puis trois de six billes bleues. Total de trente."
    >
      <div>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i}>
            {[0, 1, 2, 3, 4, 5].map((j) => (
              <i key={j} />
            ))}
          </div>
        ))}
      </div>
      <p>
        <span>2 × 6 rouges</span>
        <span>3 × 6 bleues</span>
      </p>
    </div>
  );
}
export function RatioQuestion() {
  const [ans, pick] = useState<number | null>(null),
    [mode, view] = useState(0),
    [help, ask] = useState(0);
  return (
    <section className="wine pad" id="raisonnement">
      <div className="frame">
        <div className="stageTitle">
          <Eyebrow>Dans les coulisses d’une question</Eyebrow>
          <h2>Une erreur peut en dire long.</h2>
          <p>
            Lundi, Léa travaille les ratios. Essayez plusieurs réponses pour
            comparer les explications.
          </p>
        </div>
        <div className="demoSplit">
          <div>
            <Eyebrow>Quantitatif · Partager un total</Eyebrow>
            <h3>Combien de billes sont rouges ?</h3>
            <p>
              Une boîte contient 30 billes, toutes rouges ou bleues. Il y a deux
              billes rouges pour trois billes bleues.
            </p>
            <div
              className="vAnswers smallAnswers"
              role="group"
              aria-label="Nombre de billes rouges"
            >
              {[12, 18, 20, 6].map((n, i) => (
                <button
                  key={n}
                  aria-pressed={ans === i}
                  onClick={() => {
                    pick(i);
                    view(0);
                    ask(0);
                  }}
                >
                  <b>{"ABCD"[i]}</b>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="reasoning" aria-live="polite">
            {ans === null ? (
              <>
                <Eyebrow>Le premier indice</Eyebrow>
                <div className="beads">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <i key={n} />
                  ))}
                </div>
                <h3>Deux pour trois.</h3>
                <p>
                  Combien de billes faut-il réunir pour former un groupe
                  complet ?
                </p>
              </>
            ) : (
              <>
                <Eyebrow>
                  {ans === 0
                    ? "Bonne réponse"
                    : "Votre choix · " + [12, 18, 20, 6][ans] + " billes"}
                </Eyebrow>
                <h3>
                  {
                    [
                      "Vous avez trouvé les 12 billes.",
                      "La bonne couleur ?",
                      "Pourquoi pas 20 ?",
                      "Une part ou deux ?",
                    ][ans]
                  }
                </h3>
                <p>{choiceText[ans][0]}</p>
                <Pills
                  items={["Calcul", "Schéma", "Aide guidée"]}
                  label="Type de correction"
                  value={mode}
                  onChange={view}
                />
                {mode === 0 ? (
                  <div className="math">
                    <p>
                      <b>2 + 3 = 5</b> parts dans la boîte.
                    </p>
                    <p>
                      <b>30 ÷ 5 = 6</b> billes par part.
                    </p>
                    <p>
                      <b>2 × 6 = 12</b> billes rouges.
                    </p>
                  </div>
                ) : mode === 1 ? (
                  <Marbles />
                ) : (
                  <div className="tutor">
                    <p className="note">
                      Réponses préparées pour cette démonstration
                    </p>
                    <Pills
                      items={["Pourquoi 5 ?", "Comment vérifier ?"]}
                      value={help}
                      onChange={ask}
                      label="Aide"
                    />
                    <p>
                      {help
                        ? "Il reste 30 − 12 = 18 billes bleues. En divisant 12 et 18 par 6, vous retrouvez bien 2 rouges pour 3 bleues."
                        : "Associez deux rouges à trois bleues. Votre groupe contient déjà cinq billes. Le rapport décrit ce groupe, qu’on peut répéter six fois."}
                    </p>
                  </div>
                )}
                <Link className="linebtn" href="/psychometriques#lecon">
                  Revoir le passage sur les parts
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

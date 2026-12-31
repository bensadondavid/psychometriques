"use client";
import { useState } from "react";
import Link from "next/link";
import { Eyebrow, searchKey } from "./shared";
type FAQEntry = [
  question: string,
  answer: string,
  label?: string,
  href?: string,
];
const helpGroups: [string, FAQEntry[]][] = [
  [
    "Examens",
    [
      [
        "Quel examen préparer ?",
        "Les Psychométriques évaluent le raisonnement quantitatif et verbal. AMIRNET porte sur l’anglais et YAELNET sur l’hébreu. Vérifiez auprès de votre établissement les examens et les scores demandés pour votre filière.",
        "Les Psychométriques",
        "/psychometriques",
      ],
      [
        "L’anglais fait-il partie des Psychométriques ?",
        "Depuis la session de décembre 2026, l’anglais est évalué séparément. Le format et le lien vers le guide du NITE figurent sur la page AMIRNET.",
        "Découvrir AMIRNET",
        "/amirnet",
      ],
      [
        "La rédaction est-elle une matière distincte ?",
        "Aux Psychométriques, la rédaction contribue au score verbal. Dans nos exemples, nous l’isolons pour travailler la construction d’un argument.",
        "Essayer l’atelier",
        "/psychometriques#atelier",
      ],
    ],
  ],
  [
    "Méthode",
    [
      [
        "Comment savoir quoi réviser aujourd’hui ?",
        "Dans la semaine d’exemple, Léa commence par une difficulté repérée au bilan. Le lendemain, ses réponses déterminent si elle poursuit ce travail ou passe à la notion suivante.",
        "Explorer la semaine de Léa",
        "/methode#semaine",
      ],
      [
        "Puis-je voir le programme par compétence ?",
        "Oui. Dans chaque préparation, sélectionnez un chapitre ou recherchez une notion. Le nombre de questions est indiqué pour chacune des compétences.",
        "Explorer le quantitatif",
        "/psychometriques#programme",
      ],
    ],
  ],
  [
    "Diagnostic",
    [
      [
        "Les cinq questions permettent-elles d’estimer mon score ?",
        "Elles donnent un premier aperçu des exercices. Estimer votre niveau demande plusieurs observations par compétence, dans des situations différentes. Les cinq réponses ne sont pas enregistrées.",
        "Voir un exemple de bilan",
        "/methode#diagnostic",
      ],
      [
        "À quoi servent mon objectif et la date d’examen ?",
        "Dans la semaine présentée, votre objectif, votre temps disponible et la date de l’épreuve servent à ordonner les priorités. Vous pouvez en voir un exemple sur la page Notre méthode.",
        "Comprendre les priorités",
        "/methode",
      ],
      [
        "Que se passe-t-il si je répète une erreur ?",
        "Dans notre exemple, deux erreurs similaires conduisent à revoir le point précis de la leçon, à changer de représentation et à essayer une nouvelle question sans aide.",
        "Comparer deux résultats",
        "/methode#semaine",
      ],
    ],
  ],
  [
    "Corrigés",
    [
      [
        "Que faire si je ne comprends pas le corrigé ?",
        "Une deuxième explication ou un schéma peut éclairer le raisonnement. Sur l’exemple des ratios, vous pouvez aussi poser deux questions guidées avec des réponses préparées.",
        "Tester un corrigé",
        "/methode#raisonnement",
      ],
      [
        "Puis-je consulter un extrait de cours ?",
        "Oui. Dans la leçon sur les ratios, passez du total à l’écart et observez pourquoi le calcul change.",
        "Ouvrir la leçon",
        "/psychometriques#lecon",
      ],
      [
        "Les explications sont-elles en français ?",
        "Oui. Sur les pages de langues, les exercices sont présentés en anglais ou en hébreu, avec une explication des mots décisifs en français.",
        "Voir un exemple en hébreu",
        "/yaelnet#atelier",
      ],
    ],
  ],
  [
    "Tarifs",
    [
      [
        "Les cinq questions déclenchent-elles un essai ?",
        "Non. La série de découverte est gratuite et ne déclenche ni abonnement ni période d’essai.",
        "Consulter les tarifs",
        "/tarifs",
      ],
      [
        "Puis-je préparer plusieurs examens ?",
        "Vous pouvez essayer chaque série séparément. Pour une formule payante, vérifiez les examens indiqués dans son détail avant de la choisir.",
        "Voir les préparations",
        "/tarifs",
      ],
      [
        "Quelle différence entre le mensuel et la saison ?",
        "Une formule mensuelle se renouvelle chaque mois. Lorsqu’elle est proposée, la formule saisonnière se règle en une fois et couvre la période restante jusqu’au 31 juillet.",
        "Voir les formules",
        "/tarifs",
      ],
    ],
  ],
  [
    "Compte",
    [
      [
        "Faut-il créer un compte pour essayer ?",
        "Les trois séries de cinq questions se font sans compte. Un compte est nécessaire pour conserver votre diagnostic et votre progression.",
        "Parcourir les exemples",
        "/#exemple",
      ],
      [
        "Où retrouver mes réponses de découverte ?",
        "À la fin des cinq questions, un bilan temporaire présente les notions à revoir. Fermer la série efface les réponses de cet aperçu.",
      ],
      [
        "Puis-je travailler sur téléphone ?",
        "Les exercices s’adaptent aux petits écrans. Sur l’accueil, choisissez une matière dans le sélecteur ou balayez la question horizontalement.",
        "Ouvrir un exercice",
        "/#exemple",
      ],
    ],
  ],
];
export function FAQ({ pricing }: { pricing: boolean }) {
  const [term, type] = useState(""),
    [group, category] = useState(pricing ? 4 : 0),
    [opened, open] = useState(0),
    [all, full] = useState(false);
  const selected = searchKey(term),
    entries = helpGroups.flatMap(([g, list], i) =>
      list.filter(([q, a]) =>
        selected
          ? searchKey(g + " " + q + " " + a).includes(selected)
          : all || i === group,
      ),
    );
  return (
    <>
      <section className="faqHero tint">
        <div className="frame">
          <Eyebrow>Questions fréquentes</Eyebrow>
          <h1>
            Une question <em>sur la préparation ?</em>
          </h1>
          <div className="finder">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="10" cy="10" r="7" />
              <path d="m15 15 7 7" />
            </svg>
            <input
              type="search"
              value={term}
              onChange={(e) => {
                type(e.target.value);
                open(0);
              }}
              aria-label="Rechercher une réponse"
              placeholder="Examen, corrigé, essai…"
            />
          </div>
        </div>
      </section>
      <section id="offres" className="pad">
        <div className="frame faqGrid">
          <div className="faqNav" role="group" aria-label="Catégories">
            {helpGroups.map(([name, list], i) => (
              <button
                key={i}
                aria-pressed={!term && !all && i === group}
                onClick={() => {
                  category(i);
                  type("");
                  open(0);
                  full(false);
                }}
              >
                {name}
                <small>{list.length}</small>
              </button>
            ))}
            <button
              className="linebtn"
              onClick={() => {
                type("");
                full(true);
                open(-1);
              }}
            >
              Tout afficher
            </button>
          </div>
          <div className="faqContent">
            <h2 aria-live="polite">
              {selected
                ? entries.length +
                  " résultat" +
                  (entries.length === 1 ? "" : "s")
                : all
                  ? "Toutes les questions"
                  : helpGroups[group][0]}
            </h2>
            {entries.length === 0 && (
              <div className="empty">
                Essayez un autre mot ou choisissez une rubrique.{" "}
                <button className="linebtn" onClick={() => type("")}>
                  Effacer
                </button>
              </div>
            )}
            {entries.map(([q, a, link, path], i) => (
              <div className="reply" key={q}>
                <button
                  aria-controls={"response-" + i}
                  aria-expanded={i === opened}
                  onClick={() => open(i === opened ? -1 : i)}
                >
                  {q}
                  <span aria-hidden="true">{i === opened ? "−" : "+"}</span>
                </button>
                <div id={"response-" + i} hidden={i !== opened}>
                  <p>{a}</p>
                  {link && path && (
                    <Link className="linebtn" href={path}>
                      {link}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

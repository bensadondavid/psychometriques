import Link from "next/link";
import { Intro } from "@/components/marketing/sections";
import { WorkedExample } from "@/components/marketing/accueil/epreuve-type";
export const metadata = {
  title: "Guide des Psychométriques",
  description:
    "Les matières à travailler en français et un exemple de raisonnement en géométrie.",
};
export default function Guide() {
  return (
    <main>
      <Intro label="Guide de préparation" title="Les Psychométriques">
        Du calcul à la rédaction, apprenez à justifier chaque étape de votre
        raisonnement.
        <div className="actions justify-center">
          <Link href="/examens/psychometriques" className="action">
            Voir la série découverte
          </Link>
          <Link className="under" href="#question">
            Lire un corrigé
          </Link>
        </div>
      </Intro>
      <section id="programme" className="wrap split guide">
        <h2>Les matières</h2>
        <div>
          {[
            [
              "Réflexion quantitative",
              "Algèbre, géométrie, pourcentages. Avant de calculer, relevez les données utiles et cherchez la relation qui les relie à l’inconnue.",
            ],
            [
              "Réflexion verbale",
              "Vocabulaire, analogies et compréhension de textes. Appuyez-vous sur les mots de liaison pour distinguer deux propositions proches.",
            ],
            [
              "Rédaction",
              "Formulez une thèse, développez un argument et illustrez-le par un exemple. Gardez du temps pour relire votre conclusion.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
          <Link className="under" href="/account/lecons/nombres">
            Leçon sur les nombres · accès élève
          </Link>
        </div>
      </section>
      <WorkedExample />
    </main>
  );
}

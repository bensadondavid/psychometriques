import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { publicPrograms } from "@/lib/content/catalog";

const subjects = {
  psychometriques: "Raisonnement et rédaction",
  amirnet: "Anglais",
  yaelnet: "Hébreu",
} as const;

export function Programs() {
  return (
    <nav
      id="formations"
      aria-label="Choisir une préparation"
      className="programs"
    >
      <div className="wrap">
        {publicPrograms.map((program) => {
          const focus = subjects[program.slug];
          return (
            <Link href={`/examens/${program.slug}`} key={program.slug}>
              <span>
                {program.name}
                <small>{focus}</small>
              </span>
              <ArrowUpRight size={20} />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function Method() {
  return (
    <section className="wrap block-space" id="methode">
      <p className="eyebrow">Notre méthode</p>
      <h2>
        Comment travailler <em>une série ?</em>
      </h2>
      <ol className="columns">
        {[
          [
            "Se situer",
            "Commencez par une série découverte de 20 questions. Votre bilan et les explications vous aident à choisir les thèmes à revoir.",
          ],
          [
            "Comprendre",
            "En mode apprentissage, l’explication suit chaque réponse. Repérez l’étape du raisonnement qui vous a posé problème.",
          ],
          [
            "Gérer son temps",
            "En mode examen, travaillez avec le chronomètre. À la fin de la série, revenez sur vos erreurs et comparez votre méthode au corrigé.",
          ],
        ].map(([title, copy], i) => (
          <li key={title}>
            <i>0{i + 1}</i>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Intro({
  label,
  title,
  children,
}: {
  label: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="wrap opening">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <div className="intro">{children}</div>
    </section>
  );
}

export function Invitation() {
  return (
    <section className="invitation">
      <div className="wrap">
        <h2>Quel examen préparez-vous ?</h2>
        <Link className="action" href="/examens">
          Voir les préparations <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Intro, Method, Programs } from "@/components/marketing/sections";
export const metadata = {
  title: "Choisir son examen",
  description:
    "Choisissez votre préparation aux Psychométriques, à AMIRNET ou à YAELNET et consultez sa série découverte.",
};
export default function ExamsPage() {
  return (
    <main>
      <Intro
        label="Les préparations"
        title={
          <>
            Choisissez <em>votre examen.</em>
          </>
        }
      >
        Sélectionnez votre parcours pour découvrir les matières et vérifier la
        disponibilité de la série découverte.
      </Intro>
      <Programs />
      <div className="wrap actions justify-center pt-10">
        <Link className="under" href="/psychometriques">
          Guide des Psychométriques
        </Link>
        <Link className="under" href="/langues">
          Comparer AMIRNET et YAELNET
        </Link>
      </div>
      <Method />
    </main>
  );
}

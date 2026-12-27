import Link from "next/link";
import { Intro } from "@/components/marketing/sections";
export const metadata = {
  title: "Guide AMIRNET et YAELNET",
  description:
    "Comparez les préparations en anglais et en hébreu à partir de deux exemples commentés en français.",
};
export default function LanguagesPage() {
  return (
    <main>
      <Intro
        label="Guide des langues"
        title={
          <>
            AMIRNET <em>et</em> YAELNET
          </>
        }
      >
        Deux exemples pour comprendre comment le contexte et la grammaire
        orientent le choix d’un mot.
      </Intro>
      <section id="amirnet" className="wrap split guide">
        <div>
          <p className="eyebrow">Anglais</p>
          <h2>AMIRNET</h2>
          <p>
            Compléter une phrase, reconnaître une reformulation fidèle et
            retrouver une information dans un texte académique.
          </p>
          <Link className="under" href="/examens/amirnet">
            Voir la préparation AMIRNET
          </Link>
        </div>
        <figure>
          <figcaption>Exemple de phrase à compléter</figcaption>
          <blockquote lang="en">
            Despite the initial <em>skepticism</em>, the findings were
            eventually accepted by the scientific community.
          </blockquote>
          <p>
            « Despite » annonce un contraste. L’acceptation finale des résultats
            s’oppose au scepticisme initial.
          </p>
        </figure>
      </section>
      <section id="yael" className="wrap split guide">
        <div>
          <p className="eyebrow">Hébreu</p>
          <h2>YAELNET</h2>
          <p>
            Comprendre un passage, vérifier les accords et les conjugaisons,
            organiser ses idées à l’écrit.
          </p>
          <Link className="under" href="/examens/yaelnet">
            Voir la préparation YAELNET
          </Link>
        </div>
        <figure>
          <figcaption>Exemple d’accord</figcaption>
          <blockquote lang="he" dir="rtl">
            הילדות <u>משחקות</u> בגינה.
          </blockquote>
          <p>
            « Les filles jouent dans le jardin. » Le sujet{" "}
            <bdi lang="he" dir="rtl">
              הילדות
            </bdi>{" "}
            est féminin pluriel. Au présent, le verbe prend donc la forme{" "}
            <bdi lang="he" dir="rtl">
              משחקות
            </bdi>
            .
          </p>
        </figure>
      </section>
    </main>
  );
}

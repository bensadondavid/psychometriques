import { Instrument } from "./art";
import { Eyebrow } from "./shared";
export function Hero({ geo = false }) {
  return (
    <section className={geo ? "leadHero geometryHero" : "leadHero"}>
      <div className="frame splitV">
        <div>
          <Eyebrow>
            {geo
              ? "Examen psychométrique · En français"
              : "Notre méthode de travail"}
          </Eyebrow>
          <h1>
            {geo ? (
              <>
                Les Psychométriques, <em>compétence par compétence.</em>
              </>
            ) : (
              <>
                Votre préparation <em>évolue avec vous.</em>
              </>
            )}
          </h1>
          <p>
            {geo
              ? "Apprenez à reconnaître le raisonnement attendu, à choisir une méthode et à l’appliquer dans le temps imparti."
              : "Que réviser aujourd’hui ? Et demain, si une difficulté persiste ? Découvrez comment votre bilan et vos réponses peuvent guider chaque séance, selon le temps dont vous disposez."}
          </p>
          <a className="solid" href={geo ? "#atelier" : "#diagnostic"}>
            {geo ? "Essayer un exercice" : "Préparer ma semaine"}
          </a>
        </div>
        <Instrument geo={geo} />
      </div>
    </section>
  );
}

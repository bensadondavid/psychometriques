import Image from "next/image";
import Link from "next/link";
import { Illustrations, Introduction } from "./illustrations";
import { PhaseDrawing } from "./sketches";
import { Menu, FooterControls, OpenCorrection } from "./controls";
import { Walkthrough } from "./walkthrough";
import "./home.css";

function Header() {
  return (
    <header>
      <div className="mast">
        <Menu />
        <a href="#debut" aria-label="Psychométriques.fr, accueil">
          <Image
            src="/logo-psychos.png"
            className="seal"
            alt=""
            width={55}
            height={55}
            priority
          />
        </a>
        <Link href="/sign-in" className="account">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="7" r="4" />
            <path d="M3 21v-2a9 7 0 0 1 18 0v2Z" />
          </svg>
          <span className="wide">Espace personnel</span>
          <span className="small">Mon espace</span>
        </Link>
      </div>
    </header>
  );
}

function Corrections() {
  return (
    <section id="approfondir">
      <div className="frame reading">
        <div className="bookPrint" aria-hidden="true">
          <PhaseDrawing index={2} />
        </div>
        <div className="bookText">
          <p className="over">Les corrigés expliqués</p>
          <h2>
            Et si la première explication
            <br /> <em>ne suffit pas&nbsp;?</em>
          </h2>
          <p>
            Revenez sur votre choix, visualisez le raisonnement ou essayez une
            autre méthode. Un exercice vous permet ensuite de vérifier ce que
            vous avez compris.
          </p>
          <p>
            Si un doute persiste, découvrez comment le professeur IA pourrait
            vous aider. Dans cet exemple, vous choisissez parmi six questions
            précises.
          </p>
          <OpenCorrection />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="frame">
        <div className="footerGrid">
          <div className="brand">
            <div>
              <Image src="/logo-psychos.png" width={57} height={57} alt="" />
              Psychométriques.fr
            </div>
            <p>
              Préparation en français aux examens d’entrée et de langue en
              Israël.
            </p>
          </div>
          <nav aria-label="Examens">
            <h3 className="over">Examens</h3>
            <Link href="/examens/psychometriques">Psychométriques</Link>
            <Link href="/examens/amirnet">AMIRNET</Link>
            <Link href="/examens/yaelnet">YAELNET</Link>
          </nav>
          <nav aria-label="Découvrir">
            <h3 className="over">Découvrir</h3>
            <a href="#exemple">Questions types</a>
            <a href="#suivi">Suivi quotidien</a>
            <a href="#methode">Notre méthode</a>
            <a href="#approfondir">Les corrigés</a>
          </nav>
          <nav aria-label="Informations pratiques">
            <h3 className="over">Accès</h3>
            <Link href="/sign-in">Espace personnel</Link>
            <Link href="/tarifs">Tarifs et essai</Link>
            <Link href="/faq">Questions fréquentes</Link>
          </nav>
        </div>
        <div className="colophon">
          <span>© 2026 Psychométriques.fr</span>
          <FooterControls />
          <a href="#debut">Haut de page</a>
        </div>
      </div>
    </footer>
  );
}

export function Accueil() {
  return (
    <div className="exam-home" id="debut">
      <Illustrations />
      <Header />
      <main>
        <Introduction />
        <Walkthrough>
          <Corrections />
        </Walkthrough>
      </main>
      <Footer />
    </div>
  );
}

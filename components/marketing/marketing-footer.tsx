import Image from "next/image";
import Link from "next/link";
import { FooterControls, OpenCorrection } from "./accueil/controls";

export function MarketingFooter() {
  return (
    <footer>
      <div className="frame">
        <div className="footerGrid">
          <div className="brand">
            <div>
              <Image src="/logo-psychos.png" width={57} height={57} alt="" />
              Psychométriques.fr
            </div>
            <p>La réussite ne s’improvise pas.</p>
          </div>
          <nav aria-label="Examens">
            <h3 className="over">Examens</h3>
            <Link href="/psychometriques">Psychométriques</Link>
            <Link href="/amirnet">AMIRNET</Link>
            <Link href="/yaelnet">YAELNET</Link>
          </nav>
          <nav aria-label="Découvrir">
            <h3 className="over">Découvrir</h3>
            <Link href="/#organiser">Organiser ses révisions</Link>
            <Link href="/methode">Notre méthode</Link>
            <Link href="/#exemple">Questions types</Link>
            <OpenCorrection />
          </nav>
          <nav aria-label="Informations pratiques">
            <h3 className="over">Accès</h3>
            <Link href="/sign-in">Espace personnel</Link>
            <Link href="/sign-up">Créer un compte</Link>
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

"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { Dialog } from "./dialog";
const GuidedExample = dynamic(() => import("./guided-example"), {
  loading: () => <p role="status">Chargement du corrigé…</p>,
});

export function Menu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <button
        id="openMenu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className="bars" />
        Menu
      </button>
      {open && (
        <Dialog id="menu" title="Menu" onDismiss={close}>
          <nav
            onClick={(e) => {
              if ((e.target as Element).closest("a")) close();
            }}
          >
            <a href="#debut">Accueil</a>
            <a href="#exemple">Essayer une question</a>
            <a href="#suivi">Le suivi quotidien</a>
            <a href="#methode">La méthode</a>
            <a href="#approfondir">Les corrigés expliqués</a>
            <a href="#preparations">Les cinq questions</a>
            <Link href="/examens">Les examens</Link>
            <Link href="/psychometriques">Psychométriques</Link>
            <Link href="/langues">AMIRNET &amp; YAELNET</Link>
            <Link href="/tarifs">Tarifs et essai</Link>
            <Link href="/faq">Questions fréquentes</Link>
            <Link href="/sign-in">Espace personnel</Link>
          </nav>
        </Dialog>
      )}
    </>
  );
}

export function OpenCorrection() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        id="deep"
        className="linebtn"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        Explorer un corrigé
      </button>
      {open && (
        <Dialog
          id="sample"
          title="Exemple de corrigé · Pourcentages"
          onDismiss={() => setOpen(false)}
        >
          <GuidedExample />
        </Dialog>
      )}
    </>
  );
}

export function FooterControls() {
  const [info, setInfo] = useState<"legal" | "privacy" | null>(null);
  return (
    <div>
      <button onClick={() => setInfo("legal")}>À propos</button>
      <button onClick={() => setInfo("privacy")}>Confidentialité</button>
      <button
        onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
      >
        Cookies
      </button>
      {info && (
        <Dialog
          id="detail"
          title={info === "legal" ? "À propos" : "Confidentialité"}
          onDismiss={() => setInfo(null)}
        >
          <p>
            {info === "legal"
              ? "Psychométriques.fr est une plateforme indépendante de préparation en français aux Psychométriques, à AMIRNET et à YAELNET. Les exemples de cette page illustrent notre méthode et ne constituent pas une évaluation officielle."
              : "Vos réponses aux exercices de démonstration restent dans la page. Elles ne sont pas ajoutées à votre dossier. Le bouton Cookies vous permet de modifier vos préférences de mesure d’audience."}
          </p>
        </Dialog>
      )}
    </div>
  );
}

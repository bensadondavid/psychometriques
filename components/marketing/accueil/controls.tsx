"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Dialog } from "./dialog";
const GuidedExample = dynamic(() => import("./guided-example"), {
  loading: () => <p role="status">Chargement du corrigé…</p>,
});

export function OpenCorrection({
  placement = "footer",
}: {
  placement?: "method" | "footer";
}) {
  const inMethod = placement === "method";
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        id={inMethod ? "guided-method" : "approfondir"}
        className={inMethod ? "linebtn" : undefined}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {inMethod ? "Voir un corrigé guidé" : "Corrigé guidé"}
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

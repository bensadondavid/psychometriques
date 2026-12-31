"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { exams, type Exam } from "./examples";
import { Dialog } from "./dialog";

const Questions = dynamic(() => import("./trial-questions"), {
  loading: () => <p role="status">Chargement des questions…</p>,
});

export function Discovery({ exam }: { exam: Exam }) {
  const [open, setOpen] = useState(false);
  const dismiss = () => setOpen(false);
  return (
    <div id="preparations">
      <div>
        <h3>Continuer avec cinq questions</h3>
        <p>Sans inscription. Vos réponses ne sont pas enregistrées.</p>
      </div>
      <button
        className="solid"
        id="start"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        Essayer la série {exams[exam]}
      </button>
      {open && (
        <Dialog
          id="trial"
          title={exams[exam] + " · Découverte"}
          onDismiss={dismiss}
        >
          <Questions exam={exam} dismiss={dismiss} />
        </Dialog>
      )}
    </div>
  );
}

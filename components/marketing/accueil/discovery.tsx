"use client";

import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { useState } from "react";
import { exams, type Exam } from "./examples";
import { Dialog } from "./dialog";

const Questions = dynamic(() => import("./trial-questions"), {
  loading: () => <p role="status">Chargement des questions…</p>,
});

export function Discovery({ exam }: { exam: Exam }) {
  return (
    <div id="preparations">
      <div>
        <h3>Continuer avec cinq questions</h3>
        <p>Sans inscription. Vos réponses ne sont pas enregistrées.</p>
      </div>
      <DiscoveryButton exam={exam} id="start">
        Essayer la série {exams[exam]}
      </DiscoveryButton>
    </div>
  );
}
export function DiscoveryButton({
  exam,
  id,
  children = "Essayer cinq questions",
}: {
  exam: Exam;
  id?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const dismiss = () => setOpen(false);
  return (
    <>
      <button
        className="solid"
        id={id}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {children}
      </button>
      {open &&
        createPortal(
          <Dialog
            id="trial"
            title={exams[exam] + " · Découverte"}
            onDismiss={dismiss}
          >
            <Questions exam={exam} dismiss={dismiss} />
          </Dialog>,
          document.getElementById("debut") ?? document.body,
        )}
    </>
  );
}

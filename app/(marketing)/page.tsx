import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Programs, Method, Invitation } from "@/components/marketing/sections";
import { WorkedExample } from "@/components/marketing/accueil/epreuve-type";
import { Questions } from "@/components/marketing/questions";

export const metadata: Metadata = {
  title: "Psychométriques, AMIRNET et YAELNET en français",
  description:
    "Préparez vos examens universitaires en Israël. Découvrez les trois parcours, un exemple corrigé et la méthode de travail en français.",
};
export default function Home() {
  return (
    <main>
      <section className="wrap cover">
        <div>
          <p className="eyebrow">Préparation universitaire</p>
          <h1>
            Préparer ses études
            <br />
            <em>en Israël.</em>
          </h1>
          <p className="intro">
            Psychométriques, AMIRNET et YAELNET. Travaillez chaque épreuve à
            votre rythme, avec des exercices et des corrigés en français.
          </p>
          <div className="actions">
            <Link className="action" href="#formations">
              Choisir mon examen <ArrowRight size={18} />
            </Link>
            <Link className="under" href="#methode">
              Notre méthode <ArrowDown size={15} />
            </Link>
          </div>
        </div>
        <Image
          alt=""
          src="/campus.png"
          width={1402}
          height={1122}
          sizes="(max-width: 800px) 90vw, (max-width: 1300px) 48vw, 600px"
          preload
        />
      </section>
      <Programs />
      <Method />
      <WorkedExample />
      <section className="wrap block-space split">
        <div>
          <p className="eyebrow">Questions fréquentes</p>
          <h2>Avant de commencer</h2>
          <Link className="under" href="/faq">
            Toute la FAQ <ArrowRight size={16} />
          </Link>
        </div>
        <Questions />
      </section>
      <Invitation />
    </main>
  );
}

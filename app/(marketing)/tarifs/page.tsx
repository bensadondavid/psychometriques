import Link from "next/link";
import { getPublishedOfferCards } from "@/lib/billing/published-offers";
import { Pricing } from "@/components/marketing/vitrine/pricing";
import { Sample } from "@/components/marketing/vitrine/sample";
import { Eyebrow } from "@/components/marketing/vitrine/shared";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Tarifs et essai | Psychométriques.fr",
  description:
    "Découvrez les séries gratuites et consultez les formules disponibles pour chaque examen.",
};

export const dynamic = "force-dynamic";
export default async function PricingPage() {
  const cards = await getPublishedOfferCards();
  // Only expose public amounts, labels and navigation keys to the browser.
  const offers = cards.map(({ monthly, season }) => ({
    title: monthly.title,
    programs: monthly.programSlugs,
    monthly: { key: monthly.key, eur: monthly.eur, ils: monthly.ils },
    season,
  }));
  return (
    <main className="vitrine">
      <section className="priceHero">
        <div className="frame">
          <Eyebrow>Tarifs et essai</Eyebrow>
          <h1>
            Que souhaitez-vous <em>préparer ?</em>
          </h1>
          <p>
            Découvrez les premières questions gratuitement, avec leurs
            explications en français.
          </p>
        </div>
      </section>
      <section className="priceStage">
        <div className="frame">
          <Pricing offers={offers} />
        </div>
      </section>
      <section className="tint pad">
        <div className="frame spread">
          <div>
            <Eyebrow>Les accès en détail</Eyebrow>
            <h2>Avant de vous engager.</h2>
            <p>
              Les cinq questions vous donnent un aperçu de la méthode. Elles ne
              déclenchent ni période d’essai ni abonnement.
            </p>
            <Link href="/faq?rubrique=tarifs#offres" className="linebtn">
              Questions sur les formules
            </Link>
          </div>
          <div className="compare">
            <div>
              <b>Contenu</b>
              <b>Découverte</b>
              <b>Programme</b>
            </div>
            {[
              "5 questions corrigées",
              "Exercices par thème",
              "Suivi des réponses",
              "Séries chronométrées",
            ].map((t, i) => (
              <div key={t}>
                <span>{t}</span>
                <b>{i ? "—" : "Oui"}</b>
                <b>Oui</b>
              </div>
            ))}
          </div>
        </div>
      </section>
      {offers.length > 0 && <Sample title="Essayer avant de choisir" choose />}
    </main>
  );
}

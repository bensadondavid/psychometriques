"use client";
import { useState } from "react";
import Link from "next/link";
import { getAuthUrl } from "@/lib/offers/selection";
import { Pills, Eyebrow, examNames, examSlugs, sampleKeys } from "./shared";
import { DiscoveryButton } from "../accueil/discovery";
type Period = { key: string; eur: number; ils: number };
type Offer = {
  monthly: Period;
  season: (Period & { label: string }) | null;
  title: string;
  programs: string[];
};
const descriptions = [
  "Quantitatif et verbal",
  "Anglais académique",
  "Hébreu académique",
];
function FreeDiscovery() {
  const [exam, pick] = useState(0);
  return (
    <>
      <p className="simLabel">
        Les tarifs des programmes seront affichés dès leur publication.
      </p>
      <div className="offers">
        <div role="group" aria-label="Choisir une série gratuite">
          {examNames.map((name, i) => (
            <button
              key={name}
              aria-pressed={i === exam}
              onClick={() => pick(i)}
            >
              <i />
              <div>
                <b>{name}</b>
                <span>{descriptions[i]}</span>
              </div>
              <strong>Gratuit</strong>
            </button>
          ))}
        </div>
        <div className="chosen wine" aria-live="polite">
          <Eyebrow>La série découverte</Eyebrow>
          <h2>{examNames[exam]}</h2>
          <p>
            Cinq questions avec leurs corrigés et un bilan des notions à revoir.
          </p>
          <hr />
          <p className="mt">Sans carte ni inscription</p>
          <p>
            Vous pouvez essayer chaque examen. Fermer la série efface vos
            réponses.
          </p>
          <DiscoveryButton exam={sampleKeys[exam]} />
        </div>
      </div>
    </>
  );
}
export function Pricing({ offers }: { offers: Offer[] }) {
  const [currency, choose] = useState(0),
    [selected, select] = useState(0),
    [period, change] = useState(0);
  if (!offers.length) return <FreeDiscovery />;
  const available = period === 1 ? offers.filter((o) => o.season) : offers;
  const current = available[selected] ?? available[0],
    season = period === 1 ? current.season : null;
  const price = season ?? current.monthly;
  const format = (p: Period) =>
    new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: currency ? "ILS" : "EUR",
    }).format((currency ? p.ils : p.eur) / 100);
  return (
    <>
      <div className="priceControls">
        {offers.some((o) => o.season) ? (
          <Pills
            items={["Au mois", "Jusqu’au 31 juillet"]}
            value={period}
            onChange={(i) => {
              change(i);
              select(0);
            }}
            label="Durée"
          />
        ) : (
          <Eyebrow>Au mois</Eyebrow>
        )}
        <Pills
          items={["€", "₪"]}
          value={currency}
          onChange={choose}
          label="Devise"
        />
      </div>
      <p className="simLabel">
        {season
          ? "Montant pour la période restante, recalculé avant paiement."
          : "Montants mensuels par formule."}
      </p>
      <div className="offers">
        <div role="group" aria-label="Formules">
          {available.map((o, i) => (
            <button
              key={o.monthly.key}
              aria-pressed={i === selected}
              onClick={() => select(i)}
            >
              <i />
              <div>
                <b>{o.title}</b>
                <span>
                  {o.programs
                    .map(
                      (s) =>
                        examNames[examSlugs.findIndex((slug) => slug === s)],
                    )
                    .join(" · ")}
                </span>
              </div>
              <strong>
                {format(period === 1 && o.season ? o.season : o.monthly)}
              </strong>
            </button>
          ))}
        </div>
        <div className="chosen wine" aria-live="polite">
          <Eyebrow>Votre formule</Eyebrow>
          <h2>{current.title}</h2>
          <p className="bigMoney">
            {format(price)} <span>{season ? "en une fois" : "par mois"}</span>
          </p>
          <p>
            {season
              ? "Accès jusqu’au 31 juillet " + season.label.slice(-4) + "."
              : "Renouvellement mensuel."}
          </p>
          <hr />
          <p>
            Consultez vos conditions d’accès dans votre espace personnel. Vous
            pouvez aussi essayer cinq questions gratuitement.
          </p>
          <Link className="solid" href={getAuthUrl("/sign-up", price.key)}>
            Choisir cette formule
          </Link>
        </div>
      </div>
    </>
  );
}

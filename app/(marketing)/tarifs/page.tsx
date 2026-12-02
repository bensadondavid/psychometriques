// Page publique : présente seulement les tarifs effectivement publiés,
// avec les montants des prix courants et jamais ceux d'un brouillon.
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { publicPrograms } from "@/lib/content/catalog";
import { prisma } from "@/lib/database/prisma";
import { isStripeCheckoutReady } from "@/lib/billing/stripe-catalog";
import { getAuthUrl, parseSelectableOffer } from "@/lib/offers/selection";

export const metadata: Metadata = {
  title: "Tarifs | Psychometriques.fr",
  description:
    "Découvrez les préparations Psychométriques, AMIRNET et YAELNET et leurs offres disponibles.",
};

export default async function TarifsPage() {
  // Les brouillons restent privés ; aucun prix n'est promis tant que Checkout est fermé.
  const offers = isStripeCheckoutReady()
    ? await prisma.billingOffer.findMany({
        where: {
          published: true,
          currentEurPrice: { not: null },
          currentIlsPrice: { not: null },
        },
        select: {
          key: true,
          title: true,
          currentEurPrice: true,
          currentIlsPrice: true,
          interval: true,
        },
        take: 20,
      })
    : [];

  // Les montants du brouillon peuvent avoir changé sans publication : lire
  // BillingPrice évite d'afficher un tarif qui n'est pas encore vendu.
  const prices = offers.length
    ? await prisma.billingPrice.findMany({
        where: {
          stripePriceId: {
            in: offers.flatMap((offer) =>
              [offer.currentEurPrice, offer.currentIlsPrice].filter(
                (id): id is string => !!id,
              ),
            ),
          },
        },
        select: { stripePriceId: true, amountMinor: true },
        take: 40,
      })
    : [];
  const priceById = new Map(
    prices.map((price) => [price.stripePriceId, price.amountMinor]),
  );
  const visible = offers.flatMap((offer) => {
    const eur = priceById.get(offer.currentEurPrice ?? "");
    const ils = priceById.get(offer.currentIlsPrice ?? "");
    return parseSelectableOffer(offer.key) && eur && ils
      ? [{ ...offer, eur, ils }]
      : [];
  });
  const period = (interval: string) => (interval === "year" ? "an" : "mois");
  return (
    <main className="bg-[#fef9f0] text-[#2a211d]">
      <section className="border-b border-[#e7e2d9] px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl lg:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#9b7a48]">
            Tarifs
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-tight text-[#45121d]">
            {visible.length
              ? "Choisissez votre préparation."
              : "Les offres sont en cours de définition."}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#524344]">
            {visible.length
              ? "Choisissez votre formule et votre devise. Le montant final est confirmé sur Stripe Checkout."
              : "Les prix et les limites gratuites ne sont pas encore fixés. Stripe Checkout est retenu, mais aucun paiement n'est proposé pour le moment."}
          </p>
        </div>
      </section>

      {visible.length > 0 && (
        <section className="mx-auto grid max-w-7xl gap-4 px-6 py-12 md:grid-cols-3 lg:px-12">
          {visible.map((offer) => (
            <article
              key={offer.key}
              className="border border-[#d8cbbc] bg-white p-6"
            >
              <h2 className="font-serif text-2xl text-[#45121d]">
                {offer.title}
              </h2>
              <p className="mt-4 text-sm text-[#524344]">
                {new Intl.NumberFormat("fr-FR", {
                  style: "currency",
                  currency: "EUR",
                }).format(offer.eur / 100)}{" "}
                / {period(offer.interval)}
              </p>
              <p className="mt-1 text-sm text-[#524344]">
                {new Intl.NumberFormat("fr-FR", {
                  style: "currency",
                  currency: "ILS",
                }).format(offer.ils / 100)}{" "}
                / {period(offer.interval)}
              </p>
              <Link
                href={getAuthUrl("/sign-up", offer.key)}
                className="mt-5 inline-block bg-[#45121d] px-4 py-2 text-sm text-white"
              >
                Choisir cette offre
              </Link>
            </article>
          ))}
        </section>
      )}

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b7a48]">
            Les préparations
          </p>
          <h2 className="mt-4 font-serif text-3xl text-[#45121d] sm:text-4xl">
            Choisir d&apos;abord son examen
          </h2>
          <p className="mt-4 leading-7 text-[#524344]">
            Les trois parcours sont présentés séparément. Vous pouvez consulter
            leur objectif et leur méthode pendant que les séries de découverte
            sont préparées.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {publicPrograms.map((program) => (
            <article
              className="flex flex-col border border-[#d8cbbc] bg-white p-6"
              key={program.slug}
            >
              <h3 className="font-serif text-2xl text-[#45121d]">
                {program.name}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-[#524344]">
                {program.description}
              </p>
              <Link
                href={`/examens/${program.slug}`}
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#45121d] hover:underline"
              >
                Découvrir le parcours{" "}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

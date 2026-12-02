// Catalogue de prix réservé aux administrateurs ; les brouillons ne sont jamais affichés aux élèves.
import type { Metadata } from "next";
import { updateBillingOffer } from "./actions";
import { prisma } from "@/lib/database/prisma";
import { selectableOffers } from "@/lib/offers/selection";

export const metadata: Metadata = { title: "Tarifs | Administration" };
const programs = [
  { slug: "psychometriques", label: "Psychométriques" },
  { slug: "amirnet", label: "AMIRNET" },
  { slug: "yaelnet", label: "YAELNET" },
];
const messages: Record<string, string> = {
  enregistre: "Brouillon enregistré.",
  publie: "Tarif publié sur Stripe.",
  desactive: "Offre retirée des nouveaux achats.",
  invalide: "Vérifiez le titre, les programmes, les devises et les montants.",
  configuration:
    "Enregistrez le brouillon et configurez la clé Stripe avant publication.",
  erreur:
    "La modification a échoué. L'erreur a été signalée ; vérifiez Stripe avant de réessayer.",
};

export default async function AdminTarifsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  // Le nombre d'offres possibles est borné par selectableOffers ; on ne charge
  // ni clients, ni paiements, ni historique de prix pour dessiner ce formulaire.
  const [offers, params] = await Promise.all([
    prisma.billingOffer.findMany({ take: 20 }),
    searchParams,
  ]);
  const offerByKey = new Map(offers.map((offer) => [offer.key, offer]));
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        Administration
      </p>
      <h1 className="mt-2 font-serif text-4xl text-primary">Tarifs</h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
        Enregistrez un brouillon, puis publiez ses deux prix fixes sur Stripe.
        Une modification de prix ne change pas le montant des abonnements
        existants. La mise en vente reste aussi soumise à l’activation technique
        de Checkout.
      </p>
      {params.status && messages[params.status] && (
        <p
          role="status"
          className="mt-5 border border-border bg-card p-3 text-sm"
        >
          {messages[params.status]}
        </p>
      )}
      <div className="mt-8 grid gap-6">
        {Object.entries(selectableOffers).map(([key, definition]) => {
          const offer = offerByKey.get(key);
          // Ces champs sont figés dès qu'un produit Stripe existe, y compris
          // après retrait de l'offre de la vente.
          const locked = !!offer?.stripeProductId;
          return (
            <section
              key={key}
              className="border border-border bg-card p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-serif text-2xl text-primary">
                  {definition.title}
                </h2>
                <span className="text-xs text-muted-foreground">
                  {offer?.published ? "Publié" : "Brouillon / indisponible"}
                </span>
              </div>
              <form
                action={updateBillingOffer}
                className="mt-5 grid gap-4 sm:grid-cols-2"
              >
                <input type="hidden" name="key" value={key} />

                {/* Identité de l'offre : figée après le premier produit Stripe. */}
                <label className="grid gap-1 text-sm">
                  Nom affiché
                  <input
                    name="title"
                    defaultValue={offer?.title ?? definition.title}
                    maxLength={80}
                    required
                    disabled={locked}
                    className="h-10 border border-border bg-background px-3"
                  />
                  {/* Les champs désactivés ne sont pas soumis par le navigateur. */}
                  {locked && (
                    <input type="hidden" name="title" value={offer?.title} />
                  )}
                </label>

                <label className="grid gap-1 text-sm">
                  Périodicité
                  <select
                    name="interval"
                    defaultValue={offer?.interval ?? "month"}
                    disabled={locked}
                    className="h-10 border border-border bg-background px-3"
                  >
                    <option value="month">Mensuel</option>
                    <option value="year">Annuel</option>
                  </select>
                  {locked && (
                    <input
                      type="hidden"
                      name="interval"
                      value={offer?.interval}
                    />
                  )}
                </label>

                {/* Ces montants restent des brouillons jusqu'à « Publier ». */}
                <label className="grid gap-1 text-sm">
                  Prix EUR (€)
                  <input
                    name="eur"
                    inputMode="decimal"
                    required
                    defaultValue={
                      offer?.eurAmountMinor
                        ? (offer.eurAmountMinor / 100).toFixed(2)
                        : ""
                    }
                    placeholder="Ex. 25,00"
                    className="h-10 border border-border bg-background px-3"
                  />
                </label>
                <label className="grid gap-1 text-sm">
                  Prix ILS (₪)
                  <input
                    name="ils"
                    inputMode="decimal"
                    required
                    defaultValue={
                      offer?.ilsAmountMinor
                        ? (offer.ilsAmountMinor / 100).toFixed(2)
                        : ""
                    }
                    placeholder="Ex. 95,00"
                    className="h-10 border border-border bg-background px-3"
                  />
                </label>

                {/* Les droits vendus ne peuvent pas changer pour un ancien prix. */}
                <fieldset className="sm:col-span-2">
                  <legend className="text-sm">Programmes accessibles</legend>
                  <div className="mt-2 flex flex-wrap gap-5">
                    {programs.map((program) => (
                      <label
                        key={program.slug}
                        className="flex items-center gap-2 text-sm"
                      >
                        <input
                          type="checkbox"
                          name="programs"
                          value={program.slug}
                          defaultChecked={offer?.programSlugs.includes(
                            program.slug,
                          )}
                          disabled={locked}
                        />
                        {program.label}
                      </label>
                    ))}
                  </div>
                  {locked &&
                    offer?.programSlugs.map((slug) => (
                      <input
                        key={slug}
                        type="hidden"
                        name="programs"
                        value={slug}
                      />
                    ))}
                </fieldset>
                <p className="text-xs text-muted-foreground sm:col-span-2">
                  {locked
                    ? "Nom, programmes et périodicité figés après première publication. Les nouveaux montants ne s'appliquent qu'après publication."
                    : "Cette offre n'est pas encore publiée. Nom, programmes et périodicité seront figés après publication."}
                </p>

                {/* Enregistrer, publier et retirer sont trois opérations distinctes. */}
                <div className="flex flex-wrap gap-2 sm:col-span-2">
                  <button
                    name="operation"
                    value="save"
                    className="border border-primary px-4 py-2 text-sm text-primary"
                  >
                    Enregistrer le brouillon
                  </button>
                  <button
                    name="operation"
                    value="publish"
                    formNoValidate
                    disabled={!offer || !process.env.STRIPE_SECRET_KEY}
                    className="bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-40"
                  >
                    Publier sur Stripe
                  </button>
                  {offer?.published && (
                    <button
                      name="operation"
                      value="disable"
                      formNoValidate
                      className="border border-border px-4 py-2 text-sm"
                    >
                      Retirer de la vente
                    </button>
                  )}
                </div>
              </form>
              {offer?.currentEurPrice && (
                <p className="mt-3 text-xs text-muted-foreground">
                  Prix Stripe courants : {offer.currentEurPrice} ·{" "}
                  {offer.currentIlsPrice}
                </p>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}

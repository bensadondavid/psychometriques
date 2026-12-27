import { OfferCard } from "@/components/billing/offer-card";
import { getPublishedOfferCards } from "@/lib/billing/published-offers";
import { Intro, Programs } from "@/components/marketing/sections";
import { Questions, groups } from "@/components/marketing/questions";
export const metadata = {
  title: "Tarifs et accès",
  description:
    "Consultez les offres de préparation disponibles et les conditions de l’essai de 72 heures.",
};
export const dynamic = "force-dynamic";
export default async function TarifsPage() {
  const cards = await getPublishedOfferCards();
  return (
    <main>
      <Intro
        label="Tarifs"
        title={
          <>
            Les formules <em>de préparation</em>
          </>
        }
      >
        {cards.length
          ? "Choisissez votre durée d’accès. Si vous êtes éligible, vous pouvez activer un essai de 72 heures sans carte bancaire après vérification de votre adresse e-mail."
          : "Aucune offre n’est disponible pour le moment. Vous pouvez consulter les préparations et leurs séries découverte."}
      </Intro>
      {cards.length > 0 && (
        <section className="wrap grid gap-5 md:grid-cols-2 xl:grid-cols-3 pb-14 offers">
          {cards.map((card) => (
            <OfferCard
              key={card.key}
              monthly={card.monthly}
              season={card.season}
            />
          ))}
        </section>
      )}
      <Programs />
      <section className="wrap block-space split">
        <h2>Les conditions d’accès</h2>
        <Questions
          items={groups.find((group) => group.id === "compte-paiement")?.items}
        />
      </section>
    </main>
  );
}

export const groups = [
  {
    id: "preparations",
    title: "Les préparations",
    items: [
      {
        q: "Quel examen choisir ?",
        a: "Les Psychométriques portent sur le raisonnement et la rédaction. Pour les langues, choisissez AMIRNET en anglais ou YAELNET en hébreu. Vérifiez les exigences de votre cursus auprès de votre université.",
      },
      {
        q: "Puis-je préparer plusieurs examens ?",
        a: "Oui, un même compte conserve une découverte par examen. L’accès aux leçons et aux entraînements dépend de la préparation choisie.",
      },
    ],
  },
  {
    id: "methode",
    title: "La méthode",
    items: [
      {
        q: "Comment se passe la découverte ?",
        a: "Depuis la page de votre examen, ouvrez la série découverte lorsqu’elle est disponible. Connectez-vous pour répondre aux 20 questions. Vous voyez ensuite votre résultat et les explications avant de choisir une formule.",
      },
      {
        q: "Quand puis-je lire les corrections ?",
        a: "En mode apprentissage, vous consultez l’explication après chaque réponse. En mode examen, le corrigé est accessible à la fin de la série chronométrée.",
      },
    ],
  },
  {
    id: "hebreu",
    title: "Les langues",
    items: [
      {
        q: "Dans quelle langue vais-je travailler ?",
        a: "Les consignes de navigation et les explications sont en français. Vous travaillez sur des textes en anglais pour AMIRNET et en hébreu pour YAELNET.",
      },
      {
        q: "Comment lire les passages en hébreu ?",
        a: "Les passages en hébreu se lisent de droite à gauche. Les menus et les explications en français gardent leur sens de lecture habituel.",
      },
    ],
  },
  {
    id: "compte-paiement",
    title: "Compte et tarifs",
    items: [
      {
        q: "Comment profiter des 72 heures d’essai ?",
        a: "Vérifiez votre adresse e-mail puis consultez les formules dans votre espace personnel. Si vous êtes éligible, activez votre essai sans carte bancaire. L’inscription seule ne déclenche pas l’essai.",
      },
      {
        q: "Comment accéder aux leçons ?",
        a: "Connectez-vous avec le compte qui dispose d’un essai ou d’un abonnement actif pour la préparation concernée. Vous retrouverez les leçons dans votre espace personnel.",
      },
    ],
  },
];
export function Questions({
  items = groups.map((group) => group.items[0]),
}: {
  items?: { q: string; a: string }[];
}) {
  return (
    <div className="questions">
      {items.map(({ q, a }) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

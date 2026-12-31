// Both outcomes are illustrations. Changing the selection never updates a student record.
export const studyPlans = [
  {
    label: "Deux réussites",
    title: "Passer aux probabilités",
    why: "Léa choisit la bonne base les deux fois. La séance prévue est maintenue. Vendredi, elle reverra les pourcentages.",
    slots: [
      [10, "Vérifier les acquis de la semaine"],
      [35, "Étudier des cas simples de probabilité"],
      [15, "S’entraîner en temps limité"],
    ],
  },
  {
    label: "Même erreur",
    title: "Revoir les pourcentages",
    why: "Léa utilise encore la valeur finale. Nous reportons les probabilités pour reprendre ce calcul avec un schéma.",
    slots: [
      [15, "Repérer la valeur de départ"],
      [25, "Comparer une hausse et une baisse"],
      [20, "Résoudre deux exercices sans aide"],
    ],
  },
] as const;

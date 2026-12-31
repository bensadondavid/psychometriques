// These one-hour examples are local to the homepage and never update student records.
export const studyPlans = [
  {
    label: "Deux réussites",
    title: "Passer aux probabilités",
    why: "Vous avez retrouvé les deux prix de départ sans aide. Les remises reviendront vendredi, pour vérifier que la méthode tient.",
    slots: [
      [10, "Vérification des acquis"],
      [35, "Probabilités sur des cas simples"],
      [15, "Exercices chronométrés"],
    ],
  },
  {
    label: "Même erreur",
    title: "Revoir les remises",
    why: "Vous ajoutez encore 10 % au prix réduit. Essayons autrement, en appliquant la remise à chaque prix de départ proposé.",
    slots: [
      [15, "La remise en un schéma"],
      [25, "Tester les prix proposés"],
      [20, "Deux nouveaux cas sans aide"],
    ],
  },
] as const;

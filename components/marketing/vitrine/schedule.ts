type Day = [
  day: string,
  title: string,
  reason: string,
  tasks: [string, string, string],
  minutes: [number, number, number],
];
const routines: Day[] = [
  [
    "Lundi",
    "Repérer la confusion",
    "Sur 30 billes, Léa en compte 20 rouges. Elle a pris les deux tiers du total.",
    ["Lire le rapport", "Étudier le schéma", "Partager deux autres totaux"],
    [15, 20, 25],
  ],
  [
    "Mardi",
    "Réessayer sans indice",
    "Deux nouveaux énoncés permettent de voir si Léa sait maintenant reconnaître le total.",
    [
      "Rappel sur les fractions",
      "Deux calculs de ratios",
      "Revenir aux prix réduits",
    ],
    [10, 20, 30],
  ],
  [
    "Mercredi",
    "Représenter les parts",
    "L’erreur se répète. Avant de calculer, Léa dessine chaque part et entoure le total.",
    ["Distinguer total et écart", "Résoudre avec un schéma", "Réessayer seule"],
    [15, 25, 20],
  ],
  [
    "Jeudi",
    "Changer de contexte",
    "Après les billes, Léa partage un budget. La méthode reste la même malgré le changement de vocabulaire.",
    [
      "Partager un budget",
      "Reprendre les pourcentages",
      "Corriger ses réponses",
    ],
    [15, 30, 15],
  ],
  [
    "Vendredi",
    "Vérifier les acquis",
    "Léa retrouve les ratios sans schéma. Une bonne réponse sur un énoncé différent permettra de confirmer ses progrès.",
    [
      "Résoudre un problème inédit",
      "Raisonner sur les remises",
      "Lire un texte argumentatif",
    ],
    [10, 25, 25],
  ],
  [
    "Samedi",
    "Gérer le temps",
    "Léa doit choisir une méthode sans connaître le thème à l’avance. Elle repère les étapes qui la ralentissent.",
    ["Calcul mental", "Série mixte chronométrée", "Relecture des hésitations"],
    [10, 30, 20],
  ],
  [
    "Dimanche",
    "Préparer la semaine suivante",
    "Le bilan tient compte des réponses de la semaine et du temps disponible avant l’examen.",
    ["Test de rappel", "Analyse des erreurs", "Entraînement verbal"],
    [15, 15, 30],
  ],
];
export function weekPlan(bothCorrect: boolean) {
  const plan = [...routines];
  if (bothCorrect) {
    plan[2] = [
      "Mercredi",
      "Retrouver un prix initial",
      "Léa a réussi les deux partages. Le temps libéré revient à son autre difficulté, les prix avant remise.",
      [
        "Rappel des pourcentages",
        "Calculer le prix de départ",
        "Vérification sans indice",
      ],
      [10, 35, 15],
    ];
    plan[3] = [
      "Jeudi",
      "Combiner les remises",
      "Léa revient sur les prix initiaux avant d’aborder les remises qui se suivent.",
      [
        "Test sur les prix initiaux",
        "Deux remises successives",
        "Raisonnement verbal",
      ],
      [10, 30, 20],
    ];
    plan[4] = [
      "Vendredi",
      "Confirmer les progrès",
      "Trois jours après ses deux réussites, Léa vérifie que le partage en parts reste acquis.",
      ["Rappel sur les ratios", "Série mixte", "Lecture chronométrée"],
      [10, 30, 20],
    ];
  }
  return plan;
}

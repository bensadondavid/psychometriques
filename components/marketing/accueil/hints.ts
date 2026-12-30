export const explanations = [
  [
    "Pourquoi pas 48,60 € ?",
    "Retirer 10 % de 54 € donne bien 48,60 €. Ce calcul applique une deuxième remise.",
    "Ici, on cherche le prix avant la baisse. Il doit donc dépasser 54 €.",
    "Pourquoi faut-il remonter au prix initial ?",
    "Vous connaissez le point d’arrivée, 54 €. Le calcul 54 × 0,90 ferait encore descendre ce montant. Pour remonter au prix précédent, il faut inverser l’opération. Vous cherchez le prix qui donnera 54 € une fois diminué de 10 %.",
  ],
  [
    "Pourquoi pas 59,40 € ?",
    "Ajouter 10 % à 54 € donne bien 59,40 €. Mais ces 10 % valent 5,40 € car ils s’appliquent au prix réduit.",
    "La remise de départ portait sur 60 €. Pour retrouver ce prix, il faut donc rétablir 6 €.",
    "Pourquoi ajouter 10 % ne suffit-il pas ?",
    "Les deux pourcentages comparent des montants différents. D’abord on enlève un dixième de 60 €, soit 6 €. Ensuite, en ajoutant un dixième de 54 €, on récupère seulement 5,40 €. Il manque encore 0,60 €.",
  ],
  [
    "Vérifions les 64 €",
    "À partir de 64 €, une remise de 10 % enlèverait 6,40 €. Le prix payé serait alors de 57,60 €.",
    "Ce prix dépasse de 3,60 € les 54 € de l’énoncé.",
    "Comment tester un prix de départ ?",
    "Prenez le prix proposé et déplacez mentalement la virgule d’un rang vers la gauche pour en trouver 10 %. Avec 64 €, la remise vaut 6,40 €. Avec 60 €, elle vaut 6 €. Seul le second prix redonne 54 € une fois la remise retirée.",
  ],
  [
    "La méthode à retenir",
    "Quand un prix baisse de 10 %, chaque euro de départ devient 0,90 €. Pour trouver combien d’euros il y avait au départ, on cherche combien de fois 0,90 € tient dans 54 €.",
    "Vous pouvez appliquer ce raisonnement à d’autres taux de remise.",
    "Comment généraliser la méthode ?",
    "Avec une baisse de 10 %, la part restante vaut 0,90. Avec une baisse de 20 %, elle vaut 0,80. Dans les deux cas, divisez le montant payé par la part restante exprimée en nombre décimal.",
  ],
];
export const hints = [
  [
    "Expliquez avec des mots plus simples",
    "Ce que le magasin a gardé",
    "Pensez à un commerçant qui rend une pièce sur chaque groupe de dix pièces. Il en garde neuf. Avec les 54 € gardés par le commerçant, on peut reconstituer six groupes de neuf pièces de 1 €. Il a donc rendu six pièces en tout. Avant la remise, il y avait 54 + 6 = 60 pièces de 1 €.",
  ],
  ["", "Le rôle du prix de départ", ""],
  [
    "Pourquoi diviser par 0,90 ?",
    "Remonter le calcul",
    "Prenez le prix de départ et multipliez-le par 0,90 pour obtenir le prix payé. Pour parcourir le même chemin en sens inverse, il faut annuler cette multiplication. C’est ce que fait la division par 0,90.",
    "On peut le vérifier en repartant du résultat. 60 × 0,90 donne bien 54.",
  ],
  [
    "Comment aller plus vite ?",
    "Tester les choix de tête",
    "Le prix initial devait être supérieur à 54 €. Écartez 48,60 €. Testez ensuite le montant le plus simple à diviser par dix, 60 €. Sa remise vaut 6 € et le prix payé est bien 54 €. La vérification suffit pour conclure.",
  ],
  [
    "Donnez-moi un autre exemple",
    "Une remise en magasin",
    "Sur une veste affichée à 100 €, une remise de 10 % fait économiser 10 €. La veste coûte alors 90 €. Ajouter 10 % à ces 90 € donnerait 99 €, puisqu’on ajouterait seulement 9 €.",
    "Pour retrouver les 100 €, on divise 90 par 0,90. C’est le même calcul avec le prix payé de 54 €.",
  ],
  [
    "Quelle notion revoir ?",
    "La valeur de référence",
    "Pour calculer un pourcentage, commencez par identifier le montant qui représente 100 %. Dans une remise, c’est le prix affiché avant la baisse. Ici, les 54 € correspondent aux 90 % restants.",
    "Pourcentages · Retrouver la valeur avant une variation",
  ],
];

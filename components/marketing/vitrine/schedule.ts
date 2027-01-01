export const exams = [
  {
    topic: "les ratios",
    intro:
      "Vous savez lire un rapport, mais vous hésitez sur le nombre de parts à compter quand on vous donne le total.",
    fast: "Vous partagez correctement un total, mais vous redessinez toutes les parts à chaque question.",
    focus: "Compter les parts avant de partager un total",
    speed: "Passer du schéma au calcul direct",
    drill: "Répartir un budget sans modèle",
    slowDrill: "Comparer le dessin et le calcul sur deux partages",
    flaw: "vous avez compté les parts d’un seul groupe au lieu de toutes les parts",
    delay: "vous avez trouvé la bonne réponse, mais dépassé le temps prévu",
    fix: "Dessiner les deux groupes et entourer le total",
    quick: "Écrire directement la fraction du total",
    final: "Reconnaître un rapport dans un problème de distance",
    timed: "Résoudre une série de problèmes quantitatifs",
    extra: "Repérer la conclusion d’un argument",
  },
  {
    topic: "les mots de liaison",
    intro:
      "Vous comprenez les deux phrases séparément, mais vous confondez parfois une conséquence et une opposition.",
    fast: "Vous identifiez les oppositions, mais vous traduisez chaque phrase en entier avant de choisir le mot de liaison.",
    focus: "Distinguer opposition et conséquence en anglais",
    speed: "Repérer les mots qui suffisent pour décider",
    drill: "Choisir le connecteur dans deux nouvelles phrases",
    slowDrill: "Comparer lecture ciblée et traduction intégrale",
    flaw: "vous avez choisi un lien de conséquence alors que les idées s’opposaient",
    delay: "vous avez choisi le bon connecteur, mais dépassé le temps prévu",
    fix: "Relever les deux idées qui s’opposent",
    quick: "Isoler les deux expressions qui révèlent le contraste",
    final: "Choisir une reformulation qui conserve l’opposition",
    timed: "Compléter une série de phrases en anglais",
    extra: "Repérer l’idée principale d’un texte",
  },
  {
    topic: "les liens logiques",
    intro:
      "Vous comprenez le sens des propositions, mais vous inversez parfois la cause et la conséquence.",
    fast: "Vous choisissez le bon connecteur, mais vous retraduisez les deux propositions avant de vous décider.",
    focus: "Distinguer cause et conséquence en hébreu",
    speed: "Repérer la cause en une lecture",
    drill: "Compléter deux phrases sans traduction",
    slowDrill: "Comparer lecture ciblée et traduction intégrale",
    flaw: "vous avez annoncé une cause à la place d’une conséquence",
    delay: "vous avez identifié la cause, mais dépassé le temps prévu",
    fix: "Remettre la cause et son effet dans l’ordre",
    quick: "Souligner les deux verbes et identifier la cause",
    final: "Reformuler une phrase en inversant les propositions",
    timed: "Compléter une série de phrases en hébreu",
    extra: "Repérer l’idée principale d’un paragraphe",
  },
] as const;
export const days = [
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
  "Dimanche",
];
export function duration(t: number) {
  if (t < 60) return t + " min";
  return (
    Math.floor(t / 60) +
    " h" +
    (t % 60 ? " " + String(t % 60).padStart(2, "0") : "")
  );
}

export const sessionLengths = [30, 45, 60] as const;

// Only the public illustration uses these fixed outcomes. It never reads or updates learner records.
export function schedule(
  exam: (typeof exams)[number],
  fast: boolean,
  minutes: (typeof sessionLengths)[number],
  selected: readonly number[],
) {
  const adjustmentIndex = Math.min(2, selected.length - 1);
  const first = [
    fast ? exam.speed : exam.focus,
    fast ? exam.slowDrill : exam.drill,
  ].slice(2 - adjustmentIndex);
  const practice = [exam.final, exam.timed, exam.extra];
  return selected.map((day, index) => {
    if (index === adjustmentIndex) {
      return {
        day,
        title: fast ? exam.quick : exam.fix,
        adjustment: {
          reason: fast ? exam.delay : exam.flaw,
          minutes: minutes === 30 ? 10 : 15,
        },
      };
    }
    const title =
      index < adjustmentIndex
        ? first[index]
        : index === selected.length - 1
          ? "Fixer les priorités de la semaine suivante"
          : practice[index - adjustmentIndex - 1];
    return { day, title, adjustment: null };
  });
}

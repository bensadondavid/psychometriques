export const exams = {
  psy: "Psychométriques",
  amir: "AMIRNET",
  yael: "YAELNET",
} as const;
export type Exam = keyof typeof exams;
export const examples = [
  {
    tab: "Quantitatif",
    head: "Quelle est la longueur de CD ?",
    q: "Le demi-cercle de centre O a un diamètre de 8 cm. L’arc AC mesure le tiers de l’arc AB. D est le projeté orthogonal de C sur AB.",
    choices: ["2 cm", "2√2 cm", "2√3 cm", "4√3 cm"],
    ok: 2,
    feedback: [
      "2 cm est la longueur de OD, le côté adjacent à l’angle de 60°. On cherche CD, le côté opposé. Les deux côtés ne jouent pas le même rôle dans le calcul.",
      "Avec un rayon de 4 cm, la hauteur serait de 2√2 cm pour un angle de 45°. Cet angle correspond au quart du demi-cercle. Ici, l’arc en représente le tiers.",
      null,
      "4√3 cm dépasse 4 cm, la longueur de l’hypoténuse OC. Ce résultat serait possible en prenant 8 cm pour le rayon, alors que 8 cm est le diamètre.",
    ],
    tip: "Commencez par l’angle au centre.",
    sol: [
      "Un demi-cercle correspond à 180°. L’arc AC en représente un tiers. L’angle COD mesure donc 60°.",
      "Dans le triangle rectangle OCD, le rayon OC vaut 4 cm. Le côté CD est opposé à l’angle de 60°. On utilise donc le sinus.",
    ],
    formula: "CD = 4 × sin(60°) = 2√3 cm",
    exam: "psy",
    section: "Géométrie",
    subject: "Psychométriques · Géométrie",
    probe: {
      intro:
        "Pour calculer CD, commencez par trouver l’angle, puis choisissez entre sinus et cosinus. Une question plus courte permet de vérifier la première étape.",
      skill: "Passer d’un arc à un angle",
      q: "Un arc représente un quart d’un demi-cercle. Quel angle forme-t-il au centre ?",
      choices: ["22,5°", "45°", "90°"],
      ok: 1,
      reason:
        "Un demi-cercle correspond à 180°. Le quart de cet angle vaut 180° ÷ 4 = 45°.",
      notes: [
        "Les fractions de cercle sont à vérifier avant de reprendre le triangle.",
        "L’angle est bien identifié ici. Vérifions ensuite le choix du côté dans le triangle.",
        "Vous avez réussi les deux exercices. Essayez maintenant une figure plus complexe.",
      ],
      next: [
        "Les angles au centre",
        "Côté opposé ou adjacent ?",
        "Deux étapes sur une figure",
      ],
      teach: [
        "Un demi-tour mesure 180°. Pour trouver le tiers du demi-cercle, on divise 180° par 3. L’angle au centre mesure 60°.",
        "Le côté CD est opposé à l’angle en O. OD est le côté adjacent. Le sinus donne la hauteur CD et le cosinus la base OD.",
        "Pour trouver une longueur, reliez la fraction de l’arc à l’angle, puis cet angle au côté recherché.",
      ],
      practice: [
        "Retrouvez l’angle associé à un sixième de demi-cercle. Répétez le calcul avec un sixième de cercle entier.",
        "Repérez le côté opposé sur trois triangles orientés différemment, puis choisissez le rapport qui donne sa longueur.",
        "Sur une figure tournée, retrouvez la hauteur sans connaître l’angle à l’avance.",
      ],
      revisit: [
        "les fractions de cercle",
        "le repérage des côtés",
        "les longueurs dans un triangle",
      ],
    },
  },
  {
    tab: "Verbal",
    head: "Que peut-on en déduire ?",
    q: "Choisissez la seule conclusion qui découle nécessairement des deux affirmations suivantes.",
    fragment:
      "Tous les livres de la réserve sont numérisés. Certains livres de la réserve datent du XIXᵉ siècle.",
    choices: [
      "Tous les livres numérisés sont en réserve.",
      "Certains livres numérisés datent du XIXᵉ siècle.",
      "Aucun livre du XIXᵉ siècle ne se trouve hors de la réserve.",
      "Tous les livres de la réserve datent du XIXᵉ siècle.",
    ],
    ok: 1,
    feedback: [
      "Cette réponse inverse la première affirmation. Un livre peut être numérisé sans appartenir à la réserve. L’énoncé ne dit rien des livres conservés ailleurs.",
      null,
      "L’énoncé garantit la présence de certains livres du XIXᵉ siècle dans la réserve. Il reste possible que d’autres se trouvent ailleurs.",
      "« Certains » ne permet pas de conclure « tous ». La réserve pourrait aussi contenir un ouvrage du XXᵉ siècle sans contredire l’énoncé.",
    ],
    tip: "Quels livres sont numérisés ?",
    sol: [
      "Certains livres de la réserve datent du XIXᵉ siècle. Comme toute la réserve est numérisée, ces livres le sont aussi.",
      "On ne sait ni si tous les livres numérisés sont en réserve, ni si tous ceux du XIXᵉ siècle y sont. Rien ne dit non plus que la réserve se limite à cette époque.",
    ],
    exam: "psy",
    section: "Raisonnement verbal",
    subject: "Psychométriques · Raisonnement verbal",
    probe: {
      intro:
        "Une conclusion peut sembler évidente sans être certaine. Avez-vous bien interprété les mots du texte ou ajouté une hypothèse ?",
      skill: "Lire les quantificateurs",
      q: "Certains étudiants jouent du piano. Peut-on affirmer que tous en jouent ?",
      choices: ["Oui", "Non"],
      ok: 1,
      reason:
        "Un seul étudiant qui joue du piano suffit à rendre vraie la première affirmation. On ignore ce que font les autres.",
      notes: [
        "Reprenons le sens de « certains » sur un autre exemple.",
        "Vous avez bien compris « certains ». Il reste à repérer ce que la conclusion ajoute aux faits.",
        "Les deux déductions sont justes. Vous pouvez essayer de combiner plusieurs règles.",
      ],
      next: [
        "De « certains » à « tous »",
        "Ce que le texte autorise",
        "Combiner deux affirmations",
      ],
      teach: [
        "« Certains livres sont anciens » garantit qu’il en existe au moins un. L’âge des autres livres reste inconnu.",
        "Un texte peut mentionner des livres anciens sans préciser l’âge des autres. La conclusion doit rester vraie dans tous les cas possibles.",
        "Repérez d’abord les objets communs aux deux affirmations. Une règle valable pour toute la réserve s’applique aussi aux ouvrages anciens qui s’y trouvent.",
      ],
      practice: [
        "Trouvez un cas où « certains » est vrai mais où « tous » est faux.",
        "Soulignez les faits donnés et repérez la seule affirmation qui ne leur ajoute aucune hypothèse.",
        "Enchaînez deux règles, puis cherchez un contre-exemple aux conclusions qui vous semblent possibles.",
      ],
      revisit: [
        "le sens des quantificateurs",
        "les déductions certaines",
        "les enchaînements logiques",
      ],
    },
  },
  {
    tab: "AMIRNET",
    head: "Quel mot complète la phrase ?",
    q: "Lisez la phrase jusqu’au bout avant de choisir le mot qui manque.",
    fragment:
      "Despite the initial ________, the scientific community eventually accepted the findings.",
    choices: ["skepticism", "approval", "consensus", "enthusiasm"],
    ok: 0,
    feedback: [
      null,
      "« Approval » signifie « approbation ». Une approbation initiale irait dans le même sens que l’acceptation finale. Il manquerait le contraste annoncé par « despite ».",
      "« Consensus » exprime un accord général. Rien ne précise ici qu’il s’agirait d’un accord contre les résultats. « Skepticism » marque directement la réserve initiale.",
      "« Enthusiasm » évoque un accueil enthousiaste. L’acceptation finale ne serait alors guère surprenante. « Despite » indique au contraire qu’un obstacle a été surmonté.",
    ],
    tip: "Le premier mot donne un indice.",
    sol: [
      "« Despite » annonce un contraste. La fin de la phrase indique que la communauté scientifique a fini par accepter les résultats.",
      "Il faut donc chercher une première réaction qui s’oppose à cette acceptation. « Skepticism » exprime le doute. Les trois autres mots suggèrent un accueil favorable ou un accord.",
    ],
    exam: "amir",
    section: "Anglais",
    subject: "AMIRNET · Anglais",
    probe: {
      intro:
        "Deux difficultés peuvent se ressembler en anglais. Le mot qui relie les idées a-t-il été compris ? Est-ce le vocabulaire qui pose problème ?",
      skill: "Repérer un contraste",
      q: "Dans « Despite the rain, we went outside », quel lien « despite » établit-il ?",
      choices: ["Une opposition", "Une cause"],
      ok: 0,
      reason:
        "« Despite » signifie « malgré ». La pluie aurait pu empêcher la sortie, mais elle a eu lieu.",
      notes: [
        "Retrouvez d’abord le lien entre les deux idées.",
        "Vous avez repéré le contraste. Testez ensuite le sens des mots proposés.",
        "Vous avez reconnu le contraste dans deux contextes. Passez à une formulation plus nuancée.",
      ],
      next: [
        "L’opposition en anglais",
        "Accord ou réserve ?",
        "Reformuler une concession",
      ],
      teach: [
        "« Despite » annonce un obstacle qui n’empêche pas l’action. « Because of » donne la cause de cette action.",
        "« Approval » signifie « approbation ». « Skepticism » exprime un doute. Le contexte permet de les départager.",
        "« Despite the rain » et « although it was raining » expriment le même obstacle avec des constructions différentes.",
      ],
      practice: [
        "Complétez deux phrases avec « despite » ou « because of » en repérant la cause et l’opposition.",
        "Associez chaque terme à une définition, puis employez-le dans une autre phrase.",
        "Réécrivez une phrase avec « although » en conservant son sens.",
      ],
      revisit: [
        "les mots de liaison",
        "le vocabulaire de l’accord et du doute",
        "les reformulations en anglais",
      ],
    },
  },
  {
    tab: "YAELNET",
    head: "Quelle forme convient ici ?",
    q: "Choisissez la forme du verbe qui s’accorde avec le sujet de la phrase.",
    he: ["התלמידות של המורה החדש", "________ עכשיו לבחינה."],
    choices: ["מתכונן", "מתכוננים", "מתכוננת", "מתכוננות"],
    ok: 3,
    feedback: [
      "est au masculin singulier. Cette forme conviendrait à un professeur seul. Ce sont les étudiantes qui se préparent.",
      "marque bien le pluriel. La terminaison est toutefois masculine. Pour les étudiantes, il faut le féminin pluriel.",
      "conviendrait pour une seule étudiante. Le sujet est au pluriel, il faut donc aussi mettre le verbe au pluriel.",
      null,
    ],
    tip: "Qui se prépare à l’examen ?",
    sol: [
      "Le sujet est « les étudiantes ». Le groupe « du nouveau professeur » donne une précision sur ces étudiantes. Le professeur n’est pas le sujet du verbe.",
      "Au présent, le verbe s’accorde au féminin pluriel. Le mot « professeur », au masculin singulier, ne détermine donc pas sa terminaison.",
    ],
    exam: "yael",
    section: "Hébreu",
    subject: "YAELNET · Hébreu",
    probe: {
      intro:
        "Pour accorder un verbe en hébreu, il faut d’abord identifier le sujet, puis lui associer la bonne terminaison. Où se situe la difficulté ?",
      skill: "Repérer le sujet",
      q: "Dans « התלמידות של המורה », de qui parle-t-on ?",
      choices: ["Du professeur", "Des étudiantes"],
      ok: 1,
      reason:
        "Le groupe « של המורה » précise de quelles étudiantes on parle. Le sujet reste « התלמידות », les étudiantes.",
      notes: [
        "Repérez d’abord le sujet, puis vérifiez l’accord.",
        "Vous avez identifié le sujet. La prochaine étape porte sur la terminaison du verbe.",
        "Les deux réponses sont justes. Essayez une phrase où le sujet est plus éloigné du verbe.",
      ],
      next: [
        "Retrouver le sujet",
        "Le féminin pluriel",
        "Un sujet plus éloigné",
      ],
      teach: [
        "Les étudiantes se préparent. Le complément « du professeur » apporte une précision sur elles.",
        "Avec un sujet féminin pluriel, le verbe se termine ici par ות.",
        "Quand plusieurs mots séparent le sujet du verbe, retirez les compléments pour vérifier l’accord.",
      ],
      practice: [
        "Retirez le complément, repérez le sujet, puis réintroduisez les mots retirés.",
        "Comparez les quatre formes du verbe, puis accordez un autre verbe avec le même sujet.",
        "Repérez les compléments de deux phrases plus longues avant de choisir la forme du verbe.",
      ],
      revisit: [
        "le repérage du sujet",
        "les terminaisons du féminin pluriel",
        "les accords dans les phrases longues",
      ],
    },
  },
] as const;
export type Example = (typeof examples)[number];
export type Answer = number | null | "revealed";
// The short check tests just one prerequisite. Neither answer is a mastery score.
export function recommendation(
  example: Example,
  first: Answer,
  check: number | null,
) {
  if (check !== example.probe.ok) return 0;
  return first === example.ok ? 2 : 1;
}

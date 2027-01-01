# Les moyennes : retrouver la somme derrière le résultat

<!-- lesson-format:v45 -->

## Qu’est-ce qu’une moyenne ? {#definition}

Une moyenne arithmétique représente ce que vaudrait chaque observation si le total était partagé en parts égales. Autrement dit, c’est une valeur commune fictive qui conserve la somme de toutes les valeurs.

Une autre façon de la comprendre : si trois personnes disposent de quantités différentes, la moyenne est la quantité reçue par chacune après un partage parfaitement équitable. Elle ne doit pas forcément apparaître dans les valeurs de départ. On calcule donc la moyenne en divisant **la somme des valeurs** par **leur nombre**.

**Moyenne = somme ÷ effectif**   donc   **Somme = moyenne × effectif**

### Dans la vie quotidienne : partager les portions

Vous préparez un goûter avec trois boîtes contenant respectivement 4, 7 et 13 portions. Vous souhaitez répartir le contenu entre trois groupes d'enfants de manière équitable. Vous disposez de 4 + 7 + 13 = 24 portions au total. Le partage équitable donne 24 ÷ 3 = 8 portions par groupe.

![Trois barres de 4, 7 et 13 portions redistribuées en trois barres égales de 8 portions. La somme 24 reste inchangée.](assets/06-v45-a.svg)

Les portions changent de boîte, mais le total reste 24. Chaque groupe reçoit la moyenne, soit 8 portions.

La moyenne permet donc d’obtenir un résultat utile sans avoir à retenir toutes les quantités. À l'examen, vous ferez souvent l'opération inverse : une moyenne et un effectif suffisent pour retrouver la somme.

### Une question représentative des Psychométriques

Les quatre notes d'une élève ont une moyenne de 12. Trois de ces notes sont 8, 10 et 14. Quelle est la quatrième note ?

A. 12    B. 14    C. 16    D. 18

**Correction détaillée.** Quatre notes de moyenne 12 totalisent 4 × 12 = 48 points. Les trois notes connues totalisent 8 + 10 + 14 = 32 points. Il manque donc 48 − 32 = 16 points : réponse C.

Vérification : (8 + 10 + 14 + 16) ÷ 4 = 48 ÷ 4 = 12.

Cette transformation d'une moyenne en somme sera votre outil principal. Les situations suivantes vous apprendront quand l'utiliser et quelles données modifier.

## Comprendre les trois grandeurs : moyenne, somme et effectif {#somme}

Nous avons partagé un total en parts égales. Pour utiliser cette idée dans les exercices, distinguons trois grandeurs : le total **S**, le nombre d'observations **n** et leur moyenne **m**. Elles sont liées par une même égalité, que l'on peut lire dans trois sens.

| Ce que vous connaissez | Ce que vous cherchez | Calcul |
|------------------------|----------------------|--------|
| S et n                 | m                    | S ÷ n  |
| m et n                 | S                    | m × n  |
| S et m                 | n si m ≠ 0           | S ÷ m  |

Par exemple, six valeurs de moyenne 13 totalisent 78. Réciproquement, 72 points répartis sur des valeurs de moyenne 12 signifient qu'il y a 72 ÷ 12 = 6 valeurs. Il s'agit bien d'un effectif entier positif.

### Une moyenne ne décrit pas chaque valeur

Les listes (10, 10, 10) et (0, 10, 20) ont toutes deux un total de 30 et une moyenne de 10, mais leurs valeurs sont très différentes. La moyenne ne donne pas le minimum, le maximum, la médiane (valeur centrale après classement), la fréquence ni la dispersion. Elle n'est pas nécessairement une valeur de la liste : la moyenne de 3 et 8 est 5,5.

Avec des poids non négatifs, la moyenne se trouve entre la plus petite et la plus grande valeur de poids positif ; si ces valeurs ne sont pas toutes identiques, elle est strictement entre les deux. Un résultat qui dépasse l'intervalle signale une erreur. Zéro, s'il est une observation, compte dans l'effectif comme toute autre valeur. Il n'existe pas de moyenne arithmétique d'une liste vide. Si m = 0, S = 0 quel que soit l'effectif non nul : S ÷ m ne permet donc pas de retrouver n.

**Comparer deux sommes.** Deux groupes ont chacun six observations, les moyennes sont 13 et 18. Les sommes valent 78 et 108 : le deuxième total dépasse le premier de 30, et non de 5. Le raccourci est 6 × (18 − 13) = 30.

La moyenne ne permet pas de connaître les observations individuellement, mais elle suffit à retrouver leur total. C'est précisément le point de départ des questions de valeur manquante.

## Retrouver une ou plusieurs valeurs manquantes {#valeur}

Quand une valeur manque, ne cherchez pas à modifier directement la moyenne. Commencez par reconstruire le total imposé, puis retranchez la somme des données déjà connues.

**Une valeur manquante.** La moyenne de 6, 10, 14 et x vaut 12. Le total attendu est 4 × 12 = 48. Les trois valeurs connues totalisent 30. On obtient x = 48 − 30 = 18.

| Part connue | Part manquante | Total cible |
|-------------|----------------|-------------|
| 30          | 18             | 48          |

La quatrième valeur doit compléter la somme, pas être égale à la moyenne.

**Deux valeurs manquantes.** Six nombres ont pour moyenne 13 ; les quatre premiers totalisent 50. Les deux derniers totalisent 6 × 13 − 50 = 28. Sans autre information, il est impossible de connaître chacun : 12 et 16, ou 13 et 15, conviennent par exemple. Si les deux derniers sont égaux, ils valent chacun 28 ÷ 2 = 14.

**Deux scores égaux ajoutés.** Cinq notes de moyenne 14 sont suivies de deux scores égaux ; la nouvelle moyenne vaut 16. Le total de départ est 70 et le total cible 7 × 16 = 112. Les nouvelles notes totalisent 112 − 70 = 42, donc chacune vaut 21. On a bien ajouté deux notes.

Le même raisonnement fonctionne à l'envers lorsque deux groupes ont des moyennes différentes : il faut additionner leurs sommes véritables, et non leurs moyennes. Pour cela, nous devons comprendre ce qu'est un poids.

## Comprendre une moyenne pondérée et réunir des groupes {#poids}

Dans une moyenne simple, chaque observation compte une fois. Un coefficient 3 signifie que l'observation a le poids de trois observations de même valeur. La moyenne reste une répartition équitable du total pondéré mais le dénominateur est désormais la somme des poids.

**m = (w₁ × x₁ + … + wₙ × xₙ) ÷ (w₁ + … + wₙ)**

![Deux blocs de valeur 9 et trois blocs de valeur 15. Total 63 sur cinq blocs, moyenne 12,6.](assets/06-v45-b.svg)

Le coefficient répète le poids d'une valeur. La moyenne est plus proche de 15, qui pèse davantage.

Une note 9 de coefficient 2 et une note 15 de coefficient 3 donnent donc (18 + 45) ÷ (2 + 3) = 63 ÷ 5 = 12,6. Doubler tous les coefficients multiplie le numérateur et le dénominateur par 2 : la moyenne ne change pas. Un poids nul n'affecte pas la moyenne, et au moins un poids doit être strictement positif.

### Moyenne globale de groupes disjoints

Un groupe de 6 personnes a pour moyenne 12, un autre de 9 personnes pour moyenne 17. Le premier représente 6 × 12 = 72 points et le second 9 × 17 = 153 points.

| Groupe   | Effectif | Moyenne | Somme |
|----------|----------|---------|-------|
| Premier  | 6        | 12      | 72    |
| Second   | 9        | 17      | 153   |
| Ensemble | 15       | 15      | 225   |

La moyenne de l'ensemble vaut 225 ÷ 15 = 15. Plus généralement, pour des groupes qui ne se recoupent pas : **m = (n₁m₁ + n₂m₂) ÷ (n₁ + n₂)**. Cette formule devient la moyenne simple de leurs moyennes seulement si les effectifs sont égaux. Pour deux moyennes distinctes, un raccourci qui ignore les effectifs conduit au mauvais résultat.

### Retrouver les poids lorsqu'une moyenne globale est connue

Si des groupes de moyennes 12 et 18 ont une moyenne globale de 16, écrivez n₁ × 12 + n₂ × 18 = (n₁+n₂) × 16. On obtient 2n₂ = 4n₁, donc n₂ = 2n₁. Le deuxième groupe est deux fois plus grand : on connaît le ratio 1:2, pas les effectifs absolus.

![Droite de 12 à 18. La moyenne globale 16 est à 4 de 12 et à 2 de 18. Les poids des groupes sont inversement proportionnels à ces distances.](assets/06-v45-c.svg)

Les écarts à la moyenne globale s'équilibrent : n₁(16 − 12) = n₂(18 − 16). Le groupe le plus proche de la moyenne porte le poids le plus important.

Pour un coefficient inconnu, la méthode est identique. Une note 10 de coefficient 4 et une note 18 de coefficient k ont une moyenne de 16 : 40 + 18k = 16(4 + k), donc 2k = 24 et k = 12. La somme des coefficients est toujours le dénominateur. Un effectif doit être entier positif ; un coefficient peut être non entier si l'énoncé l'autorise.

Les groupes ont été réunis ; à présent, demandons-nous ce qui arrive quand une seule observation rejoint ou quitte une liste.

## Ajouter, retirer ou dupliquer : suivre deux compteurs {#ajout}

Un ajout modifie la somme et le nombre d'observations. Un retrait modifie les deux aussi, dans l'autre sens. Le piège est de ne tenir compte que du total ou que de l'effectif.

Supposons cinq scores de moyenne 14 : la somme initiale vaut 70. Comparons trois transformations indépendantes.

| Situation  | Somme | Effectif | Moyenne |
|------------|-------|----------|---------|
| Départ     | 70    | 5        | 14      |
| Ajouter 20 | 90    | 6        | 15      |
| Retirer 10 | 60    | 4        | 15      |
| Ajouter 14 | 84    | 6        | 14      |

**Ajout a : m' = (nm + a) ÷ (n + 1)**  
**Retrait a : m' = (nm − a) ÷ (n − 1), pour n \> 1**

Ajouter une valeur supérieure à la moyenne fait monter la moyenne ; ajouter une valeur inférieure la fait baisser. Retirer une valeur inférieure à la moyenne la fait au contraire monter. Une valeur égale à la moyenne est neutre à l'ajout comme au retrait, tant qu'il reste des observations. Lors d'un ajout, la variation est (a − m) ÷ (n + 1) : l'écart est réparti entre les anciennes et la nouvelle observation.

**Ajouter zéro.** Deux valeurs de moyenne 12 totalisent 24. Ajouter zéro maintient le total mais porte l'effectif à 3 : la moyenne devient 24 ÷ 3 = 8. Si la moyenne initiale était négative, l'ajout de zéro la ferait au contraire augmenter.

**Dupliquer.** La liste 2, 4, 9 a pour moyenne 5. Ajouter une seconde copie de 9 donne (15 + 9) ÷ 4 = 6. Dupliquer toutes les valeurs double à la fois le total et l'effectif : la moyenne reste 5.

**Ajouter plusieurs valeurs égales.** Une liste de quatre valeurs de moyenne 12 reçoit deux valeurs égales à 18. Le total devient 4 × 12 + 2 × 18 = 84, l'effectif 6, la moyenne 14. Deux nouvelles valeurs signifient bien deux nouvelles observations.

### Retrouver l'effectif initial

On connaît parfois la moyenne avant et après l'ajout, mais pas l'effectif. Une liste de moyenne 10 passe à 12 après l'ajout de 22. Avec n l'effectif initial : 10n + 22 = 12(n + 1), donc 2n = 10 et n = 5. Contrôle : (50 + 22) ÷ 6 = 12. Il faut que n soit entier positif ; des moyennes arrondies ne suffisent pas nécessairement à le déterminer.

Lorsque la valeur modifiée appartenait déjà à la liste, le nombre d'observations ne change pas. Ce cas voisin mérite d'être distingué.

## Corriger une valeur, retirer un groupe ou déplacer une observation {#remplacement}

### Remplacer ou corriger sans changer l'effectif

Une mesure notée 12 aurait dû être 28. Si les huit mesures avaient une moyenne de 15, le total initial était 120. Il faut retirer la valeur erronée et ajouter la correcte : 120 − 12 + 28 = 136. L'effectif reste 8 et la moyenne corrigée vaut 17.

**Remplacer a par b : m' = m + (b − a) ÷ n**

Si la moyenne de huit valeurs augmente de 3 après un remplacement, la somme a augmenté de 24, donc la nouvelle valeur dépasse l'ancienne de 24. Ajouter 25 à une seule valeur d'une liste de cinq augmente la moyenne de 5 ; ajouter 25 à chacune l'augmente de 25.

### Retirer plusieurs valeurs

Dix valeurs ont une moyenne de 30 ; après retrait de quatre, les six restantes ont une moyenne de 26. Le total retiré est 10 × 30 − 6 × 26 = 300 − 156 = 144, donc la moyenne des quatre valeurs retirées est 144 ÷ 4 = 36. Il faut soustraire les sommes, et non les moyennes.

Si six valeurs de moyenne 10 ont pour extrêmes 3 et 21, après exclusion de ces deux valeurs le total vaut 60 − 3 − 21 = 36, l'effectif vaut 4, et la nouvelle moyenne vaut 9.

### Déplacer une observation d'un groupe à l'autre

Un groupe A contient quatre valeurs de moyenne 12, un groupe B six valeurs de moyenne 15. Une valeur de 18 passe de A à B. On actualise séparément leurs deux compteurs.

|       | A : somme / effectif | B : somme / effectif | Total           |
|-------|----------------------|----------------------|-----------------|
| Avant | 48 / 4 = 12          | 90 / 6 = 15          | 138 / 10 = 13,8 |
| Après | 30 / 3 = 10          | 108 / 7 ≈ 15,43      | 138 / 10 = 13,8 |

La moyenne de l'ensemble ne bouge pas, car aucune observation n'a été créée ni supprimée. Les moyennes individuelles changent.

Nous venons de modifier une observation ou un sous-groupe. Si toutes les valeurs subissent la même opération, on peut effectuer le calcul encore plus directement.

## Transformer toutes les valeurs en une seule opération {#transformation}

Lorsque chaque valeur x est remplacée par ax + b, la moyenne subit exactement la même transformation. En effet, la somme devient aS + nb ; en la divisant par n, on obtient a(S ÷ n) + b, soit am + b.

**Chaque x devient ax + b ⇒ nouvelle moyenne = am + b.**

| Transformation de chaque valeur | Si la moyenne initiale vaut 9 |
|---------------------------------|-------------------------------|
| 2x − 3                          | 2 × 9 − 3 = 15                |
| x + 4                           | 13                            |
| x − 5                           | 4                             |
| −x                              | −9                            |

Pour deux listes de même longueur, la moyenne des sommes terme à terme est la somme de leurs moyennes (la moyenne des différences est leur différence), car on additionne ou soustrait les sommes et on divise par le même effectif.

**Exemple.** Deux listes X et Y de 6 valeurs chacune ont des moyennes 7 et 5. La liste constituée des différences xᵢ − yᵢ a une somme égale à 42 − 30 = 12, donc une moyenne de 12 ÷ 6 = 2.

Cette règle s'applique aux transformations affines, mais pas à n'importe quelle fonction. Les listes (1, 1) et (0, 2) ont la même moyenne 1. Leurs carrés donnent respectivement (1, 1) de moyenne 1 et (0, 4) de moyenne 2 : la moyenne des carrés ne découle pas de la moyenne initiale. La même prudence vaut pour la moyenne des produits de deux listes.

Ces raccourcis permettent des calculs instantanés. Pour atteindre une moyenne donnée, en revanche, il faut souvent raisonner avec une somme cible et une inégalité.

## Atteindre une moyenne cible et vérifier sa faisabilité {#objectif}

Une moyenne cible signifie un total cible. Si le nombre final de valeurs est connu, on multiplie ce nombre par la moyenne désirée puis on soustrait la somme déjà acquise.

Quatre notes de moyenne 11 totalisent 44. Pour obtenir une moyenne d'au moins 14 après deux notes supplémentaires, il faut un total final d'au moins 6 × 14 = 84. Les deux notes doivent donc totaliser au moins 84 − 44 = 40. Si chacune est limitée à 20, seule la paire (20, 20) suffit.

Un groupe de cinq valeurs de moyenne 12 reçoit 18, 20 et x. Pour obtenir exactement 14 de moyenne, il faut 8 × 14 = 112 au total. La valeur x vaut donc 112 − 5 × 12 − 18 − 20 = 14.

### Trouver le nombre minimal de nouvelles valeurs

Quatre notes ont pour moyenne 11. Les prochaines valent toutes 17. Combien faut-il de nouvelles notes au minimum pour atteindre 14 ? L'effectif final est 4 + k, donc la somme cible augmente elle aussi avec k.

(44 + 17k) ÷ (4 + k) ≥ 14  
44 + 17k ≥ 56 + 14k  
3k ≥ 12 ⇒ k ≥ 4

Quatre nouvelles notes sont nécessaires. Si le seuil algébrique vaut par exemple 4,2, le plus petit entier possible est 5. Contrôlez aussi l'entier précédent. Si la moyenne actuelle atteint déjà la cible et que l'ajout n'est pas obligatoire, zéro ajout suffit.

### Le plafond des valeurs peut rendre l'objectif impossible

Quatre notes ont une moyenne de 16 ; quatre nouvelles notes sur 20 restent à obtenir. Le maximum final est (4 × 16 + 4 × 20) ÷ 8 = 18. Une cible de 19 est impossible. Plus généralement, si la moyenne actuelle est inférieure à 20 et que chaque nouvelle observation vaut au plus 20, aucun nombre fini de nouvelles notes ne permet d'atteindre exactement 20.

Vous avez appris à ajouter et retrancher des sommes. La même logique résout les problèmes dans lesquels deux groupes partagent certaines observations.

## Reconstituer des éléments communs à plusieurs groupes {#recoupement}

La formule de fusion des groupes fonctionne uniquement si chaque observation est comptée une fois. Lorsque deux groupes se recoupent, les éléments communs apparaissent deux fois dans l'addition.

Cinq nombres ont une moyenne de 12. Les quatre premiers ont une moyenne de 11, les quatre derniers une moyenne de 13. Chaque fenêtre représente quatre nombres, et trois nombres sont présents dans les deux fenêtres.

![Cinq positions. Groupe A couvre positions 1 à 4, groupe B positions 2 à 5. Intersection positions 2, 3, 4 comptées deux fois.](assets/06-v45-d.svg)

Les positions 2, 3 et 4 sont représentées deux fois. Le total complet, 60, les contient une fois.

Le groupe A totalise 4 × 11 = 44, le groupe B 4 × 13 = 52. Leur addition vaut 96. En retirant le total de la liste entière, 5 × 12 = 60, il reste 36 : la somme des trois valeurs intérieures. Leur moyenne est 36 ÷ 3 = 12.

S(A ∩ B) = S(A) + S(B) − S(A ∪ B)

### Connaître les trois moyennes de paires

Les moyennes de (x, y), (y, z) et (x, z) valent 9, 12 et 13. Chacune est une moyenne de deux valeurs, donc x + y = 18, y + z = 24, x + z = 26. Pour isoler y, additionnez les deux équations qui le contiennent puis soustrayez la troisième : 2y = 18 + 24 − 26 = 16. Ainsi y = 8. Ajouter les trois égalités donne deux fois la somme de x, y et z.

Le recoupement est une façon de faire apparaître une valeur à partir des totaux. Les suites régulières offrent un autre raccourci, fondé cette fois sur la symétrie.

## Reconnaître les suites régulières et l'équilibre des écarts {#symetrie}

### Une suite régulièrement espacée

Dans une suite arithmétique, deux termes à la même distance des extrémités ont toujours la même somme, celle des extrêmes. C'est pourquoi la moyenne de toute suite arithmétique finie non vide vaut (premier + dernier) ÷ 2.

![Six entiers consécutifs de 10 à 15, centre 12,5. Les paires 10 et 15, 11 et 14, 12 et 13 totalisent toutes 25.](assets/06-v45-e.svg)

Il n'est pas nécessaire que le centre appartienne à la liste ; chaque paire symétrique conserve le même total.

Six entiers consécutifs de moyenne 12,5 vont de 10 à 15 (écart total 5, centre à 2,5 de chaque extrémité). Quatre entiers consécutifs ont forcément une moyenne demi-entière. Sept entiers consécutifs de moyenne 15 ont pour plus petit terme 15 − 3 = 12. La moyenne de x, x + 5, x + 10, x + 15 vaut x + 7,5 ; si elle vaut 20, alors x = 12,5. Ne déduisez pas la moyenne des extrêmes d'une suite qui n'est pas régulière.

### Les écarts à la moyenne s'équilibrent

Si l'on soustrait m à chacune des n valeurs, la somme des écarts est S − nm = 0. Les manques et les excès se compensent. Par rapport à un repère quelconque c, la somme des écarts est n(m − c).

![Écarts à 15: moins 5, moins 1, plus 3 et plus 3. La somme des déficits est égale à celle des excès.](assets/06-v45-f.svg)

Les écarts des valeurs 10, 14, 18, 18 à 15 se compensent.

Quatre valeurs ont pour moyenne 15. Trois sont 10, 14 et 18. Leurs écarts à 15 sont −5, −1 et +3, soit −3. Le dernier écart doit être +3 pour rendre la somme nulle : la quatrième valeur est 18. Cette méthode peut être plus rapide que de reconstruire le total.

Si quatre mesures ont une moyenne de 18, par rapport à 15 leurs écarts totalisent 4 × (18 − 15) = 12. Autre exemple : les notes 12, 18, 19 et 21 ont par rapport à 20 des écarts −8, −2, −1 et +1, soit −10. La moyenne est 20 − 10/4 = 17,5. Retirer un groupe dont la moyenne vaut m conserve la moyenne des observations restantes, à condition qu'il en reste.

Dans le cas de deux valeurs autour de m, elles ont la forme m − d et m + d. Si leur moyenne vaut 12 et que l'écart entre les deux est 8, alors d = 4 : elles valent 8 et 16.

Les règles précédentes ont toutes un principe commun : le poids correspond au nombre d'observations. Pour un taux comme la vitesse, il faut identifier le bon poids.

## Distinguer une moyenne de valeurs d'une moyenne de taux {#taux}

La vitesse moyenne est la distance totale divisée par la durée totale. Elle n'est pas toujours la moyenne arithmétique des vitesses. Les vitesses sont pondérées par le temps passé à chacune.

| Trajet                          | Distance | Durée | Vitesse moyenne |
|---------------------------------|----------|-------|-----------------|
| 1 h à 30 puis 1 h à 60 km/h     | 90 km    | 2 h   | 45 km/h         |
| 30 km à 30 puis 30 km à 60 km/h | 60 km    | 1,5 h | 40 km/h         |

Dans le second trajet, la vitesse lente pèse davantage : 1 heure contre 0,5 heure. Pour deux distances égales parcourues aux vitesses positives v et w, on obtient 2 ÷ (1/v + 1/w) = 2vw ÷ (v + w). Pour deux durées égales, la moyenne arithmétique des vitesses convient. Ce point prépare le chapitre sur les vitesses, distances et temps.

À ce stade, vous disposez d'une boîte à outils complète. Il reste à apprendre à reconnaître le bon type de question sans refaire tous les calculs possibles.

<!-- lesson-v45-data
{"subtitle":"Apprenez à répartir un total, retrouver une valeur inconnue et raisonner lorsque les effectifs ou les coefficients changent.","skills":[{"slug":"sum","title":"Passer de la moyenne à la somme et à l’effectif","count":85,"description":"Retrouver une somme ou un effectif à partir d’une moyenne, exploiter des écarts et des suites régulières."},{"slug":"weight","title":"Pondérer des moyennes selon les effectifs ou coefficients","count":80,"description":"Donner le bon poids aux notes, aux groupes et aux valeurs répétées ; retrouver un coefficient ou un effectif relatif."},{"slug":"target","title":"Trouver une valeur manquante ou atteindre une moyenne cible","count":65,"description":"Isoler une valeur inconnue, fixer une moyenne cible et vérifier qu'elle est réalisable."},{"slug":"update","title":"Recalculer une moyenne après ajout, retrait ou remplacement","count":100,"description":"Modifier la somme et l’effectif lors d'un ajout, d'un retrait, d'un remplacement ou d'un déplacement entre groupes."},{"slug":"transform","title":"Anticiper l’effet d’une transformation sur une moyenne","count":50,"description":"Comprendre ce qui arrive à une moyenne lorsque toutes les valeurs subissent la même transformation."},{"slug":"overlap","title":"Reconstituer des valeurs à partir de moyennes qui se recoupent","count":20,"description":"Soustraire les sommes des groupes qui se recoupent et reconstituer des valeurs à partir de moyennes de paires."}],"patterns":[{"skill":"sum","title":"Moyenne arithmétique et somme","identify":"Une liste est donnée, ou un effectif et une moyenne sont connus.","solve":"Additionnez puis divisez par n ; inversement, multipliez m par n pour retrouver le total.","example":"9, 11, 16 ont pour somme 36 et moyenne 12. Sept valeurs de moyenne 12 totalisent 84.","trap":"Ne divisez pas la moyenne par l’effectif et n’ignorez pas les zéros."},{"skill":"sum","title":"Deux nombres autour d’une moyenne","identify":"Deux nombres ont une moyenne donnée et l'un des deux est connu, parfois leur écart est connu.","solve":"Leur somme vaut 2m ; les nombres sont m−d et m+d si leur écart vaut 2d.","example":"Deux nombres de moyenne 20 dont le plus petit vaut 13 : le plus grand vaut 40−13 = 27.","trap":"Leur écart total ne correspond pas à la distance entre un nombre et la moyenne."},{"skill":"sum","title":"Différence de sommes et effectifs connus","identify":"Deux groupes de taille égale ou connue ont des moyennes différentes ; la question porte sur leurs totaux.","solve":"Calculez n₁m₁ et n₂m₂ avant de soustraire. Si n₁=n₂=n, différence = n(m₂−m₁).","example":"Six scores à 13 de moyenne et six à 18 : différence des totaux = 6×(18−13)=30.","trap":"Une différence de moyennes de 5 n’est pas une différence de sommes de 5."},{"skill":"sum","title":"Effectif inconnu","identify":"Une moyenne avant et une moyenne après ajout d'une valeur sont connues, mais pas le nombre initial d'observations.","solve":"Écrivez nm+a = m'(n+1) puis vérifiez que n est entier positif.","example":"Moyenne 11 ; ajout de 26 ; nouvelle moyenne 14. 11n+26=14(n+1) ⇒ 3n=12 ⇒ n=4.","trap":"L'effectif final est n+1, pas n."},{"skill":"sum","title":"Entiers consécutifs ou série régulièrement espacée","identify":"L'énoncé utilise « consécutifs », « régulièrement espacés » ou une progression arithmétique.","solve":"Moyenne = (premier + dernier)/2 ; retrouvez les extrémités avec l'écart total.","example":"Cinq entiers consécutifs de moyenne 18 vont de 16 à 20.","trap":"Pour quatre entiers consécutifs, le centre est un demi-entier et non une observation."},{"skill":"sum","title":"Somme des moyennes de deux listes","identify":"Même effectif dans les deux listes ; les termes sont ajoutés ou soustraits deux à deux.","solve":"Moyenne de x+y = mₓ+mᵧ ; moyenne de x−y = mₓ−mᵧ.","example":"Les moyennes de deux listes de huit termes valent 7 et 11 ; la moyenne des sommes terme à terme vaut 18.","trap":"Ce raccourci ne s'applique pas à la moyenne des produits."},{"skill":"sum","title":"Somme des écarts à un repère","identify":"On soustrait le même nombre à chaque valeur puis on additionne les résultats.","solve":"Écrivez Σ(x−c)=n(m−c). À la moyenne, c=m, la somme est nulle.","example":"Six nombres de moyenne 19 ; somme des écarts à 15 = 6×4 = 24.","trap":"Ne donnez pas seulement l’écart moyen 4 quand une somme est demandée."},{"skill":"weight","title":"Coefficients et valeurs répétées","identify":"Des coefficients sont indiqués, ou une valeur apparaît plusieurs fois.","solve":"Multipliez chaque valeur par son poids, additionnez et divisez par la somme des poids.","example":"4 fois 8 et 6 fois 13 : (32+78)/10 = 11.","trap":"La somme des valeurs distinctes divisée par deux serait incorrecte."},{"skill":"weight","title":"Deux groupes d'effectifs différents","identify":"Deux groupes disjoints ont chacun un effectif et une moyenne.","solve":"Transformez chaque moyenne en somme, réunissez sommes et effectifs.","example":"8 personnes de moyenne 12 et 12 de moyenne 17 : (96+204)/20=15.","trap":"La moyenne arithmétique 14,5 des deux moyennes est fausse."},{"skill":"weight","title":"Groupes de même taille","identify":"Les groupes disjoints ont le même effectif ; on demande la moyenne globale.","solve":"Les poids sont égaux, donc calculez la moyenne arithmétique des moyennes.","example":"Trois groupes de 10 personnes, moyennes 12, 15, 21 : (12+15+21)/3=16.","trap":"Si les tailles diffèrent, le raccourci n'est plus valable en général."},{"skill":"weight","title":"Effectif relatif ou coefficient à retrouver","identify":"Rapport des effectifs connu, ou moyenne globale et poids inconnu.","solve":"Utilisez le rapport comme poids ou écrivez l'équation pondérée ; avec deux moyennes, équilibrez les écarts.","example":"Moyennes 10 et 16, effectifs 1:2 ⇒ (10+32)/3=14. Si m=14 est donnée, le rapport retrouvé vaut (16−14):(14−10)=1:2.","trap":"Un ratio donne une taille relative, pas nécessairement les effectifs absolus."},{"skill":"target","title":"Une ou deux valeurs manquantes","identify":"Moyenne finale et effectif connus ; une valeur, ou deux égales, sont absentes.","solve":"Total cible nm moins somme connue. Pour deux valeurs égales, divisez le reste par 2.","example":"8 valeurs de moyenne 12, six totalisent 62. Les deux dernières égales valent (96−62)/2=17.","trap":"Sans égalité ni autre relation, on ne peut déterminer séparément deux valeurs."},{"skill":"target","title":"Deux scores égaux ajoutés","identify":"Une moyenne initiale change après l'ajout de deux scores égaux.","solve":"La somme ajoutée vaut (n+2)m' − nm. Chaque nouveau score vaut la moitié.","example":"Cinq scores de moyenne 14 deviennent sept de moyenne 16 : chaque nouveau score vaut (112−70)/2=21.","trap":"L'effectif final augmente de deux, et la somme obtenue correspond aux deux scores."},{"skill":"target","title":"Objectif de moyenne avec effectif final connu","identify":"Une nouvelle moyenne est demandée après plusieurs ajouts, dont un inconnu.","solve":"Calculez la somme cible finale, retranchez l'ancien total et les ajouts connus.","example":"5 scores de moyenne 12, puis 18, 20 et x. Cible 14 après huit scores : x=112−60−38=14.","trap":"La cible s'applique aux huit valeurs, pas aux cinq anciennes."},{"skill":"target","title":"Objectif et nombre minimal d'ajouts","identify":"« Au moins », « combien de scores supplémentaires », avec des ajouts de même valeur.","solve":"Écrivez (nm+ka)/(n+k) ≥ cible. Résolvez en entier k≥0, contrôlez le précédent.","example":"Cinq notes de moyenne 10 ; nouvelles notes toutes 16 ; cible 14 : 50+16k≥70+14k ⇒ k≥10 ; dix suffisent.","trap":"Évitez d'arrondir à l’entier le plus proche ; prenez le plus petit entier qui satisfait l'inégalité."},{"skill":"target","title":"Maximum sous contrainte","identify":"Le nombre de notes restant est fixé, avec une note maximale autorisée.","solve":"Remplacez chaque future valeur par le plafond ; divisez le total maximal par l'effectif final.","example":"Quatre notes de moyenne 16 et trois nouvelles sur 20 : maximum (64+60)/7=124/7≈17,71.","trap":"Une cible supérieure au maximum est impossible."},{"skill":"update","title":"Ajout d'une valeur, y compris zéro","identify":"Une observation rejoint la liste, sans modifier les anciennes.","solve":"Nouvelle moyenne = (nm+a)/(n+1). Pour a=0, seul l'effectif change.","example":"4 valeurs de moyenne 9 puis ajout de 0 : 36/5=7,2.","trap":"Ne conservez pas l'ancien dénominateur."},{"skill":"update","title":"Retrait d'une valeur","identify":"Une observation quitte la liste ; l'effectif initial est supérieur à 1.","solve":"Nouvelle moyenne = (nm−a)/(n−1).","example":"Six valeurs de moyenne 15 puis retrait de 10 : (90−10)/5=16.","trap":"Retirer une petite valeur augmente la moyenne."},{"skill":"update","title":"Valeur ajoutée ou retirée neutre","identify":"L'énoncé précise que la moyenne ne change pas malgré un ajout ou retrait.","solve":"Écrivez la nouvelle somme en utilisant la même moyenne, ou reconnaissez qu'une valeur égale à m ne modifie pas m.","example":"Pour conserver 13 de moyenne en retirant une valeur, il faut retirer 13 ; pour l'ajout, il faut également ajouter 13.","trap":"Il faut qu'une observation demeure après retrait ; zéro n'est pas neutre sauf si m=0."},{"skill":"update","title":"Duplication ou ajout d'un bloc répétitif","identify":"On ajoute plusieurs copies d'une valeur ou toutes les valeurs d'un autre groupe.","solve":"Ajouter k fois a : (nm+ka)/(n+k). Si on duplique toute la liste, somme et effectif doublent.","example":"Dix valeurs de moyenne 10 reçoivent dix valeurs égales à 16 : (100+160)/20=13.","trap":"Dupliquer un score seulement ne conserve pas forcément la moyenne."},{"skill":"update","title":"Correction, remplacement ou déplacement d'une valeur","identify":"On corrige une valeur, la remplace, ou augmente un seul score de d ; l'effectif est constant.","solve":"Ajoutez la différence b−a (ou d) au total. m'=m+(b−a)/n.","example":"Cinq mesures de moyenne 18 : une valeur 11 devient 21. Moyenne corrigée 18+10/5=20.","trap":"N'ajoutez pas une observation supplémentaire ; « un seul score » n'est pas « chaque score »."},{"skill":"update","title":"Moyenne des valeurs retirées et exclusion des extrêmes","identify":"Une moyenne globale et celle des valeurs restantes sont données, ou les extrêmes sont explicitement retirés.","solve":"S retrait = nm − n restant × m restant. Divisez par l'effectif retiré ; pour les extrêmes, retranchez directement leurs valeurs et le nombre retiré.","example":"10 valeurs de moyenne 30, 4 restantes de moyenne 24 : les 6 retirées totalisent 300−96=204 et ont une moyenne de 34.","trap":"Soustraire 30−24 ne donne pas la moyenne des valeurs retirées."},{"skill":"transform","title":"Translation et multiplication de chaque valeur","identify":"L'énoncé dit « chaque », « toutes » ou « chacun », puis ajoute, retranche, double ou triple les valeurs.","solve":"Appliquez la transformation à la moyenne : m+b, m−b, am ou am+b.","example":"Moyenne 15 : toutes les valeurs −6 ⇒ 9 ; toutes ×3 ⇒ 45 ; toutes deviennent 2x−3 ⇒ 27.","trap":"Une correction portant sur une seule valeur ne suit pas cette règle."},{"skill":"transform","title":"Retrouver la base d'une suite translatée","identify":"Les valeurs sont x, x+d, x+2d, etc. ; moyenne donnée et x recherché.","solve":"Moyenne = x + moyenne des décalages. Pour une suite régulière de n termes, x+d(n−1)/2.","example":"x,x+4,x+8,x+12 ont une moyenne de 19 : x+6=19, donc x=13.","trap":"Ne divisez pas x par le nombre de termes : x apparaît dans chaque terme."},{"skill":"overlap","title":"Moyennes qui se recoupent","identify":"Deux groupes partagent des valeurs ; les moyennes des fenêtres et de la liste entière sont données.","solve":"Additionnez les sommes des fenêtres, retirez la somme de la liste entière ; divisez par l'effectif de l'intersection.","example":"7 valeurs de moyenne 20 ; les 6 premières de moyenne 19 et les 6 dernières de moyenne 21 : (114+126−140)/5=20.","trap":"Ne divisez pas par l'effectif d'une fenêtre ni par l'effectif total."},{"skill":"overlap","title":"Moyennes de paires","identify":"Les moyennes des paires (x,y), (y,z), (x,z) sont données.","solve":"Doublez chaque moyenne pour obtenir une somme. Additionnez les deux sommes contenant la valeur recherchée, soustrayez l'autre, puis divisez par 2.","example":"Moyennes des trois paires : 10, 13, 14 ; y=(20+26−28)/2=9.","trap":"Une moyenne de paire n'est pas sa somme."}],"quiz":[{"level":"facile","anchor":"somme","question":"Six scores ont pour moyenne 11. Quelle est leur somme ?","options":["11/6","66","55","17"],"correct":1,"explanation":"Une moyenne de 11 est obtenue en répartissant la somme sur six scores. La somme vaut 6 × 11 = 66.","alternate":"Imaginez six cases contenant chacune 11 points après redistribution : elles totalisent 66 points.","feedback":["Vous avez divisé la moyenne par l'effectif.","","Vous avez multiplié par cinq, mais il y a six scores.","Additionner moyenne et effectif ne fournit pas un total."],"variant":{"question":"Huit scores ont pour moyenne 9. Quel est leur total ?","options":["17","72","63","9/8"],"correct":1,"explanation":"S = 8 × 9 = 72."}},{"level":"facile","anchor":"somme","question":"Quelle est la moyenne de 7, 11 et 18 ?","options":["9","36","12","18"],"correct":2,"explanation":"La somme vaut 7 + 11 + 18 = 36 ; il y a trois valeurs. Moyenne = 36 ÷ 3 = 12.","alternate":"Les valeurs doivent être redistribuées en trois parts de même taille, chacune de 12.","feedback":["La somme ne donne pas ce résultat après division par trois.","36 est le total, pas la moyenne.","","18 est la valeur maximale, pas une part moyenne."],"variant":{"question":"Quelle est la moyenne de 4, 13 et 19 ?","options":["36","12","19","9"],"correct":1,"explanation":"4 + 13 + 19 = 36, puis 36 ÷ 3 = 12."}},{"level":"facile","anchor":"valeur","question":"La moyenne de 9, 12, 15 et x vaut 13. Que vaut x ?","options":["16","52","13","12"],"correct":0,"explanation":"Les quatre valeurs totalisent 4 × 13 = 52. Les trois connues totalisent 36. x = 52 − 36 = 16.","alternate":"Par rapport à 13, les écarts connus valent −4, −1 et +2, soit −3. La dernière valeur doit être 3 au-dessus de 13, donc 16.","feedback":["","52 est la somme cible, il faut en retirer les valeurs connues.","L'inconnue n'est pas nécessairement la moyenne.","12 ne complète pas le total de 52."],"variant":{"question":"La moyenne de 6, 12, 14 et x vaut 11. Que vaut x ?","options":["10","11","12","44"],"correct":2,"explanation":"Total cible 44 ; total connu 32 ; x = 12."}},{"level":"facile","anchor":"poids","question":"Une note 8 a un coefficient 2 et une note 14 un coefficient 3. Quelle est la moyenne exacte ?","options":["58/5","22/5","11","29"],"correct":0,"explanation":"La somme pondérée vaut 2 × 8 + 3 × 14 = 58 et la somme des coefficients vaut 5. Moyenne = 58/5.","alternate":"Développez les poids en cinq valeurs : 8, 8, 14, 14, 14. Leur moyenne est 58/5.","feedback":["","Vous n'avez pas répété les valeurs selon leurs coefficients.","11 est la moyenne simple des deux notes, comme si les poids étaient égaux.","Vous avez divisé le total pondéré par deux au lieu de cinq."],"variant":{"question":"Une note 10 de coefficient 3 et une note 14 de coefficient 1 : moyenne ?","options":["12","11","44","22"],"correct":1,"explanation":"(3 × 10 + 1 × 14) ÷ 4 = 44 ÷ 4 = 11."}},{"level":"facile","anchor":"poids","question":"Quatre personnes ont une moyenne de 10 ; six autres ont une moyenne de 15. Quelle est la moyenne globale ?","options":["13","25","14","25/2"],"correct":0,"explanation":"Le premier groupe totalise 40 et le second 90. Moyenne globale = 130 ÷ 10 = 13.","alternate":"Le deuxième groupe représente 60 % de l'effectif et le premier 40 %. 0,4 × 10 + 0,6 × 15 = 13.","feedback":["","25 est la somme des deux moyennes sans tenir compte des effectifs.","Le calcul pondéré 130 ÷ 10 ne donne pas 14.","25/2 est la moyenne simple de 10 et 15 malgré les effectifs différents."],"variant":{"question":"Trois élèves de moyenne 8 et cinq de moyenne 16. Moyenne globale ?","options":["12","13","24","104"],"correct":1,"explanation":"(3 × 8 + 5 × 16) ÷ 8 = 104 ÷ 8 = 13."}},{"level":"facile","anchor":"ajout","question":"Cinq scores ont pour moyenne 12. On ajoute le score 18. Quelle est la nouvelle moyenne ?","options":["18","15","30","13"],"correct":3,"explanation":"Le total passe de 60 à 78, l'effectif à six. 78 ÷ 6 = 13.","alternate":"18 dépasse l'ancienne moyenne de 6. Cet excès se répartit sur six valeurs : la moyenne monte de 1.","feedback":["La valeur ajoutée n'est pas la nouvelle moyenne.","15 résulte d'une moyenne de deux groupes supposés de même taille.","Vous avez ajouté la moyenne et le score sans calculer l'effectif.",""],"variant":{"question":"Quatre scores ont pour moyenne 10 ; on ajoute 20. Nouvelle moyenne ?","options":["12","15","14","60"],"correct":0,"explanation":"(4 × 10 + 20) ÷ 5 = 60 ÷ 5 = 12."}},{"level":"facile","anchor":"ajout","question":"Six valeurs ont pour moyenne 14. On retire une valeur 9. Quelle est la moyenne des cinq restantes ?","options":["15","14","25/2","5"],"correct":0,"explanation":"Le total devient 6 × 14 − 9 = 75. Il reste cinq valeurs, donc 75 ÷ 5 = 15.","alternate":"Le score retiré était 5 sous la moyenne de 14 : les cinq scores restants doivent chacun compenser un point.","feedback":["","Retirer une valeur inférieure à la moyenne la fait monter.","Vous avez conservé le dénominateur 6 au lieu de 5.","5 est l'effectif restant, pas la moyenne."],"variant":{"question":"Cinq valeurs ont une moyenne de 8 ; retrait d'une valeur 4. Moyenne restante ?","options":["8","9","36","7,2"],"correct":1,"explanation":"(40 − 4) ÷ 4 = 9."}},{"level":"facile","anchor":"remplacement","question":"Huit valeurs ont pour moyenne 13. On remplace 10 par 26. Quelle est la moyenne finale ?","options":["15","16","14","29"],"correct":0,"explanation":"La somme augmente de 26 − 10 = 16, répartie sur huit valeurs. La moyenne augmente de 16/8=2, passant à 15.","alternate":"Total initial 104. Corrigé : 104−10+26=120. 120÷8=15.","feedback":["","16 est l'augmentation de la somme et non la moyenne finale.","La hausse moyenne est de deux, pas d'un point.","Vous avez ajouté l'écart de 16 directement à la moyenne."],"variant":{"question":"Six valeurs ont une moyenne de 15. On remplace 8 par 20. Moyenne finale ?","options":["12","16","17","27"],"correct":2,"explanation":"La hausse du total est 12, donc la hausse moyenne est 12 ÷ 6 = 2 : 17."}},{"level":"intermediaire","anchor":"transformation","question":"La moyenne des x vaut 7. On remplace chaque valeur par 3x−4. Quelle est la nouvelle moyenne ?","options":["17","3","25","9"],"correct":0,"explanation":"Chaque valeur est transformée de la même façon. La moyenne devient 3 × 7 − 4 = 17.","alternate":"Pour n valeurs, le total initial est 7n et le nouveau 21n − 4n =17n. La division par n donne 17.","feedback":["","Vous avez seulement retranché 4.","Vous avez ajouté 4 au lieu de le retrancher.","Vous avez ajouté un écart de 2 sans appliquer le coefficient."],"variant":{"question":"La moyenne des valeurs x est 9 ; chacune devient 2x+5. Nouvelle moyenne ?","options":["14","23","18","13"],"correct":1,"explanation":"La moyenne subit la transformation 2×9+5=23."}},{"level":"intermediaire","anchor":"remplacement","question":"Huit mesures ont été annoncées à 16 de moyenne. Une valeur notée 14 devait valoir 30. Quelle est la moyenne corrigée ?","options":["32","18","16","14"],"correct":1,"explanation":"Le total augmente de 16, l'effectif ne change pas. Hausse moyenne = 16 ÷ 8 = 2 et moyenne corrigée = 18.","alternate":"Ancien total 128, nouveau 128−14+30=144. 144÷8=18.","feedback":["Vous avez ajouté 16 directement à la moyenne.","","La correction modifie le total et doit donc modifier la moyenne.","La correction est positive, la moyenne ne peut pas diminuer."],"variant":{"question":"Cinq mesures ont une moyenne de 12. Une valeur notée 6 devait valoir 21. Moyenne corrigée ?","options":["15","27","12","9"],"correct":0,"explanation":"Le total gagne 15 ; l'effectif 5 reste fixe. Moyenne = 12 + 15/5 = 15."}},{"level":"intermediaire","anchor":"poids","question":"10 a un coefficient 2, 18 un coefficient k. La moyenne est 16. Que vaut k ?","options":["12","2","6","4"],"correct":2,"explanation":"(20+18k)/(2+k)=16 ⇒ 20+18k=32+16k ⇒ 2k=12 ⇒ k=6.","alternate":"Par rapport à 16, chaque 10 a un déficit de 6 ; deux poids créent un déficit total de 12. Chaque 18 compense 2, il faut donc six poids.","feedback":["12 est le déficit total, pas le coefficient.","Deux poids égaux donneraient une moyenne de 14.","","Quatre poids à 18 compensent seulement 8 du déficit de 12."],"variant":{"question":"Une note 8 a un coefficient 3, 20 un coefficient k. Moyenne 16 : k ?","options":["4","6","8","12"],"correct":1,"explanation":"24+20k=16(3+k), d'où 4k=24 et k=6."}},{"level":"intermediaire","anchor":"ajout","question":"Un groupe de moyenne 11 passe à 13 après l'ajout d'un score 25. Quel était son effectif initial ?","options":["5","6","12","7"],"correct":1,"explanation":"11n+25=13(n+1) ⇒ 2n=12 ⇒ n=6.","alternate":"Par rapport à la moyenne finale 13, chaque ancien score manque en moyenne de 2 et le nouveau crée un excès de 12. Il faut six anciens scores.","feedback":["La nouvelle moyenne serait (55+25)/6=13⅓.","","Vous avez oublié de diviser 12 par l'écart de moyennes, 2.","7 est l'effectif final."],"variant":{"question":"Un groupe de moyenne 10 passe à 12 après l'ajout d'un score 24. Effectif initial ?","options":["5","6","7","12"],"correct":1,"explanation":"10n+24=12(n+1) ⇒ 2n=12 ⇒ n=6."}},{"level":"intermediaire","anchor":"remplacement","question":"Douze valeurs ont pour moyenne 20. On en retire quatre ; les huit restantes ont pour moyenne 18. Quelle est la moyenne des quatre retirées ?","options":["24","18","36","2"],"correct":0,"explanation":"Le total initial est 240 ; le total restant est 144. Le total retiré est 96. La moyenne retirée vaut 96 ÷ 4 = 24.","alternate":"Le groupe restant a perdu 2 points par observation par rapport à 20, soit 16. Les quatre retirées doivent compenser ce déficit par 4 chacune, soit 24 de moyenne.","feedback":["","18 est la moyenne des valeurs restantes, non des retirées.","Le total retiré vaut 96, pas 144.","Vous avez soustrait les moyennes, ce n'est pas la moyenne des retirées."],"variant":{"question":"Dix valeurs de moyenne 16 ; six restantes de moyenne 14. Moyenne des quatre retirées ?","options":["18","19","21","2"],"correct":1,"explanation":"(160 − 84) ÷ 4 = 76 ÷ 4 = 19."}},{"level":"intermediaire","anchor":"ajout","question":"Quelle valeur ajouter à une liste de moyenne 17 pour conserver exactement cette moyenne ?","options":["34","0","1","17"],"correct":3,"explanation":"L'observation ajoutée doit avoir la même valeur que la moyenne initiale : 17.","alternate":"Chaque nouvelle case doit contenir 17 pour préserver un partage équitable à 17.","feedback":["34 est le double de la moyenne ; son ajout la ferait monter.","Un zéro baisse ici la moyenne positive.","Un score de 1 ferait baisser la moyenne.",""],"variant":{"question":"Quelle valeur retirer d'une liste de moyenne 12 pour conserver la moyenne, sachant qu'il reste au moins une valeur ?","options":["0","12","1","24"],"correct":1,"explanation":"Il faut retirer une valeur égale à la moyenne : 12."}},{"level":"intermediaire","anchor":"objectif","question":"Cinq notes ont pour moyenne 10. Les suivantes valent toutes 16. Combien en faut-il au minimum pour atteindre au moins 14 ?","options":["11","9","10","5"],"correct":2,"explanation":"(50+16k)/(5+k) ≥14 ⇒ 2k≥20 ⇒ k≥10. Dix est le plus petit entier possible.","alternate":"Il manque 4 points par ancienne note pour atteindre 14, soit 20. Chaque nouvelle note apporte un excès de 2 : dix notes compensent ce déficit.","feedback":["Onze convient, mais n'est pas minimal.","Neuf laisse un déficit de deux points par rapport au total cible.","","Cinq nouveaux scores donnent une moyenne de seulement 13."],"variant":{"question":"Quatre scores de moyenne 8 ; les prochains valent 15. Nombre minimal pour atteindre au moins 12 ?","options":["4","5","6","7"],"correct":2,"explanation":"Le déficit initial est 4×(12−8)=16. Chaque ajout fournit 3 points d'excès : k≥16/3, donc 6."}},{"level":"intermediaire","anchor":"objectif","question":"Trois notes ont pour moyenne 12. Deux notes restent à obtenir, au plus 20 chacune. Quelle est la plus grande moyenne finale possible ?","options":["56/5","76/5","20","16"],"correct":1,"explanation":"Le total maximal est 3×12+2×20=76. Réparti sur cinq notes, il donne 76/5=15,2.","alternate":"Les deux notes maximales ont une moyenne de 20 et les trois anciennes 12. Leur moyenne pondérée est (36+40)/5.","feedback":["Vous avez ajouté 20 une seule fois.","","Les trois notes anciennes empêchent d'atteindre 20.","16 suppose deux groupes de même poids alors qu'ils comptent trois et deux notes."],"variant":{"question":"Quatre notes de moyenne 15 ; une seule note restante sur 20. Plus grande moyenne finale ?","options":["16","17,5","20","80"],"correct":0,"explanation":"(4×15+20) ÷ 5 = 80 ÷ 5 = 16."}},{"level":"difficile","anchor":"recoupement","question":"Cinq nombres ont pour moyenne 10. Les quatre premiers ont pour moyenne 9 et les quatre derniers 11. Quelle est la moyenne des trois nombres intérieurs ?","options":["10","20","80/3","50/3"],"correct":0,"explanation":"Le total des deux fenêtres est 36+44=80. La liste entière totalise 50. Les trois éléments intérieurs, comptés deux fois, totalisent 80−50=30. Leur moyenne est 10.","alternate":"Les deux groupes couvrent tous les nombres une fois et les trois intérieurs une deuxième fois. Enlevant une copie complète de 50, on garde exactement ces trois nombres.","feedback":["","Vous n'avez pas converti correctement la somme restante en moyenne.","Vous avez compté deux fois les valeurs communes et gardé les extrêmes.","Le total de la liste entière inclut les extrêmes ; il faut l'enlever du total des deux fenêtres."],"variant":{"question":"Sept nombres de moyenne 15 ; les six premiers de moyenne 14, les six derniers de moyenne 16. Moyenne des cinq intérieurs ?","options":["14","15","16","21"],"correct":1,"explanation":"(6×14+6×16−7×15) ÷ 5 = (84+96−105)/5 = 15."}},{"level":"difficile","anchor":"symetrie","question":"Sept entiers consécutifs ont pour moyenne 15. Quel est le plus petit ?","options":["12","9","15","11"],"correct":0,"explanation":"Le nombre central est 15, avec trois valeurs de chaque côté. Le plus petit est 15−3=12.","alternate":"Écrivez les sept nombres x à x+6. La moyenne est x+3 ; x=15−3=12.","feedback":["","L'écart entre extrêmes est six ; entre le centre et une extrémité, trois.","15 est le terme central, pas le plus petit.","Sept termes comportent trois écarts de part et d'autre du centre, pas quatre."],"variant":{"question":"Six entiers consécutifs ont pour moyenne 12,5. Quel est le plus petit ?","options":["9","10","11","12"],"correct":1,"explanation":"Les extrêmes sont séparés de cinq unités, donc chacun est à 2,5 du centre. Le plus petit vaut 10."}},{"level":"difficile","anchor":"recoupement","question":"Les moyennes de (x,y), (y,z) et (x,z) valent 8, 10 et 12. Que vaut y ?","options":["4","12","10","6"],"correct":3,"explanation":"Les sommes des paires sont 16, 20 et 24. 2y=16+20−24=12, donc y=6.","alternate":"Le total des trois nombres vaut (16+20+24)/2=30. En retirant x+z=24, on trouve y=6.","feedback":["Vous n'obtenez pas la valeur de y après soustraction des sommes.","12 est 2y, il reste à diviser par deux.","10 est la moyenne de la deuxième paire, pas nécessairement y.",""],"variant":{"question":"Les moyennes de (x,y), (y,z), (x,z) valent 11, 14 et 15. Que vaut y ?","options":["10","20","25","15"],"correct":0,"explanation":"2y=22+28−30=20 ⇒ y=10."}},{"level":"difficile","anchor":"taux","question":"Deux distances égales sont parcourues à 40 puis 80 km/h. Quelle est la vitesse moyenne exacte, en km/h ?","options":["80/3","160/3","120","60"],"correct":1,"explanation":"Prenons une distance de 80 km pour chaque partie. Les durées sont 2 h et 1 h ; distance totale 160 km, durée totale 3 h. La vitesse moyenne vaut 160/3 km/h.","alternate":"Pour deux distances égales, les vitesses ont des poids temporels inverses : 2/(1/40+1/80)=160/3.","feedback":["Vous n'avez compté qu'une des deux distances dans le total.","","Additionner les vitesses ne produit pas une vitesse moyenne.","Les durées diffèrent : la moyenne arithmétique ne convient pas."],"variant":{"question":"Deux distances égales parcourues à 30 puis 60 km/h. Vitesse moyenne ?","options":["45","40","90","20"],"correct":1,"explanation":"Prenez 60 km par tronçon : deux heures puis une heure, donc 120 ÷ 3 = 40 km/h."}},{"level":"intermediaire","anchor":"valeur","question":"Cinq scores de moyenne 14 sont suivis de deux scores égaux. La nouvelle moyenne est 16. Quelle est la valeur de chaque nouveau score ?","options":["42","16","21","14"],"correct":2,"explanation":"Le total passe de 70 à 112. Les deux nouvelles valeurs totalisent 42 et sont égales : chacune vaut 21.","alternate":"Le déficit des cinq anciens scores par rapport à la nouvelle moyenne de 16 vaut 10. Chaque nouveau score doit fournir 5 points d'excès à 16, soit 21.","feedback":["42 est la somme des deux scores.","Deux scores de 16 ne suffiraient pas à hisser une moyenne inférieure jusqu'à 16.","","Ajouter 14 conserverait l'ancienne moyenne."],"variant":{"question":"Quatre scores de moyenne 10 puis deux scores égaux donnent une moyenne de 12. Valeur de chaque nouveau score ?","options":["32","16","12","20"],"correct":1,"explanation":"Somme nouvelle 6×12=72, ancienne 40. Les deux ajoutés totalisent 32, chacun vaut 16."}},{"level":"difficile","anchor":"symetrie","question":"Six valeurs ont pour moyenne 19. On retranche 15 à chacune. Quelle est la somme des six écarts obtenus ?","options":["4","24","90","114"],"correct":1,"explanation":"Chaque écart moyen vaut 19−15=4. La somme vaut 6×4=24.","alternate":"Le total initial est 6×19=114. On retranche six fois 15, soit 90, ce qui donne 24.","feedback":["4 est l'écart moyen, non leur somme.","","90 est la quantité totalisée des valeurs retranchées.","114 est la somme initiale."],"variant":{"question":"Sept valeurs ont pour moyenne 17. On soustrait 20 à chacune. Somme des écarts ?","options":["−3","21","−21","119"],"correct":2,"explanation":"7 × (17−20)=−21."}},{"level":"difficile","anchor":"transformation","question":"La moyenne des quatre valeurs x, x+6, x+12, x+18 vaut 21. Que vaut x ?","options":["9","12","15","21"],"correct":1,"explanation":"La moyenne des décalages 0, 6, 12, 18 vaut 9. La moyenne est x+9=21, donc x=12.","alternate":"Suite régulière : moyenne = [x+(x+18)]/2 = x+9. Résoudre x=21−9=12.","feedback":["9 est le décalage moyen.","","Vous avez soustrait un seul pas au lieu du décalage moyen.","21 correspond à la moyenne des quatre termes."],"variant":{"question":"La moyenne de x, x+8, x+16 et x+24 vaut 30. Combien vaut x ?","options":["12","16","18","30"],"correct":2,"explanation":"x+12=30 ⇒ x=18."}}],"format":45,"sourceId":"quant-moyennes","videoSections":["definition","somme","valeur","poids","ajout","remplacement","transformation","objectif","recoupement","symetrie","taux"]}
-->

# Puissances et racines

<!-- lesson-format:v45 -->

## Qu’est-ce qu’une puissance et une racine ? {#definition}

Une **puissance** exprime un produit de facteurs tous égaux. Dans **2³**, 2 est la **base** et 3 est l’**exposant** : il y a trois facteurs égaux à 2. On écrit 2³ = 2 × 2 × 2 = 8. Ce n’est pas la multiplication 2 × 3.

La **racine carrée** fait le chemin inverse pour une quantité non négative. Demander √49, c’est chercher le nombre non négatif qui, multiplié par lui-même, donne 49. Le résultat est 7, puisque 7 × 7 = 49. Autrement dit, une puissance construit une quantité ; la racine permet de retrouver une dimension ou un facteur lorsque l’on connaît le résultat.

![2³ comporte trois facteurs égaux à 2 ; chaque multiplication construit la puissance suivante.](assets/07-v45-a.svg)

2³ comporte trois facteurs égaux à 2 ; chaque multiplication construit la puissance suivante.

### Un sol à carreler

Vous achetez 49 carreaux identiques pour couvrir une petite surface carrée. Il n’est pas nécessaire de les disposer un par un pour savoir combien de carreaux mettre sur chaque côté : cherchez le nombre qui, multiplié par lui-même, donne 49. Comme 7² = 49, il y aura **sept carreaux par côté**. La racine carrée permet de retrouver le côté à partir de l’aire du carré.

![Le carré de 49 carreaux se dispose en sept rangées de sept. Chaque côté comporte √49 = 7 carreaux.](assets/07-v45-b.svg)

Le carré de 49 carreaux se dispose en sept rangées de sept. Chaque côté comporte √49 = 7 carreaux.

Si vous doublez la longueur des deux côtés, l’aire est multipliée par 2 × 2 = 2² = 4, et non par 2. Dans une situation concrète, cela explique pourquoi les dimensions et les surfaces ne grandissent pas au même rythme.

Dans les Psychométriques, ce même mécanisme se cache souvent derrière des écritures dont les valeurs paraissent grandes. Vous n’avez pas besoin de calculer leur résultat intermédiaire : réécrire la quantité sous une forme qui révèle ses facteurs suffit.

### Une question type Psychométriques

Quelle puissance de 2 vaut (4³ × 2⁴) ÷ 8² ?

1.  2²
2.  2³
3.  2⁴
4.  2⁸

**Correction expliquée.** On reconnaît que 4 = 2² et 8 = 2³. Le numérateur vaut donc (2²)³ × 2⁴ = 2⁶ × 2⁴ = 2¹⁰. Le dénominateur vaut (2³)² = 2⁶. Le quotient est 2¹⁰⁻⁶ = **2⁴ (réponse C)**. Nous avons seulement manipulé les exposants ; aucun calcul de grandes puissances n’a été nécessaire.

Pour retrouver ces raccourcis dans tous les énoncés, il faut d’abord reconnaître ce qu’expriment les notations, puis apprendre à distinguer les opérations avant de choisir un calcul.

## Reconnaître la base, l’exposant et le signe {#base-signe}

Reprenons le carré du sol : la puissance indique combien de facteurs identiques sont multipliés. Mais la base n’est pas toujours un entier positif. Il faut repérer ce qui est exactement élevé à la puissance.

### Lire la puissance correctement

Pour un réel a et un entier n ≥ 1, a^(n) est le produit de n facteurs égaux à a. Ainsi a¹ = a et 3⁴ = 3 × 3 × 3 × 3 = 81. L’exposant est le *nombre* de facteurs, pas un facteur supplémentaire.

| Écriture | Produit ou opération      | Valeur |
|----------|---------------------------|--------|
| 2⁴       | 2 × 2 × 2 × 2             | 16     |
| (−2)⁴    | (−2) × (−2) × (−2) × (−2) | 16     |
| (−2)³    | (−2) × (−2) × (−2)        | −8     |
| −2⁴      | −(2 × 2 × 2 × 2)          | −16    |

Lorsqu’une base est strictement négative, une puissance entière paire est positive et une puissance entière impaire est négative. Si la base est zéro et l’exposant entier strictement positif, le résultat est zéro. Sans parenthèses, la puissance est calculée avant le signe moins : −2⁴ signifie −(2⁴).

### Exemple corrigé : le même chiffre, deux valeurs

(−4)² = 16, mais −4² = −16. En revanche, (−4)³ = −64 et −(4³) = −64. Ces deux dernières valeurs coïncident en raison de la parité impaire de 3, pas parce que les parenthèses seraient facultatives. Par conséquent, −3² + (−3)² = −9 + 9 = 0.

Les parenthèses distinguent aussi (ab)^(n) de ab^(n). Dans une tour d’exposants, 2^((3²)) = 2⁹, tandis que (2³)² = 2⁶ : l’ordre des calculs change la valeur.

Une fois la base bien identifiée, les expressions peuvent être beaucoup plus longues sans être plus difficiles : vous pouvez combiner les facteurs sans développer toute la puissance.

## Transformer les produits et les quotients sans développer {#regles-puissances}

Chaque règle de puissance correspond à une organisation des facteurs. Si deux puissances ont la même base, on peut réunir leurs facteurs ; si l’une est au dénominateur, on peut simplifier les facteurs communs. Il n’est pas nécessaire de retenir des règles arbitraires.

### Pourquoi les exposants s’additionnent dans un produit

2³ × 2² = (2 × 2 × 2) × (2 × 2) = 2⁵. Trois facteurs et deux facteurs forment cinq facteurs. C’est la raison de a^(m)a^(n) = a^(m+n).

![Dans 3⁵ ÷ 3³, trois facteurs identiques s’annulent. Il reste deux facteurs de 3, soit 3² = 9.](assets/07-v45-c.svg)

Dans 3⁵ ÷ 3³, trois facteurs identiques s’annulent. Il reste deux facteurs de 3, soit 3² = 9.

Dans un quotient, on supprime les facteurs identiques. Par exemple, 3⁵/3³ = 3² = 9. La condition a ≠ 0 empêche une division par zéro.

### Les cinq gestes à connaître

| Structure                 | Identité                | Exemple expliqué      |
|---------------------------|-------------------------|-----------------------|
| Même base, produit        | a^(m)a^(n) = a^(m+n)    | 2³ × 2⁴ = 2⁷          |
| Même base, quotient       | a^(m)/a^(n) = a^(m−n)   | 2⁹/2⁵ = 2⁴ = 16       |
| Puissance d’une puissance | (a^(m))^(n) = a^(mn)    | (2³)⁴ = 2¹²           |
| Puissance d’un produit    | (ab)^(n) = a^(n)b^(n)   | (2 × 3)² = 4 × 9 = 36 |
| Puissance d’un quotient   | (a/b)^(n) = a^(n)/b^(n) | (2/3)² = 4/9          |

Ces règles sont valables pour des exposants entiers quand toutes les écritures sont définies. Toute base dans un dénominateur doit être non nulle ; les puissances négatives exigent également une base non nulle. Pour une puissance d’un quotient, b ≠ 0. Les produits de puissances de zéro d’exposants strictement positifs sont permis.

### Exemple corrigé : plusieurs règles successives

(3²)⁴/3⁵ = 3^(2×4−5) = 3³ = 27. L’ordre est clair : la puissance de la puissance multiplie les exposants ; le quotient soustrait ensuite. En comparant 2⁹ − 2⁵ au quotient précédent, on trouve 512 − 32 = 480 et non 16 : le signe moins n’est pas une division.

### Ni même base ni même exposant ?

Quand l’exposant est commun, 2³ × 5³ = (2 × 5)³ = 1 000. Quand seuls certains facteurs se correspondent, 2³ × 5² = 2 × (2 × 5)² = 200. On choisit la structure qui existe réellement.

Le quotient peut produire un exposant plus petit que zéro. Pour comprendre ce que cela signifie, continuons la suite des puissances vers la gauche.

## Comprendre les exposants zéro et négatifs {#zero-negatif}

Diviser une puissance de base non nulle a par a revient à diminuer son exposant de 1. Si cette règle est cohérente, a²/a = a¹, puis a¹/a = a⁰ = 1 et enfin a⁰/a = a⁻¹ = 1/a. C’est ce mécanisme qui explique les exposants particuliers.

![En reculant d’un exposant, on divise chaque fois par 2 : 2² = 4, 2¹ = 2, 2⁰ = 1, 2⁻¹ = 1/2 et 2⁻² = 1/4.](assets/07-v45-d.svg)

En reculant d’un exposant, on divise chaque fois par 2 : 2² = 4, 2¹ = 2, 2⁰ = 1, 2⁻¹ = 1/2 et 2⁻² = 1/4.

Pour a ≠ 0, **a⁰ = 1** et **a^(−n) = 1/a^(n)** pour n entier strictement positif. L’exposant négatif désigne l’inverse, pas l’opposé. Par exemple, 2⁻³ = 1/8, non −8 ; (−2)⁻³ = −1/8 à cause du signe de la base.

### Exemples corrigés : fractions et domaine

(3/4)⁻² = (4/3)² = 16/9. Inverser une fraction revient à échanger son numérateur et son dénominateur. De même, 5⁰ = 1, 5⁻² = 1/25 et (2/3)⁻¹ = 3/2.

Le nombre 0 n’a pas d’inverse : 0⁻¹ n’est pas défini. Dans ce chapitre, 0⁰ n’est pas défini non plus. Seules les puissances entières strictement positives de zéro valent zéro.

Dans 2⁰ + 2² × 2⁻², le produit des puissances vaut 2⁰ = 1. La somme vaut 1 + 1 = **2**. Ce dernier exemple nous conduit à une autre distinction essentielle : le produit et la somme ne se transforment pas de la même manière.

## Factoriser une somme ou une différence de puissances {#sommes-puissances}

Une somme de puissances n’est pas un produit de facteurs. Quand vous voyez le signe + ou −, commencez par examiner les termes plutôt que d’appliquer la règle d’addition des exposants.

2⁵ + 2⁵ représente deux copies de 2⁵ : 2 × 2⁵ = **2⁶**. Ce n’est pas 2¹⁰, qui serait le produit des deux puissances. De même, cinq copies de 5⁴ donnent 5 × 5⁴ = 5⁵.

Pour a non nul et des exposants entiers m ≥ n ≥ 0, sortir le facteur commun a^(n) donne a^(m) ± a^(n) = a^(n)(a^(m−n) ± 1). C’est une utilisation ordinaire de la distributivité.

### Exemple corrigé : la structure invisible au premier regard

(3⁵ + 3³)/3³ = 3³(3² + 1)/3³ = 9 + 1 = **10**. Avec une différence au numérateur, le résultat serait 9 − 1 = **8**. La simplification concerne le facteur commun à *tout* le numérateur, pas un terme choisi au hasard.

| Égalité           | Vraie ou fausse ? Pourquoi ?           |
|-------------------|----------------------------------------|
| 3⁴ + 3⁴ = 3⁸      | Fausse : la somme vaut 162.            |
| 3⁴ × 3⁴ = 3⁸      | Vraie : c’est un produit de même base. |
| (3⁴ + 3²)/3² = 10 | Vraie : 3² + 1 = 10.                   |
| 3⁴ + 3⁴ + 3⁴ = 3⁵ | Vraie : trois copies donnent 3 × 3⁴.   |

Pour utiliser les règles de puissances lorsque les bases ne sont pas immédiatement identiques, il faut maintenant apprendre à reconnaître leur parenté.

## Changer de base pour comparer ou retrouver un exposant {#base-commune}

Imaginez que 4 et 8 soient deux écritures construites avec le même facteur premier 2. Les réécrire dans ce langage commun permet d’appliquer les transformations précédentes.

| Base commune | Écritures utiles                    |
|--------------|-------------------------------------|
| 2            | 4 = 2² ; 8 = 2³ ; 16 = 2⁴ ; 32 = 2⁵ |
| 3            | 9 = 3² ; 27 = 3³ ; 81 = 3⁴          |
| 5            | 25 = 5² ; 125 = 5³                  |
| Inverse      | 1/2 = 2⁻¹ ; 1/3 = 3⁻¹               |

### Retrouver l’exposant dans une égalité

Si 4^(x−1) × 2^(x+1) = 2⁵, l’écriture de 4 en base 2 donne 2^(2x−2+x+1) = 2^(3x−1) = 2⁵. D’où 3x − 1 = 5, puis **x = 2**. Vérification : 4 × 8 = 32 = 2⁵.

De même, 9^(x)/3^(x+1) = 27 conduit à 3^(x−1) = 3³, donc x = 4. Avec (1/2)^(x) = 8⁵, on obtient 2^(−x) = 2¹⁵, soit x = −15.

Comparer les exposants dans a^(u) = a^(v) est légitime pour une base réelle a \> 0 et a ≠ 1. Si a = 1, les puissances valent toujours 1 ; si a = −1 avec des exposants entiers, seule leur parité est visible. Une égalité n’impose pas alors u = v.

### Comparer sans calculer les grands nombres

Si a \> 1, augmenter l’exposant augmente la puissance ; si 0 \< a \< 1, augmenter l’exposant diminue la puissance. Ainsi (1/3)⁴ \< (1/3)², car deux divisions supplémentaires par 3 rendent le résultat plus petit.

Si les bases ne se ramènent pas naturellement au même nombre, cherchez un exposant commun positif. 2¹² = 8⁴ et 3⁸ = 9⁴. Comme 8 \< 9, on sait que 2¹² \< 3⁸. On ne compare pas les exposants 12 et 8 isolément.

Les puissances permettent maintenant de représenter efficacement des très grandes et des très petites quantités. Avant d’aborder le chemin inverse de la racine, voyons une écriture quotidienne des puissances de dix.

## Représenter les grands et les petits nombres {#notation-scientifique}

La notation scientifique sépare la taille d’un nombre de ses chiffres significatifs. Une valeur réelle non nulle s’écrit c × 10^(n), avec n entier et 1 ≤ \|c\| \< 10. Pour une valeur positive, 1 ≤ c \< 10. Zéro s’écrit 0 ; il n’a pas de forme scientifique normalisée avec un coefficient de valeur absolue au moins 1.

| Nombre   | Écriture scientifique | Explication                                                                    |
|----------|-----------------------|--------------------------------------------------------------------------------|
| 72 000   | 7,2 × 10⁴             | Déplacer la virgule de quatre rangs vers la droite pour multiplier par 10 000. |
| 0,00072  | 7,2 × 10⁻⁴            | Déplacer de quatre rangs vers la gauche.                                       |
| 48 × 10⁵ | 4,8 × 10⁶             | Le coefficient est divisé par 10, la puissance est multipliée par 10.          |

### Calculer sans revenir à tous les zéros

(3 × 10⁴)(4 × 10⁻²) = 12 × 10² = **1,2 × 10³**. Pour un quotient, divisez les coefficients et soustrayez les exposants, puis normalisez. Une somme exige d’abord une même puissance : 3 × 10⁴ + 4 × 10³ = (3 + 0,4) × 10⁴ = 3,4 × 10⁴.

Deux applications supplémentaires : 0,00056 = 5,6 × 10⁻⁴ ; 32 × 10⁻⁵ = 3,2 × 10⁻⁴. Le signe de l’exposant indique la taille relative à l’unité de la puissance de dix, pas le signe du nombre.

Nous savons maintenant manipuler l’opération qui construit des puissances. Pour revenir d’un carré à une dimension, utilisons la racine, en prenant soin de ne pas réintroduire un signe effacé.

## Comprendre la racine carrée et la valeur absolue {#racine-principale}

Une racine carrée n’est pas l’ensemble des solutions d’une équation. Pour a ≥ 0, √a désigne l’unique nombre réel non négatif dont le carré est a. Si a \< 0, √a n’existe pas dans les réels.

![Carré et racine : 4² et (−4)² valent tous les deux 16. La racine de 16 revient à 4, jamais à −4.](assets/07-v45-e.svg)

Carré et racine : 4² et (−4)² valent tous les deux 16. La racine de 16 revient à 4, jamais à −4.

La puissance carrée efface le signe : (−4)² = 4² = 16. La racine ne peut pas savoir quel signe était présent. Elle revient à 4, et non à −4. Par conséquent, **√(x²) = \|x\|** pour tout réel x. Dans l’autre sens, (√a)² = a pour a ≥ 0.

### Valeur d’une expression et solutions d’une équation

| Écriture | Ce qui est demandé                   | Résultat        |
|----------|--------------------------------------|-----------------|
| √25      | Valeur de la racine principale       | 5               |
| x² = 25  | Toutes les valeurs réelles possibles | x = −5 ou x = 5 |
| √((−5)²) | Valeur absolue de −5                 | 5               |

### Exemple corrigé : une expression à l’intérieur du carré

Comme √26 \> 5, l’expression 5 − √26 est négative. Ainsi √((5 − √26)²) = \|5 − √26\| = **√26 − 5**. Même raisonnement pour √((3 − √10)²) = √10 − 3. En revanche, les solutions de x² = 10 sont −√10 et √10 : c’est une équation, et non la valeur d’une racine.

Si x = −2, √(x²) + x³/x² = 2 + (−2) = 0 : on peut simplifier le quotient car x ≠ 0, mais la racine rend la valeur non négative.

Cette règle de signe nous accompagne dans la simplification des racines : lorsque vous sortez un facteur carré, vérifiez que la quantité qui sort est non négative.

## Extraire les carrés parfaits des produits et quotients {#extraire-carres}

Une racine irrationnelle n’est pas un nombre que l’on doit forcément arrondir. On peut souvent la transformer en un coefficient entier multiplié par une racine plus simple. Le carré parfait est la clef : c’est un entier dont la racine est entière, comme 4, 9, 16, 25, 36, 49, 64, 81 et 100.

### Produit et quotient sous une racine

Pour a,b ≥ 0, √a × √b = √(ab). Pour a ≥ 0 et b \> 0, √(a/b) = √a/√b. En effet, les produits ou quotients de racines principales sont non négatifs ; en les élevant au carré, on retrouve le produit ou le quotient initial. Le domaine fait partie de la règle.

![Pour √72, décomposez 72 = 36 × 2 = 6² × 2. La paire de facteurs 6 sort une seule fois.](assets/07-v45-f.svg)

Pour √72, décomposez 72 = 36 × 2 = 6² × 2. La paire de facteurs 6 sort une seule fois.

√72 = √(36 × 2) = √36 × √2 = **6√2**. On cherche le plus grand carré parfait qui divise 72, ou l’on décompose en facteurs premiers : 72 = 2³ × 3² = 2² × 3² × 2. Chaque paire sort une seule fois ; il reste 2 sous la racine.

### Exemples corrigés

- √180 = √(36 × 5) = 6√5 ; les facteurs restants ne contiennent plus de carré parfait supérieur à 1.
- √50/√2 = √(50/2) = √25 = 5.
- √(25 × 4) = 5 × 2 = 10 ; √(36/9) = 2.
- √(9x²) = 3\|x\| et non 3x pour tout réel x, car x peut être négatif.

Deux nombres négatifs peuvent donner un produit positif sans que leur racine séparée existe : √((−2) × (−8)) = 4, mais √(−2) × √(−8) n’est pas une écriture réelle autorisée.

Une fois la racine simplifiée, elle peut parfois rencontrer une autre racine avec la même partie irrationnelle. C’est alors seulement que l’addition devient simple.

## Regrouper les racines et développer leurs carrés {#combiner-racines}

Les racines obéissent aux règles algébriques usuelles, mais l’addition ne traverse pas le signe racine. √9 + √16 = 3 + 4 = 7, alors que √(9 + 16) = 5. Si les termes ont la même partie radicale après simplification, on peut pourtant les réunir comme des unités semblables.

### Regrouper seulement les termes semblables

√18 + √72 = 3√2 + 6√2 = **9√2**. Le coefficient compte les copies d’une même quantité √2 : trois copies plus six copies donnent neuf copies. On ne peut pas regrouper √2 + √3 par la même méthode.

Exemple corrigé : √12 + √27 − √3 = 2√3 + 3√3 − √3 = **4√3**. Les trois parties radicales sont identiques après extraction des carrés parfaits.

### Le carré d’une somme ou d’une différence

![Le carré (u + v)² est constitué de u², de v² et de deux rectangles chacun égaux à uv. Le terme 2uv ne peut pas disparaître.](assets/07-v45-g.svg)

Le carré (u + v)² est constitué de u², de v² et de deux rectangles chacun égaux à uv. Le terme 2uv ne peut pas disparaître.

(u + v)² = u² + 2uv + v² et (u − v)² = u² − 2uv + v². Si u = √a et v = √b (a,b ≥ 0), les carrés deviennent a et b, mais le produit uv reste √(ab).

- (√3 + 1)² = 3 + 2√3 + 1 = **4 + 2√3**, non 4.
- (√7 − √2)² = 7 + 2 − 2√14 = **9 − 2√14**.
- (√5 + 1)² + (√5 − 1)² = (6 + 2√5) + (6 − 2√5) = **12**. Les termes croisés sont présents, puis s’annulent.

Ces développements produisent souvent des racines que l’on souhaite comparer sans les arrondir. Apprenons à les encadrer à l’aide des carrés voisins.

## Encadrer une racine et comparer des quantités exactes {#encadrer-comparer}

Le carré conserve l’ordre lorsque les deux nombres comparés sont non négatifs. Comme 7² = 49 et 8² = 64, la quantité 60 se situe entre 49 et 64. Sa racine se situe donc entre 7 et 8.

![7² = 49 et 8² = 64. Comme 49 \< 60 \< 64, la racine √60 est strictement entre 7 et 8.](assets/07-v45-h.svg)

7² = 49 et 8² = 64. Comme 49 \< 60 \< 64, la racine √60 est strictement entre 7 et 8.

La partie entière de √60 vaut 7 : c’est le plus grand entier inférieur ou égal à √60. Pour √64 = 8, la partie entière vaut 8 mais le plus grand entier *strictement inférieur* est 7. Le mot « strictement » change la réponse lorsque la racine est entière.

### Comparer deux valeurs non négatives

3√2 et √19 sont non négatives ; leurs carrés sont respectivement 18 et 19. On en déduit 3√2 \< √19 sans approximation. De même, 5√2 \> 7 parce que 50 \> 49. Attention : élever au carré une inégalité entre nombres de signes quelconques n’est pas toujours une opération qui conserve l’ordre : −5 \< 2, mais 25 \> 4.

Exemples corrigés : 6² = 36 \< 48 \< 49 = 7², donc la partie entière de √48 vaut 6. √49 = 7 ; le plus grand entier strictement inférieur est 6. Enfin (3 + 1)² − 3² = (4 − 3)(4 + 3) = 7 : lorsque deux carrés sont voisins, leur différence est la somme des deux bases.

### Valeur exacte ou arrondi ?

Une valeur exacte ne s’écrit pas avec une approximation. Conserver √13 lorsqu’aucun arrondi n’est demandé. Au centième, 3,605² \< 13 \< 3,615², donc √13 ≈ 3,61. Les symboles = et ≈ ne sont pas interchangeables. Arrondissez seulement le résultat final.

Le dernier exemple de différence de carrés annonce une structure particulièrement utile, quand les racines apparaissent dans une expression à deux termes ou au dénominateur.

## Utiliser les conjugués et rationaliser un dénominateur {#conjugues}

Deux expressions u + v et u − v ont les mêmes termes, mais un signe opposé entre eux. Elles sont dites **conjuguées**. Leur produit est remarquable :

(u + v)(u − v) = u² − uv + uv − v² = **u² − v²**.

Les termes croisés s’annulent. Par exemple, (√7 + √5)(√7 − √5) = 7 − 5 = **2**. Ce résultat permet de simplifier certaines fractions en éliminant la racine du dénominateur.

### Multiplier par 1 sous une forme utile

Pour transformer 1/(√10 + 3), le conjugué du dénominateur est √10 − 3. On multiplie le numérateur et le dénominateur par ce même nombre, qui est non nul :

1/(√10 + 3) = (√10 − 3)/((√10 + 3)(√10 − 3)) = (√10 − 3)/(10 − 9) = **√10 − 3**.

Comme la fraction est multipliée par (√10 − 3)/(√10 − 3) = 1, sa valeur n’a pas changé. Si le facteur choisi est nul, cette manipulation est interdite. L’expression de départ doit elle aussi avoir un dénominateur non nul.

### Exemples corrigés

1/(√5 + 2) = (√5 − 2)/(5 − 4) = √5 − 2. On retrouve la même égalité en vérifiant le produit des conjugués : (√5 + 2)(√5 − 2) = 1 ; les deux facteurs sont donc inverses.

Pour 1/√a avec a \> 0, multiplier en haut et en bas par √a donne √a/a. Pour a = 0, la fraction initiale n’existe pas. Dernier raccourci : 1/(√10 + 3) + 3 = √10 − 3 + 3 = √10.

Nous pouvons maintenant transformer et comparer des expressions fixes. Lorsque ces expressions contiennent une inconnue, les transformations doivent encore respecter les conditions d’existence et ne pas créer de solutions fausses.

## Résoudre une équation ou un système contenant des racines {#equations-racines}

Dans une équation, l’objectif n’est plus seulement de changer une écriture, mais de déterminer les valeurs qui rendent l’égalité vraie. Il faut donc vérifier que chaque valeur appartient au domaine d’origine.

### Élever au carré, puis contrôler les candidats

Résolvons √(x + 2) = x. La racine carrée est non négative : x doit être ≥ 0, ce qui garantit également x + 2 ≥ 0. En élevant au carré, x + 2 = x², donc (x − 2)(x + 1) = 0. On obtient deux candidats, 2 et −1.

| Candidat | Substitution dans l’équation d’origine | Conclusion |
|----------|----------------------------------------|------------|
| 2        | √(2 + 2) = 2                           | Solution   |
| −1       | √(−1 + 2) = 1 ≠ −1                     | À rejeter  |

La seule solution réelle est x = 2. Dans √(x + 6) = x, les candidats du carré sont 3 et −2, et seul 3 convient : √9 = 3 tandis que √4 = 2 ≠ −2. Élever au carré peut donc perdre une information de signe.

### Créer une inconnue intermédiaire

Lorsque √x + √y = 5 et √x − √y = 1, posez u = √x et v = √y, avec u,v ≥ 0. Les équations deviennent u + v = 5 et u − v = 1. En les additionnant, 2u = 6, donc u = 3 ; puis v = 2. Il faut revenir à ce que l’énoncé demande : x = u² = 9 et y = v² = 4, d’où **xy = 36**, et non 6.

Les racines d’ordre impair vont finalement compléter le chapitre : contrairement à une racine carrée, une racine cubique réelle peut porter sur une valeur négative.

## Comprendre les racines cubiques et les exposants fractionnaires {#racines-cubiques-fractionnaires}

Multiplier trois fois −2 par lui-même donne (−2)³ = −8. Un cube conserve le signe de sa base. La racine cubique réelle ∛a est donc définie pour tout réel a, et ∛(−8) = −2. Contrairement à x² = 25, une équation x³ = a a une seule solution réelle.

| Racine           | Exemple               | Domaine réel                        |
|------------------|-----------------------|-------------------------------------|
| Racine carrée    | √64 = 8               | Radicande ≥ 0, résultat non négatif |
| Racine cubique   | ∛64 = 4 ; ∛(−27) = −3 | Tout réel                           |
| Racine quatrième | ⁴√81 = 3              | Radicande ≥ 0, résultat non négatif |

### Un exposant fractionnaire combine une racine et une puissance

Pour a \> 0 et un rationnel m/n avec n entier positif, a^(m/n) = (ⁿ√a)^(m). Par conséquent, 16^(3/4) = (⁴√16)³ = 2³ = 8. Le dénominateur indique le degré de la racine ; le numérateur indique la puissance.

Un exposant fractionnaire négatif ajoute l’inverse : 27^(−2/3) = 1/(∛27)² = 1/9. Autres exemples : 81^(1/4) = 3, 8^(−2/3) = 1/4. √(−27) n’existe pas dans les réels, alors que ∛(−27) = −3. Pour les bases négatives, vérifiez le degré de la racine et le domaine de chaque expression plutôt que d’appliquer mécaniquement les lois d’exposants réels.

### La structure avant le calcul

Ce chapitre peut se résumer à trois questions. Quelle opération voyez-vous (produit, quotient, somme ou égalité) ? Les bases ou les parties radicales peuvent-elles être rendues communes ? Le signe et le domaine permettent-ils la transformation envisagée ? Ces trois réflexes évitent les règles fausses telles que √(a + b) = √a + √b, √(x²) = x pour tout réel x ou a⁻² = −a². Leurs contre-exemples respectent le domaine : a = 9,b = 16 donnent 5 contre 7 ; x = −3 donne 3 contre −3 ; a = 2 donne 1/4 contre −4.

Vous disposez maintenant de toute la boîte à outils. Les situations suivantes montrent comment choisir le geste à partir des formulations qui reviennent dans la banque d’exercices.

<!-- lesson-v45-data
{"subtitle":"Reconnaître la structure et conserver la valeur exacte, sans développer inutilement.","skills":[{"slug":"exponents","title":"Combiner des puissances et leurs exposants","count":155,"description":"Reconnaître la base et le signe, simplifier les produits et quotients, traiter les exposants nuls ou négatifs, factoriser une somme, écrire en notation scientifique."},{"slug":"radical","title":"Extraire ou simplifier une racine en tenant compte du signe","count":85,"description":"Trouver une racine carrée ou cubique, extraire un carré parfait, simplifier une racine de carré sans perdre les conditions de signe."},{"slug":"combine","title":"Combiner des racines dans un produit, une somme ou un carré","count":50,"description":"Multiplier, additionner et soustraire des racines ; développer des carrés de sommes ou de différences en conservant les termes croisés."},{"slug":"compare","title":"Comparer des puissances ou encadrer une racine","count":50,"description":"Réécrire dans une base commune, comparer des puissances exactes, encadrer une racine entre deux carrés et déterminer sa partie entière."},{"slug":"conjugate","title":"Utiliser un conjugué ou rationaliser un dénominateur","count":30,"description":"Identifier une différence de carrés, utiliser les conjugués et transformer une fraction avec racine au dénominateur."},{"slug":"equation","title":"Résoudre une équation portant sur des puissances ou des racines","count":30,"description":"Résoudre une égalité de puissances, vérifier le domaine d’une équation avec racine, simplifier un système à l’aide de nouvelles inconnues."}],"patterns":[{"skill":"exponents","title":"Calculer une puissance et lire le signe","identify":"Une puissance isolée, souvent un signe − devant ou dans les parenthèses.","solve":"Identifiez la base avant de calculer. Pour une base strictement négative, un exposant entier positif pair rend le résultat positif ; un exposant impair le rend négatif.","example":"(−3)² = 9 ; −3² = −9 ; (−3)³ = −27.","trap":"Ne confondez pas (−3)² avec −(3²). La base zéro ne donne pas un résultat strictement positif."},{"skill":"exponents","title":"Produit de puissances de même base","identify":"Des facteurs multipliés ont une même base ou peuvent être écrits sous une même base.","solve":"Additionnez les exposants des facteurs, après avoir vérifié que les bases sont identiques.","example":"2³ × 2⁴ = 2⁷ = 128.","trap":"Ne multipliez pas les exposants dans un produit de puissances."},{"skill":"exponents","title":"Quotient ou exposant manquant","identify":"Une division comporte des puissances de même base, parfois avec un exposant inconnu.","solve":"Soustrayez l’exposant du dénominateur de celui du numérateur ; exigez une base non nulle.","example":"10⁹/100 = 10⁹/10² = 10⁷, donc n = 7.","trap":"Ne divisez pas les exposants et ne soustrayez pas dans l’ordre inverse."},{"skill":"exponents","title":"Puissance d’une puissance","identify":"Une parenthèse contient déjà une puissance, et tout le bloc est élevé à un autre exposant.","solve":"Multipliez les exposants, puisque chaque puissance intérieure est répétée autant de fois que l’exposant extérieur.","example":"(2²)³ = 2⁶ = 64.","trap":"Ne confondez pas (2²)³ = 2⁶ avec 2^(2³) = 2⁸."},{"skill":"exponents","title":"Puissance d’un produit ou d’un quotient","identify":"Une multiplication ou une division entière se trouve à l’intérieur des parenthèses.","solve":"Élevez chaque facteur, ou chacun des termes du quotient, au même exposant ; vérifiez le dénominateur.","example":"(2 × 3)² = 2² × 3² = 36 ; (2/3)² = 4/9.","trap":"Ne distribuez pas la puissance sur une addition."},{"skill":"exponents","title":"Exposants nuls et négatifs","identify":"Un 0 ou un signe − apparaît à l’exposant.","solve":"Pour une base non nulle, a⁰ = 1 et a⁻ⁿ = 1/aⁿ. Inversez avant de calculer si cela aide.","example":"2⁰ + 2² × 2⁻² = 1 + 1 = 2 ; (3/4)⁻¹ = 4/3.","trap":"L’exposant négatif ne rend pas la base négative. 0⁻¹ et 0⁰ ne sont pas définis ici."},{"skill":"exponents","title":"Changer de base avant de combiner","identify":"Les bases sont des puissances de 2, 3 ou 5, ou leurs inverses.","solve":"Réécrivez chaque base dans un même langage, puis appliquez les règles du produit, du quotient ou de la puissance d’une puissance.","example":"4³ × 8 = (2²)³ × 2³ = 2⁶ × 2³ = 2⁹.","trap":"N’additionnez jamais des exposants simplement parce que des nombres sont multipliés."},{"skill":"exponents","title":"Compte de copies identiques","identify":"Le même terme aⁿ apparaît plusieurs fois avec des signes +.","solve":"Comptez les copies, puis multipliez le coefficient par la puissance commune. Si le coefficient est une puissance de la même base, regroupez.","example":"Cinq copies de 5⁴ = 5 × 5⁴ = 5⁵.","trap":"Additionner cinq fois une puissance ne revient pas à multiplier cinq puissances."},{"skill":"exponents","title":"Somme ou différence sur un quotient","identify":"Une somme ou une différence de puissances de même base est divisée par une puissance de cette base.","solve":"Factorisez le plus petit exposant ou distribuez la division à chaque terme, si le dénominateur est non nul.","example":"(3⁵ − 3³)/3³ = 3² − 1 = 8 ; (3³ + 3²)/3² = 3 + 1 = 4.","trap":"Ne simplifiez pas un seul terme sans traiter les autres."},{"skill":"exponents","title":"Notation scientifique et ordre de grandeur","identify":"Un coefficient est multiplié par une puissance de 10, ou vous devez transformer un nombre décimal.","solve":"Déplacez la virgule pour avoir 1 ≤ |c| < 10 et compensez dans l’exposant. Pour un produit, multipliez les coefficients puis additionnez les exposants.","example":"0,00084 = 8,4 × 10⁻⁴ ; 32 × 10⁻⁵ = 3,2 × 10⁻⁴.","trap":"Le coefficient 32 ne donne pas une notation normalisée ; l’exposant −4 n’indique pas un nombre négatif."},{"skill":"compare","title":"Même exposant, bases différentes","identify":"Deux puissances partagent déjà un exposant positif ou peuvent le faire.","solve":"Comparez les bases si elles sont non négatives, ou utilisez le quotient des bases.","example":"8²/4² = (8/4)² = 2² ; 2¹² = 8⁴ < 9⁴ = 3⁸.","trap":"L’exposant seul ne permet pas de comparer des bases différentes."},{"skill":"compare","title":"Retrouver ou comparer des exposants après conversion","identify":"Une égalité fournit deux bases apparentées et demande un exposant, ou une fonction de celui-ci.","solve":"Réduisez les deux membres à une même base positive distincte de 1. Identifiez les exposants et lisez la grandeur demandée.","example":"16³ = 8ˣ donne 2¹² = 2^(3x), donc x = 4 ; 4⁵ = 2ˣ donne x = 10 et x/2 = 5.","trap":"Ne répondez pas x si on demande x/2. Avec une base entre 0 et 1, la puissance décroît lorsque l’exposant augmente."},{"skill":"compare","title":"Carrés voisins et différence de carrés","identify":"Deux carrés sont soustraits, parfois leurs bases sont consécutives.","solve":"Appliquez a² − b² = (a − b)(a + b). Si a = b + 1, il reste a + b.","example":"9² − 8² = (9 − 8)(9 + 8) = 17.","trap":"a² − b² n’est pas (a − b)²."},{"skill":"compare","title":"Encadrer une racine et traiter le cas entier","identify":"L’énoncé demande la partie entière, un entier immédiatement inférieur, un encadrement ou une comparaison.","solve":"Encadrez le radicande entre deux carrés voisins. Pour deux quantités non négatives, comparez leurs carrés. Vérifiez si une égalité est possible.","example":"3² < 15 < 4², donc 3 < √15 < 4. √16 = 4 : la partie entière est 4, mais le plus grand entier strictement inférieur est 3.","trap":"Ne confondez pas inférieur ou égal et strictement inférieur. Ne comparez pas les carrés de nombres de signes quelconques."},{"skill":"radical","title":"Racine carrée et carré de racine","identify":"Un carré parfait est sous le radical, ou une racine est élevée au carré.","solve":"Cherchez la racine non négative ; (√a)² = a avec a ≥ 0.","example":"√81 = 9 ; (√15)² − 5 = 15 − 5 = 10.","trap":"Ne donnez pas ±9 pour √81 : ±9 sont les solutions de x² = 81."},{"skill":"radical","title":"Racine d’un carré avec signe ou expression composée","identify":"Un carré complet est sous le radical : √(x²) ou √((u − v)²).","solve":"Écrivez la valeur absolue, puis déterminez le signe de ce qui est à l’intérieur.","example":"√((5 − √26)²) = |5 − √26| = √26 − 5, car √26 > 5.","trap":"La racine ne restitue pas automatiquement le signe du bloc au carré."},{"skill":"radical","title":"Racine d’un produit ou d’un quotient","identify":"Deux facteurs ou un quotient sont dans le radical.","solve":"Séparez les facteurs non négatifs ou simplifiez le quotient, en exigeant un dénominateur strictement positif pour la séparation.","example":"√(25 × 4) = 5 × 2 = 10 ; √(36/9) = 2.","trap":"Un produit de deux facteurs négatifs peut être positif sans que les racines séparées existent."},{"skill":"radical","title":"Extraction du plus grand carré parfait","identify":"Un radicande non carré admet un facteur carré.","solve":"Trouvez le plus grand carré parfait qui divise le radicande, ou groupez les paires de facteurs premiers.","example":"√98 = √(49 × 2) = 7√2.","trap":"Ne faites pas sortir un facteur non carré. √(a²b) = |a|√b pour b ≥ 0."},{"skill":"radical","title":"Racines, somme de carrés et arrondi demandé","identify":"Un radical contient une somme de carrés, parfois avec consigne d’arrondi.","solve":"Calculez la somme, gardez la valeur exacte ou encadrez-la pour l’arrondi final.","example":"√(2² + 3²) = √13 ≈ 3,61 au centième, puisque 3,605² < 13 < 3,615².","trap":"√(a² + b²) ne vaut généralement pas a + b."},{"skill":"radical","title":"Puissance et racine cubique ou fractionnaire","identify":"Le degré de la racine vaut 3 ou davantage, ou l’exposant est une fraction.","solve":"Pour une base positive, prenez la racine indiquée par le dénominateur, puis la puissance indiquée par le numérateur. Pour les racines réelles de degré impair, un radicande négatif est autorisé.","example":"∛(−125) = −5 ; 64^(2/3) = 4² = 16 ; 8^(−2/3) = 1/4.","trap":"La racine cubique de 64 vaut 4, pas 8. Les racines de degré pair sont non négatives."},{"skill":"combine","title":"Produit de deux racines","identify":"Deux radicaux sont multipliés.","solve":"Combinez les radicandes si tous deux sont non négatifs ; cherchez un carré parfait.","example":"√8 × √18 = √144 = 12.","trap":"La règle de produit ne se transforme pas en règle d’addition."},{"skill":"combine","title":"Addition simple de racines","identify":"Des racines de carrés parfaits sont additionnées ou soustraites.","solve":"Calculez les racines individuellement avant d’additionner.","example":"√9 + √25 = 3 + 5 = 8.","trap":"La racine de 34 n’est pas la somme 8."},{"skill":"combine","title":"Somme de racines semblables","identify":"Plusieurs radicaux semblent différents, mais un facteur carré peut sortir.","solve":"Simplifiez chaque racine puis additionnez les coefficients devant la même partie radicale.","example":"√18 + √72 = 3√2 + 6√2 = 9√2.","trap":"√2 + √3 ne se réduit pas en √5."},{"skill":"combine","title":"Carré d’une différence ou d’une somme","identify":"L’exposant 2 porte sur une parenthèse contenant deux termes.","solve":"Développez avec le terme croisé : (u ± v)² = u² ± 2uv + v². Si les racines sont entières, calculez-les d’abord.","example":"(√7 − √2)² = 7 − 2√14 + 2 = 9 − 2√14.","trap":"Ne remplacez pas le carré par la simple somme ou différence des carrés."},{"skill":"combine","title":"Somme de deux carrés de signes opposés","identify":"Les expressions (u + v)² et (u − v)² sont additionnées.","solve":"Développez ou utilisez 2u² + 2v² après annulation des termes croisés.","example":"(√6 + 2)² + (√6 − 2)² = 2 × 6 + 2 × 4 = 20.","trap":"Le terme croisé existe dans chaque carré ; il ne disparaît qu’entre les deux expressions."},{"skill":"conjugate","title":"Produit de conjugués","identify":"Deux parenthèses identiques à un signe près sont multipliées.","solve":"Reconnaissez (u + v)(u − v) = u² − v².","example":"(√7 + √5)(√7 − √5) = 7 − 5 = 2.","trap":"Ne développez pas avec un signe identique dans les deux facteurs."},{"skill":"conjugate","title":"Rationaliser une fraction et simplifier le reste","identify":"Une racine ou une somme contenant une racine est au dénominateur.","solve":"Multipliez en haut et en bas par le radical ou son conjugué non nul, puis simplifiez la nouvelle expression.","example":"1/(√10 + 3) + 3 = (√10 − 3)/(10 − 9) + 3 = √10.","trap":"Le produit des conjugués vaut une différence de carrés ; le dénominateur doit toujours rester non nul."},{"skill":"equation","title":"Équation exponentielle directe","identify":"L’exposant x est inconnu ; les deux membres peuvent être écrits dans une base commune.","solve":"Transformez puis égalisez les exposants, pour une base positive différente de 1.","example":"2ˣ = 8 = 2³, donc x = 3 ; (1/2)ˣ = 8⁵ donne −x = 15 et x = −15.","trap":"Les bases 0, 1 et −1 ne permettent pas cette identification générale."},{"skill":"equation","title":"Équation avec plusieurs puissances","identify":"Plusieurs expressions exponentielles contiennent x dans leurs exposants.","solve":"Utilisez une base commune, combinez les exposants, puis résolvez l’équation linéaire obtenue.","example":"2^(x+1) × 4^(x−1) = 2⁵ donne 3x − 1 = 5, donc x = 2.","trap":"Distribuez correctement l’exposant de la puissance : 2(x − 1) = 2x − 2."},{"skill":"equation","title":"Système avec racines et grandeur finale","identify":"Deux équations contiennent √x ± √y ; une quantité comme xy est demandée.","solve":"Posez u = √x, v = √y, résolvez le système en u et v, puis revenez à x = u² et y = v².","example":"√x + √y = 5 ; √x − √y = 1. Donc u = 3, v = 2, x = 9, y = 4 et xy = 36.","trap":"uv = 6 n’est pas le produit xy."},{"skill":"equation","title":"Équation avec racine et candidats parasites","identify":"Une racine est égale à une expression qui dépend de l’inconnue.","solve":"Vérifiez le domaine et le signe de l’autre membre, élevez au carré pour obtenir des candidats et testez chacun dans l’égalité originale.","example":"√(x + 6) = x donne x = 3 ou −2 après carré. Seul 3 vérifie √9 = 3.","trap":"Le carré peut faire disparaître une contrainte de signe. Ne gardez pas une solution négative sans contrôle."}],"quiz":[{"level":"facile","anchor":"base-signe","question":"Calculez −4² + (−4)³.","options":["48","−48","80","−80"],"correct":3,"explanation":"Le premier terme est −(4²) = −16. Le second a une base négative et un exposant impair, donc (−4)³ = −64. La somme est −16 − 64 = −80.","alternate":"Écrivez −(4×4) + (−4)(−4)(−4). Les deux résultats sont négatifs ; la somme ne peut pas être positive.","feedback":["Vous avez produit une valeur positive alors que les deux termes sont négatifs.","Vous avez probablement traité −4² comme (+16). La puissance est prioritaire sur le signe moins.","Les valeurs absolues 16 et 64 sont justes, mais leurs signes sont négatifs.",""],"variant":{"question":"Calculez −3² + (−3)³.","options":["−18","36","−36","18"],"correct":2,"explanation":"−3² = −9 et (−3)³ = −27 ; −9 − 27 = −36."}},{"level":"facile","anchor":"regles-puissances","question":"On écrit 3⁴ × 3²/3³ = 3ⁿ. Que vaut n ?","options":["8","9","2","3"],"correct":3,"explanation":"Le produit ajoute 4 et 2, puis le quotient retranche 3. On obtient n = 4 + 2 − 3 = 3.","alternate":"Au numérateur, six facteurs de 3 sont multipliés. Trois se simplifient avec les trois facteurs du dénominateur ; il en reste trois.","feedback":["Vous avez peut-être pris 4×2. Le produit de puissances de même base additionne leurs exposants.","Vous avez ajouté 3 au lieu de le soustraire : 3³ est au dénominateur.","Trois facteurs au dénominateur en éliminent trois des six, pas quatre.",""],"variant":{"question":"On écrit 2⁵ × 2³/2⁶ = 2ⁿ. Que vaut n ?","options":["2","8","14","4"],"correct":0,"explanation":"Le numérateur vaut 2⁸. On retranche 6 à l’exposant : n = 2."}},{"level":"facile","anchor":"regles-puissances","question":"Calculez (2³)²/2⁴.","options":["64","2","16","4"],"correct":3,"explanation":"La puissance d’une puissance multiplie les exposants : (2³)² = 2⁶. On divise par 2⁴, donc 2^(6−4) = 2² = 4.","alternate":"2³ = 8 ; 8² = 64 ; 2⁴ = 16. En calculant directement, 64/16 = 4.","feedback":["64 est seulement le numérateur ; il faut encore diviser par 16.","2 est l’exposant après simplification, mais la question demande la valeur 2².","16 est seulement le dénominateur.",""],"variant":{"question":"Calculez (3²)³/3⁴.","options":["6","9","27","81"],"correct":1,"explanation":"(3²)³ = 3⁶ ; 3⁶/3⁴ = 3² = 9."}},{"level":"facile","anchor":"zero-negatif","question":"Calculez (2/5)⁻².","options":["5/2","25/4","−25/4","4/25"],"correct":1,"explanation":"L’exposant négatif inverse la fraction : (5/2)². Puis 5²/2² = 25/4.","alternate":"(2/5)² = 4/25. L’exposant −2 demande l’inverse de ce résultat : 25/4.","feedback":["Vous avez inversé, mais n’avez pas appliqué le carré.","","L’exposant négatif signifie inverse, pas opposé ; la base est positive.","Cette réponse correspond à l’exposant +2."],"variant":{"question":"Calculez (3/4)⁻².","options":["−16/9","4/3","9/16","16/9"],"correct":3,"explanation":"Inversez puis prenez le carré : (4/3)² = 16/9."}},{"level":"facile","anchor":"sommes-puissances","question":"La somme de cinq copies de 5³ vaut 5ⁿ. Que vaut n ?","options":["4","15","8","3"],"correct":0,"explanation":"Cinq termes égaux à 5³ donnent 5 × 5³ = 5¹ × 5³ = 5⁴. Ainsi n = 4.","alternate":"5³ = 125 ; cinq copies valent 625, qui est 5⁴.","feedback":["","Vous avez multiplié 5×3 : cela correspondrait au produit des cinq puissances, pas à leur somme.","Le nombre de copies 5 est un coefficient égal à 5¹, non à 5⁵.","Vous avez conservé la puissance d’un seul terme."],"variant":{"question":"La somme de trois copies de 3⁴ vaut 3ⁿ. Que vaut n ?","options":["12","7","5","4"],"correct":2,"explanation":"Trois copies donnent 3 × 3⁴ = 3⁵."}},{"level":"facile","anchor":"sommes-puissances","question":"Calculez (2⁷ − 2⁴)/2⁴.","options":["16","8","7","3"],"correct":2,"explanation":"Factorisez 2⁴ au numérateur : 2⁴(2³ − 1). Après simplification, il reste 8 − 1 = 7.","alternate":"Divisez chaque terme du numérateur par 2⁴ : 2⁷/2⁴ − 2⁴/2⁴ = 8 − 1.","feedback":["16 est la puissance au dénominateur, pas le quotient.","8 vient du premier terme ; il faut soustraire 1.","","3 est l’exposant de 2³, pas la valeur finale."],"variant":{"question":"Calculez (3⁵ − 3²)/3².","options":["26","27","3","9"],"correct":0,"explanation":"Factorisez 3² : le quotient vaut 3³ − 1 = 27 − 1 = 26."}},{"level":"facile","anchor":"racine-principale","question":"Que vaut √196 ?","options":["196","14","−14","28"],"correct":1,"explanation":"La racine carrée est le nombre non négatif dont le carré vaut 196. Comme 14² = 196, √196 = 14.","alternate":"196 = 4 × 49 ; √196 = √4 × √49 = 2 × 7 = 14.","feedback":["196 est le radicande, pas sa racine.","","−14 a bien pour carré 196, mais la racine principale est positive.","28 est le double de 14, et 28² n’est pas 196."],"variant":{"question":"Que vaut √225 ?","options":["−15","30","15","225"],"correct":2,"explanation":"15² = 225 et la racine carrée principale est non négative."}},{"level":"facile","anchor":"extraire-carres","question":"Quelle est la forme simplifiée de √75 ?","options":["5√3","3√5","15","25√3"],"correct":0,"explanation":"75 = 25 × 3. La racine de 25 vaut 5, donc √75 = 5√3.","alternate":"75 = 3 × 5 × 5. La paire de facteurs 5 sort comme un seul 5 ; il reste 3 sous le radical.","feedback":["","(3√5)² = 45 et non 75 ; choisissez un facteur carré dans 75.","15² = 225 ; ce n’est pas la valeur cherchée.","Le facteur 25 doit être élevé à la racine, donc il sort comme 5."],"variant":{"question":"Quelle est la forme simplifiée de √108 ?","options":["3√6","6√3","9√3","36√3"],"correct":1,"explanation":"108 = 36 × 3 ; la racine de 36 vaut 6, donc √108 = 6√3."}},{"level":"intermediaire","anchor":"combiner-racines","question":"Simplifiez √12 + √48.","options":["6√3","6√6","√60","4√3"],"correct":0,"explanation":"12 = 4×3 et 48 = 16×3. La somme vaut 2√3 + 4√3 = 6√3.","alternate":"Comptez les copies de √3 : deux copies dans le premier terme et quatre dans le second. Six copies donnent la réponse.","feedback":["","Le radical commun est √3 et non √6.","La racine d’une somme n’est pas la somme des racines.","Vous avez simplifié seulement √48 ; il faut ajouter 2√3."],"variant":{"question":"Simplifiez √20 + √45.","options":["√65","4√5","5√5","5√10"],"correct":2,"explanation":"√20 = 2√5 et √45 = 3√5. La somme vaut 5√5."}},{"level":"intermediaire","anchor":"racine-principale","question":"Calculez √((−7)²) + (−7).","options":["42","−14","14","0"],"correct":3,"explanation":"La racine d’un carré rend la valeur absolue : √((−7)²) = 7. Ajouter −7 donne 0.","alternate":"Le radicande vaut 49. Sa racine principale est 7, puis 7 − 7 = 0.","feedback":["42 vient peut-être de 49 − 7 ; il manque la racine de 49.","Vous avez considéré la racine comme −7 ; elle est non négative.","Vous avez additionné 7 au lieu de −7.",""],"variant":{"question":"Calculez √((−9)²) + (−9).","options":["0","−18","18","72"],"correct":0,"explanation":"√81 = 9 ; 9 − 9 = 0."}},{"level":"intermediaire","anchor":"conjugues","question":"Calculez (√6 + √2)(√6 − √2).","options":["8","4","12","2"],"correct":1,"explanation":"Les facteurs sont conjugués : (u + v)(u − v) = u² − v². Les carrés valent 6 et 2 ; le résultat est 6 − 2 = 4.","alternate":"Développez : 6 − √12 + √12 − 2. Les termes croisés s’annulent et il reste 4.","feedback":["Vous avez additionné 6 et 2, mais la différence est nécessaire.","","Vous avez multiplié les radicandes au lieu de multiplier les deux parenthèses.","√4 = 2, mais aucun radical n’englobe la différence finale."],"variant":{"question":"Calculez (√11 + √3)(√11 − √3).","options":["14","√8","33","8"],"correct":3,"explanation":"Différence de carrés : 11 − 3 = 8."}},{"level":"intermediaire","anchor":"notation-scientifique","question":"Quelle est l’écriture scientifique normalisée de 0,00048 ?","options":["4,8 × 10⁴","48 × 10⁻⁵","4,8 × 10⁻⁴","4,8 × 10⁻⁵"],"correct":2,"explanation":"Le coefficient doit être entre 1 inclus et 10 exclu. Déplacer la virgule de quatre rangs transforme 0,00048 en 4,8 ; il faut 10⁻⁴ pour retrouver le nombre exact.","alternate":"Vérifiez : 4,8/10 000 = 0,00048. Le coefficient 4,8 est normalisé.","feedback":["Le signe de l’exposant rend cette écriture beaucoup trop grande.","La valeur est correcte, mais 48 n’est pas un coefficient scientifique normalisé.","","Cette écriture vaut 0,000048, soit dix fois moins."],"variant":{"question":"Quelle est l’écriture scientifique normalisée de 0,0062 ?","options":["6,2 × 10⁻³","62 × 10⁻⁴","6,2 × 10³","6,2 × 10⁻⁴"],"correct":0,"explanation":"6,2/1 000 = 0,0062, et 6,2 est dans l’intervalle [1;10[."}},{"level":"intermediaire","anchor":"base-commune","question":"Si 4ˣ × 2^(x−1) = 2⁸, que vaut x ?","options":["4","2","9","3"],"correct":3,"explanation":"4ˣ = 2^(2x). Le produit devient 2^(2x+x−1) = 2^(3x−1). On résout 3x − 1 = 8, donc x = 3.","alternate":"Substituez x = 3 : 4³ × 2² = 64 × 4 = 256 = 2⁸. L’unicité suit de la base 2 et de l’égalité 3x−1 = 8.","feedback":["4 donne 4⁴×2³ = 2¹¹, pas 2⁸.","2 donne 2⁵, pas 2⁸.","9 est la valeur de 3x, pas de x.",""],"variant":{"question":"Si 9ˣ × 3^(x−1) = 3¹¹, que vaut x ?","options":["3","4","5","12"],"correct":1,"explanation":"9ˣ = 3^(2x). Donc 3x − 1 = 11, d’où x = 4."}},{"level":"intermediaire","anchor":"base-commune","question":"Si (1/3)ˣ = 27², que vaut x ?","options":["6","−3","3","−6"],"correct":3,"explanation":"1/3 = 3⁻¹ et 27 = 3³. L’égalité devient 3^(−x) = 3⁶. Donc −x = 6 et x = −6.","alternate":"27² = 729 = 3⁶. Une fraction 1/3 élevée à −6 devient 3⁶ ; un exposant positif donnerait au contraire un nombre inférieur à 1.","feedback":["Vous avez oublié le signe de l’exposant de la base réciproque.","Vous avez utilisé 27 = 3³ mais n’avez pas tenu compte de son carré.","Un exposant positif de 1/3 donne un résultat inférieur à 1.",""],"variant":{"question":"Si (1/2)ˣ = 16³, que vaut x ?","options":["−12","12","−4","4"],"correct":0,"explanation":"(1/2)ˣ = 2^(−x) et 16³ = 2¹² ; ainsi x = −12."}},{"level":"intermediaire","anchor":"encadrer-comparer","question":"Quelle est la partie entière de √80 ?","options":["40","8","7","9"],"correct":1,"explanation":"8² = 64 et 9² = 81, donc 8 < √80 < 9. Le plus grand entier inférieur ou égal à √80 est 8.","alternate":"9 multiplié par lui-même dépasse 80 d’une unité ; 8² ne dépasse pas 80. Le côté entier inférieur est donc 8.","feedback":["La racine carrée ne divise pas le nombre par deux.","","7² = 49 ; 8² = 64 est encore inférieur à 80, donc 7 n’est pas le plus grand entier possible.","9² = 81 dépasse 80."],"variant":{"question":"Quel est le plus grand entier strictement inférieur à √81 ?","options":["9","7","81","8"],"correct":3,"explanation":"√81 = 9 ; avec la condition strictement inférieur, le plus grand entier est 8."}},{"level":"intermediaire","anchor":"conjugues","question":"Simplifiez 1/(√17 + 4).","options":["√17 + 4","4 − √17","(√17 − 4)/33","√17 − 4"],"correct":3,"explanation":"Multipliez en haut et en bas par √17 − 4. Le dénominateur devient 17 − 16 = 1 ; il reste √17 − 4.","alternate":"Vérification : (√17 + 4)(√17 − 4) = 17 − 16 = 1. Le conjugué est donc l’inverse du dénominateur.","feedback":["Cela correspond au dénominateur initial, pas à son inverse.","Ce nombre est négatif alors que la fraction initiale est positive.","Le dénominateur vaut la différence 17 − 16, pas la somme 33.",""],"variant":{"question":"Simplifiez 1/(√26 + 5).","options":["5 − √26","(√26 − 5)/51","√26 − 5","√26 + 5"],"correct":2,"explanation":"Le produit des conjugués vaut 26 − 25 = 1. La fraction vaut √26 − 5."}},{"level":"difficile","anchor":"racine-principale","question":"Simplifiez √((4 − √19)²), sachant que √19 > 4.","options":["3","4 − √19","√19 − 4","15"],"correct":2,"explanation":"La racine d’un carré vaut la valeur absolue du bloc intérieur. Comme 4 − √19 < 0, sa valeur absolue est √19 − 4.","alternate":"Le résultat doit être non négatif. Or 4 − √19 est négatif ; son opposé est donc le seul des deux signes possible.","feedback":["Vous avez peut-être calculé 19 − 16. Ce serait une différence de carrés, pas la racine d’un carré composé.","Ce résultat est négatif, ce qui est impossible pour une racine carrée principale.","","Vous avez soustrait 4 du radicande 19 ; le signe racine ne se distribue pas ainsi."],"variant":{"question":"Simplifiez √((6 − √40)²), sachant que √40 > 6.","options":["√40 − 6","6 − √40","4","34"],"correct":0,"explanation":"Le bloc 6 − √40 est négatif. La racine de son carré rend sa valeur absolue : √40 − 6."}},{"level":"difficile","anchor":"equations-racines","question":"Quelle est la solution réelle de √(x + 12) = x ?","options":["−3","4","12","3"],"correct":1,"explanation":"Comme la racine principale est non négative, x ≥ 0. Après élévation au carré, x² − x − 12 = 0 = (x−4)(x+3). Les candidats sont 4 et −3 ; seul 4 convient, car √16 = 4.","alternate":"Testez les réponses dans l’équation originale : √(4+12)=4, tandis que √9=3≠−3, √24≠12 et √15≠3.","feedback":["−3 satisfait l’équation élevée au carré, mais pas l’équation d’origine.","","√(12+12) = √24 et non 12.","√(3+12) = √15 et non 3."],"variant":{"question":"Quelle est la solution réelle de √(x + 20) = x ?","options":["−4","4","20","5"],"correct":3,"explanation":"x² − x − 20 = (x−5)(x+4). x ≥ 0 et √25 = 5 ; le candidat −4 est à rejeter."}},{"level":"difficile","anchor":"racines-cubiques-fractionnaires","question":"Calculez 64^(2/3).","options":["1/16","32","8","16"],"correct":3,"explanation":"Le dénominateur 3 donne la racine cubique : ∛64 = 4. Le numérateur 2 indique le carré : 4² = 16.","alternate":"64 = 2⁶, donc (2⁶)^(2/3) = 2⁴ = 16.","feedback":["L’exposant est positif : il n’y a pas d’inverse.","32 n’est pas la racine cubique au carré ; décomposez 64 en 4³.","8 est la racine carrée de 64 ; il faut la racine cubique puis le carré.",""],"variant":{"question":"Calculez 125^(2/3).","options":["25","15","5","1/25"],"correct":0,"explanation":"∛125 = 5, puis 5² = 25."}},{"level":"difficile","anchor":"equations-racines","question":"Des réels non négatifs x et y vérifient √x + √y = 7 et √x − √y = 3. Que vaut xy ?","options":["25","10","49","100"],"correct":3,"explanation":"En additionnant les équations, 2√x = 10, donc √x = 5 et x = 25. En soustrayant, 2√y = 4, donc √y = 2 et y = 4. Leur produit vaut 25×4 = 100.","alternate":"Multipliez les deux racines par une différence de carrés : (√x+√y)² − (√x−√y)² = 4√(xy). Ici 49 − 9 = 40, d’où √(xy) = 10 et xy = 100.","feedback":["25 est seulement x ; il faut multiplier par y.","10 vaut √x × √y = √(xy), pas xy.","49 est le carré de leur somme de racines, pas le produit.",""],"variant":{"question":"Des réels non négatifs x et y vérifient √x + √y = 8 et √x − √y = 2. Que vaut xy ?","options":["15","64","225","25"],"correct":2,"explanation":"√x = (8+2)/2 = 5, √y = (8−2)/2 = 3. Donc x = 25, y = 9 et xy = 225."}}],"format":45,"sourceId":"quant-puissances-racines","videoSections":["definition","base-signe","regles-puissances","zero-negatif","sommes-puissances","base-commune","notation-scientifique","racine-principale","extraire-carres","combiner-racines","encadrer-comparer","conjugues","equations-racines","racines-cubiques-fractionnaires"]}
-->

# La divisibilité

<!-- lesson-format:v45 -->

## Qu’est-ce que la divisibilité ? {#definition}

Dire qu’un entier est divisible par un autre, c’est dire que sa division tombe juste : aucun reste ne subsiste. Par exemple, $24 = 6 \times 4$. On peut dire indifféremment que 6 est un diviseur de 24, que 24 est divisible par 6 ou que 24 est un multiple de 6. Ces expressions parlent de la même relation.

Un nombre divisible par 6 peut être réparti en groupes identiques de six sans rien laisser de côté. Inversement, si le dernier groupe est incomplet, le nombre n’est pas divisible par 6. La divisibilité indique donc une relation exacte entre deux entiers, avec un diviseur non nul.

### Dans la vie quotidienne : préparer des boîtes de biscuits

Vous avez préparé 38 biscuits et vous voulez les ranger dans des boîtes de six. Vous remplissez six boîtes, soit $6 \times 6 = 36$ biscuits. Il en reste deux : la division ne tombe pas juste.

$$38 = 6 \times 6 + 2.$$

![Six boîtes contenant six biscuits chacune et deux biscuits restants dans une septième boîte.](assets/02-v45-a.svg)

36 biscuits forment six boîtes pleines. Il en reste deux, qu’une boîte supplémentaire permet de ranger.

Trois réponses différentes peuvent être attendues : six boîtes pleines, deux biscuits restants, sept boîtes pour tout ranger. Pour transformer les 38 biscuits en un nombre exactement divisible par six, on pourrait en ajouter quatre : la dernière boîte serait alors complète, puisqu’on aurait 42 biscuits.

### À l’examen : retrouver le prochain multiple

> On partage 53 cartes en paquets de 8. Quel plus petit nombre de cartes faut-il ajouter pour qu’il n’en reste aucune ?
>
> A. 3   B. 5   C. 6   D. 8

**Correction.** La division donne $53 = 8 \times 6 + 5$. On forme six paquets de huit et il reste cinq cartes. Pour compléter un nouveau paquet, il manque $8 - 5 = 3$ cartes. Avec trois cartes supplémentaires, on aurait $56 = 8 \times 7$, donc un multiple de huit. La réponse est **A. 3**.

Le reste (5) est ce qu’il y a déjà dans le dernier paquet ; le complément (3) est ce qui manque pour le remplir. Cette différence est une des premières structures à reconnaître aux Psychométriques. Pour aller plus loin, il faut identifier si l’on cherche un diviseur, un multiple, un nombre de possibilités ou un reste.

## Diviseur et multiple : comprendre deux lectures d’une même relation {#diviseurs}

Le reste nul est la clé de la divisibilité. Pour généraliser cette idée à tous les entiers, fixons le vocabulaire et les cas particuliers : ils éviteront de renverser une relation dans une question.

Pour un entier $n$ et un entier $d \neq 0$, dire que **$d$ divise $n$** signifie qu’il existe un entier $k$ tel que :

$$n = dk.$$

On note $d \mid n$. Le quotient $n/d$ est alors entier.

Si $24 = 6 \times 4$, on peut dire : « $6$ est un diviseur de $24$ », « $24$ est divisible par $6$ » ou « $24$ est un multiple de $6$ ». Le sens de la relation ne change pas.

| Formulation                | Traduction             | Exemple                  |
|----------------------------|------------------------|--------------------------|
| $d$ est un diviseur de $n$ | $n = dk$, $k$ entier   | $6 \mid 24$              |
| $m$ est un multiple de $d$ | $m = dk$, $k$ entier   | $24$ est multiple de $6$ |
| $d$ ne divise pas $n$      | $n/d$ n’est pas entier | $5 \nmid 24$             |

### Les cas particuliers à connaître

- $1$ divise tout entier.
- Tout entier non nul divise zéro : $0 = d \times 0$. Zéro est donc un multiple de tout entier non nul.
- Dans ce cours, le diviseur d’une division est toujours non nul ; « diviser par zéro » n’est pas une opération définie.
- Les diviseurs positifs de $n > 0$ vont de $1$ à $n$. Les multiples strictement positifs de $d > 0$ commencent à $d$ et sont en nombre infini.
- Pour les diviseurs entiers non nuls, pensez aussi aux négatifs : $12$ a six diviseurs positifs et douze diviseurs entiers signés.
- $1$ a un seul diviseur positif : lui-même. Les formules de comptage des diviseurs de ce chapitre portent sur des entiers **strictement positifs**, pas sur zéro.

Un diviseur propre positif de $n > 1$ est ici un diviseur strictement inférieur à $n$. Le plus grand s’obtient en divisant $n$ par son plus petit facteur premier : pour $28$, $28/2 = 14$.

### Des propriétés qui permettent de raisonner

Si $d \mid a$ et $d \mid b$, alors $d$ divise $a + b$, $a - b$ et toute combinaison $ua + vb$ à coefficients entiers.

Si $d \mid a$, il divise aussi $ka$ pour tout entier $k$. Si $a \mid b$ et $b \mid c$, alors $a \mid c$, avec les diviseurs non nuls.

**Attention à l’implication inverse :** si $6 \mid ab$, on ne sait pas si $6 \mid a$ ou $6 \mid b$. Avec $a = 2,b = 3$, aucun facteur n’est divisible par $6$, mais leur produit l’est. Pour un facteur **premier** $p$, en revanche, $p \mid ab$ impose $p \mid a$ ou $p \mid b$.

### Lire une égalité dans les deux sens

L’égalité $42 = 6 \times 7$ permet de lire les facteurs et le produit dans des directions opposées. Voici les quatre phrases et leur interprétation.

| Phrase                  | Vérification          | Conclusion |
|-------------------------|-----------------------|------------|
| 6 est un diviseur de 42 | $42/6 = 7$, un entier | Vrai       |
| 42 est un diviseur de 6 | $6/42 = 1/7$          | Faux       |
| 42 est un multiple de 7 | $42 = 7 \times 6$     | Vrai       |
| 7 est divisible par 42  | $7/42 = 1/6$          | Faux       |

Le facteur divise le produit ; le produit est multiple du facteur. Inverser ces rôles change la phrase et généralement sa vérité.

## Lots, capacité et multiples voisins : choisir l’arrondi adapté {#lots}

Une répartition n’est pas toujours exacte. Lorsqu’un entier n’est pas divisible par la taille d’un lot, la même division décrit tout de même les groupes complets, les objets restants et le complément nécessaire.

### Une division décrit une répartition

Pour un entier $N \geq 0$ et une taille de lot $d > 0$ entière :

$$\boxed{N = dq + r,\qquad 0 \leq r < d.}$$

$q$ est le nombre de lots complets ; $r$ le nombre d’objets restants. On appelle cette écriture une division euclidienne.

Avec vingt-quatre cartes par paquets de sept : $24 = 7 \times 3 + 3$. On forme trois paquets complets ; il reste trois cartes.

### Deux questions proches, deux arrondis différents

| Question                                                     | Réponse                       |
|--------------------------------------------------------------|-------------------------------|
| Combien de lots complets de taille $d$ ?                     | $q$                           |
| Combien reste-t-il d’objets ?                                | $r$                           |
| Combien de contenants de capacité $d$ pour tout ranger ?     | $q$ si $r = 0$, sinon $q + 1$ |
| Combien d’objets manque-t-il pour compléter le dernier lot ? | $0$ si $r = 0$, sinon $d - r$ |

**Si le reste est nul, n’ajoutez pas automatiquement un contenant.** Pour dix-huit objets et une capacité de six, trois boîtes suffisent exactement.

Si le stock subit une modification avant la répartition, commencez par elle : quarante-neuf objets, dont quatre retirés, donnent $(49 - 4)/9 = 5$ paquets de neuf. Le retrait ne porte pas sur le nombre de paquets.

### Trouver le multiple précédent ou suivant

Pour $N = dq + r$ :

- Plus grand multiple de $d$ inférieur ou égal à $N$ : $N - r$.
- Pour atteindre un multiple supérieur ou égal : ajouter $d - r$ si $r > 0$, zéro sinon.
- Pour atteindre un multiple **strictement supérieur** : ajouter $d - r$ si $r > 0$, mais $d$ si $r = 0$.
- Pour obtenir un multiple **strictement inférieur** : soustraire $r$ si $r > 0$, mais $d$ si $r = 0$.

Le plus petit entier strictement positif à ajouter à $538$ pour obtenir un multiple de $9$ vaut $2$, car $538 = 9 \times 59 + 7$. Mais pour $540$, déjà multiple, il faudrait ajouter $9$.

### Trois questions, un même stock

Avec vingt objets et des boîtes de six places, $20 = 6 \times 3 + 2$. Trois boîtes sont pleines, deux objets restent. Pour tout ranger, on ajoute une quatrième boîte.

![Trois boîtes remplies de six objets et une quatrième avec deux objets.](assets/02-v45-b.svg)

Les mêmes vingt objets donnent un quotient de 3, un reste de 2 et une capacité nécessaire de 4 boîtes.

Avec dix-huit objets, $18 = 6 \times 3 + 0$. Trois boîtes sont pleines, aucun objet ne reste ; la quatrième boîte ne sert plus.

## Tester la divisibilité sans effectuer une division {#criteres}

Pour reconnaître un multiple voisin, il est souvent inutile d’accomplir toute la division. Les critères de divisibilité exploitent la structure décimale et permettent de retrouver jusqu’à des chiffres manquants.

### Les critères à garder sous la main

Les règles portent sur l’écriture décimale de l’entier ; pour un entier négatif, testez sa valeur absolue.

| Divisible par… | Test suffisant et nécessaire                                 | Exemple                        |
|----------------|--------------------------------------------------------------|--------------------------------|
| $2$            | Chiffre des unités pair                                      | $146$                          |
| $3$            | Somme des chiffres multiple de $3$                           | $741$ : somme $12$             |
| $4$            | Nombre formé par les deux derniers chiffres multiple de $4$  | $316$ : $16$                   |
| $5$            | Dernier chiffre $0$ ou $5$                                   | $735$                          |
| $6$            | Divisible par $2$ et par $3$                                 | $234$                          |
| $8$            | Nombre formé par les trois derniers chiffres multiple de $8$ | $1024$ : $024 = 24$            |
| $9$            | Somme des chiffres multiple de $9$                           | $729$ : somme $18$             |
| $10$           | Dernier chiffre $0$                                          | $540$                          |
| $11$           | Somme alternée des chiffres multiple de $11$, zéro compris   | $2728$ : $2 - 7 + 2 - 8 = -11$ |
| $12$           | Divisible par $3$ et par $4$                                 | $372$                          |
| $15$           | Divisible par $3$ et par $5$                                 | $825$                          |
| $25$           | Se termine par $00,25,50,75$                                 | $1275$                         |
| $100$          | Deux derniers chiffres nuls                                  | $2300$                         |

Pour un nombre ayant moins de deux ou trois chiffres, le test de $4$ ou $8$ revient à tester le nombre entier. Pour $11$, on peut commencer l’alternance par l’un ou l’autre côté : changer le signe de la somme ne change pas sa divisibilité.

### Comprendre pourquoi certaines règles fonctionnent

$100$ est divisible par $4$ : les centaines entières ne changent pas le reste, seuls les deux derniers chiffres comptent. Même idée avec $1000$ et $8$.

Par $3$ ou $9$, les puissances $10,100,1000,\ldots$ laissent un reste de $1$. Le reste du nombre est donc celui de la somme de ses chiffres.

Un test de divisibilité ne donne pas forcément le quotient. Et « divisible par $3$ » n’implique pas « divisible par $9$ » : $12$ est un contre-exemple.

### Quand plusieurs critères doivent être satisfaits

Pour $36$, utilisez $4$ **et** $9$. Pour $45$, utilisez $5$ **et** $9$.

Attention : $2$ et $6$ ne suffisent pas à imposer la divisibilité par $12$. $6$ satisfait les deux premiers critères sans être divisible par $12$. Le bon outil pour combiner des diviseurs est le PPCM, étudié plus loin.

### Un chiffre inconnu est une variable bornée

$\overline{57x}$ désigne le nombre à trois chiffres dont le dernier chiffre est $x$, pas le produit $57 \times x$. On a $x \in \{ 0,1,\ldots,9\}$.

Pour que $\overline{57x}$ soit divisible par $9$, $12 + x$ doit être multiple de $9$. Il est compris entre $12$ et $21$, donc vaut $18$ : $x = 6$.

Pour $\overline{4x2}$ divisible par $3$, $6 + x$ est multiple de $3$ : $x = 0,3,6,9$. Si le chiffre doit être non nul, retirez zéro. Si l’on demande le plus petit chiffre, ne choisissez pas arbitrairement une autre solution.

Pour le plus petit $\overline{3a4b}$ divisible par $36$, combinez $4$ et $9$ : $b \in \{ 0,4,8\}$, et $7 + a + b$ est multiple de $9$. Le chiffre $a$ doit être minimisé avant $b$, car il est à un rang plus important. $a = 0$ et $a = 1$ ne conviennent avec aucun $b$ autorisé ; $a = 2,b = 0$ donne $3240$.

### Croiser deux critères sans tâtonner

Le nombre $\overline{2a5b}$ est divisible par $45 = 5 \times 9$. On filtre d’abord le chiffre des unités : $b = 0$ ou $b = 5$.

| Dernier chiffre | Somme des chiffres | Multiple de 9 possible | Nombre |
|-----------------|--------------------|------------------------|--------|
| $b = 0$         | $7 + a$            | $9$, donc $a = 2$      | 2250   |
| $b = 5$         | $12 + a$           | $18$, donc $a = 6$     | 2655   |

Les deux nombres conviennent. Le test par 5 limite les unités, puis la somme des chiffres limite le second chiffre : il est inutile d’essayer tous les nombres de quatre chiffres.

## Décomposer un entier : voir les facteurs premiers {#factorisation}

Les critères permettent de tester rapidement des petits diviseurs. Mais pour comprendre simultanément plusieurs divisibilités, il faut identifier les facteurs qui constituent le nombre.

Un nombre premier est un entier supérieur à $1$ ayant exactement deux diviseurs positifs. Tout entier strictement positif supérieur à $1$ se décompose en produit de nombres premiers, de manière unique à l’ordre des facteurs près.

$$360 = 36 \times 10 = \left( 2^{2} \times 3^{2} \right)(2 \times 5) = 2^{3} \times 3^{2} \times 5.$$

L’exposant indique le nombre de copies du facteur : $2^{3} = 2 \times 2 \times 2$. On additionne les exposants quand on multiplie des puissances de même base : $2^{2} \times 2^{3} = 2^{5}$.

Pour décomposer, divisez successivement par de petits premiers $2,3,5,7,\ldots$, en répétant un diviseur tant qu’il fonctionne. Ne laissez pas un facteur composé à la fin : $72 = 8 \times 9$ est correct, mais ce n’est pas encore la décomposition en facteurs premiers.

### Trois comptages à ne pas confondre

Pour $72 = 2^{3} \times 3^{2}$ :

| Demande                                     | Réponse | Pourquoi                         |
|---------------------------------------------|--------:|----------------------------------|
| Nombre de facteurs premiers **distincts**   |     $2$ | $2$ et $3$                       |
| Nombre de facteurs premiers avec répétition |     $5$ | Trois copies de $2$, deux de $3$ |
| Produit des facteurs premiers distincts     |     $6$ | $2 \times 3$                     |

Les facteurs premiers ne sont pas tous les diviseurs : $6$ divise $72$, mais n’est pas premier.

Le plus petit entier dont les facteurs premiers distincts sont exactement $2,3,5$ est $30$. Chaque facteur doit apparaître au moins une fois ; l’exposant minimal est $1$. Le nombre $1$ n’a aucun facteur premier.

### Lire une divisibilité dans les exposants

Pour deux entiers strictement positifs, $A \mid B$ si chaque exposant premier de $A$ est inférieur ou égal à l’exposant correspondant de $B$.

$72 = 2^{3} \times 3^{2}$ est divisible par $12 = 2^{2} \times 3$, mais pas par $16 = 2^{4}$ : il manque un facteur $2$. Un premier absent de la décomposition a un exposant égal à zéro.

Pour que $12 \mid 4n$, il manque seulement un facteur $3$ : $n$ doit être multiple de $3$. Le plus petit $n > 0$ est $3$. Ne concluez pas que $n$ doit lui-même être multiple de $12$.

### Comparer les facteurs présents et les facteurs nécessaires

La décomposition $72 = 2^{3} \times 3^{2}$ fournit trois copies de 2 et deux copies de 3. Un diviseur ne peut en demander davantage.

![Arbre de factorisation de 72 en trois facteurs 2 et deux facteurs 3.](assets/02-v45-c.svg)

Le produit des feuilles premières est 72 : trois facteurs 2, deux facteurs 3.

| Candidat | Décomposition    | Verdict                |
|----------|------------------|------------------------|
| 12       | $2^{2} \times 3$ | Divise 72              |
| 16       | $2^{4}$          | Il manque un facteur 2 |
| 18       | $2 \times 3^{2}$ | Divise 72              |
| 27       | $3^{3}$          | Il manque un facteur 3 |

## Dénombrer les diviseurs : raisonner avec les exposants {#compter-diviseurs}

Quand la décomposition est connue, tous les diviseurs se construisent à partir de ses facteurs. Nous pouvons donc compter leurs choix sans les écrire un par un.

### Un diviseur est un choix d’exposants

Un diviseur positif de $72 = 2^{3} \times 3^{2}$ s’écrit $2^{a}3^{b}$, avec :

$$a \in \{ 0,1,2,3\},\qquad b \in \{ 0,1,2\}.$$

Quatre choix pour $a$, trois pour $b$, donc $4 \times 3 = 12$ diviseurs. L’exposant zéro signifie qu’on ne prend pas le facteur ; $2^{0} \times 3^{0} = 1$ compte bien comme un diviseur.

Pour $N = p_{1}^{e_{1}}\cdots p_{k}^{e_{k}}$, avec les $p_{i}$ premiers distincts :

$$\boxed{\text{Nombre de diviseurs positifs} = \prod\limits_{i = 1}^{k}\left( e_{i} + 1 \right).}$$

Il faut une **décomposition première** : appliquer la formule à $36 = 4 \times 9$ donnerait un résultat faux.

Pour $360 = 2^{3} \times 3^{2} \times 5$, le total vaut $4 \times 3 \times 2 = 24$.

### Des restrictions sur les diviseurs

| Demande pour $N = 2^{a}3^{b}5^{c}$, avec $a \geq 1$ | Choix autorisés                  | Nombre                                                                                                            |
|-----------------------------------------------------|----------------------------------|-------------------------------------------------------------------------------------------------------------------|
| Tous les diviseurs positifs                         | Tous les exposants, zéro compris | $(a + 1)(b + 1)(c + 1)$                                                                                           |
| Diviseurs impairs                                   | Exposant de $2$ égal à zéro      | $(b + 1)(c + 1)$                                                                                                  |
| Diviseurs pairs                                     | Exposant de $2$ de $1$ à $a$     | $a(b + 1)(c + 1)$                                                                                                 |
| Diviseurs carrés                                    | Tous les exposants pairs         | $\left( \lfloor a/2\rfloor + 1 \right)\left( \lfloor b/2\rfloor + 1 \right)\left( \lfloor c/2\rfloor + 1 \right)$ |

$\lfloor t\rfloor$ désigne le plus grand entier inférieur ou égal à $t$. Si $N$ est impair, aucun de ses diviseurs n’est pair.

Pour $72$, il y a trois diviseurs impairs $1,3,9$, neuf diviseurs pairs, et quatre diviseurs carrés $1,4,9,36$. **$1$ est un carré parfait** : $1 = 1^{2}$.

Le plus grand diviseur impair de $N$ s’obtient en retirant tous ses facteurs $2$. Pour $72 = 2^{3} \times 9$, il vaut $9$.

### Des nombres définis par leur nombre de diviseurs

| Exactement… diviseurs positifs | Formes possibles, avec premiers distincts $p,q,r$ |
|--------------------------------|---------------------------------------------------|
| $2$                            | $p$                                               |
| $3$                            | $p^{2}$                                           |
| $4$                            | $p^{3}$ ou $pq$                                   |
| $5$                            | $p^{4}$                                           |
| $6$                            | $p^{5}$ ou $p^{2}q$                               |
| $8$                            | $p^{7}$, $p^{3}q$ ou $pqr$                        |

On factorise le nombre de diviseurs pour retrouver les valeurs possibles des $e_{i} + 1$. Pour chercher le plus petit entier ayant six diviseurs, comparez $2^{5} = 32$ et $2^{2} \times 3 = 12$ : le minimum vaut $12$. Dans une forme donnée, affecter le plus grand exposant au plus petit premier minimise le nombre.

Le nombre de diviseurs positifs est impair exactement lorsque tous les exposants sont pairs, donc lorsque $N$ est un carré parfait. On peut aussi l’expliquer par les paires $d,N/d$, dont seule $\sqrt{N}$ peut être son propre partenaire.

Si $N = 2^{k}3^{2}$ possède dix-huit diviseurs : $(k + 1) \times 3 = 18$, donc $k = 5$.

### Somme des diviseurs : même idée, autre opération

Pour les petits nombres, listez les paires : les diviseurs de $12$ sont $1,2,3,4,6,12$, de somme $28$.

La formule générale vient du développement :

$$\sum\limits_{d \mid N,\ d > 0}d = \left( 1 + p_{1} + \cdots + p_{1}^{e_{1}} \right)\cdots\left( 1 + p_{k} + \cdots + p_{k}^{e_{k}} \right).$$

Ne confondez pas **nombre**, **somme** et **produit** des diviseurs : ils répondent à trois questions différentes.

### Voir tous les diviseurs dans une grille

Pour $72 = 2^{3} \times 3^{2}$, les colonnes correspondent à l’exposant de 2 et les lignes à celui de 3. Une case est un diviseur distinct. Le tableau complet rend l’origine de la formule visible.

| Facteur de 3 / facteur de 2 | $2^{0} = 1$ | $2^{1} = 2$ | $2^{2} = 4$ | $2^{3} = 8$ |
|-----------------------------|------------:|------------:|------------:|------------:|
| $3^{0} = 1$                 |           1 |           2 |           4 |           8 |
| $3^{1} = 3$                 |           3 |           6 |          12 |          24 |
| $3^{2} = 9$                 |           9 |          18 |          36 |          72 |

Quatre colonnes et trois lignes : $4 \times 3 = 12$ diviseurs. La première colonne contient les trois impairs. Les neuf autres sont pairs. Les quatre carrés sont $1,4,9,36$, à l’intersection des lignes et des colonnes d’exposants pairs. Ainsi, zéro est un choix d’exposant indispensable.

## PGCD : le plus grand partage commun {#pgcd}

Savoir compter les diviseurs d’un nombre permet maintenant de rechercher ceux que deux nombres ont en commun. Le plus grand diviseur commun devient un outil de répartition.

Le **plus grand commun diviseur**, ou PGCD, de deux entiers strictement positifs est leur plus grand diviseur positif commun.

$$84 = 2^{2} \times 3 \times 7,\qquad 126 = 2 \times 3^{2} \times 7.$$

Un diviseur commun ne peut prendre que les facteurs disponibles dans **les deux** nombres. On garde donc les plus petits exposants :

$$\operatorname{PGCD}(84,126) = 2 \times 3 \times 7 = 42.$$

Un premier absent de l’un des nombres n’entre pas dans leur PGCD. Deux entiers sont **premiers entre eux** lorsque leur PGCD vaut $1$. Ils n’ont pas besoin d’être premiers : $8$ et $9$ sont premiers entre eux.

### Le schéma des sachets identiques

Vous avez trente-six perles rouges et cinquante-quatre bleues. Vous voulez le plus grand nombre de sachets identiques, sans reste, en utilisant toutes les perles.

Le nombre de sachets doit diviser $36$ et $54$. Son maximum est donc $\operatorname{PGCD}(36,54) = 18$. Chaque sachet contient $36/18 = 2$ rouges et $54/18 = 3$ bleues.

**Attention à la grandeur demandée :** dix-huit sachets, mais cinq perles par sachet. On maximise ici le nombre de sachets, pas leur contenu.

Pour découper des longueurs $84$ et $126$ en morceaux de même longueur entière, aussi longs que possible et sans chute, le PGCD $42$ est la longueur du morceau, pas le nombre total de morceaux. Celui-ci vaut $84/42 + 126/42 = 5$.

### Utiliser les différences : l’algorithme d’Euclide

Tout diviseur commun de $a,b$ divise $a - b$, et la réciproque vaut entre les paires $(a,b)$ et $(a - b,b)$. On peut retirer des multiples sans changer le PGCD :

$$\operatorname{PGCD}(a,b) = \operatorname{PGCD}(b,r),\quad a = bq + r.$$

Exemple : $126 = 84 + 42$, puis $84 = 2 \times 42$. Le dernier reste non nul est $42$.

Deux entiers consécutifs sont premiers entre eux : un diviseur commun divise leur différence $1$. Plus généralement, $\operatorname{PGCD}(n,n + k) = \operatorname{PGCD}(n,k)$. On obtient ainsi $\operatorname{PGCD}(97,101) = \operatorname{PGCD}(97,4) = 1$, sans factoriser $101$.

Les diviseurs communs de $a,b$ sont exactement les diviseurs de leur PGCD. Pour compter ceux de $36$ et $60$, trouvez $12$, puis ses six diviseurs positifs.

### Faire des groupes identiques : la grandeur change la réponse

Pour illustrer le partage avec d’autres valeurs, prenons 12 perles rouges et 18 bleues. Le plus grand nombre de sachets identiques est $\operatorname{PGCD}(12,18) = 6$.

![Six sachets identiques contenant chacun deux perles rouges et trois perles bleues.](assets/02-v45-d.svg)

Chaque sachet reçoit 2 rouges et 3 bleues. Les six sachets utilisent tout le stock.

Le PGCD est le nombre de sachets ; leur contenu vaut 5 perles. Avec les stocks 36 et 54, les proportions restent identiques : 18 sachets de 2 rouges et 3 bleues. Neuf sachets seraient possibles mais ne seraient pas le maximum.

## PPCM : trouver le premier multiple commun {#ppcm}

Le PGCD regroupe ce que plusieurs nombres possèdent en commun. Le problème inverse consiste à construire un nombre qui contient suffisamment de facteurs pour être multiple de chacun.

Le **plus petit commun multiple**, ou PPCM, de deux entiers strictement positifs est leur plus petit multiple commun strictement positif. On précise « strictement positif », car zéro est lui aussi un multiple commun.

Pour être multiple de deux nombres, il faut couvrir tous leurs facteurs premiers. On garde les plus grands exposants :

$$18 = 2 \times 3^{2},\qquad 24 = 2^{3} \times 3,$$

$$\operatorname{PPCM}(18,24) = 2^{3} \times 3^{2} = 72.$$

| Besoin                                | Facteurs à retenir                                 | Outil |
|---------------------------------------|----------------------------------------------------|-------|
| Diviser chacun des nombres            | Seulement les facteurs communs, exposants minimaux | PGCD  |
| Être divisible par chacun des nombres | Tous les facteurs nécessaires, exposants maximaux  | PPCM  |

### Pourquoi multiplier les deux nombres peut échouer

Le produit $4 \times 6 = 24$ est bien un multiple commun, mais ce n’est pas le plus petit : $12$ suffit. Les facteurs communs ont été comptés en double.

Pour deux entiers strictement positifs :

$$\boxed{\operatorname{PGCD}(a,b)\operatorname{PPCM}(a,b) = ab.}$$

Si les deux nombres sont premiers entre eux, leur PPCM est leur produit. Si l’un divise l’autre, le PGCD est le plus petit, le PPCM le plus grand. L’identité ci-dessus ne s’étend pas telle quelle à trois nombres.

Pour trois nombres, prenez le maximum de chaque exposant sur les trois décompositions, ou procédez par étapes. Le PPCM de $6,8,15$ vaut $2^{3} \times 3 \times 5 = 120$.

Un facteur commun se met aussi en évidence : pour $c > 0$ entier, $\operatorname{PPCM}(ca,cb,cd) = c\operatorname{PPCM}(a,b,d)$. Ainsi le PPCM de $20,30,45$ vaut $5\operatorname{PPCM}(4,6,9) = 180$.

### Le schéma des événements périodiques

Deux voyants s’allument ensemble à l’instant zéro, puis toutes les six et huit secondes. Ils se retrouvent aux multiples communs de $6$ et $8$. Premier rendez-vous après le départ : $24$ secondes.

Le PPCM donne cet intervalle commun parce que les deux événements partent ensemble. S’ils sont décalés, il faut aussi tenir compte de leur décalage ; le PPCM seul ne donne pas automatiquement la première rencontre.

Dans les $72$ premières secondes, les rencontres ont lieu à $0,24,48,72$. Cela fait quatre rencontres si zéro est compté, trois strictement après le départ. La durée du cycle et le nombre de rencontres sont deux réponses différentes.

### Les rendez-vous communs sont espacés régulièrement

Deux voyants partis ensemble s’allument toutes les six et huit secondes. Voici les premiers événements :

| Temps (s)      | 0   | 6   | 8   | 12  | 16  | 18  | 24  |
|----------------|-----|-----|-----|-----|-----|-----|-----|
| Toutes les 6 s | ●   | ●   |     | ●   |     | ●   | ●   |
| Toutes les 8 s | ●   |     | ●   |     | ●   |     | ●   |

Le premier événement commun après zéro est 24, car $24 = 4 \times 6 = 3 \times 8$. Les rendez-vous suivants ont lieu à 48 puis 72 secondes. Cela donne trois rencontres dans $\rbrack 0,72\rbrack$, ou quatre si l’instant zéro est inclus. Le produit $6 \times 8 = 48$ est un rendez-vous, mais pas le premier.

## Dénombrer les multiples sous plusieurs conditions {#compter-multiples}

Une fois le PPCM identifié, on sait décrire l’ensemble des multiples communs. Il reste à compter ces multiples dans un intervalle, y compris lorsque l’énoncé combine plusieurs conditions.

### Une liste de multiples est une liste à pas constant

Les multiples strictement positifs de $d > 0$ inférieurs ou égaux à $N \geq 0$ sont $d,2d,\ldots,\lfloor N/d\rfloor d$. Leur nombre est :

$$\boxed{\left\lfloor \frac{N}{d} \right\rfloor.}$$

Pour les multiples de $7$ jusqu’à $100$, le dernier est $98 = 14 \times 7$ : quatorze valeurs. Si la borne est strictement inférieure à $98$, retirez $98$ : treize valeurs.

Dans un intervalle entier $\lbrack L,U\rbrack$, avec $L \leq U$, le nombre de multiples de $d > 0$ est :

$$\left\lfloor \frac{U}{d} \right\rfloor - \left\lfloor \frac{L - 1}{d} \right\rfloor.$$

Une autre méthode consiste à trouver le premier multiple autorisé $A$, puis le dernier $B$. S’il y en a, le total vaut $(B - A)/d + 1$. Sinon, il vaut zéro. N’utilisez pas un arrondi vers zéro à la place du plancher pour une borne négative.

### « Et » : prendre le PPCM

Divisibles par $4$ **et** par $6$ : ce sont les multiples de $12$, pas seulement les nombres de l’une des deux listes. De $1$ à $40$, ils sont $12,24,36$, soit trois valeurs.

### « Ou », éventuellement les deux : corriger les doubles comptes

Divisibles par $4$ **ou** par $6$, entre $1$ et $40$ :

$$\left\lfloor \frac{40}{4} \right\rfloor + \left\lfloor \frac{40}{6} \right\rfloor - \left\lfloor \frac{40}{12} \right\rfloor = 10 + 6 - 3 = 13.$$

On a d’abord compté deux fois l’intersection ; on en retire une copie. C’est le principe d’inclusion-exclusion.

### « Mais pas » et « exactement un »

| Condition                | Calcul avec $A$=multiples de $4$, $B$=multiples de $6$ |
|--------------------------|--------------------------------------------------------|
| Les deux                 | $|A \cap B|$                                           |
| Au moins l’un            | $|A| + |B| - |A \cap B|$                               |
| $4$, mais pas $6$        | $|A| - |A \cap B|$                                     |
| Exactement l’un des deux | $|A| + |B| - 2|A \cap B|$                              |
| Aucun des deux           | Total de l’intervalle $-|A \cup B|$                    |

Pour trois conditions, on additionne les trois effectifs, soustrait les trois intersections deux à deux, puis ajoute l’intersection des trois. Chaque intersection de divisibilités se calcule avec un PPCM.

### Compter puis additionner

La somme des multiples strictement positifs de $d$ jusqu’à $md$ vaut :

$$d(1 + 2 + \cdots + m) = d\frac{m(m + 1)}{2}.$$

Pour les multiples de $4$ strictement inférieurs à $20$, $m = 4$ : somme $4 \times 10 = 40$. Le nombre de termes vaut $4$, pas $40$.

Trois multiples consécutifs de $7$ s’écrivent $m - 7,m,m + 7$, avec $m$ multiple de $7$. Si la somme vaut $105$, $m = 35$, et le plus petit vaut $28$. L’écart n’est pas $1$.

### Lire « et », « ou » et « exactement un » sur le même dessin

De 1 à 40, il y a dix multiples de 4 et six multiples de 6. Les trois éléments communs sont $12,24,36$.

![Diagramme de Venn : 7 entiers multiples de 4 seulement, 3 multiples de 4 et de 6, 3 multiples de 6 seulement.](assets/02-v45-e.svg)

Les trois éléments communs comptent une seule fois dans la réunion.

Le mot « et » désigne l’intersection : 3. « Ou », éventuellement les deux : $7 + 3 + 3 = 13$. « Divisible par 4 mais pas 6 » : 7. « Exactement un » : $7 + 3 = 10$. Le choix dépend du mot logique, pas seulement du diviseur.

## Raisonner sur les restes : conserver seulement l’information utile {#restes}

Un multiple exact laisse un reste nul. Dans beaucoup de questions, l’information attendue est un reste non nul : plutôt que de recalculer les valeurs entières, conservons les unités qui ne forment pas un groupe complet.

### Un reste a des bornes

Pour la division d’un entier $N$ par un entier $d > 0$ :

$$N = dq + r,\qquad q \in {\mathbb{Z}},\qquad 0 \leq r < d.$$

Le reste est toujours inférieur au diviseur. « Reste $8$ dans une division par $7$ » n’est donc pas une réponse finale : il faut réduire encore.

Cette convention s’applique aussi aux entiers négatifs : $-3 = 5 \times (-1) + 2$. Le reste de $-3$ par $5$ vaut $2$, pas $-3$.

### Additionner, soustraire, multiplier les restes

Si $a$ laisse $r$ et $b$ laisse $s$ dans la division par $d$, leurs restes suffisent pour traiter :

| Expression                 | Calcul provisoire, puis réduction dans $0,\ldots,d - 1$ |
|----------------------------|---------------------------------------------------------|
| $a + b$                    | $r + s$                                                 |
| $a - b$                    | $r - s$                                                 |
| $ab$                       | $rs$                                                    |
| $a^{k}$, $k \geq 1$ entier | $r^{k}$                                                 |

Pourquoi ? Si $a = dq + r$ et $b = dt + s$, tous les termes contenant $d$ sont des multiples de $d$. Pour le produit, il reste seulement $rs$.

La notation $a \equiv r{\ (\operatorname{mod}\ d)}$ résume « $a$ et $r$ ont le même reste modulo $d$ ». C’est une équivalence de restes, pas nécessairement une égalité de nombres.

**Exemples :**

- $a \equiv 3,b \equiv 5{\ (\operatorname{mod}\ 7)}$ : $ab \equiv 15 \equiv 1{\ (\operatorname{mod}\ 7)}$.
- $a \equiv 2,b \equiv 5{\ (\operatorname{mod}\ 7)}$ : $a - b \equiv -3 \equiv 4{\ (\operatorname{mod}\ 7)}$.
- $N \equiv 5{\ (\operatorname{mod}\ 12)}$ : $3N + 1 \equiv 16 \equiv 4{\ (\operatorname{mod}\ 12)}$.
- Si $8 \mid N$, alors $N + 17 \equiv 1{\ (\operatorname{mod}\ 8)}$.

### Le quotient peut changer quand on ajoute des objets

Si $N = 4 \times 7 + 2$, ajouter $3$ donne $N + 3 = 4 \times 7 + 5 = 4 \times 8 + 1$. Le quotient augmente d’une unité ; le nouveau reste vaut $1$.

Plus généralement, remplacez $r + t$ par sa division euclidienne : les multiples complets de $d$ passent dans le quotient. Ne modifiez pas uniquement le reste en oubliant ce transfert.

### Deux avertissements utiles

**Le reste modulo $3$ n’est pas forcément celui modulo $9$.** $1$ et $4$ laissent tous deux $1$ modulo $3$, mais pas modulo $9$. Les informations sur des modules différents ne s’échangent pas librement.

**On ne divise pas les restes comme des nombres ordinaires.** Par exemple $2 \times 1 \equiv 2 \times 4{\ (\operatorname{mod}\ 6)}$, mais $1 \not\equiv 4{\ (\operatorname{mod}\ 6)}$. La simplification par $2$ a supprimé une information. Dans une équation de divisibilité, utilisez plutôt les facteurs premiers ou le PGCD ; pour une somme comme $1 + \cdots + n = n(n + 1)/2$, simplifiez dans les entiers avant de prendre le reste si $2$ n’est pas inversible pour le module considéré.

### Quand le reste devient un nouveau paquet

Soit $N = 4 \times 7 + 2 = 30$. En ajoutant 3, on obtient :

$$30 + 3 = 4 \times 7 + (2 + 3) = 4 \times 7 + 5 = 4 \times 8 + 1.$$

Les cinq unités isolées forment un nouveau groupe de quatre et une unité restante. Ainsi le quotient augmente de 7 à 8, tandis que le reste passe de 2 à 1. Un reste de 5 serait impossible dans une division par 4.

## Cycles, puissances et conditions de reste {#cycles}

Les opérations sur les restes deviennent particulièrement efficaces lorsque des valeurs se répètent. Chercher une période remplace ainsi les calculs de très grandes puissances.

### Un dernier chiffre est un reste modulo dix

Pour le chiffre des unités de $45 \times 47$, seuls $5$ et $7$ comptent : $5 \times 7 = 35$, donc le dernier chiffre est $5$. Cela ne signifie pas que le produit lui-même vaut $35$.

Pour les puissances, cherchez une répétition :

| Puissance de $7$   | $7^{1}$ | $7^{2}$ | $7^{3}$ | $7^{4}$ | $7^{5}$ |
|--------------------|--------:|--------:|--------:|--------:|--------:|
| Chiffre des unités |     $7$ |     $9$ |     $3$ |     $1$ |     $7$ |

La période est $4$. Pour $7^{100}$, $100$ est multiple de $4$ : on prend la **quatrième** position du cycle, soit $1$, pas une imaginaire position zéro.

Pour une puissance d’exposant strictement positif : les bases finissant par $0,1,5,6$ ont un chiffre final constant ; celles finissant par $4,9$ ont une période de deux ; celles finissant par $2,3,7,8$ une période de quatre.

### Les cycles ne sont pas tous de longueur quatre

Modulo $7$, les restes de $2^{1},2^{2},2^{3},2^{4}$ sont $2,4,1,2$. La période est trois. Puisque $100 = 3 \times 33 + 1$, $2^{100}$ laisse le reste $2$.

Si la base et le module partagent des facteurs, une phase initiale peut précéder la répétition : modulo $8$, $2^{1},2^{2},2^{3},2^{4},\ldots$ donnent $2,4,0,0,\ldots$. N’appliquez pas mécaniquement un cycle à partir du premier exposant ; vérifiez sa structure.

### Deux restes à satisfaire simultanément

Cherchez le plus petit $n > 0$ tel que $n \equiv 2{\ (\operatorname{mod}\ 5)}$ et $n \equiv 1{\ (\operatorname{mod}\ 3)}$. Énumérez une seule liste : $2,7,12,17,\ldots$. Le premier candidat passant le second filtre est $7$.

Les solutions suivantes sont espacées de $\operatorname{PPCM}(5,3) = 15$. Pour une borne supplémentaire, partez de cette progression plutôt que de recommencer à $1$.

Pour $n \equiv 1{\ (\operatorname{mod}\ 4)}$ et $n \equiv 5{\ (\operatorname{mod}\ 6)}$, les solutions sont $5,17,29,\ldots$, espacées de $12$. La première strictement supérieure à $20$ est $29$.

Certaines conditions sont incompatibles : $n \equiv 0{\ (\operatorname{mod}\ 4)}$ impose $n$ pair, alors que $n \equiv 1{\ (\operatorname{mod}\ 6)}$ impose $n$ impair. Plus généralement, deux conditions modulo $a,b$ peuvent coexister si et seulement si la différence des restes est divisible par $\operatorname{PGCD}(a,b)$. Lorsqu’une solution existe, les solutions sont espacées du PPCM.

Cette idée traite aussi les événements décalés : un signal aux instants $1 + 4k$ et un autre aux instants $5 + 6j$ se rencontrent à $5,17,29,\ldots$, pour les instants autorisés. Il faut respecter leurs premiers instants, pas seulement les congruences.

### Compter une classe de restes

Les entiers de reste $r$ modulo $d$ ont la forme $r + kd$. Pour en compter dans un intervalle, cherchez le premier et le dernier autorisés, puis utilisez le pas $d$.

De $1$ à $50$, reste $2$ modulo $6$ : $2,8,\ldots,50$, soit $(50 - 2)/6 + 1 = 9$ valeurs.

Pour plusieurs restes possibles, raisonnez par blocs : parmi $0,1,\ldots,24$, les restes modulo $5$ se répètent cinq fois. Deux restes, $1$ et $3$, sont impairs : dix entiers conviennent. Ce n’est pas la même chose que compter les **nombres impairs**. Un dernier bloc incomplet doit être traité séparément.

### Deux cycles pour un même exposant

La première colonne décisive est le diviseur qui définit le reste. Le cycle est différent selon la base et selon le diviseur.

| Puissance                  |   1 |   2 |   3 |   4 |   5 |
|----------------------------|----:|----:|----:|----:|----:|
| Reste de $2^{k}$ modulo 7  |   2 |   4 |   1 |   2 |   4 |
| Dernier chiffre de $7^{k}$ |   7 |   9 |   3 |   1 |   7 |

La première ligne a une période de 3 : $100 = 3 \times 33 + 1$, donc le reste de $2^{100}$ modulo 7 est 2. La seconde a une période de 4 : $100 = 4 \times 25$, donc le dernier chiffre de $7^{100}$ est la quatrième valeur, 1. Un exposant multiple de la période indique la dernière case, non une case zéro.

## Compléter un carré ou un cube parfait {#carres-cubes}

La décomposition en facteurs premiers décrit aussi les puissances parfaites. Nous pouvons maintenant utiliser les exposants pour ajouter exactement les facteurs qu’il manque.

### Les exposants indiquent ce qu’il manque

Un entier strictement positif est un carré parfait si et seulement si tous ses exposants premiers sont pairs. Pour un cube parfait, ils sont tous multiples de trois.

$$72 = 2^{3} \times 3^{2}.$$

Pour rendre $72m$ carré avec le plus petit entier $m > 0$, il faut ajouter un facteur $2$ : $72 \times 2 = 2^{4} \times 3^{2} = 12^{2}$. Ajouter un nouveau facteur premier ou deux copies inutiles augmenterait $m$.

Pour $180m$ cube : $180 = 2^{2} \times 3^{2} \times 5$. Il manque une copie de $2$, une de $3$, deux de $5$ :

$$m = 2 \times 3 \times 5^{2} = 150,\qquad 180 \times 150 = 30^{3}.$$

### Multiplier, diviser, extraire : trois demandes différentes

| Demande pour $72 = 2^{3} \times 3^{2}$                              | Réponse                   |
|---------------------------------------------------------------------|---------------------------|
| Plus petit multiplicateur donnant un carré                          | $2$                       |
| Plus petit diviseur positif $d$ tel que $72/d$ soit un carré entier | $2$                       |
| Plus grand carré parfait divisant $72$                              | $2^{2} \times 3^{2} = 36$ |

Pour extraire le plus grand diviseur carré, on **abaisse** chaque exposant au plus grand entier pair qui ne le dépasse pas. Pour rendre un produit carré, on **complète** les exposants impairs. Pour $720 = 2^{4} \times 3^{2} \times 5$, le plus grand diviseur carré est $144$, tandis que le multiplicateur minimal donnant un carré est $5$.

Même principe pour une puissance $k$-ième : les exposants doivent être multiples de $k$. Pour minimiser le multiplicateur, complétez chacun jusqu’au prochain multiple, sans dépasser inutilement.

### Compléter exactement les facteurs qui manquent

Avec $180 = 2^{2} \times 3^{2} \times 5$, la cible détermine combien de copies ajouter à chaque facteur.

| Premier | Exposant actuel | Exposant du prochain cube | Copies à ajouter | Copies pour un carré |
|---------|----------------:|--------------------------:|-----------------:|---------------------:|
| 2       |               2 |                         3 |                1 |                    0 |
| 3       |               2 |                         3 |                1 |                    0 |
| 5       |               1 |                         3 |                2 |                    1 |

Pour le cube, $m = 2 \times 3 \times 5^{2} = 150$. Pour le carré, $m = 5$. On multiplie les facteurs manquants, pas les exposants finaux. Ajouter plus de copies rendrait le multiplicateur plus grand.

## Zéros finaux et factorielles : reconnaître les paires de facteurs {#factorielles}

Les exposants indiquent combien de copies d’un facteur sont disponibles. C’est également le principe des zéros finaux : un zéro exige deux facteurs complémentaires.

Un zéro final signifie un facteur $10 = 2 \times 5$. Deux zéros exigent deux paires $2 \times 5$, et ainsi de suite.

Dans un produit entier strictement positif, le nombre de zéros finaux est le minimum entre le nombre total de facteurs $2$ et celui de facteurs $5$.

$$40 \times 125 = \left( 2^{3} \times 5 \right) \times 5^{3} = 2^{3} \times 5^{4}.$$

Il y a trois paires, donc **trois zéros finaux**. Compter seulement les nombres se terminant par zéro serait une erreur.

### La factorielle concentre les facteurs

$n!$ désigne $1 \times 2 \times \cdots \times n$, avec $n$ entier strictement positif, et $0! = 1$.

Dans $n!$, les facteurs $2$ sont au moins aussi nombreux que les facteurs $5$. Il suffit donc de compter les facteurs $5$ :

$$\boxed{Z(n!) = \left\lfloor \frac{n}{5} \right\rfloor + \left\lfloor \frac{n}{25} \right\rfloor + \left\lfloor \frac{n}{125} \right\rfloor + \cdots.}$$

On s’arrête quand les termes deviennent nuls. Chaque multiple de $5$ apporte au moins un facteur $5$. Les multiples de $25$ en apportent un deuxième ; ceux de $125$, un troisième.

Pour $25!$, le total vaut $5 + 1 = 6$, pas $5$. Le facteur $25 = 5^{2}$ doit compter deux fois. Pour $70!$, on obtient $14 + 2 = 16$.

Pour compter un premier $p$ quelconque dans $n!$, remplacez $5$ par $p$. Ce comptage donne un exposant premier ; il ne donne un nombre de zéros qu’après avoir aussi considéré le facteur complémentaire de $10$.

### Compter les facteurs 5, y compris ceux qui se cachent

Dans $25!$, les multiples de 5 sont $5,10,15,20,25$. Chacun apporte un facteur 5 ; le dernier en apporte deux :

| Facteur     |   5 |  10 |  15 |  20 |  25 |
|-------------|----:|----:|----:|----:|----:|
| Copies de 5 |   1 |   1 |   1 |   1 |   2 |

Au total, $5 + 1 = 6$ facteurs 5. Il y a au moins six facteurs 2 ; on forme exactement six paires $2 \times 5$. Le nombre de zéros finaux est donc six. Ce n’est ni le nombre de multiples de cinq ni le nombre de chiffres du résultat.

## Reconstruire deux entiers à partir de leur PGCD et PPCM {#pgcd-ppcm}

Nous savons calculer ces deux valeurs à partir des nombres. L’examen peut retourner le problème et demander quels nombres réalisent des valeurs données.

Deux entiers strictement positifs $a < b$ ont pour PGCD $g$ et pour PPCM $L$. Écrivez :

$$a = gu,\qquad b = gv,\qquad\operatorname{PGCD}(u,v) = 1.$$

Les facteurs $u,v$ sont premiers entre eux : sinon, $g$ ne serait pas le plus grand diviseur commun.

L’identité $ab = gL$ donne :

$$uv = \frac{L}{g}.$$

Il faut donc $g \mid L$. Mais il ne suffit pas de trouver n’importe quelle factorisation de $L/g$ : les deux facteurs doivent être premiers entre eux et respecter l’ordre.

**Exemple :** $g = 6,L = 72$, donc $uv = 12$.

| $(u,v)$, avec $u < v$ | Premiers entre eux ? | $(a,b)$                                  |
|-----------------------|----------------------|------------------------------------------|
| $(1,12)$              | Oui                  | $(6,72)$                                 |
| $(2,6)$               | Non                  | Refusé : $(12,36)$ aurait pour PGCD $12$ |
| $(3,4)$               | Oui                  | $(18,24)$                                |

La plus petite somme vaut $18 + 24 = 42$. Le couple équilibré $(2,6)$ ne doit pas être accepté simplement parce que son produit est correct.

Pour ne pas oublier de possibilités, une puissance première entière de $L/g$ doit être affectée à un seul des deux facteurs ; la partager ferait apparaître un diviseur commun.

### Le bon produit ne suffit pas

Avec PGCD 6 et PPCM 72, les candidats $(6,72)$, $(12,36)$ et $(18,24)$ ont tous pour produit 432. Mais le PGCD de $(12,36)$ vaut 12, non 6 : cette paire est exclue.

| Couple  | Produit | PGCD | PPCM | Valide ? |
|---------|--------:|-----:|-----:|---------:|
| (6,72)  |     432 |    6 |   72 |      Oui |
| (12,36) |     432 |   12 |   36 |      Non |
| (18,24) |     432 |    6 |   72 |      Oui |

Parmi les deux couples valides, la plus petite somme est $18 + 24 = 42$. Le facteur commun doit être exactement celui demandé.

## Transformer une expression en une contrainte de divisibilité {#expressions}

Les méthodes précédentes prennent toute leur force quand aucun mot de l’énoncé n’annonce directement le type de calcul. Il faut alors transformer l’expression en conditions sur ses facteurs ou ses restes.

### Un quotient devant être entier

Pour $k > 0$ entier :

$$\frac{30k + 30}{k} = 30 + \frac{30}{k}.$$

Le quotient est entier si et seulement si $k$ est un diviseur positif de $30 = 2 \times 3 \times 5$. Il y a $2 \times 2 \times 2 = 8$ valeurs.

Avec $k \neq 0$ entier sans condition de signe, il y en aurait seize, car chaque diviseur positif a son opposé. Si la réécriture laisse un reste nul, le quotient peut être entier pour tous les entiers de son domaine ; ne lui appliquez pas mécaniquement un comptage fini de diviseurs de zéro.

### La condition « $d$ divise $an$ »

Pour $a,d > 0$ entiers :

$$\left. d \mid an\Leftrightarrow\frac{d}{\operatorname{PGCD}(a,d)} \mid n. \right.$$

Les facteurs déjà apportés par $a$ n’ont pas à être fournis une deuxième fois par $n$. Exemple : $18 \mid 12n$ impose $3 \mid n$, puisque $18/\operatorname{PGCD}(12,18) = 3$.

### Les entiers consécutifs fournissent des facteurs garantis

Parmi $n,n + 1$, l’un est pair. Donc $cn(n + 1)$ est divisible par $2c$, pour tout entier $c > 0$ et tout entier $n$.

Pour montrer qu’un diviseur plus grand n’est pas garanti, essayez $n = 1$ : l’expression vaut exactement $2c$. Ce seul cas interdit toute prétention à un plus grand diviseur positif universel.

Parmi trois entiers consécutifs, l’un est divisible par $3$ et au moins un est pair. Leur produit est donc divisible par $6$. Un produit de quatre entiers consécutifs est divisible par $24$ : les deux nombres pairs apportent au moins trois facteurs $2$, et l’un des quatre nombres apporte un facteur $3$.

Un facteur zéro ne gêne pas ces affirmations : zéro est divisible par les diviseurs non nuls concernés.

### Une somme peut révéler un multiple

$$1 + 2 + \cdots + 2m = \frac{2m(2m + 1)}{2} = m(2m + 1).$$

La somme est donc divisible par $m$. Ici, on a simplifié le facteur $2$ **dans les entiers** avant de prendre un reste. On n’a pas divisé une congruence sans précaution.

### Énumérer avec des bornes plutôt qu’au hasard

Pour trouver les entiers strictement positifs inférieurs à $100$ ayant exactement trois facteurs premiers distincts, commencez par les produits de trois premiers distincts, puis vérifiez leurs multiples sans introduire de quatrième premier.

Les produits possibles sous $100$ sont $30,42,66,70,78$. Les exposants supplémentaires donnent aussi $60,84,90$. Total : **huit nombres**, $30,42,60,66,70,78,84,90$. Sans le premier $2$, le plus petit produit est $3 \times 5 \times 7 = 105$, déjà trop grand ; avec $2$, les produits $2pq < 100$ bornent les essais restants.

Pour exactement quatre diviseurs positifs sous $30$, utilisez les formes $p^{3}$ et $pq$, et non une liste de nombres au hasard : $6,8,10,14,15,21,22,26,27$.

### Simplifier le quotient pour reconnaître les valeurs

La fraction

$$\frac{30k + 30}{k} = 30 + \frac{30}{k}$$

est entière exactement quand $30/k$ est entier. Pour $k$ entier strictement positif, il s’agit des diviseurs $1,2,3,5,6,10,15,30$, soit huit valeurs. Ce ne sont pas les multiples de 30 : $k = 60$ donne $30,5$, qui n’est pas entier. La condition de signe et l’interdiction de zéro sont à vérifier avant le comptage.

## Choisir le bon outil et vérifier la conclusion {#choix}

Toutes ces situations se ramènent à quelques structures. Avant de calculer, une reformulation précise évite de sélectionner une méthode correcte pour une autre question.

| Signal dans l’énoncé               | Première traduction                        | Méthode                                                     |
|------------------------------------|--------------------------------------------|-------------------------------------------------------------|
| Lots complets / places restantes   | $N = dq + r$                               | Quotient / reste                                            |
| Tout ranger avec capacité maximale | Couvrir tous les objets                    | Quotient + 1 seulement si reste non nul                     |
| Multiple voisin                    | Distance au multiple                       | Reste et condition stricte                                  |
| Chiffre inconnu                    | Chiffre entre 0 et 9                       | Derniers chiffres, somme des chiffres, contraintes croisées |
| Nombre de diviseurs                | Choix d’exposants                          | Produit des exposants augmentés d’une unité                 |
| Diviseurs pairs, impairs, carrés   | Exposants restreints                       | Filtrer avant de compter                                    |
| Plus grand partage sans reste      | Le résultat divise chaque quantité         | PGCD                                                        |
| Premier événement commun           | Le résultat est multiple de chaque période | PPCM, si départ commun                                      |
| Divisible par deux nombres         | Plusieurs inventaires à couvrir            | PPCM, pas produit automatique                               |
| « Ou » / « mais pas »              | Ensembles de multiples                     | Inclusion-exclusion                                         |
| Dernier chiffre d’une puissance    | Reste modulo dix                           | Cycle propre à la base                                      |
| Plusieurs restes imposés           | Une progression à filtrer                  | Liste d’un reste, compatibilité, pas du PPCM                |
| Produit carré ou cube              | Exposants à compléter                      | Parité / multiples de trois                                 |
| Zéros finaux                       | Paires de facteurs 2 et 5                  | Minimum des deux exposants                                  |
| PGCD et PPCM connus                | $a = gu,b = gv$, $u,v$ premiers entre eux  | Factoriser $L/g$, filtrer les couples                       |
| Fraction devant être entière       | Entier + fraction résiduelle               | Diviseurs, puis domaine                                     |

### Trois contre-exemples qui corrigent des règles trop générales

| Affirmation fausse                                      | Contre-exemple             | Règle exacte                                            |
|---------------------------------------------------------|----------------------------|---------------------------------------------------------|
| Divisible par 4 et 6 implique divisible par 24          | 12                         | Le PPCM vaut 12.                                        |
| Deux entiers premiers entre eux sont tous deux premiers | 8 et 9                     | Leur PGCD vaut 1.                                       |
| Tout carré positif possède exactement trois diviseurs   | $16$, diviseurs 1,2,4,8,16 | Seul le carré d’un premier en possède exactement trois. |

Un contre-exemple respectant les hypothèses suffit à réfuter une affirmation universelle.

### Le choix de l’outil dépend de la grandeur cherchée

| Situation                                        | Première étape           | Résultat recherché                        |
|--------------------------------------------------|--------------------------|-------------------------------------------|
| Paquets complets d’une taille fixée              | Division euclidienne     | Quotient                                  |
| Véhicules de capacité fixée pour tout le groupe  | Division euclidienne     | Quotient augmenté si le reste est non nul |
| Sachets identiques sans reste avec deux stocks   | Diviseurs communs        | PGCD                                      |
| Premier rendez-vous d’événements partis ensemble | Multiples communs        | PPCM                                      |
| Entiers multiples de 4 ou 6                      | Dénombrer deux ensembles | Inclusion-exclusion                       |
| Unités d’une grande puissance de 7               | Chercher une période     | Cycle de restes                           |

Les mots « maximal » et « minimal » ne déterminent pas à eux seuls le calcul. Il faut savoir quelle grandeur divise laquelle, ou quelle grandeur doit être un multiple des autres.

### Avant de valider une réponse

Relisez la grandeur demandée : nombre de lots, taille du lot, nombre d’objets, durée ou nombre d’événements ? Vérifiez ensuite les mots « strictement », « distincts », « positifs », « communs » et « exactement ».

Pour une affirmation « nécessairement vraie », un exemple ne suffit pas à la prouver. Un exemple contraire suffit à l’invalider. Si un calcul devient long, cherchez d’abord une décomposition, une différence ou un reste ; et si une piste ne progresse plus, revenez à la structure ou passez provisoirement à une autre question.

<!-- lesson-v45-data
{"subtitle":"Comprendre les facteurs, les multiples et les restes pour reconnaître les raisonnements de l'examen.","skills":[{"slug":"test","title":"Établir la divisibilité d’un nombre, d’une somme ou d’un produit","count":70,"description":"Critères de divisibilité, chiffres, produits d'entiers consécutifs, expression entière et propriétés de sommes."},{"slug":"remainder","title":"Raisonner sur les quotients et les restes","count":89,"description":"Lots, objets restants, quotient modifié, combinaison de restes, classes de restes et cycles."},{"slug":"factor","title":"Décomposer un entier et dénombrer ses diviseurs","count":116,"description":"Facteurs premiers, nombre et nature des diviseurs, exposants, facteurs manquants et factorielles."},{"slug":"common","title":"Choisir et calculer un PGCD ou un PPCM","count":50,"description":"Partages identiques, différences, premiers entre eux, multiples communs, périodes et reconstruction de couples."},{"slug":"multiple","title":"Repérer ou compter des multiples dans un intervalle","count":75,"description":"Multiples voisins, capacité, intervalles, mots logiques, multiples consécutifs."}],"patterns":[{"skill":"test","title":"Vérifier un critère décimal","identify":"« divisible par » suivi d’un petit nombre ; liste de nombres à tester.","solve":"Utilisez le critère propre au diviseur : unités pour 2 et 5, somme des chiffres pour 3 et 9, derniers chiffres pour 4 et 8.","example":"Pour 316, les deux derniers chiffres 16 sont multiples de 4 : 316 est divisible par 4.","trap":"Divisibilité par 3 ne garantit pas celle par 9 ; le critère de 4 n’est pas la somme des chiffres."},{"skill":"test","title":"Retrouver un chiffre inconnu","identify":"Une écriture du type 57x ; une condition de divisibilité.","solve":"Bornez x entre 0 et 9 ; traduisez les critères en contraintes sur les unités ou la somme.","example":"Pour 57x divisible par 9, 12+x est multiple de 9 ; seul x=6 convient.","trap":"x est un chiffre, pas un facteur de 57 ; si le premier chiffre est inconnu, il ne peut pas être nul."},{"skill":"test","title":"Combiner deux divisibilités","identify":"« divisible à la fois par » plusieurs nombres.","solve":"Prenez le PPCM des diviseurs, en comptant chaque facteur premier selon le plus grand exposant.","example":"Divisible par 4 et 6 → divisible par 12. Ainsi 36 convient.","trap":"Multiplier systématiquement 4×6=24 impose une contrainte inutile."},{"skill":"test","title":"Factoriser pour trouver le plus petit entier","identify":"« plus petit n strictement positif tel que an soit divisible par d ».","solve":"Retirez les facteurs déjà fournis par a : cherchez un multiple de d/PGCD(a,d).","example":"18 divise 12n si et seulement si 3 divise n. Le plus petit n positif vaut 3.","trap":"Ne demandez pas à n de fournir de nouveau les facteurs de 12."},{"skill":"test","title":"Garantir la divisibilité d’un produit consécutif","identify":"« Pour tout entier n », expression n(n+1) ou trois facteurs consécutifs.","solve":"Repérez les multiples forcés : parmi deux consécutifs l’un est pair ; parmi trois, un est multiple de 3 et un est pair.","example":"7n(n+1) est toujours divisible par 14 ; n=1 donne exactement 14.","trap":"Un seul exemple positif ne suffit pas à prouver la règle ; il peut établir la maximalité."},{"skill":"test","title":"Transformer une fraction en quotient entier","identify":"« Combien de valeurs entières k rendent ce quotient entier ? »","solve":"Séparez une partie entière et la fraction résiduelle ; transformez sa condition en diviseurs, en respectant le domaine.","example":"(54k+54)/k=54+54/k. k>0 divise 54=2×3³ ; 2×4=8 valeurs.","trap":"k n’est pas un multiple de 54. k=0 est interdit."},{"skill":"test","title":"Calculer une somme en vue d’un reste","identify":"Une grande somme régulière, avec une question de divisibilité ou de reste.","solve":"Utilisez la formule n(n+1)/2 dans les entiers, puis réduisez le résultat.","example":"1+…+20=20×21/2=210 ; reste modulo 10 : zéro.","trap":"Diviser une congruence par un facteur non inversible peut effacer des possibilités."},{"skill":"test","title":"Chiffre final d’un produit","identify":"« chiffre des unités » d’un produit, parfois de grands nombres.","solve":"Multipliez les chiffres des unités, puis gardez celui des unités du résultat.","example":"105×107 : 5×7=35, donc le dernier chiffre est 5.","trap":"35 est le produit des unités, pas la valeur entière de 105×107."},{"skill":"remainder","title":"Dénombrer uniquement les paquets complets","identify":"« Combien de paquets complets ? »","solve":"Divisez le stock par la taille du paquet ; gardez le quotient entier, sans arrondir vers le haut.","example":"80 cartes par paquets de 7 : 80=7×11+3 ; 11 paquets complets.","trap":"La présence de cartes restantes ne crée pas un paquet complet."},{"skill":"remainder","title":"Après une modification du stock, répartir","identify":"Retrait ou ajout d’objets avant la création de groupes.","solve":"Calculez d’abord le stock final, puis effectuez la division.","example":"49 objets, 4 retirés, paquets de 9 : (49−4)/9=5 paquets.","trap":"Le retrait modifie les objets, non directement le nombre de paquets."},{"skill":"remainder","title":"Trouver combien il reste à placer","identify":"« Après avoir rempli autant de … que possible » ou « combien restent ? ».","solve":"Utilisez N=dq+r et isolez r.","example":"57 personnes, voitures de 5 : 57=5×11+2 ; il reste 2 personnes.","trap":"12 voitures seraient nécessaires pour tout le monde, mais ce n’est pas la grandeur demandée."},{"skill":"remainder","title":"Ajouter des unités au quotient et au reste","identify":"Un entier est décrit par son quotient et son reste, puis on lui ajoute un nombre.","solve":"Remplacez r+t par sa division euclidienne : le groupe complet rejoint q.","example":"Quotient 16, reste 11 modulo 13, ajout de 3 : 11+3=13+1 → quotient 17, reste 1.","trap":"14 n’est pas un reste valable modulo 13."},{"skill":"remainder","title":"Reste d’une somme ou différence","identify":"Deux entiers décrits par leurs restes selon le même diviseur.","solve":"Additionnez ou soustrayez les restes, puis réduisez entre 0 et d−1.","example":"Restes 9 et 2 modulo 11 : reste de A−B=7. Pour les restes 2 et 9, −7 donne 4 modulo 11.","trap":"Un reste négatif doit être ramené dans l’intervalle autorisé."},{"skill":"remainder","title":"Reste d’un produit","identify":"« a et b laissent respectivement les restes … ; reste de ab ».","solve":"Multipliez les restes et réduisez le produit.","example":"3×5=15 modulo 7 ; 15=2×7+1 : reste 1.","trap":"15 n’est pas un reste valide modulo 7 ; ne l’additionnez pas à la place du produit."},{"skill":"remainder","title":"Reste à partir d’un multiple","identify":"N est un multiple de d ; question sur N+t.","solve":"N a pour reste zéro. Réduisez simplement t modulo d.","example":"Si N est un multiple de 11, N+23 donne le reste de 23 : 1.","trap":"Le nombre N peut être inconnu : il n’est pas nécessaire de le déterminer."},{"skill":"remainder","title":"Compter des nombres selon leurs restes","identify":"« combien d'entiers ont un reste impair » ou une classe de reste imposée.","solve":"Décomposez en blocs de d valeurs ; chaque bloc contient une fois chaque reste. Traitez les extrémités à part.","example":"De 0 à 34, sept blocs modulo 5 ; restes impairs 1 et 3 : 7×2=14.","trap":"Un nombre de reste impair n’est pas forcément un nombre impair."},{"skill":"remainder","title":"Plusieurs restes dans une même question","identify":"Conditions simultanées modulo deux diviseurs.","solve":"Énumérez une progression, filtrez par le second reste, puis avancez du PPCM.","example":"Reste 1 modulo 4 et 5 modulo 6 → 5,17,29,41… Première valeur >20 : 29.","trap":"Si les conditions sont incompatibles, il n’existe aucune solution. Vérifiez aussi les bornes."},{"skill":"remainder","title":"Cycle des puissances","identify":"Grand exposant, dernier chiffre ou reste d’une puissance.","solve":"Calculez les premiers restes jusqu’à retrouver la répétition ; situez l’exposant dans son cycle.","example":"2¹,2²,2³ modulo 7 : 2,4,1. Comme 100=3×33+1, reste 2.","trap":"Le cycle ne dure pas toujours 4 ; une phase initiale peut précéder la répétition."},{"skill":"multiple","title":"Capacité minimale : ranger toute la quantité","identify":"« Au maximum d objets par boîte », « nombre minimal de boîtes ».","solve":"Calculez q et r ; si r>0, q+1 ; sinon q.","example":"74 flacons, capacité 6 : 74=6×12+2 ; 13 boîtes.","trap":"12 correspond au nombre de boîtes pleines, pas à toute la capacité."},{"skill":"multiple","title":"Multiple précédent ou suivant","identify":"« Immédiatement avant / après », « plus grand entier pair strictement inférieur ».","solve":"Calculez le reste ; ajustez jusqu’au multiple voisin et lisez les bornes strictes.","example":"Le pair immédiatement inférieur à 25 est 24 ; immédiatement inférieur à 24, c’est 22.","trap":"Ne laissez pas 24 comme résultat si l’on demande un entier strictement inférieur à 24."},{"skill":"multiple","title":"Dénombrer les multiples d’un diviseur","identify":"« Combien de multiples de d entre L et U ? ».","solve":"Cherchez le premier et le dernier multiples autorisés ; nombre=(dernier−premier)/d+1. Pour 1 à N, plancher(N/d).","example":"Multiples de 7 de 20 à 50 : 21,28,35,42,49, soit 5.","trap":"Le +1 compte les deux extrémités. L’écart seul donne une valeur trop petite."},{"skill":"multiple","title":"Comptage avec « et », « ou », « mais pas »","identify":"Deux conditions de divisibilité sur un intervalle.","solve":"Intersection : PPCM ; réunion : additionner et retirer une intersection ; exclusion : retirer de la liste initiale.","example":"De 1 à 45, multiples de 4 ou 6 : 11+7−3=15. De 1 à 120 multiples de 3 mais pas 4 : 40−10=30.","trap":"« Ou » inclusif compte aussi les éléments appartenant aux deux ensembles."},{"skill":"multiple","title":"Multiples consécutifs","identify":"Somme de trois multiples consécutifs de d.","solve":"Écrivez m−d, m, m+d ; la somme vaut 3m. Leurs écarts valent d.","example":"Trois multiples de 7 de somme 147 : centre 49, premier 42.","trap":"Ne les espacez pas d’une unité, ils sont des multiples consécutifs."},{"skill":"multiple","title":"Somme des multiples réguliers","identify":"Une somme de multiples de d dans un intervalle.","solve":"Factorisez d et calculez la somme des indices successifs.","example":"4+8+12+16=4×(1+2+3+4)=40.","trap":"Le nombre de termes n’est pas leur somme."},{"skill":"factor","title":"Décomposer en facteurs premiers","identify":"« décomposition », facteurs premiers, calcul d'exposants d'un produit.","solve":"Divisez par petits premiers jusqu’à obtenir 1 ; comptez toutes leurs copies.","example":"72=2³×3² ; deux premiers distincts, cinq facteurs avec répétitions.","trap":"8×9 est un produit correct mais 8 et 9 ne sont pas premiers."},{"skill":"factor","title":"Reconnaître un facteur premier parmi des diviseurs","identify":"Liste de diviseurs, question sur ceux qui sont premiers.","solve":"Un facteur premier a exactement deux diviseurs positifs ; distinguez facteur et diviseur composé.","example":"Les diviseurs 2,3,7 de 42 sont premiers, 6 ne l’est pas.","trap":"1 divise tout entier mais n’est pas premier."},{"skill":"factor","title":"Nombre de diviseurs et exposant inconnu","identify":"« exactement t diviseurs » ; entier écrit avec des puissances de premiers.","solve":"Multipliez les choix d’exposants : (e₁+1)(e₂+1)… ; pour une variable, résolvez cette égalité.","example":"2^k×3² possède 45 diviseurs : 3(k+1)=45, d’où k=14.","trap":"Le facteur d’un exposant 2 est 3, car l’exposant 0 reste autorisé."},{"skill":"factor","title":"Diviseurs pairs ou impairs","identify":"On impose une parité aux diviseurs.","solve":"Exposant de 2 nul : impair ; strictement positif : pair.","example":"2⁵×5² : 5×3=15 diviseurs pairs. 2³×3² possède 3 diviseurs impairs.","trap":"Pour les pairs, ne comptez pas le choix 0 de l’exposant 2."},{"skill":"factor","title":"Diviseurs carrés et carré d’un premier","identify":"« carré parfait », nombre de diviseurs de p².","solve":"Pour un diviseur carré, tous les exposants sont pairs. Un carré premier p² a exactement 3 diviseurs : 1,p,p².","example":"576=2⁶×3² : 4 choix pairs pour l’exposant de 2, 2 pour celui de 3 ; 8 diviseurs carrés.","trap":"1 est un carré parfait et doit être compté."},{"skill":"factor","title":"Plus grand diviseur impair","identify":"L’énoncé demande le maximum parmi les diviseurs impairs.","solve":"Retirez toute la puissance de 2 de la décomposition.","example":"152=2³×19 ; le plus grand diviseur impair est 19.","trap":"Retirer un seul facteur 2 ne suffit pas si le nombre en comporte plusieurs."},{"skill":"factor","title":"Compléter carré ou cube parfait","identify":"« plus petit multiplicateur » pour obtenir une puissance parfaite.","solve":"Complétez chaque exposant jusqu’au prochain multiple de 2 ou de 3.","example":"180=2²×3²×5 ; pour un cube ajoutez 2×3×5²=150.","trap":"Pour un cube, un exposant pair n’est pas nécessairement multiple de 3."},{"skill":"factor","title":"Zéros finaux, notamment d’une factorielle","identify":"« combien de zéros terminent l’écriture » d’un produit.","solve":"Comptez les paires 2×5 ; pour une factorielle, comptez toutes les copies de 5, 25, 125, etc.","example":"65! : 13 multiples de 5, 2 de 25 ; 15 zéros finaux.","trap":"Les multiples de 25 apportent deux copies ; ne comptez pas uniquement les facteurs qui se terminent par 0."},{"skill":"common","title":"Plus grand partage ou longueur sans reste","identify":"« sachets identiques », « même longueur maximale », « sans reste ».","solve":"Cherchez le PGCD des quantités. Puis divisez les stocks pour obtenir le contenu d’un groupe.","example":"132 perles rouges et 198 bleues : PGCD=66, donc 66 sachets de 2 rouges et 3 bleues.","trap":"66 est le nombre de sachets, pas le nombre de perles par sachet."},{"skill":"common","title":"PGCD de nombres proches","identify":"Deux nombres consécutifs ou d’écart connu.","solve":"Utilisez PGCD(a,b)=PGCD(a,b−a). Si écart 1, PGCD=1.","example":"PGCD(25,26)=1, puisqu’un diviseur commun divise leur différence 1.","trap":"Premiers entre eux ne signifie pas que les deux entiers soient premiers."},{"skill":"common","title":"PPCM de deux ou trois nombres","identify":"« plus petit entier positif divisible par … » ou PPCM après décomposition.","solve":"Prenez le maximum de chaque exposant premier sur tous les nombres.","example":"32=2⁵,48=2⁴×3,72=2³×3² ; PPCM=2⁵×3²=288.","trap":"Ne prenez pas le maximum des nombres entiers ; le maximum porte sur chaque exposant."},{"skill":"common","title":"Première coïncidence d’événements","identify":"Deux périodes démarrant ensemble à zéro.","solve":"Cherchez le PPCM des périodes. Si les départs sont décalés, ajoutez les conditions de reste.","example":"Voyants toutes les 10 et 11 s → premier rendez-vous 110 s.","trap":"0 est le départ, non la première rencontre strictement après lui."},{"skill":"common","title":"Reconstruire un couple à partir du PGCD et PPCM","identify":"PGCD g, PPCM L donnés ; on cherche a,b ou leur somme minimale.","solve":"Écrivez a=gu, b=gv ; uv=L/g et u,v premiers entre eux. Listez les couples possibles.","example":"g=19,L=228 → uv=12. Couples (1,12),(3,4) ; somme minimale 19×7=133.","trap":"(2,6) a bien produit 12 mais PGCD 2 : il ne convient pas."}],"quiz":[{"level":"facile","question":"Quel nombre est divisible par neuf ?","options":["572","738","421","624"],"correct":1,"explanation":"7+3+8=18=2×9. 738 est divisible par 9.","alternate":"Le reste modulo 9 du nombre est celui de la somme de ses chiffres. Les autres sommes sont 14, 7 et 12, non multiples de 9.","feedback":["5+7+2=14, non multiple de 9.","","4+2+1=7.","6+2+4=12, divisible par 3 mais pas par 9."],"anchor":"criteres","variant":{"question":"Quel nombre est divisible par 9 ?","options":["357","684","632","438"],"correct":1,"explanation":"6+8+4=18, multiple de 9 ; les autres sommes valent 15, 11 et 15."}},{"level":"facile","question":"Une boîte contient au maximum six objets. Combien de boîtes faut-il au minimum pour ranger vingt-quatre objets ?","options":["3","4","5","6"],"correct":1,"explanation":"24=6×4. Le reste est nul ; quatre boîtes suffisent exactement.","alternate":"Trois boîtes ne rangeraient que 18 objets. Quatre offrent 24 places. Toute boîte supplémentaire est inutile.","feedback":["Trois boîtes offrent 18 places.","","Le reste nul n'impose pas d'ajouter une boîte.","6 est la capacité par boîte, non le nombre de boîtes."],"anchor":"lots","variant":{"question":"Chaque carton contient au maximum 7 bouteilles. Nombre minimal de cartons pour 30 bouteilles ?","options":["4","5","6","7"],"correct":1,"explanation":"30=7×4+2 : il faut quatre cartons pleins et un carton supplémentaire, soit 5."}},{"level":"facile","question":"Quel est le plus petit entier strictement positif à ajouter à 540 pour obtenir un multiple de neuf ?","options":["0","1","9","18"],"correct":2,"explanation":"540 est déjà divisible par 9. Le plus petit ajout strictement positif est 9, car 549 est le multiple suivant.","alternate":"540=60×9 ; le multiple strictement suivant est 61×9=549, et 549−540=9.","feedback":["L’ajout doit être strictement positif.","541 n’est pas divisible par 9.","","18 atteint un multiple, mais 9 est plus petit."],"anchor":"lots","variant":{"question":"Quel plus petit entier strictement positif faut-il ajouter à 608 pour obtenir un multiple de 8 ?","options":["0","4","8","16"],"correct":2,"explanation":"608=76×8. Le prochain multiple strictement supérieur est 616, donc l’ajout vaut 8."}},{"level":"facile","question":"Combien de diviseurs positifs possède 60 ?","options":["6","8","12","60"],"correct":2,"explanation":"60=2²×3×5. Il y a 3×2×2=12 combinaisons d’exposants.","alternate":"On peut former les paires 1×60, 2×30, 3×20, 4×15, 5×12, 6×10. Les six paires donnent douze diviseurs distincts.","feedback":["6 est le nombre de paires, pas de diviseurs.","Il faut trois choix pour l’exposant de 2 : 0,1,2.","","60 est le plus grand diviseur, non leur nombre."],"anchor":"compter-diviseurs","variant":{"question":"Combien de diviseurs positifs possède 84 ?","options":["8","10","12","16"],"correct":2,"explanation":"84=2²×3×7, soit 3×2×2=12 diviseurs."}},{"level":"facile","question":"Quel est le PGCD de 84 et 126 ?","options":["42","21","252","6"],"correct":0,"explanation":"84=2²×3×7 et 126=2×3²×7 : exposants minimaux 2×3×7=42.","alternate":"126−84=42 et 84=2×42. Le dernier reste non nul de l’algorithme d’Euclide est 42.","feedback":["","21 est commun, mais plus petit que 42.","252 est le PPCM, non le PGCD.","6 est un diviseur commun mais pas le plus grand."],"anchor":"pgcd","variant":{"question":"Quel est le PGCD de 90 et 150 ?","options":["10","15","30","450"],"correct":2,"explanation":"150−90=60, 90−60=30 et 60=2×30. Le PGCD est 30."}},{"level":"facile","question":"Quel est le plus petit multiple commun strictement positif de 8 et 12 ?","options":["4","20","24","96"],"correct":2,"explanation":"8=2³, 12=2²×3. On prend les plus grands exposants : 2³×3=24.","alternate":"Les multiples positifs de 8 sont 8,16,24… et ceux de 12 sont 12,24… Leur premier point commun est 24.","feedback":["4 est le PGCD, pas le PPCM.","20 n’est multiple ni de 8 ni de 12.","","96 est commun, mais ce n’est pas le premier."],"anchor":"ppcm","variant":{"question":"Quel est le PPCM de 12 et 18 ?","options":["6","30","36","216"],"correct":2,"explanation":"12=2²×3 et 18=2×3² : PPCM=2²×3²=36."}},{"level":"facile","question":"n laisse un reste de cinq dans la division par six. Quel reste laisse n+8 dans la division par six ?","options":["1","2","7","13"],"correct":0,"explanation":"5+8=13=2×6+1, donc le reste est 1.","alternate":"L’ajout de 8 change le reste comme l’ajout de 2. Ainsi 5+2=7 laisse 1 modulo 6.","feedback":["","2 est le quotient de 13 par 6, pas le reste.","7 reste trop grand : 7=6+1.","13 est le total provisoire ; il reste 1 après deux groupes de 6."],"anchor":"restes","variant":{"question":"n laisse un reste de 4 dans la division par 7. Quel reste laisse n+11 dans la division par 7 ?","options":["0","1","3","8"],"correct":1,"explanation":"4+11=15=2×7+1."}},{"level":"facile","question":"Combien de facteurs premiers distincts possède 72 ?","options":["2","3","5","12"],"correct":0,"explanation":"72=2³×3². Les premiers distincts sont 2 et 3.","alternate":"Si l’on écrit 72=2×2×2×3×3, cinq facteurs apparaissent, mais seulement deux valeurs premières différentes.","feedback":["","3 est l’un des facteurs, non le nombre de facteurs distincts.","5 compte les facteurs avec répétition.","12 compte les diviseurs positifs de 72."],"anchor":"factorisation","variant":{"question":"Combien de facteurs premiers distincts possède 180 ?","options":["2","3","5","12"],"correct":1,"explanation":"180=2²×3²×5 : trois premiers distincts, 2,3,5."}},{"level":"intermediaire","question":"Quels chiffres x rendent le nombre à trois chiffres 7x2 (x est le chiffre des dizaines) divisible par neuf ?","options":["Seulement 0","Seulement 9","0 et 9","3, 6 et 9"],"correct":2,"explanation":"La somme vaut 9+x. Elle est comprise entre 9 et 18 ; les seuls multiples de neuf dans cet intervalle sont 9 et 18. Donc x=0 ou x=9.","alternate":"702 est divisible par 9 : 7+0+2=9. 792 l’est aussi : 7+9+2=18. Toutes les autres sommes sont strictement entre les deux multiples.","feedback":["x=9 convient également.","x=0 convient également.","","Il faut un multiple de neuf, pas seulement de trois."],"anchor":"criteres","variant":{"question":"Quels chiffres x rendent le nombre à trois chiffres 4x5 (x est le chiffre des dizaines) divisible par neuf ?","options":["0 uniquement","9 uniquement","0 et 9","1, 4 et 7"],"correct":2,"explanation":"4+x+5=9+x, donc 9 ou 18 ; x=0,9."}},{"level":"intermediaire","question":"Combien d’entiers de 1 à 60, inclus, sont divisibles par quatre ou six, éventuellement par les deux ?","options":["15","20","25","30"],"correct":1,"explanation":"Multiples de 4 : 15 ; de 6 : 10 ; des deux : 5, car le PPCM est 12. On retire une copie de l’intersection : 15+10−5=20.","alternate":"Les multiples de 4 ou de 6 se répètent par blocs de 12. Dans chaque bloc, quatre nombres conviennent (4,6,8,12), soit 5 blocs ×4=20.","feedback":["15 ne compte que les multiples de 4.","","25 compte deux fois les multiples de 12.","30 ne correspond pas à la réunion des deux ensembles."],"anchor":"compter-multiples","variant":{"question":"De 1 à 72 inclus, combien d’entiers sont multiples de 6 ou de 8 ?","options":["15","18","21","24"],"correct":1,"explanation":"72/6=12 et 72/8=9. L’intersection est constituée de 3 multiples de 24. Donc 12+9−3=18."}},{"level":"intermediaire","question":"Combien de diviseurs positifs impairs possède 72 ?","options":["3","4","9","12"],"correct":0,"explanation":"72=2³×3². Un diviseur impair ne contient pas de facteur 2. Les exposants de 3 possibles sont 0,1,2 : trois diviseurs.","alternate":"En retirant tous les facteurs 2, on obtient 9. Ses diviseurs 1,3,9 sont exactement les diviseurs impairs de 72.","feedback":["","4 est le nombre de choix de l’exposant de 2, pas celui de 3.","9 compte les diviseurs pairs.","12 compte tous les diviseurs, pairs et impairs."],"anchor":"compter-diviseurs","variant":{"question":"Combien de diviseurs positifs impairs possède 108 ?","options":["3","4","6","12"],"correct":1,"explanation":"108=2²×3³ : les seuls diviseurs impairs sont 1,3,9,27, soit quatre."}},{"level":"intermediaire","question":"Combien d’entiers de 20 à 80, inclus, laissent un reste de deux dans la division par six ?","options":["9","10","11","12"],"correct":2,"explanation":"20=6×3+2 et 80=6×13+2. Les valeurs avancent de 6 : (80−20)/6+1=11.","alternate":"Les quotients autorisés vont de 3 à 13 inclus, soit 13−3+1=11 choix.","feedback":["Deux bornes valides ont été omises.","10 est le nombre d’écarts, non le nombre de valeurs.","","Un quotient extérieur à l’intervalle a été compté."],"anchor":"cycles","variant":{"question":"Combien d’entiers de 16 à 58 inclus laissent un reste de 2 modulo 7 ?","options":["5","6","7","8"],"correct":2,"explanation":"16=7×2+2, 58=7×8+2. Sept quotients de 2 à 8 inclus."}},{"level":"intermediaire","question":"Quel est le chiffre des unités de 3¹⁰⁰ ?","options":["1","3","7","9"],"correct":0,"explanation":"Les unités suivent 3,9,7,1, de période 4. 100 est divisible par 4, donc la quatrième case vaut 1.","alternate":"3⁴=81 se termine par 1. Ainsi 3¹⁰⁰=(3⁴)²⁵, dont l’unité reste 1.","feedback":["","3 correspond à la première case, pas à la quatrième.","7 correspond à la troisième case.","9 correspond à la deuxième case."],"anchor":"cycles","variant":{"question":"Quel est le chiffre des unités de 7⁵⁹ ?","options":["1","3","7","9"],"correct":1,"explanation":"Le cycle est 7,9,3,1. 59=4×14+3 ; troisième position : 3."}},{"level":"intermediaire","question":"Quel est le plus petit entier strictement positif m tel que 180m soit un cube parfait ?","options":["5","30","150","180"],"correct":2,"explanation":"180=2²×3²×5. Pour atteindre des exposants multiples de 3, ajoutez 2×3×5²=150. 180×150=27000=30³.","alternate":"Les facteurs 2 et 3 manquent une copie chacun, le 5 en manque deux. Ajouter moins laisse au moins un exposant non multiple de trois.","feedback":["5 complète un carré, non un cube.","30 laisserait l’exposant de 5 égal à 2.","","180×180 donne un carré, pas nécessairement un cube."],"anchor":"carres-cubes","variant":{"question":"Quel est le plus petit entier positif m tel que 72m soit un cube parfait ?","options":["2","3","6","9"],"correct":1,"explanation":"72=2³×3². Seule une copie de 3 manque ; 72×3=216=6³."}},{"level":"intermediaire","question":"Quel est le plus petit entier strictement supérieur à vingt laissant un reste de un modulo quatre et un reste de cinq modulo six ?","options":["21","25","29","41"],"correct":2,"explanation":"Les entiers congrus à 1 modulo 4 sont …,21,25,29,… 21 laisse 3 modulo 6, 25 laisse 1, et 29 laisse 5. La première valeur convient donc.","alternate":"Les solutions globales sont 5,17,29,41…, espacées de PPCM(4,6)=12. La première au-delà de 20 est 29.","feedback":["21 laisse 3 modulo 6.","25 laisse 1 modulo 6.","","41 convient, mais 29 est plus petit."],"anchor":"cycles","variant":{"question":"Quel est le plus petit entier supérieur à 30 qui laisse le reste 2 modulo 5 et 1 modulo 3 ?","options":["32","37","42","52"],"correct":1,"explanation":"Solutions 7,22,37,52… espacées de 15. La première supérieure à 30 est 37."}},{"level":"difficile","question":"Quel est le plus grand entier strictement positif qui divise 6n(n+1) pour tout entier n ?","options":["6","12","18","24"],"correct":1,"explanation":"Deux entiers consécutifs fournissent toujours un facteur 2, donc 6n(n+1) est divisible par 12. Pour n=1, la valeur est exactement 12 ; aucun plus grand diviseur positif universel ne peut convenir.","alternate":"Il faut à la fois démontrer que 12 divise tous les cas, puis produire un cas qui interdit davantage. n(n+1) pair prouve la première partie ; n=1 donne 12.","feedback":["6 divise toujours l’expression, mais 12 aussi.","","n=1 donne 12, non divisible par 18.","n=1 donne 12, non divisible par 24."],"anchor":"expressions","variant":{"question":"Quel est le plus grand entier positif qui divise 10n(n+1) pour tout entier n ?","options":["10","20","30","40"],"correct":1,"explanation":"n(n+1) est pair, donc 20 divise toujours. Pour n=1, la valeur est 20."}},{"level":"difficile","question":"Combien de zéros terminent l’écriture décimale de 50! ?","options":["10","11","12","15"],"correct":2,"explanation":"Il y a ⌊50/5⌋=10 multiples de 5 et ⌊50/25⌋=2 multiples de 25 apportant une copie supplémentaire. Total : 12 facteurs 5 et donc 12 zéros finaux.","alternate":"Les nombres 5,10,…,50 fournissent dix premières copies de 5. 25 et 50 fournissent chacun une deuxième copie : 10+2=12.","feedback":["Les copies supplémentaires de 25 et 50 sont oubliées.","Une seule copie supplémentaire a été comptée.","","Aucun multiple de 125 n’est présent."],"anchor":"factorielles","variant":{"question":"Combien de zéros terminent 100! ?","options":["20","24","25","28"],"correct":1,"explanation":"⌊100/5⌋+⌊100/25⌋=20+4=24, sans multiple de 125."}},{"level":"difficile","question":"Deux entiers strictement positifs a<b ont pour PGCD six et pour PPCM soixante-douze. Quelle est la plus petite somme a+b ?","options":["36","42","48","78"],"correct":1,"explanation":"a=6u,b=6v, u et v premiers entre eux, uv=72/6=12. Les paires admissibles sont (1,12) et (3,4). La plus petite somme vaut 6×(3+4)=42.","alternate":"Les candidats (6,72),(12,36),(18,24) ont tous le produit 432. Le second a un PGCD de 12. Le plus petit total valide est donc 18+24=42.","feedback":["Cela correspondrait à u+v=6, impossible avec uv=12.","","(12,36) a un PGCD de 12, pas de 6.","78 correspond à (6,72), valide mais non minimal."],"anchor":"pgcd-ppcm","variant":{"question":"Deux entiers strictement positifs a<b ont PGCD 8 et PPCM 120. Quelle est leur plus petite somme ?","options":["48","64","80","128"],"correct":1,"explanation":"uv=15 ; couples premiers entre eux (1,15) et (3,5). Minimum 8×(3+5)=64."}},{"level":"difficile","question":"Combien d’entiers strictement positifs k rendent (24k+24)/k entier ?","options":["4","6","8","12"],"correct":2,"explanation":"Le quotient vaut 24+24/k ; il est entier si et seulement si k divise 24. 24=2³×3 possède (3+1)(1+1)=8 diviseurs positifs.","alternate":"Les huit valeurs sont 1,2,3,4,6,8,12,24. Tous les quotients correspondants sont entiers et aucun autre k positif ne convient.","feedback":["Quatre paires donnent huit diviseurs.","Il manque des diviseurs ; 24=2³×3.","","12 n’est pas le nombre de diviseurs de 24."],"anchor":"expressions","variant":{"question":"Combien de k entiers positifs rendent (36k+36)/k entier ?","options":["6","8","9","12"],"correct":2,"explanation":"36+36/k est entier si k divise 36=2²×3², soit 3×3=9 valeurs."}},{"level":"difficile","question":"Le nombre N=2ᵏ×3², avec k entier positif ou nul, possède exactement vingt-quatre diviseurs positifs. Que vaut k ?","options":["6","7","8","12"],"correct":1,"explanation":"Le nombre de diviseurs vaut (k+1)(2+1)=24. Donc k+1=8, d’où k=7.","alternate":"Il y a trois choix de l’exposant de 3. Pour 24 combinaisons, il faut huit choix pour l’exposant de 2 : les entiers de 0 à 7.","feedback":["k=6 donnerait 7×3=21 diviseurs.","","k=8 donnerait 9×3=27 diviseurs.","k=12 donnerait 13×3=39 diviseurs."],"anchor":"compter-diviseurs","variant":{"question":"N=2ᵏ×5³ (k entier positif ou nul) possède exactement 36 diviseurs positifs. Que vaut k ?","options":["7","8","9","12"],"correct":1,"explanation":"(k+1)×(3+1)=36 → k+1=9 → k=8."}}],"format":45,"sourceId":"quant-divisibilite","videoSections":["definition","diviseurs","lots","criteres","factorisation","compter-diviseurs","pgcd","ppcm","compter-multiples","restes","cycles"]}
-->

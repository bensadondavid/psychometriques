# Plateforme de préparation aux examens

Ce document décrit le produit à construire, les décisions prises avec le responsable du projet et l'état du dépôt. Il remplace l'ancienne feuille de route. Les éléments marqués « à décider » ne sont pas des fonctionnalités validées.

## Décisions produit

- Le lancement couvre trois préparations distinctes : Psychométriques, AMIRNET et YAELNET. Les Psychométriques constituent le cœur du site, mais les trois parcours doivent être utilisables au lancement.
- L'Oulpan appartient à un autre projet. Il ne fait pas partie de ce site.
- Le visiteur choisit son examen et clique pour commencer la série découverte, puis crée un compte ou se connecte avant de répondre. Chaque examen possède sa propre série découverte fixe de 20 questions mélangées et choisies éditorialement. La même série est présentée à tous les nouveaux élèves de cet examen. Le lecteur exige désormais un compte avant de répondre et n'ouvre qu'une série publiée de 20 questions.
- Après rattachement à un compte, un élève conserve au plus une tentative de découverte par examen. Il peut donc découvrir séparément Psychométriques, AMIRNET et YAELNET.
- L'élève voit son résultat et ses explications après la découverte et avant toute offre payante. La tentative est conservée sur son compte. L'inscription seule n'ouvre pas l'espace de préparation ; un essai actif ou un droit payé l'ouvre.
- L'organisation principale de l'entraînement est examen → matière → thème. Les séries préparées guident l'élève. La composition libre d'une série est différée ; elle n'est pas requise pour la première version.
- Deux modes sont prévus : apprentissage, sans chronomètre et avec correction après chaque réponse ; conditions d'examen, chronométré et avec correction à la fin.
- Une série interrompue doit pouvoir être reprise. L'élève peut retrouver les explications, revoir ses erreurs et recevoir un bilan qui indique les compétences à travailler et une suite concrète.
- Le tableau de bord démarre avec les réponses de la découverte, puis évolue après chaque série terminée, qu'elle soit en mode apprentissage ou test. L'élève choisira entre construire lui-même son programme de révision et accepter une proposition organisée par la plateforme avec l'IA. Les règles de calcul, les limites de l'IA et la forme de ces deux programmes restent à définir avant leur implémentation.
- Les leçons Psychométriques nécessitent un accès payant actif ou un essai gratuit de 72 heures en cours ; un administrateur non suspendu peut accéder à toutes les leçons, y compris aux brouillons. Elles restent progressives, fondées sur la pratique et peuvent être proposées après une difficulté, sans être un préalable aux exercices. Les leçons AMIRNET et YAELNET suivent la même règle pour l'accès à leur programme respectif. Le responsable du projet crée leur contenu en parallèle de la reconstruction du site.
- La condition d'accès aux leçons Psychométriques est décidée. Stripe Checkout est retenu comme fournisseur de paiement. Les montants mensuels EUR et ILS sont administrables par formule ; la formule septembre–juillet est calculée à partir d'eux. Les limites du compte gratuit restent à décider. Le compte Stripe est français et les versements EUR visés doivent être confirmés dans sa configuration. Le paiement réel et le déploiement du nouveau parcours restent à vérifier.

## Parcours utilisateur cible

### Découverte après inscription — parcours décidé, lecteur adapté localement

1. Comprendre en quelques instants ce que la plateforme apporte.
2. Choisir directement Psychométriques, AMIRNET ou YAELNET.
3. Lire une présentation courte du parcours choisi.
4. Cliquer pour commencer, puis créer un compte ou se connecter.
5. Faire les 20 questions mélangées de la série découverte fixe de cet examen.
6. Voir le bilan et les explications, puis les formules mensuelles ou septembre–juillet et leurs éventuelles promotions réelles.
7. Activer, si souhaité, un essai gratuit de 72 heures sans carte ou souscrire explicitement pour ouvrir l'espace de préparation.

Le résultat enregistré servira de point de départ provisoire au futur tableau de bord. Après authentification, l'élève revient à la découverte choisie et démarre une tentative directement rattachée à son compte. Une tentative anonyme commencée avant ce changement peut encore être récupérée après connexion. Les séries déjà publiées ne sont pas modifiées : si l'une d'elles n'a pas exactement 20 questions, elle n'est pas proposée aux nouveaux élèves tant qu'une série conforme n'est pas publiée. L'essai gratuit actuel s'active une fois par compte à adresse vérifiée, sans abonnement Stripe ni prélèvement automatique. Son expiration est vérifiée à chaque lecture d'un droit, sans tâche planifiée. Les pages de préparation demandent un essai ou un accès payé actif ; la découverte, le choix d'une formule et les paramètres du compte restent accessibles après expiration. Sans accès actif, `/account` présente les découvertes à commencer, reprendre ou consulter, ainsi que les offres. Le lecteur connecté est `/account/decouverte/[slug]` et la sélection des formules publiées est sur `/account/abonnement` ; ces étapes restent dans l'espace du compte. Les routes publiques présentent l'examen et les tarifs avant connexion. Le compte limité ne montre pas le tableau de bord de préparation. Avec accès actif, `/account` redirige vers cet espace ; la connexion ordinaire passe par cette entrée. Le menu du compte limité conserve les résultats, les offres et les paramètres.

### Entraînement avec essai ou droit payé actif

1. Retrouver son examen et sa progression.
2. Choisir matière, thème et série préparée.
3. Choisir le mode apprentissage ou conditions d'examen.
4. Répondre, interrompre puis reprendre si nécessaire.
5. Consulter le bilan, les explications et les erreurs.
6. Poursuivre avec une autre série ou une leçon pertinente.

Le niveau de détail du bilan et les règles de sélection des prochaines séries seront définis à partir des banques réelles. Le parcours personnalisé décrit ci-dessous est une cible produit, pas une fonctionnalité déjà disponible.

### Positionnement et parcours personnalisé — cible à construire

**Séquence retenue pour la conception :** choix de l'examen → inscription ou connexion → série découverte de 20 questions → résultat et explications → présentation des formules → essai gratuit sans carte ou souscription confirmée → tableau de bord initial → programme créé par l'élève ou proposé par la plateforme avec l'IA. Le résultat de la découverte doit apporter une valeur concrète sans prétendre établir un diagnostic certain. Les tarifs sont administrables, mais le paiement réel du nouveau parcours reste à vérifier. Un retour depuis une page de paiement ne suffit jamais à ouvrir un accès : la confirmation doit être vérifiée côté serveur.

- Le mini-bilan de l'essai signale seulement des pistes provisoires, car quelques questions ne permettent pas d'établir une lacune certaine. Après la création du compte, conserver si possible ce résultat pour éviter de reposer inutilement les mêmes questions.
- Pour Psychométriques, le test complet devra explorer le quantitatif et le verbal. Un format reprenable d'environ 25 à 35 questions est une hypothèse de départ à éprouver avec les banques et les élèves. AMIRNET et YAELNET auront chacun un positionnement adapté à leur examen ; leur couverture précise reste à définir.
- Sur l'accueil après abonnement, recommander clairement le test, tout en permettant de le reporter. Dans ce cas, proposer une première série préparée et rappeler le test ; ne pas présenter de priorités personnelles comme déjà établies.
- S'appuyer d'abord sur le programme, la matière, le thème (`QuestionChapter`), le domaine et la difficulté déjà présents. `subTheme` apporte une description plus détaillée, sans constituer une compétence normalisée obligatoire. Relier les thèmes aux leçons utiles lorsque la correspondance éditoriale est établie. Enregistrer chaque réponse soumise et son rang de tentative, notamment la réussite autonome au premier essai, les erreurs, l'utilisation d'une aide et la réussite éventuelle après plusieurs essais. Une réussite après correction ne vaut pas une réussite autonome.
- Utiliser plusieurs questions pour confirmer une difficulté sur un thème, puis actualiser les priorités après chaque test ou exercice. Une première sélection peut suivre des règles explicites : révisions arrivées à échéance, difficultés confirmées, puis thèmes nouveaux. Le planning et l'objectif sont proposés par la plateforme et révisés selon les résultats ; l'élève valide tout nouveau planning avant son activation.
- Compléter l'historique des tentatives pour conserver les réponses successives, calculer un état par thème et exposer la séance conseillée sur l'accueil. Le référentiel de compétences précises demandé le 3 décembre 2026 complète désormais les chapitres, sous réserve de la migration locale encore non appliquée en production. Ajouter ensuite les pages de statistiques détaillées et de planning personnalisé. Les seuils de diagnostic, la durée des séances et les règles de progression restent à valider. Un planning de base doit rester disponible même lorsque l'IA est indisponible.
- Conserver dans les tentatives les faits observés, puis calculer les priorités par chapitre sans réécrire les anciennes réponses. Dans l'administration, permettre de rechercher et sélectionner un élève, de choisir son examen et de consulter un tableau par chapitre avec le volume de réponses, la réussite autonome, les erreurs récentes, les aides et l'évolution, ainsi que ses tentatives et ses versions de planning. Les indicateurs doivent signaler les données trop rares pour conclure. Une première vue est préparée localement ; ses données d'entraînement apparaîtront quand le lecteur sera construit et la migration appliquée.

**Orientation IA précisée le 30 novembre 2026 :** l'IA est envisagée pour reformuler à la demande une correction et réexpliquer un passage de leçon mal compris, avec des quotas propres à chaque usage. Sa fonction principale visée est de préparer en arrière-plan un programme de révision personnalisé. L'élève pourra demander à la plateforme de tout organiser ou fournir certaines informations, comme une date d'examen et sa disponibilité ; il devra accepter une nouvelle proposition avant qu'elle remplace son planning actif. Le responsable souhaite pouvoir suivre la consommation et régler les modèles et budgets par tâche dans l'administration. La conception doit garder les droits, les calculs pédagogiques et les contrôles du planning côté serveur, et ne doit pas activer automatiquement un modèle payant. La durée de conservation d'un éventuel dialogue libre et les modèles précis restent à décider. Le [cadrage du schéma et de l'IA](docs/proposals/schema-entrainement-revisions-ia.md) est une proposition à examiner avant toute migration ; aucune de ces fonctions IA n'est encore construite.

**Refonte Prisma appliquée le 30 novembre 2026 :** la découverte initiale conserve ses tables et ses données, désormais nommées `DiscoveryAttempt*` dans le client Prisma. L'entraînement dispose de tables séparées `TrainingAttempt`, `TrainingAttemptQuestion`, `TrainingAnswer` et `TrainingHelp` : chaque réponse soumise possède un numéro d'essai. Des tables distinctes préparent les préférences facultatives, les versions de planning proposées puis acceptées, les séances, les règles d'usage IA et leur journal. La page `/account/admin/eleves` permet de chercher un élève et de consulter ses découvertes, ses essais d'entraînement par chapitre et ses plannings par examen. La migration additive `20261130120000_separate_discovery_and_training` a d'abord été appliquée avec les quinze précédentes à un PostgreSQL temporaire, puis appliquée à la branche Neon `production` après validation du responsable. La vérification en base confirme 16 migrations terminées, aucune en échec, aucun écart avec le schéma Prisma, et la conservation des 4 tentatives de découverte, 80 questions présentées et 21 réponses. Les nouvelles tables sont vides au départ. Le lecteur Exercices/Tests, le calcul des priorités, la validation des plans et les appels IA restent à construire. `StudyGoal` et `StudySession` restent présents pour l'ancien accueil tant que son remplacement n'est pas prêt.

**Dossier administrateur ajusté le 1er décembre 2026 :** `/account/admin/eleves` n'affiche aucun élève avant une recherche de nom ou courriel. Il limite les résultats et ouvre un seul dossier à la fois, avec droits d'accès, réussite brute par module, évolution des réponses sur douze semaines et moyenne brute des tests terminés. Le total payé est désormais calculé depuis les paiements Stripe confirmés, remboursements déduits et devises séparées ; il reste vide tant qu'aucun paiement réel n'a été traité. Le barème des tests globaux reste à concevoir. Ces indicateurs dépendront des futurs lecteurs d'entraînement. Les points de consommation à mesurer et à corriger sont consignés dans l'[audit court](docs/audit-consommation-2026-12-01.md).

**Migration appliquée le 1er décembre 2026 :** `20261201120000_course_discovery_results_stripe_foundation` ajoute le module facultatif d'une série, une seule découverte rattachée par élève et examen, le résultat brut versionné d'une série terminée, des liens vérifiant aussi l'identité de l'élève entre tentative et planning, et les tables minimales Stripe (client, abonnement, paiement, événements). La migration a été testée sur PostgreSQL temporaire local, y compris avec des données fictives préexistantes, puis appliquée à Neon `production` après validation du responsable. Contrôle final : 17/17 migrations terminées, aucun écart Prisma, 4 découvertes, 80 questions présentées et 21 réponses conservées ; les tables de résultats et de paiement sont vides. Les routes Stripe Checkout, webhook signé et portail client sont désormais codées, mais Checkout reste désactivé sans offre approuvée, clés et configuration Stripe. Aucun paiement, réception de webhook ou versement n'a encore été vérifié. Voir le [cadrage Stripe](docs/proposals/stripe-checkout-fondation.md).

**Tarifs administrables — 2 décembre 2026 :** `/account/admin/tarifs` permet de saisir des brouillons par offre (programmes, périodicité, montants fixes EUR et ILS), puis de créer les produits et prix Stripe depuis l'administration lorsque la clé secrète est configurée. Les prix historiques sont conservés en base avec les programmes vendus pour que les renouvellements restent interprétables. La migration additive `20261202120000_admin_billing_catalog`, testée localement puis autorisée par le responsable, est appliquée à Neon `production` : 18/18 migrations terminées ; les nouvelles tables et les tables d'abonnements sont vides. Les montants et regroupements restent à décider ; aucune offre n'est préremplie ni publiée, et Checkout reste désactivé. Aucun appel réel à Stripe n'a encore été vérifié.
**Mensuel ou septembre–juillet — décision confirmée le 6 décembre 2026 :** tous les packs proposent un abonnement mensuel ou un paiement unique donnant accès jusqu'au 31 juillet. L'administrateur ne saisit que les prix mensuels EUR et ILS ; la saison complète, du 1er septembre au 31 juillet inclus (fuseau Israël), coûte dix mensualités pour onze mois d'accès. Après le 1er septembre, le prix diminue selon les mois entiers et les jours restants dans le mois courant, avec la même remise proportionnelle. Aucun nouvel achat saisonnier n'est proposé en août ; le mensuel reste disponible. Le montant est recalculé côté serveur au lancement de Checkout et figé dans `SeasonPurchase` avant la session Stripe. Seul le webhook, après vérification du paiement, ouvre le droit ; un remboursement total le ferme. Les anciennes offres annuelles, leurs prix et abonnements restent en base pour l'historique, mais ne sont plus proposés à l'achat. Leurs renouvellements existants ne sont pas automatiquement annulés dans Stripe. La migration additive `20261206180000_season_purchase` a été testée sur PostgreSQL local puis appliquée à Neon `production` : 22 migrations à jour le 6 décembre 2026. Le code applicatif et un achat réel restent à vérifier sur le déploiement.

**Essai gratuit — 6 décembre 2026 :** un compte avec adresse e-mail vérifiée, y compris un compte administrateur, peut activer une fois un essai de 72 heures sur un pack publié. `ProgramTrial` conserve la clé du pack, les programmes inclus au démarrage, les dates et une éventuelle révocation ; la ligne reste après expiration. Les vérifications de droit relisent la date et la publication du programme à chaque requête, y compris pour les leçons et les exercices. L'essai ne demande aucune carte, ne crée aucun client ni abonnement Stripe et ne déclenche aucun prélèvement automatique. Le paiement ultérieur reste une action explicite via Checkout. Un compte ayant déjà utilisé un essai, reçu un paiement confirmé ou possédant un droit payant actif ne peut pas en activer un nouveau. La migration additive `20261206150000_program_trial` a été appliquée à Neon `production`. Le refus erroné du compte Google administrateur a été corrigé localement ; le parcours réel après clic reste à vérifier.
Sur `/tarifs`, les deux durées publiées d'un pack occupent une seule carte avec un sélecteur mensuel/annuel. Une durée non publiée n'est pas sélectionnable. L'étiquette « 1 mois offert · −8,3 % » n'apparaît que si les prix annuels EUR et ILS valent exactement onze mensualités dans leur devise. Le bouton conserve la clé de la durée choisie pendant l'inscription et Checkout.
Une offre mensuelle publiée n'apparaît sur `/tarifs` que si ses deux prix Stripe existent et que Checkout est activé. La formule septembre–juillet est calculée depuis ce même tarif publié, sans second prix Stripe ; les brouillons et les nouveaux montants non republiés n'y apparaissent pas.

**Checkout AMIRNET — diagnostic du 6 décembre 2026 :** le compte Stripe en mode réel active Managed Payments par défaut et refusait le produit sans code fiscal. Le responsable a validé la catégorie `txcd_20060058` (« Training Services - Self-study Web-based ») pour les packs de préparation autonome. Elle a été appliquée au produit AMIRNET existant ; la publication de futurs packs la renseigne aussi sur leurs produits Stripe. Une session Checkout mensuelle AMIRNET a ensuite été créée avec succès sans paiement. Le code distingue désormais un refus de configuration fiscale d'un échec générique. Ni prélèvement, ni webhook, ni attribution de droit n'ont été vérifiés par cet essai technique. Le tarif final affiché par Stripe peut comprendre des taxes selon le pays de l'acheteur et le comportement fiscal du prix.
La section « Où lire le code » du [cadrage Stripe](docs/proposals/stripe-checkout-fondation.md) distingue la route webhook, son traitement métier et le journal d'idempotence.

**Séries d’exercices — travail local du 3 décembre 2026 :** Le schéma ajoute des compétences par chapitre, des liens multiples entre questions et compétences avec au plus une principale, un lien facultatif aux leçons, ainsi qu’un résumé de progression par élève. Une série préparée garde des références ordonnées vers 20 questions ; la tentative fige les énoncés, options, corrigés, indices et compétences de ces questions pour résister à une édition future. Un contenu identique est stocké une seule fois par empreinte SHA-256 et partagé par les tentatives, afin de limiter la croissance de la base ; les anciennes tentatives JSON restent lisibles. Les écrans `/account/admin/series` et `/account/admin/competences` permettent la composition et l’annotation manuelles. Le parcours `/account/exercices` propose séries préparées, choix de chapitre, reprise, modes apprentissage et test, bilan et prochaine séance conseillée. Le sélecteur lit au plus 160 candidats et 200 questions récentes, privilégie l’inédit, évite les répétitions de la série précédente si 20 autres questions sont disponibles et peut reproposer plus tard des questions ratées ; il utilise une cible 60/20/20 souple (difficultés, révision, progression) et peut produire une série plus courte. Les diagnostics demandent plusieurs questions distinctes. Les résultats et droits restent calculés côté serveur ; aucune requête IA ni cache partagé de données personnelles. Les migrations additives `20261203120000_exercise_competencies` et `20261203130000_deduplicate_training_snapshots` sont **préparées et testées localement seulement** : la production reste à 18 migrations, et ces écrans ne fonctionneront avec la base de production qu’après application autorisée de ces migrations. Aucune série, compétence ou leçon associée n’a été inventée ni publiée. Les difficultés éditoriales, compétences précises, liens aux questions et aux leçons doivent être renseignés par le responsable. Le catalogue d’exercices utilise uniquement des questions publiées et relues ; les listes admin sont bornées à 200 questions et devront recevoir une sélection paginée pour les gros chapitres. La difficulté reste un champ obligatoire du modèle de question existant et les variantes proches ne disposent pas encore d’un identifiant de groupe : ces deux métadonnées devront être revues avec le contrat réel des banques. La future IA pourra lire un contexte structuré et borné de résultats et de leçons validées, mais son fournisseur, ses quotas, son cache et son interface restent à connecter et approuver.

Le « module figé » de chaque question présentée n'est **pas** ajouté à cette migration : c'est une proposition à expliquer et à valider séparément. Les résultats terminés sont séparés par type (`EXERCISE`/`TEST`) pour les futurs tableaux de bord administrateur et élève ; aucun barème de note normalisée n'est encore approuvé.

**Surveillance Sentry intégrée localement le 1er décembre 2026 :** le SDK est installé pour le navigateur, le serveur Node et le runtime Edge. La frontière d'erreur globale et les erreurs serveur non récupérées sont captées ; les erreurs récupérées dans les parcours critiques doivent être signalées explicitement. PostHog conserve son instrumentation actuelle. L'envoi ne fonctionne qu'après configuration du DSN dans l'environnement de déploiement ; aucune réception d'événement dans un projet Sentry n'est encore vérifiée. Les traces, les replays et la collecte de contenus sont désactivés pour protéger les élèves et limiter la consommation. Voir la [configuration et la règle de suivi](docs/observabilite-sentry.md).

**Estimation d'exploitation, au 23 novembre 2026 — hypothèses, pas facture :** 1 000 abonnés répondent chacun à 30 questions de diagnostic et 120 questions d'entraînement par mois ; 4 000 visiteurs font une découverte de 8 questions. Cela représente environ 182 000 questions présentées et 200 000 à 250 000 réponses soumises, nouvelles tentatives comprises. En supposant 2 à 6 Ko de données persistées par question présentée, l'historique ajouterait environ 0,4 à 1,1 Go par mois ; ce volume s'accumule. Il faudra mesurer les tailles réelles, les index et la charge des requêtes sur un pilote.

Aux [tarifs Neon Launch](https://neon.com/pricing) consultés pour cette estimation, le stockage est de 0,35 $ par Go et par mois et le calcul de 0,106 $ par CU-heure : 0,25 CU pendant 12 h/jour coûteraient environ 9,54 $/mois ; 0,5 CU en continu, environ 38,16 $/mois. Si l'hébergement retenu est [Vercel Pro](https://vercel.com/pricing), ajouter son forfait de 20 $/mois, avec 20 $ de crédit d'utilisation inclus ; les [fonctions](https://vercel.com/docs/functions/usage-and-pricing) dépendent aussi du temps CPU et de la mémoire, pas seulement du nombre d'appels. Pour ce scénario et ces fournisseurs, prévoir **un ordre de grandeur de 30 à 100 $/mois** selon la charge et le temps d'activité de la base. Ce montant n'est ni un devis ni le coût incrémental mesuré du dispositif : il inclut un forfait Vercel hypothétique et exclut frais de paiement, taxes et autres usages du site. Le classement pédagogique initial des questions représente aussi un travail éditorial à chiffrer séparément.

## Structure du site à valider

La structure fonctionnelle proposée comporte cinq espaces :

1. **Accueil public** : valeur de la plateforme, choix immédiat de l'examen, accès à la découverte.
2. **Présentation par examen** : objectif, matières, méthode et entrée vers la série découverte correspondante.
3. **Découverte** : inscription avant les 20 questions, résultat complet enregistré, puis présentation des packs.
4. **Espace élève** : ouvert par l'essai actif ou le paiement confirmé ; tableau de bord par examen, entraînement, séries en cours, bilans, erreurs et leçons.
5. **Administration** : audit des banques, import, publication, composition des séries découvertes et préparées, gestion des leçons.

Les URLs et la navigation précise seront arrêtées après validation de cette structure. Il ne faut pas créer de pages de remplissage ou promettre des contenus encore absents.

Une première structure de navigation est maintenant en place : `/examens` et `/examens/{psychometriques,amirnet,yaelnet}`. Ces pages présentent les trois parcours sans annoncer de série déjà disponible. Cette convention d'URL reste à valider avec le responsable du projet avant d'étendre les routes d'entraînement.
Les pages marketing `/psychometriques`, `/langues`, `/tarifs` et `/faq` sont de nouveau accessibles depuis le menu. L'accueil affiche à nouveau l'exemple illustratif, la méthode, l'accès aux parcours et le lien vers la FAQ. Les textes de ces pages distinguent les éléments disponibles des séries encore en préparation. La page Tarifs conserve son URL mais ne présente plus les anciens prix et packs, car le modèle commercial n'est pas décidé.

### Structure interne proposée

Indépendamment du framework retenu, le code devrait séparer les responsabilités suivantes : catalogue des examens, banque et import des questions, composition des séries, tentatives et bilans, leçons, identité et accès, administration. Les pages publiques et privées utilisent ces modules sans contenir elles-mêmes les règles de sélection des questions ou de calcul des résultats.

Cette séparation est une proposition d'architecture, pas un déplacement de fichiers déjà effectué. Les noms de dossiers et les conventions du framework seront décidés avec la stack.

## Contenu et couverture

### Inventaire déclaré, non audité

Le résumé fourni par le responsable du projet le 18 novembre 2026 décrit un dossier source nommé questions_psycho, dans le projet ChatGPT « psychometriques.fr ». Il mentionne 166 fichiers CSV et des figures SVG. Ces fichiers ne sont pas présents dans ce dépôt ; les nombres ci-dessous sont ceux du résumé, pas un comptage effectué ici.

| Banque                                                |               Entrées déclarées |
| ----------------------------------------------------- | ------------------------------: |
| Psychométriques — réflexion quantitative              |                           9 400 |
| Psychométriques — analogies verbales                  |                           1 800 |
| Psychométriques — compréhension et déduction verbales |                           2 200 |
| Psychométriques — compréhension de textes             | 240 questions liées à 40 textes |
| AMIRNET                                               |                           1 495 |
| YAELNET                                               |                           1 430 |
| **Total déclaré**                                     |                      **16 565** |

La structure source décrite est :

    questions_psycho/
    ├── reflexion_quantitative/serie-1/ à serie-4/
    ├── reflexion_verbale/
    │   ├── analogies-1800.csv
    │   ├── questions-reflexion-verbale-comprehension-deduction-2200.csv
    │   └── textes/
    ├── amirnet/
    └── yaelnet/

Cette description ne prouve ni la présence des fichiers dans le dépôt, ni leur qualité, ni leur import en base.

Le résumé déclare des questions dans chacun des 21 chapitres quantitatifs :

|  Nº | Chapitre                            | Entrées déclarées |
| --: | ----------------------------------- | ----------------: |
|   1 | Nombres                             |               900 |
|   2 | Divisibilité                        |               600 |
|   3 | Fractions                           |               600 |
|   4 | Pourcentages                        |               500 |
|   5 | Ratios et proportions               |               400 |
|   6 | Moyennes                            |               400 |
|   7 | Puissances et racines               |               400 |
|   8 | Expressions algébriques             |               400 |
|   9 | Équations et inégalités             |               400 |
|  10 | Problèmes algébriques               |               400 |
|  11 | Vitesse, distance et temps          |               400 |
|  12 | Travail et débits                   |               400 |
|  13 | Suites et régularités               |               400 |
|  14 | Combinatoire                        |               400 |
|  15 | Probabilités                        |               400 |
|  16 | Lecture de tableaux et données      |               400 |
|  17 | Angles et droites                   |               400 |
|  18 | Triangles                           |               400 |
|  19 | Quadrilatères et polygones          |               400 |
|  20 | Cercles                             |               400 |
|  21 | Géométrie dans l'espace et repérage |               400 |

Ces volumes sont internes à la planification. Ils ne doivent pas devenir des affirmations commerciales avant vérification des fichiers, des doublons et des statuts.

### Audit nécessaire avant publication

Pour chaque banque, vérifier les schémas CSV, les identifiants stables, les doublons, les réponses correctes, les explications, les niveaux de difficulté, les langues, les thèmes, les passages, les figures et les autres médias. Distinguer les questions rédigées, validées, importées et publiées. Vérifier aussi ce qui existe réellement dans la base.

La rédaction des Psychométriques et celle de YAELNET doivent être traitées comme des composantes complètes des parcours. Le résumé ne recense pas leurs sujets et exercices : leur couverture reste à établir. Pour le quantitatif, contrôler particulièrement les graphiques, les identités remarquables et les différents solides. Pour AMIRNET, distinguer les formats principaux des formats expérimentaux et relever ceux qui manquent à la banque.

Conserver les identifiants de la banque existante lors de toute réorganisation et préserver les liens entre questions, textes, explications et figures. Une validation structurelle des CSV ne remplace pas la relecture linguistique et pédagogique.

### Ordre de construction du parcours — décision du responsable

1. Construire d'abord la structure du site et les parcours distincts pour les trois examens, sans inventer de questions ni de leçons.
2. Définir ensuite le modèle des matières, thèmes, séries préparées, tentatives, réponses et bilans. Une série peut être découverte ou entraînement et ne dépend pas d'une leçon.
3. Construire le lecteur et les deux modes, avec correction, reprise et bilan, en gardant les contenus non publiés hors des parcours publics.
4. Créer enfin la page et le pipeline d'import CSV pour verser les banques existantes dans le modèle construit. L'import doit préserver les identifiants et la provenance, valider avant écriture, être transactionnel et répétable, et ne pas publier automatiquement des questions.
5. Une fois les fichiers importés, composer les séries découvertes fixes et les séries préparées à partir des questions relues, puis vérifier les trois parcours de bout en bout.

Le responsable a déjà contrôlé ses banques et ne demande pas un nouvel audit préalable de leurs fichiers. Les questions des trois examens ont depuis été importées ; les contrôles techniques d'import et la vérification éditoriale de chaque contenu restent des étapes distinctes.

Le dépôt conserve l'ancien import administrateur des formats psychométriques et des figures SVG ; la nouvelle page unifiée et son API acceptent les formats CSV définis pour Psychométriques, AMIRNET et YAELNET. Les deux pipelines gardent le statut source séparé de la publication éditoriale ; l'import unifié crée les nouveaux contenus en brouillon, avant toute décision de publication. Les types des questions de langues sont provisoirement représentés par les enums existants et distingués par chapitre.

Le 23 novembre 2026, sur instruction du responsable, les programmes AMIRNET et YAELNET ont été passés explicitement de `DRAFT` à `PUBLISHED` dans la base Neon configurée. Leurs badges du catalogue administrateur affichent donc « Publié ». Cette opération porte sur le statut des programmes ; elle ne modifie pas les statuts individuels des questions, textes, matières ou séries. L'import unifié crée un programme absent en brouillon et ne modifie pas le statut d'un programme existant lors d'un réimport.

### Leçons et supports en préparation

La première leçon, « Les nombres », utilise `content/lessons/01-nombres.md` comme source éditoriale. `pnpm lesson:sync:nombres` valide cette source sans écrire ; l'import explicite dans Prisma associe la leçon au programme et au cours de réflexion quantitative avec son identifiant stable `quant-nombres`. La page `/account/lecons/nombres` lit uniquement la leçon publiée en base après vérification côté serveur d'un droit Psychométriques actif. L'annexe éditoriale du document d'origine n'est pas importée. Les réponses et la progression ne sont pas encore enregistrées.

La liste `/account/lecons` affiche seulement les leçons Psychométriques disponibles lorsque le compte possède un accès actif à ce programme, ou lorsque le compte est administrateur non suspendu. Elle ne montre pas de carte de leçon bloquée ; sans leçon accessible, elle affiche un état vide. Les pages de détail répondent 404 sans droit actif ; les PDF conservent leur vérification d'accès côté serveur.

**Cache des leçons publiées — ajout local du 6 décembre 2026 :** les fichiers Markdown de `content/lessons/` restent les sources éditoriales versionnées ; les scripts de synchronisation valident leur contenu puis l'écrivent dans `Lesson`, que les pages lisent à l'exécution. Les fiches PDF et schémas restent des fichiers protégés du projet. Après chaque contrôle de session et de droit, les lectures de contenu publié utilisent un cache de données partagé entre requêtes et élèves, avec une durée de vie de 60 minutes. Une lecture légère de `id` et `updatedAt` en base précède le cache : une mise à jour Prisma ou un retrait de publication change la clé ou retire la leçon dès la requête suivante. Les brouillons administrateur, droits individuels et fichiers protégés ne sont pas partagés en cache. Toute modification SQL directe doit aussi mettre `Lesson.updatedAt` à jour. Cette mesure réduit le transfert répété des Markdown sans supprimer la lecture de contrôle en base ; son gain n'a pas encore été mesuré en charge. Plusieurs scripts de synchronisation par lot refusent actuellement un contenu Markdown modifié et ne mettent à jour que le statut des leçons existantes : leur flux de révision et de publication reste à corriger avant d'utiliser ces fichiers pour remplacer une leçon déjà publiée.

**Éditeur de leçons — ajout local du 6 décembre 2026 :** `/account/admin/lecons` permet à un administrateur actuel et non suspendu de choisir une leçon en base, modifier son Markdown avec des outils de mise en forme, vérifier l'aperçu rendu comme sur la page élève, puis publier la nouvelle version. Un brouillon peut être enregistré sans publication. L'action serveur revérifie le rôle, refuse une version devenue périmée et incrémente `contentVersion` lors d'un changement ; le cache publié suit `updatedAt`. La version actuelle publie directement après l'aperçu, sans brouillon persistant séparé pour une leçon déjà publiée ni historique de restauration en base. Le titre principal et la section « Votre fiche de révision » ne sont pas modifiables dans cet écran tant que les PDF restent générés séparément. Les fichiers Markdown sont conservés comme sauvegarde éditoriale jusqu'à l'ajout d'un historique et la validation du flux d'édition ; leur suppression reste une étape ultérieure. Aucun compte réel, publication sur la base distante ou rendu navigateur n'est prouvé par le code seul.

`/account/programmes` liste les programmes publiés auxquels le compte a accès via un `ProgramAccess` actif ou un `ProgramTrial` non expiré et non révoqué ; un administrateur non suspendu voit les programmes créés en base parmi les trois examens du site. Chaque carte ouvre `/account/programmes/[slug]`, protégé par la même vérification côté serveur, avec les leçons en ligne et le nombre de tentatives enregistrées. La barre latérale contient « Exercices » et « Tests » sous « Leçons » ; leurs pages reflètent l'état actuel des séries publiées. Un lien depuis un programme transmet son slug et la page refuse tout slug inaccessible. Au 22 novembre 2026, seul le programme Psychométriques existait en base et `ProgramAccess` ne contenait encore aucun droit.

État actuel à reprendre : `/account/home` permet à l'élève de renseigner un objectif et de planifier manuellement ses séances, enregistrés dans `StudyGoal` et `StudySession`. Cette approche a été écartée par le responsable du projet : elle ne correspond pas au tableau de bord attendu. Lors d'une étape ultérieure, la plateforme devra définir pour l'élève son objectif de travail, ses priorités et son planning à partir de données réelles. La reprise des séries, les résultats et les erreurs nécessitent d'abord le lecteur et l'enregistrement des tentatives. Une page de statistiques détaillées et une page de planning personnalisé restent également à construire ; leurs indicateurs et leurs règles de calcul ne sont pas encore arrêtés.
La migration additive `20261122190000_add_study_goal_and_sessions` a été appliquée à la base configurée le 22 novembre 2026 après vérification de la cible et de l'état des migrations.
La fiche de révision détaillée est conservée hors de `public/`, dans `content/lessons/assets/fiche-revision-nombres.pdf`, et n'est téléchargée que par une route qui refait les contrôles de session, d'accès et de publication. Elle comporte trois pages de rappels et une page de synthèse. Le générateur est `scripts/generate-nombres-revision-pdf.py` (ReportLab) ; régénérer le PDF après toute modification de ses rappels ou de la fiche source.

La deuxième leçon, « La divisibilité », provient de `content/lessons/02-divisibilite.md` ; le front matter et l'annexe éditoriale du fichier remis par le responsable sont exclus du contenu élève. L'identifiant source stable est `quant-divisibilite`, version 1, dans le même programme et la même matière que « Les nombres ». `pnpm lesson:sync:divisibilite` vérifie la source en lecture seule ; `--apply --publish --expect-host=... --use-configured-database` est requis pour l'import explicite. Elle a été importée et publiée dans la base Neon configurée le 22 novembre 2026, après vérification des migrations. La route `/account/lecons/divisibilite` lit la leçon depuis Prisma après contrôle du droit Psychométriques. Sa fiche de révision détaillée de quatre pages est générée par `scripts/generate-divisibilite-revision-pdf.py`, conservée hors de `public/` et distribuée par une route qui revérifie l'accès.

Les leçons 03 « Les fractions », 04 « Les pourcentages » et 05 « Ratios et proportions » proviennent des fichiers remis par le responsable. Le contenu élève est conservé dans `content/lessons/{03-fractions,04-pourcentages,05-ratios-proportions}.md` ; le front matter et l'annexe éditoriale ne sont pas importés. Leurs identifiants stables sont `quant-fractions`, `quant-pourcentages` et `quant-ratios-proportions`, version 1, associés aux chapitres quantitatifs 3, 4 et 5. `pnpm lesson:sync:quantitative` valide les sources 03 à 10 et 16 à 21 sans écriture ; l'import nécessite `--apply`, `--expect-host=...` et une URL de base explicite ou `--use-configured-database`. Les trois leçons ont été importées et publiées sur la branche Neon `production` le 22 novembre 2026, puis leurs statuts, longueurs et liens aux chapitres ont été vérifiés en base. Les routes `/account/lecons/{fractions,pourcentages,ratios-proportions}` relisent le contenu en base après contrôle du droit. Chaque fiche de révision comporte trois pages de règles, exemples et pièges, suivies d'une page de synthèse reprise du tableau de la leçon ; les PDF sont conservés hors de `public/`, générés par `scripts/generate-quantitative-revision-pdfs.py` et distribués par une route qui revérifie l'accès. Les ateliers restent en lecture avec corrigés repliables, sans enregistrement des réponses ni de la progression.

Les leçons 06 « Les moyennes », 07 « Puissances et racines », 08 « Expressions algébriques », 09 « Équations et inégalités » et 10 « Problèmes algébriques » proviennent des cinq fichiers remis par le responsable. Les sources élèves `content/lessons/{06-moyennes,07-puissances-racines,08-expressions-algebriques,09-equations-inegalites,10-problemes-algebriques}.md` excluent le front matter et les annexes éditoriales. Leurs identifiants `quant-*`, version 1, sont associés aux chapitres quantitatifs 6 à 10. Le 22 novembre 2026, ces cinq contenus ont été synchronisés et publiés sur Neon `production` après contrôle de la branche, des migrations et des chapitres ; leur présence, leur version et leurs liens ont été revérifiés en base. Les pages de leçon réutilisent `/account/lecons/[slug]` et la vérification d'accès Psychométriques. Chacune propose une fiche PDF détaillée de quatre pages : trois pages de règles, exemples et pièges, puis le tableau de synthèse. Le générateur commun est `scripts/generate-quantitative-revision-pdfs.py`, avec les cartes éditoriales de ces cinq leçons dans `scripts/quantitative_revision_cards.py`. Les PDF restent hors de `public/` et leur route de téléchargement revérifie l'accès. Les réponses aux ateliers ne sont pas encore enregistrées.

Les leçons 11 « Vitesse, distance et temps », 12 « Travail et débits », 13 « Suites et régularités », 14 « Combinatoire » et 15 « Probabilités » ont été intégrées le 23 novembre 2026 depuis les cinq fichiers fournis par le responsable. Les sources élèves `content/lessons/11-*.md` à `15-*.md` excluent leur front matter et leur annexe éditoriale. Leurs identifiants `quant-*`, version 1, sont reliés aux chapitres quantitatifs 11 à 15. Après vérification de la branche Neon `production` et des 15 migrations, les cinq leçons ont été synchronisées et publiées ; leur statut, leur version, leur longueur et leur lien au chapitre ont été revérifiés en lecture seule. Les pages réutilisent `/account/lecons/[slug]` et les contrôles d'accès Psychométriques. Les fiches PDF de quatre pages, avec logo et copyright, reprennent les douze gestes de révision de chaque source ; elles sont générées par `scripts/generate-middle-quantitative-revision-pdfs.py`, conservées hors de `public/` et distribuées par la route protégée commune. Les ateliers et corrections restent consultables sans enregistrement des réponses ni de la progression. Les 21 chapitres quantitatifs disposent ainsi d'une leçon dans le dépôt et dans la base configurée ; cela ne vaut pas validation pédagogique des exercices.

Le 23 novembre 2026, les neuf leçons de réflexion verbale fournies (`01-analogies-methode.md` à `09-negations-quantificateurs-conditions.md`) ont été intégrées dans `content/lessons/verbal/` sans front matter ni annexe d'intégration. Le fichier `00-parcours-analogies.md` est une feuille de route éditoriale : il guide la page protégée `/account/lecons/analogies`, qui présente les sept premières leçons dans l'ordre, et n'est pas affiché comme cours. Les leçons 8 et 9 couvrent la compréhension et la déduction. La matière « Réflexion verbale » et ses trois chapitres sont rattachés dans la base ; les neuf leçons `verbal-*`, version 1, sont publiées et liées chacune à leur chapitre. La cible Neon et les 15 migrations ont été vérifiées avant la synchronisation ; un contrôle en lecture seule a confirmé les neuf contenus publiés avec fiche de révision et lien de chapitre. `pnpm lesson:sync:verbal` est en lecture seule par défaut ; la publication exige `--apply --publish --expect-host=... --use-configured-database` ou une URL d'import explicite. Chaque leçon affiche sa fiche de révision en dernière section et propose un PDF de synthèse d'une page, généré par `scripts/generate-verbal-revision-pdfs.py`, avec titre, logo et copyright. Les PDF restent hors de `public/` et sont servis après les contrôles d'accès Psychométriques et de publication. Les activités et corrigés sont lisibles, sans enregistrement des réponses ni de la progression. Cette intégration ne valide pas individuellement les questions de la banque ni les propositions éditoriales des annexes.

Les leçons verbales 10 « Comprendre un court paragraphe », 11 « Déduire sans inventer », 12 « Prémisses, conclusion et hypothèses », 13 « Renforcer ou affaiblir un argument », 14 « Expliquer un résultat surprenant », 15 « Appliquer des règles » et 16 « Comparer des raisonnements et appliquer un principe » ont été intégrées depuis les sept nouveaux fichiers fournis le 23 novembre 2026. Les fichiers 08 et 09 renvoyés dans le même lot étaient identiques aux sources élèves déjà importées et n'ont pas été modifiés. Les sept nouvelles sources dans `content/lessons/verbal/` excluent leur front matter et leur annexe d'intégration. Leurs identifiants stables `verbal-*`, version 1, sont reliés au chapitre « Compréhension et déduction » ; la base configurée confirme les sept contenus publiés et leurs liens. Les pages protégées réutilisent `/account/lecons/[slug]`. Chaque leçon se termine par sa fiche de révision et propose un PDF de synthèse d'une page avec titre, logo et copyright, conservé hors de `public/` et servi après vérification du droit Psychométriques et de la publication. Le générateur `scripts/generate-verbal-revision-pdfs.py 10` produit seulement les fiches 10 à 16. Les 16 leçons verbales sont désormais intégrées ; les activités restent consultables sans suivi des réponses. Les annexes éditoriales et leurs hypothèses pédagogiques ne sont pas affichées comme contenu élève.

Le 25 novembre 2026, les leçons verbales 17 à 20 fournies pour « Compréhension de textes » ont été vérifiées : aucune n'était encore présente dans la base configurée, qui contenait les leçons 1 à 16. Le contenu élève de chaque source a été intégré sans front matter ni annexe éditoriale, avec son identifiant stable et sa fiche de révision. Les quatre leçons, version 1, sont publiées et liées au troisième chapitre verbal. Leurs PDF de synthèse d'une page, avec titre, logo et copyright, sont conservés hors de `public/` et servis uniquement par la route protégée existante. `scripts/generate-verbal-revision-pdfs.py 17` régénère ces quatre fiches. Le parcours verbal compte maintenant 20 leçons ; les activités restent consultables sans suivi des réponses.

Les leçons Psychométriques sont présentées en deux modules distincts dans `/account/lecons` : « Réflexion quantitative » ouvre `/account/lecons/quantitatif` et « Réflexion verbale » ouvre `/account/lecons/verbal`. Chaque page de module liste ses leçons dans l'ordre ; le verbal distingue « Analogies » et « Compréhension et déduction », avec un accès au parcours Analogies. La page d'un programme accessible renvoie vers les deux modules et affiche leur nombre de leçons, plutôt qu'une liste mêlant les matières. Les contrôles de session, d'accès Psychométriques et de publication restent effectués côté serveur pour les pages et les PDF.

Le 26 novembre 2026, les cinq leçons AMIRNET fournies (« Structure de la phrase », « Temps et chronologie », « Modaux », « Négations et quantificateurs » et « Phrases à compléter ») ont été intégrées dans le module « Anglais AMIRNET » à `/account/lecons/amirnet`. Les contenus élèves de `content/lessons/amirnet/` conservent leurs identifiants source, sans front matter. Chaque leçon se termine par « Votre fiche de révision » et propose un PDF d'une page avec titre, logo et copyright. Les PDF restent hors de `public/` et leur route vérifie session, droit AMIRNET et publication. Le programme AMIRNET, sa matière « Anglais » et les cinq leçons sont publiés dans la base configurée, après vérification du projet Neon, de la branche et des migrations présentes. Les activités et corrigés sont lisibles, mais les réponses et la progression ne sont pas encore enregistrées. `pnpm lesson:sync:amirnet` vérifie les sources sans écrire ; la synchronisation exige `--apply`, une cible explicite et la correspondance de son hôte. Les fiches se régénèrent avec `scripts/generate-amirnet-revision-pdfs.py`.

Le même jour, les leçons AMIRNET 06 à 10 fournies (« Vocabulaire en contexte », « Préfixes et suffixes », « Expressions et associations de mots », « Connecteurs logiques » et « Reformulations ») ont été ajoutées à ce module, qui compte désormais dix leçons. Les cinq textes conservent leurs identifiants source et leurs ateliers avec indices et corrections dépliables ; le front matter a été retiré du contenu élève. Chaque leçon se termine par une fiche de révision et un PDF protégé d'une page. Les cinq contenus ont été publiés en version 1 dans la même matière AMIRNET, et leurs empreintes MD5 en base correspondent aux fichiers locaux. `scripts/generate-amirnet-revision-pdfs.py 6` régénère seulement les PDF de ce second lot. Les propositions de suivi pédagogique figurant dans la note du lot restent à construire ; les réponses aux ateliers ne sont pas enregistrées.

Les leçons AMIRNET 11 à 15 fournies ensuite (« Synonymes et transformations », « Cause, conséquence et but », « Conditions et concessions », « Comparaisons, quantités et certitude » et « Lire un texte anglais ») sont intégrées au même module, qui compte désormais quinze leçons. Leur contenu élève conserve les textes et activités originaux sans front matter ; la leçon 15 garde ses trois passages distincts. Chacune se termine par une fiche de révision et dispose d'un PDF protégé d'une page avec titre, logo et copyright. Les cinq contenus sont publiés en version 1 dans la matière AMIRNET et leurs empreintes MD5 en base correspondent aux fichiers locaux. `scripts/generate-amirnet-revision-pdfs.py 11` régénère les cinq fiches de ce lot. Les propositions de suivi contenues dans la note source ne sont pas encore implémentées.

Le 29 novembre 2026, les cinq dernières leçons AMIRNET fournies (16 « Idée principale et intention », 17 « Informations explicites », 18 « Déductions prudentes », 19 « Mots en contexte et référents » et 20 « Stratégie et entraînement mixte ») ont été intégrées au module « Anglais AMIRNET ». Les sources élèves sont dans `content/lessons/amirnet/16-*.md` à `20-*.md`, avec leurs identifiants stables, leurs textes, activités et corrigés, sans front matter. Une section « Votre fiche de révision » résume chaque leçon à partir de sa méthode et alimente un PDF protégé d'une page avec titre, logo et copyright ; `scripts/generate-amirnet-revision-pdfs.py 16` régénère ces cinq fiches. Après contrôle de la base configurée et des quinze migrations appliquées, les cinq leçons ont été publiées en version 1. Une lecture de contrôle a confirmé les vingt statuts publiés, leurs liens au programme et à la matière AMIRNET, ainsi que l'égalité de leurs contenus avec les fichiers locaux. Le parcours compte ainsi vingt leçons. La série mixte de la leçon 20 contient dix-huit questions pédagogiques et n'est pas un examen blanc ni un score officiel. Comme pour les leçons précédentes, les réponses et la progression ne sont pas encore enregistrées.

Le 29 novembre 2026, les dix premières leçons YAELNET fournies ont été intégrées dans `content/lessons/yaelnet/` et dans le module « Hébreu YAELNET » à `/account/lecons/yaelnet`. Le contenu élève conserve les textes, tableaux, activités et corrigés, sans front matter. Les paragraphes hébreux marqués `dir="rtl"` et `lang="he"` sont rendus de droite à gauche, tandis que les consignes françaises et les tableaux bilingues gardent leur sens de lecture habituel. Les commentaires d'interaction restent invisibles ; indices et corrigés restent dépliables, sans enregistrement des réponses ni de la progression. Une fiche de révision issue de la méthode de chaque leçon alimente un PDF d'une page avec titre, logo et copyright, conservé hors de `public/` et servi après contrôle de session, de droit YAELNET et de publication. `pnpm lesson:sync:yaelnet` valide les sources sans écrire ; l'import explicite demande `--apply`, une cible configurée et son hôte attendu. Après contrôle de la cible Neon, des quinze migrations appliquées et de l'absence de collision d'identifiants, les dix leçons ont été publiées en version 1 ; une seconde lecture en base a confirmé leurs statuts, leur ordre, leurs liens au programme et à la matière ainsi que l'égalité des contenus avec les fichiers locaux. Le plan des vingt-cinq leçons dans la note du lot est une proposition éditoriale : seules les dix sources fournies sont intégrées.

Les leçons YAELNET 11 à 20 du second lot ont été ajoutées au même module : méthode des phrases à compléter, quatre leçons de reformulation, quatre de compréhension de textes et une première leçon de rédaction. Le corps élève des dix fichiers a été conservé sans front matter, avec une fiche de révision ajoutée à partir de leur méthode. Le rendu de leurs blocs hébreux à plusieurs paragraphes garde les repères P1, P2, etc. et la direction droite-gauche ; les corrigés restent dépliables. Après contrôle des dix premières leçons, de la cible Neon et des quinze migrations, les dix nouvelles ont été publiées en version 1. Une lecture en base a confirmé les vingt statuts publiés, l'ordre, les liens au programme et à la matière ainsi que l'égalité du contenu avec les sources locales. Les activités restent en lecture, sans saisie ni suivi des réponses.

Le 29 novembre 2026, les cinq dernières leçons YAELNET fournies (21 à 24 sur la rédaction, 25 sur la stratégie et l'entraînement mixte) ont été intégrées dans le même module. Le corps élève est conservé sans front matter ; chaque leçon ajoute une fiche de révision issue de sa méthode et un PDF protégé d'une page. La leçon 25 contient dix-huit questions pédagogiques et un exercice de rédaction distincts, sans score officiel. Après contrôle des vingt premières leçons et de la cible Neon, les cinq nouvelles ont été publiées en version 1. Le parcours YAELNET compte désormais vingt-cinq leçons. Les réponses aux activités et la progression ne sont pas encore enregistrées.

Les vingt-cinq PDF de révision YAELNET suivent un format pratique : geste et repères, point à contrôler, question flash avec réponse expliquée, puis reprise ciblée. Les questions de `scripts/yaelnet_revision_checks.py` proviennent des exemples et pièges des leçons ; elles ne constituent ni une série notée ni un diagnostic. Les PDF restent sur une page, avec titre, logo et copyright, et la route de téléchargement conserve ses contrôles d'accès. Les leçons de rédaction citent les [consignes officielles YAELNET du NITE](https://www.nite.org.il/other-tests/yaelnet/tips/?lang=en) pour la rédaction sur ordinateur, la plage de 100 à 130 mots et les vingt minutes de la section ; ces indications ont été revérifiées le 29 novembre 2026.

Les leçons quantitatives 16 « Tableaux et données », 17 « Angles et droites », 18 « Triangles », 19 « Quadrilatères et polygones », 20 « Cercles » et 21 « Espace et repérage » ont été intégrées depuis `lecons-16-21-avec-schemas.zip`. Les six Markdown et les douze SVG fournis séparément sont identiques aux fichiers du ZIP (empreintes SHA-256 comparées) : un seul exemplaire de chaque contenu a été importé. Les chapitres 16 à 21 n'existaient pas encore comme leçons dans le dépôt ni dans la base configurée ; les 120 énoncés de QCM finaux ont des identifiants distincts et aucun doublon textuel exact avec les leçons déjà présentes. Cette comparaison ne vaut pas relecture pédagogique des 120 corrections.

Les sources élèves sont dans `content/lessons/16-tableaux-donnees.md` à `21-espace-reperage.md`, sans front matter ni annexe éditoriale. Les douze schémas sont conservés hors de `public/` dans `content/lessons/assets/schemas/` et servis seulement après contrôle du droit Psychométriques et de la publication de la leçon. Trois libellés SVG ont été rendus compatibles avec les fontes de rendu PDF, sans modifier les figures sources fournies. Les six fiches PDF détaillées sont générées par `scripts/generate-final-quantitative-revision-pdfs.py` : elles reprennent les règles, exemples, pièges, tableau de synthèse et, lorsque présent, un schéma de la leçon (quatre pages pour 16 à 20, cinq pour 21). Elles sont distribuées par la route PDF protégée commune. Les ateliers et les 20 QCM de chaque leçon restent en lecture avec corrections repliables ; leurs réponses ne sont pas enregistrées.

Le 23 novembre 2026, les six leçons ont été synchronisées et publiées dans la base Neon configurée, en version 1, liées à leurs chapitres respectifs. L'import a été relancé avec un délai transactionnel adapté après qu'une première transaction a expiré et a été entièrement annulée ; les six statuts, liens aux chapitres et empreintes du contenu ont ensuite été revérifiés en lecture seule.

La migration `20261122130000_add_program_access_and_lesson_source` a été appliquée à la branche Neon `production` le 22 novembre 2026. Elle ajoute `ProgramAccess` (un droit par utilisateur et programme, avec période de validité et référence d'abonnement vérifiée) et l'identifiant/version de source sur `Lesson`. La leçon `quant-nombres` (version 1) y a été importée et publiée. `User.role = admin` donne désormais accès aux leçons, après vérification du rôle actuel et de la suspension en base ; les autres comptes nécessitent `ProgramAccess`. Aucun flux de paiement ni attribution automatique de droit n'existe encore : la table `ProgramAccess` est vide, donc seuls les administrateurs non suspendus peuvent ouvrir la page et le PDF. Pour les prochaines synchronisations, l'import requiert `--apply`, `--publish`, `--expect-host` et soit `LESSON_IMPORT_DATABASE_URL`, soit l'option explicite `--use-configured-database` pour la cible du projet ; la commande sans `--apply` reste une vérification en lecture seule.

### Fondation Prisma pour les séries — état de la migration du 22 novembre 2026

La migration `20261122170000_add_training_foundation` a été appliquée sur Neon `production` le 22 novembre 2026, après un essai sur PostgreSQL isolé. Elle réutilise `QuestionChapter` comme thème, sous `Course` (matière), au lieu de créer une seconde taxonomie. Le rattachement du chapitre à la matière reste facultatif pendant la transition ; 21 chapitres quantitatifs existants sont reliés à « Réflexion quantitative ». `Exercise` représente une série découverte, préparée ou liée à une leçon ; son lien à une leçon devient facultatif. Les clés étrangères composites empêchent de mélanger une série, ses questions, son chapitre et sa leçon entre programmes. `LessonChapter` relie les leçons aux chapitres de leur matière. Les 10 540 questions ont été conservées après migration.

À cette étape de novembre, `Attempt`, `AttemptQuestion` et `AttemptAnswer` préparaient l'historique de la découverte. Le lecteur public a depuis été construit et ces modèles sont renommés `DiscoveryAttempt*` dans le schéma appliqué, sans déplacement de leurs tables SQL. Le jeton de réclamation anonyme est aléatoire, stocké uniquement sous forme d'empreinte, puis supprimé lors du rattachement au compte. Une seule série découverte publiée est permise par programme. Les essais successifs, les deux modes d'entraînement et leurs bilans utiliseront les nouvelles tables `TrainingAttempt*`, encore vides.

L'import CSV conserve désormais le statut du fichier dans `sourceStatus`, séparé du statut de publication éditoriale. Les nouvelles questions et passages arrivent en brouillon ; une réimportation inchangée conserve le statut éditorial et la version, tandis qu'un contenu modifié revient en brouillon. Une publication exige `editorialReviewedAt`, mais il reste à créer une action de relecture et de publication authentifiée. Les 375 chemins d'image sans figure correspondante relevés en production empêchent pour l'instant d'ajouter une clé étrangère sur `Question.imagePath` ; les figures manquantes doivent être rapprochées avant cette contrainte.

Le responsable du projet crée les leçons en parallèle. La structure ci-dessous vient de son résumé : elle sert de base de discussion et ne décrit pas des leçons déjà disponibles ou approuvées.

- **Quantitatif :** une progression à établir à partir des 21 chapitres. Des leçons transversales sont proposées sur le calcul mental, l'estimation, la substitution de valeurs, le test des réponses, l'élimination et la gestion du temps.
- **Verbal :** méthode des analogies ; familles d'analogies, dont 18 relations signalées dans le résumé ; phrases à compléter et connecteurs ; logique et déduction ; analyse des arguments ; compréhension de textes ; rédaction argumentative.
- **AMIRNET :** structure de la phrase anglaise ; vocabulaire en contexte ; connecteurs ; phrases à compléter ; reformulations ; compréhension écrite ; préparation distincte aux formats expérimentaux.
- **YAELNET :** structure de la phrase hébraïque ; verbes et constructions ; vocabulaire ; connecteurs ; phrases à compléter ; reformulations ; compréhension écrite ; rédaction en hébreu avec entraînement au clavier.

Ces rubriques pédagogiques ne correspondent pas nécessairement aux dossiers ou catégories des CSV. Une correspondance explicite devra relier compétence officielle → chapitre ou thème → leçon → support de révision → questions validées.

Le format proposé pour une leçon précise son objectif et ses prérequis, explique les notions progressivement, résout des exemples étape par étape, montre les erreurs fréquentes, puis propose des exercices guidés avec indices et des exercices autonomes issus de la banque. Une courte vérification de maîtrise clôt la leçon. Le format sera éprouvé sur quelques leçons pilotes avant généralisation.

Quatre supports complémentaires sont proposés : fiche de formules, fiche de méthode, fiche de révision et quiz de rappel actif. Les fiches doivent être lisibles sur mobile et imprimables ; une fiche peut couvrir plusieurs leçons. Les interactions envisagées — figures manipulables, choix d'une étape de résolution, comparaison de raisonnements, correction d'erreurs et indices progressifs — ne seront ajoutées que lorsqu'elles améliorent réellement la compréhension.

### Alignement avec les examens officiels

Au 18 novembre 2026, le [NITE annonce](https://www.nite.org.il/news/notice-081026/?lang=en) qu'à partir de la session de décembre 2026 les Psychométriques comprennent la réflexion verbale et quantitative, avec une épreuve de rédaction, tandis que l'anglais est évalué séparément par AMIRNET. Le [format détaillé des Psychométriques](https://www.nite.org.il/two-domain-psychometric-entrance-test/format-2/?lang=en), les [consignes AMIRNET](https://www.nite.org.il/other-tests/amirnet/tips/?lang=en) et les [consignes YAELNET](https://www.nite.org.il/other-tests/yaelnet/tips/?lang=en) servent de références pour la matrice de couverture. Cette vérification des sources ne constitue pas encore un audit de chaque question ou leçon. Recontrôler les pages officielles avant de publier des règles, durées ou formats susceptibles de changer.

## Principes du modèle pédagogique

- Une question conserve une identité stable et peut servir à plusieurs séries.
- Les séries préparées et les séries découvertes ordonnent des questions validées ; elles ne dupliquent pas le contenu de la banque.
- L'entraînement et les leçons sont liés à une matière et à un thème, sans rendre une leçon obligatoire pour commencer une série.
- Une tentative conserve son mode, son état, ses réponses et les données nécessaires à la reprise et au bilan.
- La publication d'une question, d'une série ou d'une leçon est explicite. Les contenus non relus restent hors de l'expérience publique.
- Les contenus français, anglais et hébreux doivent être affichés correctement ; la direction droite à gauche s'applique aux blocs hébreux concernés.
- La série découverte ne révèle jamais de contenu non validé et ne dépend pas d'une sélection aléatoire.

Le schéma précis sera conçu à partir du parcours cible, puis adapté aux contrats réels des banques au moment de l'import. Les migrations déjà appliquées ne seront pas réécrites.

### Cadrage initial du modèle — historique

- **Examen, matière, thème** : une hiérarchie commune aux trois parcours, avec des catégories propres à chaque examen. Les thèmes peuvent servir au classement des questions et aux bilans sans imposer de leçon.
- **Question** : contenu, options éventuelles, correction, identifiant source et état de publication. Les passages et figures restent des ressources liées. Les formes de réponse ouverte et de rédaction demandent une décision spécifique sur leur correction.
- **Série préparée** : examen, objectif, mode autorisé et liste ordonnée de références à des questions publiées. Une seule série découverte publiée par examen, identique pour tous les nouveaux visiteurs.
- **Tentative et réponse** : série, mode, état, dates, temps, réponses et instantané minimal des éléments nécessaires à une correction stable après une mise à jour de la banque. La reprise et le bilan utilisent ces données, avec association au compte après inscription lorsque le visiteur le souhaite.
- **Leçon** : contenu libre relié à des thèmes ; elle peut être suggérée après une erreur sans conditionner l'accès aux séries. Son contenu reste sous la responsabilité du responsable du projet.

Ce cadrage initial a été suivi des migrations de fondation décrites plus haut, dont celle du 30 novembre 2026. La branche configurée est la production Neon ; les nouvelles fonctions d'entraînement restent à construire sur le schéma désormais appliqué.

## État vérifié du dépôt au 18 novembre 2026

Le dépôt est sur la branche main et ne comportait aucune modification locale au début de cette refonte. Le dernier commit examiné date du 2 octobre 2026.

### Éléments potentiellement réutilisables

- Application Next.js 16, React 19 et TypeScript avec pages publiques, authentification et espace compte.
- Better Auth, Prisma et PostgreSQL/Neon comme fondation technique existante.
- Authentification par email, Google et passkeys dans le code.
- Schéma de banque de questions avec identifiants externes et relations explicites.
- Écran et routes d'import des questions psychométriques et des figures, avec validation avant écriture.
- Palette, typographie et composants de base à réévaluer au regard du nouveau parcours.

Le fonctionnement réel des fournisseurs externes n'est pas confirmé par cet inventaire.

### Écarts avec le produit décidé

- Le modèle actuel impose qu'un exercice appartienne à une leçon. Il ne représente pas correctement les séries autonomes de découverte et d'entraînement.
- Les types de questions et l'import actuel sont centrés sur les Psychométriques ; les banques AMIRNET et YAELNET ne sont pas intégrées à ce dépôt.
- Le compte ne propose encore ni lecteur de questions, ni deux modes d'entraînement, ni reprise, ni bilan, ni suivi des erreurs.
- Le catalogue et plusieurs textes publics reflètent l'ancien périmètre, notamment l'Oulpan et des programmes annoncés « bientôt disponibles ».
- Les cinq clés d'offres historiques ne constituent pas un catalogue commercial approuvé. La page tarifs n'affiche plus leurs anciens prix ; Stripe Checkout reste désactivé jusqu'à configuration et validation.
- Le README et les anciennes règles de projet décrivaient plusieurs décisions abandonnées ou contradictoires.

### Dernière vérification locale et de la base — 19 novembre 2026

- 18 tests réussis ; TypeScript et schéma Prisma valides.
- ESLint sans erreur, avec un avertissement.
- Build de production réussi avec Next.js 16.4.6.
- La base configurée est la branche Neon `production`. `prisma migrate status` confirme les 12 migrations appliquées et un schéma à jour. Les quatre comptes ne présentent aucun doublon de `(providerId, accountId)`.
- Les dépendances ont été actualisées sans suppression de paquet direct. Le dernier `pnpm audit` signale une alerte modérée sur `minimatch`, sans alerte élevée ou critique.
- Better Auth 1.7.26 n'exige plus `account.issuer`. La migration appliquée en production rend cette colonne facultative et ajoute l'unicité de `(providerId, accountId)` tout en conservant les anciennes valeurs.
- Un contrôle local sans compte confirme que la session est absente, que l'espace compte redirige vers `/sign-in` même avec un faux cookie et que la route d'import admin répond `401`. Les parcours de création de compte, Google, passkey et emails n'ont pas été testés de bout en bout.

Ces résultats décrivent le code local, pas un parcours complet testé dans un navigateur ni une application déployée.

## Choix techniques

La stack n'est pas encore reconfirmée. La recommandation provisoire est de conserver Next.js, TypeScript et PostgreSQL tant qu'un besoin concret ne justifie pas une migration : cela permet de réutiliser l'authentification, les imports et le schéma existants. Prisma, Better Auth, l'hébergement, l'email, l'analytique et les fournisseurs de paiement seront évalués chacun sur le parcours cible, leur coût de migration et leur état réel.

**Mise à jour locale du 6 décembre 2026 :** Next.js et `eslint-config-next` sont passés à 16.5.0, Better Auth et ses modules i18n/passkey à 1.7.29, et `@sentry/nextjs` à 11.23.0. Prisma et ses paquets restent à 7.10.1. Les 62 tests exécutés passent (2 ignorés), TypeScript, ESLint et `prisma validate` passent, et le build Next.js 16.5.0 réussit dans une copie temporaire avec Node 22. Sur le serveur temporaire de ce build, l'accueil, la connexion et `/examens` répondent 200 ; `/account` redirige vers la connexion (307). Le serveur déjà actif sur le port 3000 n'a pas été interrompu par ces vérifications. Ces contrôles ne prouvent pas les parcours réels d'authentification, la livraison des e-mails ou la réception d'événements par Sentry en production.

**Complément local du 6 décembre 2026 :** Tailwind CSS et `@tailwindcss/postcss` sont déjà à leur dernière version publiée, 4.3.5. `shadcn` passe à 4.24.1 et `resend` à 6.42.0. Après ces deux mises à jour, les 62 tests exécutés passent encore (2 ignorés), TypeScript, ESLint et `prisma validate` passent, et le build de production réussit. Les fonctions d'envoi d'e-mails conservent leurs appels typés à Resend et remontent les erreurs au lieu de les masquer ; aucune livraison réelle n'a été testée.

Ne pas déplacer massivement les routes, modifier la base ou remplacer la stack pour rendre le dépôt conforme à une architecture encore provisoire. La prochaine décision technique porte d'abord sur les limites entre banque de questions, séries, leçons et tentatives.

### Exécuter le dépôt actuel

The repository pins pnpm 12.29.0 in `package.json`. Use Node.js 22.12 or newer in the Node 22 line for the project's Prisma tooling (verified with 22.23.2). Install dependencies from the repository root with `pnpm install --frozen-lockfile`. Build and agent skill permissions are explicit in `pnpm-workspace.yaml`; review any new requests with `pnpm permissions list` before approving them. CI and hosting must use pnpm 12.29.0 and include `pnpm-workspace.yaml` alongside the lockfile during installation. Available commands:

    pnpm install --frozen-lockfile
    pnpm dev
    pnpm test
    pnpm lint
    pnpm build

Le fichier .env.example ne documente pas encore toutes les variables requises pour l'authentification, la base et les fournisseurs. Il devra être complété pendant la reprise technique. Aucun état de fonctionnement local ou déployé n'est déduit de ces commandes seules.

## Feuille de route

### Découverte — présentation publique et lecteur dans le compte

Les pages `/examens/{psychometriques,amirnet,yaelnet}/decouverte` utilisent une série fixe publiée par examen. La page administrateur `/account/admin/decouvertes` permet de définir des groupes de questions avec domaine, difficulté, thème facultatif et nombre voulu. Elle indique le stock publié disponible, tire les questions sans doublon, enregistre une série en brouillon avec sa répartition et présente les énoncés retenus pour relecture avant publication explicite. La découverte Psychométriques doit couvrir le verbal et le quantitatif ; les découvertes AMIRNET et YAELNET utilisent les questions de langue. La sélection est tirée une fois pour le brouillon, puis reste fixe pour les élèves après publication ; ce n'est pas un nouveau tirage à chaque tentative. Les questions et leurs passages doivent déjà être publiés. Depuis le changement local du 14 décembre 2026, la composition et la publication exigent exactement 20 questions. Le lecteur exige une session et rattache immédiatement la tentative au compte ; les anciennes tentatives anonymes peuvent être réclamées après connexion. Il accepte quatre choix et exclut les figures, dont le rendu protégé reste à intégrer. Le résultat et les explications apparaissent après la dernière réponse, avant toute offre payante. Le lecteur ne représente pas encore les simulations officielles, les deux modes d'entraînement, les réponses successives ou un suivi détaillé des erreurs.

Depuis le déplacement du lecteur, la page publique montre la présentation et l'inscription ; après connexion, les questions, le bilan et le lien vers les formules restent sur les routes `/account/decouverte/[slug]` et `/account/abonnement`.

Lors du rattachement au compte, `userId` est enregistré et `claimTokenHash` ainsi que `claimExpiresAt` sont effacés dans la même écriture, conformément aux contraintes `attempt_claim_owner_check` et `attempt_claim_pair_check`. Le cookie de réclamation est ensuite supprimé ; le bilan enregistré reste consultable dans l'espace compte.

Aucune série n'a été créée ou publiée automatiquement par cet ajout. La disponibilité publique dépend de la sélection éditoriale, de la publication des questions et des séries, et d'une vérification de bout en bout sur une base isolée. Les règles actuelles de découverte sont communes aux trois examens ; la structure officielle propre à chaque simulation sera traitée séparément.

La création d'un brouillon utilise une clé de soumission stable et la contrainte unique `(programId, slug)` : une requête répétée retrouve le premier brouillon au lieu de tirer une seconde série. Le bouton se désactive pendant l'envoi. Si un brouillon existe déjà pour l'examen, la création d'une autre variante requiert un choix explicite. Les anciens brouillons éventuels ne sont pas modifiés par cette protection.

Le 26 novembre 2026, la série AMIRNET publiée a été contrôlée après le signalement d'une composition de 11 questions au lieu des 20 souhaitées : la base enregistrait 10 questions de difficulté 2 et 1 de difficulté 3, conformément à la structure enregistrée « 10 + 1 ». La cause exacte de cette différence à la saisie n'est pas établie. Le formulaire transmet désormais directement les valeurs visibles de chaque groupe et affiche un récapitulatif avant le tirage ; le serveur valide ces valeurs et le tirage conserve les quotas. Une nouvelle série AMIRNET de 20 questions, 10 de chaque niveau, reprend les 11 questions précédentes et en ajoute 9 de difficulté 3. Les 20 questions étaient publiées, marquées relues, sans figure et dotées de quatre options dont une correcte. Après ce contrôle, la nouvelle série a été publiée et l'ancienne archivée dans une même transaction. L'action administrateur de remplacement utilise également une transaction pour les prochaines corrections. Les tentatives de l'ancienne série étaient au nombre de zéro au moment du remplacement.

Un brouillon de découverte peut maintenant être placé dans la corbeille depuis sa carte, après confirmation. Cette action réservée à l'administrateur passe son statut à `ARCHIVED` et le retire de la liste active ; elle ne supprime ni les questions ni la série publiée.

La barre latérale de l'espace compte affiche une section Administration uniquement pour un administrateur actif et non suspendu, après lecture du rôle actuel en base. Elle donne accès au catalogue pédagogique, aux séries découvertes et à l'import CSV/figures. Ses liens sont centralisés dans `components/layout/app-sidebar.tsx` ; les nouvelles pages administrateur de premier niveau devront y être ajoutées lors de leur création. Les fiches de questions et de textes restent accessibles depuis le catalogue. Chaque route administrateur conserve son propre contrôle d'accès côté serveur.

### 1. Cadrer le contenu et l'expérience

- [x] Fixer les trois examens du site et exclure l'Oulpan.
- [x] Définir le chemin accueil → examen → inscription → découverte → bilan → essai ou abonnement → espace de préparation.
- [x] Choisir une série découverte fixe de 20 questions par examen et afficher le bilan avant l'offre payante.
- [x] Définir les deux modes et le principe des leçons facultatives ; l'accès aux leçons Psychométriques est ensuite réservé aux abonnés.
- [x] Consigner l'inventaire déclaré des banques sans le présenter comme audité.
- [ ] Rendre les banques de questions accessibles à l'import, après construction du parcours.
- [ ] Établir la matrice compétence officielle → thème → leçon → support → questions validées.
- [ ] Vérifier les fichiers et leurs liens pendant l'import, puis confirmer les volumes et les statuts en base.
- [ ] Examiner quelques leçons pilotes produites en parallèle avant de fixer leur format.
- [ ] Vérifier la couverture des productions écrites et des formats expérimentaux AMIRNET.
- [ ] Vérifier la variété et la difficulté des exercices liés à chaque leçon.
- [ ] Valider l'arborescence, les URLs et le contenu des pages publiques.

### 2. Choisir la base technique et réorganiser le dépôt

- [ ] Décider ce qui est conservé du dépôt actuel après examen de la stack.
- [ ] Définir le modèle des séries, leçons, tentatives, réponses et bilans.
- [ ] Planifier les migrations sans altérer celles déjà appliquées.
- [ ] Retirer du produit l'Oulpan et les anciennes promesses commerciales.
- [ ] Organiser les modules et les routes autour des trois parcours réels.
- [x] Créer les premières pages d'entrée des trois examens et les relier depuis l'accueil.

### 3. Construire la découverte et l'entraînement sans contenu réel

- [x] Créer une première présentation distincte pour chacun des trois examens.
- [x] Adapter le lecteur pour exiger l'inscription avant les 20 questions, sans inventer de questions (code local, parcours navigateur à vérifier).
- [x] Enregistrer directement la découverte sur le compte et afficher le bilan avant l'offre payante (code local, parcours navigateur à vérifier).
- [ ] Construire les séries préparées par examen, matière et thème.
- [ ] Implémenter les modes apprentissage et conditions d'examen.
- [ ] Enregistrer les tentatives, la reprise, les réponses et les bilans.
- [ ] Ajouter le suivi des erreurs et des suites concrètes.
- [ ] Intégrer les leçons avec contrôle d'accès et leurs liens vers les thèmes difficiles.

### 4. Importer le contenu puis vérifier les parcours

- [x] Construire une page administrateur d'import CSV pour les trois examens et son pipeline de validation structurelle.
- [ ] Vérifier les formats du nouvel importeur sur les banques réelles et son écriture de bout en bout sur une base isolée contenant des données représentatives.
- [ ] Importer les banques et publier les questions relues.
- [ ] Composer et relire une série découverte fixe pour chacun des trois examens.
- [ ] Vérifier les parcours complets des trois examens sur navigateur et base isolée.

### 5. Décider le modèle commercial

- [x] Décider qu'un compte seul conserve la découverte sans ouvrir l'espace de préparation, et qu'un essai de 72 heures sans carte ouvre temporairement cet espace.
- [ ] Définir les éventuelles autres limites gratuites.
- [ ] Valider ou abandonner l'abonnement, les offres et les prix antérieurs.
- [ ] Appliquer et vérifier les droits d'accès Psychométriques préparés dans Prisma ; définir puis implémenter séparément le paiement.

## Critère de lancement

Un visiteur doit pouvoir choisir chacun des trois examens, créer un compte avant sa série découverte de 20 questions, recevoir un bilan honnête et conserver ce résultat. Après un essai actif ou un paiement confirmé, il accède à l'espace de préparation et peut poursuivre un entraînement complet dans les deux modes. Les contenus publiés doivent avoir été relus, les séries doivent être reprenables, les erreurs consultables et les leçons disponibles selon le périmètre validé.

### Import CSV unifié — ajout préparé le 22 novembre 2026

La page administrateur existante utilise désormais un panneau commun aux Psychométriques, AMIRNET et YAELNET. La nouvelle API `/api/admin/question-import/unified` détecte le format par colonnes et revalide les CSV bruts à chaque import. Le statut CSV reconnu est conservé dans `sourceStatus`, séparément du statut éditorial ; les nouveaux contenus restent en brouillon. Les passages, questions, options et sections source sont écrits transactionnellement, sans nouvelle migration. Les doublons identiques sont fusionnés ; les conflits bloquent le lot. Les types de langues restent distingués par chapitre dans les enums existants. Les sections de langues sont conservées comme exercices PREPARED en brouillon, identifiés par fichier et section.

Cette note décrit le code ajouté et remplace les indications précédentes sur l’absence de support AMIRNET/YAELNET dans l’importeur. Elle ne prouve aucun import ni état de publication en base. Vérifier l’écriture sur une base de test avant la production. La nouvelle API limite les lots à 200 fichiers et 4 Mo de CSV UTF-8, avec une limite supplémentaire de 8 Mo pour le corps JSON. Relancer les tests `tests/unified-*.test.mjs` avec `node --import tsx --test` ; définir QUESTION_BANK_ROOT pour inclure les banques locales. Les fichiers historiques et leurs figures ne sont pas modifiés.

### Catalogue pédagogique administrateur

`/account/admin/catalogue` lit la base par pages de 100 entrées et affiche les programmes Psychométriques, AMIRNET et YAELNET, les questions et textes avec filtres, les matières, chapitres, leçons et séries. Les chapitres sans matière restent visibles pour préparer leur rattachement. Les fiches de question et de texte montrent le contenu et sa provenance avant toute action de relecture.

Un administrateur non suspendu peut marquer une version comme relue, puis la publier ou la retirer. Une question exige quatre choix distincts, une seule bonne réponse, une explication, sa figure si elle est référencée et la publication de son texte lié. Retirer un texte retire aussi ses questions déjà publiées. Les actions revérifient le rôle administrateur et l'état du contenu côté serveur ; le statut source ne vaut jamais approbation éditoriale. Le catalogue n'édite pas encore le contenu, ne compose pas les séries et ne publie rien automatiquement. La lecture réelle dans une session administrateur et les actions d'écriture sur une base isolée restent à vérifier avant déploiement.

Le catalogue permet maintenant de sélectionner les 100 entrées de la page ou tous les résultats filtrés d'un examen, puis de les marquer comme relus, de les publier ou de les retirer en lot. La sélection globale exige un examen explicite ; les actions en lot conservent les contrôles de contenu et d'accès, ignorent les entrées non admissibles et affichent le nombre traité. Les textes liés doivent être publiés avant leurs questions. Le bouton de choix des CSV et celui du dossier SVG ont une présentation commune. Ces actions n'ont pas été exécutées automatiquement sur les banques importées : AMIRNET et YAELNET restent en brouillon tant qu'un administrateur ne décide pas de leur publication. Leurs programmes sont également en brouillon, indépendamment des questions.

L'action en lot « Valider et publier » permet à l'administrateur d'attester la relecture éditoriale de sa sélection et de publier en une étape les entrées structurellement complètes. « Publier » seul conserve l'exigence d'une relecture déjà enregistrée. Le résultat distingue désormais les entrées déjà à jour, incomplètes, non relues, liées à un texte en brouillon ou modifiées entre la sélection et l'action. Cette validation en lot est une décision éditoriale explicite de l'administrateur ; l'import CSV seul ne la déclenche jamais.

Le filtre « Contenu lié » des questions distingue les questions avec texte, avec figure, avec texte ou figure, avec les deux, ou sans aucun de ces éléments. Les cartes signalent les liens présents. Le filtre se conserve pendant la pagination et lors de l'action sur tous les résultats filtrés ; il permet de relire les contenus liés avant de valider les questions concernées. Une figure référencée mais absente de la base reste visible dans la fiche de question et bloque sa publication.

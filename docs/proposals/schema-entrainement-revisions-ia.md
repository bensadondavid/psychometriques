# Proposition de cadrage — entraînement, révisions et IA

**Statut : fondation Prisma appliquée ; fonctions pédagogiques et IA encore à construire.** Ce document ne valide ni fournisseur payant, ni publication automatique de contenu IA. État observé le 30 novembre 2026.

## État vérifié

- La branche Neon `production` configurée a 16 migrations terminées, sans migration échouée ou annulée. La migration additive `20261130120000_separate_discovery_and_training` a été appliquée après un essai sur PostgreSQL isolé. Prisma ne détecte aucun écart de schéma. Les 4 découvertes, 80 questions présentées et 21 réponses précédentes sont conservées ; les nouvelles tables sont vides.
- `Exercise` porte les séries préparées ; `DiscoveryAttempt.exerciseId` reste obligatoire. `TrainingAttempt.exerciseId` est facultatif pour les futures séries personnalisées. Leur lecteur reste à construire.
- `DiscoveryAttemptAnswer` reste unique par question de découverte. `TrainingAnswer` peut conserver plusieurs réponses numérotées par question d'entraînement, et `TrainingHelp` les aides consultées ; aucun lecteur ne les alimente encore.
- `StudyGoal` est unique par utilisateur, et `StudySession` est actuellement créée manuellement. Ce modèle ne représente pas correctement un planning calculé pour plusieurs examens accessibles à un même compte.
- La sélection peut déjà s'appuyer sur le programme, le thème (`QuestionChapter`), le domaine et la difficulté. `Question.subTheme` est une description plus détaillée, pas une clé de regroupement obligatoire. Les questions publiées couvrent 913 libellés distincts en Psychométriques, 1 322 en AMIRNET et 14 en YAELNET ; cette diversité ne constitue ni un défaut éditorial ni un blocage pour un premier planning par thème.
- Les chapitres Psychométriques sont rattachés à une matière ; les trois chapitres AMIRNET et les trois YAELNET ne le sont pas. `LessonChapter` a des liens Psychométriques, mais aucun lien AMIRNET ou YAELNET à ce jour.
- Les tables `AiPolicy`, `AiPolicyChange` et `AiRun` existent, mais aucun modèle ni routage IA n'est activé. Sentry est intégré au code depuis le 1er décembre 2026, sans DSN de déploiement ni réception réelle encore vérifiés ; l'instrumentation PostHog est conservée.

## Structure appliquée et fonctions à construire

La découverte est uniquement le premier contact avec l'examen. Les 4 tentatives existantes, leurs 80 questions présentées et leurs 21 réponses appartiennent toutes à une série `DISCOVERY`. Les trois tables SQL actuelles `attempt`, `attempt_question` et `attempt_answer` sont conservées sans déplacement de données, sous les noms Prisma `DiscoveryAttempt`, `DiscoveryAttemptQuestion` et `DiscoveryAttemptAnswer`. Les nouvelles tables d'entraînement sont séparées. Cela préserve le lecteur public et le rattachement du résultat au compte.

Le schéma appliqué ajoute `TrainingAttempt` (élève, programme, série préparée facultative, séance de planning facultative, exercice ou test, mode, statut et horodatages), `TrainingAttemptQuestion` (question, chapitre, domaine et difficulté au moment de la série, ordre, version et instantané), `TrainingAnswer` (réponse, correction, date et rang unique par question), `TrainingHelp` (type d'aide et date), et `QuestionHint` (aide éditoriale en brouillon par défaut). Une série préparée doit référencer un `Exercise` du même programme ; une série personnalisée n'a pas d'`Exercise`. La découverte reste à réponse unique et ne nourrit pas artificiellement la réussite autonome de l'entraînement.

`RevisionPreference` garde une ligne facultative par élève et programme, avec délégation complète ou contraintes renseignées. `RevisionPlan` est versionné par élève et programme, possède un statut proposé/actif/rejeté/remplacé, et conserve sa source, la version des règles et les données d'entrée. `RevisionPlanSession` rattache les séances et leur raison à une version de plan ; une contrainte SQL n'autorise qu'un seul plan actif par élève et programme. `AiPolicy`, `AiPolicyChange` et `AiRun` préparent les quotas, réglages, coûts estimés et usages par tâche, sans clé API en base. Aucune politique n'est activée ni aucun modèle choisi par cette migration. `StudyGoal` et `StudySession` restent en place pour l'accueil actuel jusqu'à sa reprise.

| Domaine | Proposition | Rôle |
| --- | --- | --- |
| Classement | Réutiliser `Program`, `Course`, `QuestionChapter`, `Question.domain` et `Question.difficulty` | Choisir les questions et suivre la progression par examen, matière, thème et difficulté. Garder `subTheme` comme précision descriptive. Aucun nouveau référentiel `Skill` n'est requis pour la première version. |
| Liens avec les leçons | Compléter les données `QuestionChapter.courseId` et `LessonChapter` lorsque le rapprochement éditorial est valide | Proposer une leçon pertinente après une difficulté sur un thème ; le schéma de liaison existe déjà. |
| Aides | `QuestionHint` et référence de section de leçon | Indices progressifs et retour ciblé au cours, avec validation éditoriale. |
| Tentatives | `DiscoveryAttempt*` conservées et nouvelles `TrainingAttempt*` | Historique factuel des séries préparées et personnalisées : réponses successives, premier essai autonome, aides, temps et reprise. Préserver la découverte existante. Ne pas écrire une priorité de chapitre dans une ancienne tentative. |
| Révisions | Préférences facultatives par utilisateur et programme, état calculé par thème, échéance de révision, version de plan et séances du plan | Permettre à l'élève de déléguer entièrement l'organisation ou de renseigner certaines contraintes. Conserver les faits, la raison des séances et l'historique des propositions. |
| Exécution IA | Exécution de plan, proposition IA, résultat de validation, consommation par appel | Relier chaque planning à ses données d'entrée, à la version des règles et éventuellement au modèle utilisé. |
| Administration IA | Règles de routage, limites de dépense et d'usage, journal des changements | Choix contrôlés par tâche, suivi des coûts, quotas et erreurs. Les clés API restent hors de Prisma. |
| Dialogue IA | Conversations et messages, si le professeur conversationnel est retenu pour le premier lancement | Historique distinct des faits pédagogiques et politique de conservation à décider. |

## Fonctionnement proposé

1. Les résultats des tests et exercices alimentent un profil par examen, thème, domaine et difficulté, calculable sans IA. Une précision au niveau de `subTheme` pourra être évaluée plus tard si les bilans par thème ne suffisent pas.
2. L'élève choisit entre « organiser pour moi » et la saisie facultative de contraintes comme la date d'examen ou le temps disponible. Une date inconnue reste inconnue : le système peut proposer un rythme de travail sans inventer une échéance d'examen.
3. Un traitement en arrière-plan prépare ou actualise un programme de révision à partir des thèmes, erreurs, échéances, leçons disponibles et contraintes éventuellement fournies. L'IA peut proposer l'ordre et une explication du choix. Le serveur contrôle les droits, la disponibilité des contenus, la durée et les limites, puis enregistre une version **proposée** du plan. Le planning accepté reste actif jusqu'à l'acceptation explicite d'une nouvelle proposition. Une panne d'IA ne doit pas empêcher la préparation d'un plan de base.
4. À la demande, l'IA reformule une correction ou réexplique un passage de leçon publié, avec quotas séparés et contexte limité à la question ou à la leçon autorisée. En mode examen, aucune aide ne révèle la réponse avant la fin.
5. Le routage est défini par tâche et par règle administrable. Les modèles autorisés sont une liste contrôlée côté serveur. Un dépassement de quota ou une panne suit une règle explicite ; aucun modèle payant n'est activé automatiquement.
6. Les coûts et usages réels alimentent le tableau administrateur : appels, tokens, latence, erreurs, quotas, réutilisation de contenus validés, dépenses estimées et modèle par tâche. Les modifications de réglages sont historisées.
7. Toute explication générée destinée à être partagée entre élèves reste un brouillon éditorial jusqu'à sa validation. Un cache privé d'une réponse personnalisée ne doit pas être confondu avec un contenu pédagogique publié.

## Adaptation par chapitre et vue administrateur par élève

La série suivante doit accorder davantage de questions à un chapitre où les erreurs se répètent, tout en conservant d'autres chapitres. Le tirage varie les formulations, difficultés et `subTheme` ; il privilégie les questions publiées que l'élève n'a pas encore vues. Une seule série faible ne suffit pas à déclarer un chapitre « non maîtrisé ». Les seuils et proportions restent à éprouver sur les réponses réelles.

`TrainingAttempt`, `TrainingAttemptQuestion` et les réponses conservent les **faits** : examen, chapitre et difficulté de chaque question au moment de la tentative, réponse initiale, aides, corrections consultées, temps, date et résultat. Une tentative désigne une série commencée ; le nombre de séries commencées ou terminées se calcule en comptant les lignes `TrainingAttempt` selon leur statut. Pour connaître le nombre d'essais sur une question dans une série, chaque réponse soumise reçoit son rang (`1`, `2`, etc.) ; le nombre d'essais se déduit de ces réponses. Le nombre de séries où un élève a revu la même question se calcule séparément à partir des `TrainingAttemptQuestion`. Un calcul versionné produira ensuite l'état et la priorité par chapitre. Une projection matérialisée pourra accélérer les tableaux, mais devra rester recalculable depuis l'historique. Les versions de planning conservent les décisions prises à partir de ces calculs, leur raison et leur acceptation par l'élève.

L'administration doit proposer une recherche paginée d'élève plutôt qu'un menu chargeant tous les comptes. Après sélection et choix de l'examen, une fiche affiche par chapitre le nombre de questions distinctes, la réussite autonome, les erreurs récentes, les aides, l'évolution et le niveau de confiance du constat. Elle montre les tentatives, le planning actif, la nouvelle proposition en attente, les séances et leur raison. Les données IA associées restent limitées aux usages et aux réglages utiles. Toutes les lectures et tous les réglages sont réservés à l'administrateur actif et contrôlés côté serveur ; les indicateurs ne doivent pas présenter deux réponses comme une maîtrise certaine.

## Questions produit ouvertes

- Si un dialogue libre est ajouté, quelle durée de conservation et quels contrôles de suppression pour ses messages ?

## Ordre de travail proposé

1. Vérifier la couverture réelle des questions par thème et difficulté, et compléter les liens cours–chapitres–leçons utiles aux recommandations. Ne créer une taxonomie plus fine que si un besoin concret reste sans réponse.
2. Le diff Prisma, les usages de la découverte et la conservation des données ont été vérifiés. Les tables existantes restent en place sous de nouveaux noms de modèles Prisma.
3. La migration additive a été testée sur PostgreSQL isolé, puis appliquée à Neon `production` après vérification de la cible et des migrations. Le client Prisma a été régénéré.
4. Configurer le projet Sentry et vérifier un événement réel dans chaque runtime utile ; l'intégration locale conserve PostHog et exclut les réponses libres et conversations de la télémétrie.
5. Construire Exercices, Tests et le moteur de révision, puis évaluer les modèles IA sur des cas pédagogiques revus avant activation des fonctions IA.

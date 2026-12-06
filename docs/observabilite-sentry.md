# Observabilité Sentry

Le SDK `@sentry/nextjs` est en version 11.23.0 depuis la mise à jour locale du 6 décembre 2026. La configuration et les règles de capture ci-dessous n'ont pas changé ; la réception d'événements reste à vérifier avec un projet Sentry configuré.

## État au 1er décembre 2026

Le SDK `@sentry/nextjs` est branché au navigateur (`instrumentation-client.ts`), au serveur Node et au runtime Edge (`instrumentation.ts` et configurations dédiées). La frontière `app/global-error.tsx` capte les erreurs de rendu. Le hook `onRequestError` capte les erreurs serveur remontées à Next.js. Les erreurs volontairement récupérées par le code doivent être captées au point où elles sont traitées, lorsqu'elles signalent un échec réel et non une validation normale.

La capture est **inactive sans DSN**. Aucun projet Sentry, clé, réception réelle ou déploiement n'a été vérifié dans ce dépôt. Les événements sont réduits à la catégorie et à la pile d'erreur : contexte HTTP, cookies, corps, paramètres d'URL, identité, variables locales, messages dynamiques et breadcrumbs sont retirés. Les traces et replays sont désactivés pour l'instant ; leur activation demanderait une revue de confidentialité et un budget de volume.

## Configuration du déploiement

- `NEXT_PUBLIC_SENTRY_DSN` : DSN du projet, nécessaire au navigateur. Il sert aussi de repli côté serveur.
- `SENTRY_DSN` : DSN serveur facultatif si les événements serveur doivent utiliser un autre projet.
- `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN` : facultatifs, pour l'envoi des source maps lors d'un build CI. Le jeton est secret et ne doit jamais être préfixé par `NEXT_PUBLIC_`.

Après configuration, provoquer une erreur **de test sans données personnelles** dans un environnement de préproduction et vérifier sa réception côté navigateur et serveur. Vérifier aussi que le budget et les règles de rétention du projet Sentry sont appropriés avant la production.

## Règle pour les modifications futures

À chaque nouveau parcours ou modification, identifier les erreurs qui remontent déjà automatiquement à Next.js et celles qui sont interceptées (`catch`, résultat d'échec, travail en arrière-plan). Capturer explicitement les échecs interceptés qui empêchent une fonction importante, une fois par incident. Utiliser un nom d'opération fixe et des attributs non personnels ; ne jamais joindre les réponses d'examen, import CSV, courriels, formulaires, jetons, requêtes complètes ou contenu IA. Les refus d'accès et erreurs de saisie attendus ne sont pas des incidents Sentry.

Documentation de référence : [installation manuelle Next.js](https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/) et [protection des données](https://docs.sentry.io/platforms/javascript/guides/nextjs/data-management/sensitive-data/).

## Séries d’exercices — 3 décembre 2026

Les actions de démarrage, réponse, indice et finalisation capturent les erreurs inattendues interceptées avant de montrer une erreur générique. Les actions administrateur de composition, annotation et publication font de même. Les refus de droit, saisies invalides, stocks insuffisants et doubles envois attendus restent des réponses métier, sans événement Sentry. Un instantané illisible, masqué à l’élève, émet une erreur fixe sans contenu. Les services sans `catch` laissent l’exception remonter à `onRequestError` ; les services d’autorisation gardent leur propre capture lorsqu’une lecture échoue. Aucun événement n’ajoute le contenu des questions, réponses, leçons, formulaires ou identifiants d’élève. La réception effective attend toujours la configuration et le test d’un projet Sentry.

## Éditeur de leçons — 6 décembre 2026

L'action de publication capture une erreur inattendue interceptée avant de renvoyer un message générique, avec le seul nom fixe `lesson_content_save_failed`. Le contenu Markdown, les champs du formulaire et l'identité ne sont pas joints. Les conflits de version, refus de droit et validations attendues ne créent pas d'événement. Les erreurs non interceptées lors du chargement des pages d'administration remontent à `onRequestError` ou à la frontière de rendu existante.

## Tarifs — 6 décembre 2026

La publication des deux durées d'un pack peut créer des produits et prix Stripe avant la transaction locale finale. Une erreur interceptée est signalée une fois par l'action administrateur ; les clés d'idempotence permettent la reprise. Les refus de droit, saisies invalides et configurations incomplètes ne sont pas envoyés. Les montants saisis, formulaires, jetons et identités ne sont pas joints à l'événement. La réception réelle dans Sentry et les appels Stripe restent à vérifier sur un environnement configuré.

## Essai gratuit — 6 décembre 2026

L'action de démarrage intercepte les erreurs inattendues de lecture ou d'écriture et émet une erreur fixe `program_trial_start_failed`, sans formulaire, identité ni clé de pack. Une collision de la contrainte « un essai par compte » est un refus métier attendu et n'est pas envoyée. Les lectures de droit échouées sont déjà captées dans `getProgramAuthorization` et `getAccessiblePrograms` ; elles ferment l'accès. Aucun appel à Stripe n'est réalisé pendant l'essai. La réception effective dans Sentry reste à tester sur un environnement configuré.

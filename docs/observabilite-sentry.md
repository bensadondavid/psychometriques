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

Depuis le parcours découverte après inscription du 14 décembre 2026, les erreurs inattendues de création, de lecture et de réponse ne sont plus absorbées par le lecteur et remontent au suivi serveur existant. Les collisions de contrainte uniques lors d'un double clic sont des cas attendus. L'authentification côté navigateur conserve des `catch` qui affichent une erreur générique sans capture Sentry ; leur observabilité reste à traiter sans envoyer de données de compte.

L'entrée `/account` du compte limité ne récupère pas les erreurs de lecture de la découverte ou de l'essai : une panne remonte à la frontière serveur existante. Un essai expiré et l'absence de droit sont des états métier attendus, sans capture Sentry.

Le lecteur connecté `/account/decouverte/[slug]` et la liste des formules `/account/abonnement` laissent remonter les erreurs de base non récupérées au suivi serveur. Une formule absente ou non publiée, une session expirée et une série indisponible sont des états attendus. Le prix Stripe lu dans le détail d'une formule conserve sa capture explicite en cas d'échec ; le contenu du formulaire et les réponses de l'élève ne sont pas transmis.

Documentation de référence : [installation manuelle Next.js](https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/) et [protection des données](https://docs.sentry.io/platforms/javascript/guides/nextjs/data-management/sensitive-data/).

## Séries d’exercices — 3 décembre 2026

Les actions de démarrage, réponse, indice et finalisation capturent les erreurs inattendues interceptées avant de montrer une erreur générique. Les actions administrateur de composition, annotation et publication font de même. Les refus de droit, saisies invalides, stocks insuffisants et doubles envois attendus restent des réponses métier, sans événement Sentry. Un instantané illisible, masqué à l’élève, émet une erreur fixe sans contenu. Les services sans `catch` laissent l’exception remonter à `onRequestError` ; les services d’autorisation gardent leur propre capture lorsqu’une lecture échoue. Aucun événement n’ajoute le contenu des questions, réponses, leçons, formulaires ou identifiants d’élève. La réception effective attend toujours la configuration et le test d’un projet Sentry.

## Éditeur de leçons — 6 décembre 2026

L'action de publication capture une erreur inattendue interceptée avant de renvoyer un message générique, avec le seul nom fixe `lesson_content_save_failed`. Le contenu Markdown, les champs du formulaire et l'identité ne sont pas joints. Les conflits de version, refus de droit et validations attendues ne créent pas d'événement. Les erreurs non interceptées lors du chargement des pages d'administration remontent à `onRequestError` ou à la frontière de rendu existante.

## Tarifs — 6 décembre 2026

La publication du tarif mensuel d'un pack peut créer un produit et des prix Stripe avant la transaction locale finale. Une erreur interceptée est signalée une fois par l'action administrateur ; les clés d'idempotence permettent la reprise. Les refus de droit, saisies invalides et configurations incomplètes ne sont pas envoyés. Les montants saisis, formulaires, jetons et identités ne sont pas joints à l'événement. La réception réelle dans Sentry et les appels Stripe restent à vérifier sur un environnement configuré.

## Paiement saisonnier — 6 décembre 2026

La route `/api/checkout/season` capte une erreur inattendue interceptée avant de rediriger vers un état d'échec fixe ; le formulaire, l'adresse e-mail, le montant et la session Stripe ne sont pas joints. Les refus d'origine, de connexion, de droit déjà actif et de saisie sont des réponses attendues. Le traitement webhook partage la capture existante de `/api/webhooks/stripe` : une erreur de vérification ou de transaction y est signalée une fois et reste rejouable. Les lectures de droit interceptées dans `has-program-access` sont captées avant de fermer l'accès. Les erreurs de rendu ou de base non interceptées remontent à `onRequestError` et à la frontière de rendu. La réception réelle des événements Sentry reste à vérifier.

## Refus de création Checkout — 6 décembre 2026

Les routes mensuelle et saisonnière captent déjà l'erreur Stripe avant la redirection. Si Stripe indique qu'un produit n'a pas de code fiscal avec Managed Payments, le navigateur reçoit uniquement l'état fixe `configuration-fiscale` et un message de configuration, tandis que Sentry reçoit l'exception une fois. Le message brut Stripe, les données du client et le formulaire ne sont pas renvoyés à l'élève. Le refus du compte administrateur sur l'essai gratuit était un résultat métier masqué sous « vérifiez votre adresse » ; cette condition a été retirée et les refus de compte suspendu et d'e-mail non vérifié sont maintenant distingués sans capture Sentry.

## Essai gratuit — 6 décembre 2026

L'action de démarrage intercepte les erreurs inattendues de lecture ou d'écriture et émet une erreur fixe `program_trial_start_failed`, sans formulaire, identité ni clé de pack. Une collision de la contrainte « un essai par compte » est un refus métier attendu et n'est pas envoyée. Les lectures de droit échouées sont déjà captées dans `getProgramAuthorization` et `getAccessiblePrograms` ; elles ferment l'accès. Aucun appel à Stripe n'est réalisé pendant l'essai. La réception effective dans Sentry reste à tester sur un environnement configuré.

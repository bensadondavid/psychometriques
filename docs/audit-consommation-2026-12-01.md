# Audit court — consommation et capacité

État du code au 1er décembre 2026. Cible de conception : environ 1 000 élèves. Il s'agit d'un audit statique : aucune charge réelle, facture, métrique Neon/Vercel ou configuration CDN déployée n'a été mesurée. Les actions ci-dessous sont des travaux à prioriser, pas des optimisations déjà livrées.

## Déjà en place

- Prisma utilise le pooler Neon (`DATABASE_POOLER_URL`). Les principales relations d'entraînement ont des index par élève, programme, série et question. Les listes du catalogue ont des limites de taille.
- Les lectures d'identité et de rôle administrateur utilisent `cache` de React pour éviter les doublons **dans une même requête**. Cela ne conserve rien entre les visites.
- La nouvelle recherche du dossier élève n'interroge pas les élèves avant saisie, renvoie au plus 10 correspondances et ne charge les indicateurs que pour un dossier sélectionné.
- Les routes de PDF protégés contrôlent les droits et répondent `private, no-store`. Il ne faut pas mettre les dossiers élèves, résultats, droits et PDF protégés dans un cache CDN public.

## À traiter avant la montée en charge

| Priorité | Constat dans le code | Action et contrôle |
| --- | --- | --- |
| Haute | `getDiscoverySeries` relit à chaque visite les questions, réponses correctes et explications de la série publiée ; les deux pages d'examen sont forcées dynamiques. | Mettre en cache uniquement la série **publiée et commune à tous**, avec invalidation lors de sa publication/archivage. Garder la tentative personnelle dynamique. Mesurer les lectures avant/après. |
| Haute | Le dossier élève agrège tout l'historique de réponses pour les modules, les tests et les chapitres à chaque ouverture. | Mesurer avec `EXPLAIN (ANALYZE, BUFFERS)` sur données représentatives ; réduire les agrégations répétées et, si besoin, stocker une projection recalculable par élève et examen. Ne pas partager en cache les données personnelles entre élèves. |
| Moyenne | La recherche d'élèves et celle du catalogue utilisent `contains` insensible à la casse. Les index B-tree simples ne sont pas adaptés à une recherche de fragment ; le catalogue fait en plus `count` et utilise `skip`. | À partir des volumes réels, étudier un index de recherche adapté et une pagination par curseur. Garder la recherche d'élèves bornée. Toute migration d'index exige vérification préalable de la base cible. |
| Moyenne | L'accueil et les pages de programme font plusieurs lectures d'autorisation et de progression. Le profilage Prisma est actif seulement en développement. | Compter les requêtes et la latence des parcours critiques, éliminer les doublons dans la requête, puis fixer des seuils d'alerte et suivre Neon/Vercel en production. |
| Moyenne | Les PDF protégés sont lus depuis le disque par fonction à chaque téléchargement. | Mesurer le volume et le coût des téléchargements ; envisager un stockage objet ou des URL courtes signées **après** validation des droits si l'usage le justifie. Ne pas ouvrir un CDN public sur ces fichiers. |

## Schéma Prisma : points à surveiller

- Les nouvelles tentatives d’exercice utilisent une empreinte vers un instantané commun par contenu, préparée localement le 3 décembre ; les tentatives antérieures gardent leur JSON. Mesurer la taille réelle des instantanés et leur croissance une fois la migration appliquée, sans supprimer l’historique.
- Les index sont utiles mais pas tous justifiés par des mesures. Vérifier taille des index et plans des requêtes avant d'en ajouter ou d'en retirer ; l'index `Question.subTheme` ne résout pas les recherches de fragments.
- `ProgramAccess` est un droit d'accès, pas une preuve de paiement. Il manque un registre de transactions confirmées pour afficher un total payé fiable.
- Les notes globales d'examen n'ont pas de barème versionné. La moyenne brute des premières réponses affichée dans l'administration ne doit pas être confondue avec une note officielle.

## Choix d'infrastructure à mesurer

Le Next.js installé n'a pas `cacheComponents` activé. Le cache de données Prisma devra être ciblé sur le contenu public publié, avec invalidation explicite. Le CDN de l'hébergeur peut servir les actifs statiques ; Cloudflare, un cache supplémentaire ou TanStack Query ne sont pas des prérequis déduits de ce code. Les choisir après mesure d'un goulot concret. Un essai de charge représentatif d'environ 1 000 comptes, accompagné des métriques de calcul, stockage, bande passante et nombre de requêtes, est nécessaire avant d'annoncer un coût d'exploitation.

## Documentation du code à reprendre

- Ajouter progressivement des commentaires explicatifs dans les autres fichiers existants du projet, notamment ceux créés récemment sans revue du responsable. Priorité aux règles métier, contrôles d'accès, imports, calculs, mutations et requêtes coûteuses. Conserver les commentaires utiles à jour ; ne pas commenter chaque ligne évidente.
- Le schéma Prisma et tout nouveau fichier source doivent être annotés dès leur création. Cette reprise générale est un chantier distinct à traiter après les étapes en cours.

## Mise à jour locale du 3 décembre 2026

Le nouveau sélecteur borne son historique à 200 questions et sa fenêtre de candidats à 160 métadonnées, puis ne charge en entier que les questions retenues (20 au plus). Les résumés par compétence évitent de recalculer tout l’historique pour le bilan. Les instantanés partagés réduisent le stockage récurrent. Les deux migrations sont testées sur PostgreSQL isolé, sans écriture Neon production. Restent à mesurer : requêtes par lancement et reprise avec un jeu de données représentatif, taille des instantanés et choix de pagination des listes admin au-delà de 200 questions. Aucun cache partagé n’est introduit sur les données d’élève.

## Mise à jour locale du 6 décembre 2026

Les lectures des leçons publiées passent désormais par `lib/content/published-lesson-cache.ts` après le contrôle d'accès. Une petite requête de révision (`id`, `updatedAt`) reste nécessaire à chaque lecture ; le contenu Markdown et les listes de leçons sont partagés via le cache de données Next.js pendant une heure tant que les révisions ne changent pas. Un changement de statut de la leçon, du cours ou du programme est vérifié avant l'accès au cache. Les brouillons et droits restent dynamiques, les PDF protégés gardent `private, no-store`. Aucun gain de requêtes ou de latence n'est revendiqué sans mesure sur un déploiement représentatif.

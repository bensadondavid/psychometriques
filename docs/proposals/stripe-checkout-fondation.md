<!-- Cadrage technique à relire avant activation des paiements. -->
# Fondation Stripe Checkout — 1er décembre 2026

## Décisions et état

- Stripe Checkout est le fournisseur retenu. Le compte Stripe est enregistré en France d'après le responsable.
- Chaque pack publié possède deux prix mensuels distincts, en EUR et en ILS. La formule septembre–juillet est un paiement unique calculé depuis ces montants, au prorata du temps restant. Les limites gratuites restent à décider.
- Le client paie dans la devise du prix sélectionné. Pour un paiement ILS vers un compte versé en EUR, Stripe effectue la conversion de règlement selon la configuration réelle du compte ; l'application doit enregistrer le montant EUR effectivement fourni par la transaction de solde Stripe, sans recalculer un taux elle-même. La possibilité et les frais de versement doivent être vérifiés dans le tableau de bord Stripe du compte concerné.
- Les routes Checkout, webhook et portail client sont codées. Checkout reste fermé tant que `STRIPE_CHECKOUT_ENABLED` vaut `false` ou que clés, URL et catalogue ne sont pas renseignés. Le parcours mensuel et l'achat saisonnier restent à vérifier avec un paiement et un webhook réels.

## Tables appliquées à Neon

La migration additive `20261202120000_admin_billing_catalog` ajoute `BillingOffer` (brouillon et prix courants) et `BillingPrice` (identifiants historiques et programmes vendus). Elle a été validée sur PostgreSQL local puis appliquée à Neon production le 2 décembre 2026 après autorisation. Vérification : 18/18 migrations appliquées, nouvelles tables vides.

- `StripeCustomer` : correspondance unique entre compte élève et client Stripe.
- `StripeSubscription` : abonnement Stripe, propriétaire, client, prix, devise, état et période. L'offre est conservée comme clé de référence, à valider avant création de Checkout.
- `StripePayment` : PaymentIntent, facture éventuelle, montant facturé et devise EUR/ILS, remboursement et montant EUR réellement réglé lorsqu'il est disponible. Le total payé devra tenir compte des paiements confirmés et des remboursements ; afficher séparément la devise facturée et le montant EUR réglé.
- `StripeWebhookEvent` : identifiant d'événement unique et état de traitement, pour rendre les relectures et tentatives répétées idempotentes.
- `ProgramAccess` porte les droits des abonnements ; `SeasonPurchase` porte directement le droit d'accès saisonnier payé et sa date de fin. Le retour navigateur depuis Checkout ne doit jamais ouvrir les droits.

## Flux codé, à vérifier avec Stripe Test avant activation

### Où lire le code

| Fichier | Rôle |
| --- | --- |
| `app/api/webhooks/stripe/route.ts` | Adresse HTTP appelée par Stripe : limite la taille, vérifie la signature, refuse ou accuse réception. |
| `lib/billing/stripe-webhook.ts` | Règles métier du webhook : relit Stripe, vérifie les paiements, écrit les abonnements, remboursements et droits dans une transaction. |
| `StripeWebhookEvent` dans `prisma/schema.prisma` | Journal des identifiants d'événements pour traiter une livraison répétée une seule fois. |
| `app/api/checkout/stripe/route.ts` | Crée une session de paiement pour un élève et un tarif publiés. |
| `app/api/checkout/season/route.ts` | Crée une session de paiement unique au tarif saisonnier calculé et figé. |
| `app/(app)/account/admin/tarifs/actions.ts` | Enregistre un brouillon, publie les prix EUR/ILS ou retire une offre de la vente. |

La route HTTP et le service webhook ont donc des noms proches, mais des responsabilités différentes. Le retour de Checkout ne modifie jamais les droits : seul le traitement serveur d'un paiement confirmé le fait.

1. L'élève authentifié choisit une offre configurée et EUR ou ILS. Le serveur vérifie le prix récurrent réel chez Stripe ; aucun montant ni identifiant de prix du navigateur n'est accepté. Une session ouverte pour le même choix est réutilisée, et un droit déjà actif bloque un nouvel achat qui chevauche ce programme.
   Les montants publics affichés sont lus chez Stripe et mis en cache cinq minutes ; la création de Checkout revérifie le prix en direct.
2. Le serveur crée ou retrouve le client Stripe, puis une session Checkout en mode abonnement avec une clé d'idempotence. La sélection survit à l'authentification. Le retour navigateur ne donne aucun droit.
3. Le webhook vérifie la signature sur le **corps brut**, relit l'état actuel chez Stripe, puis journalise et applique l'événement dans une transaction verrouillée. `invoice.paid` exige une facture acquittée par PaymentIntent, une charge confirmée, le client et le prix attendus, puis une période facturée identifiable avant d'accorder `ProgramAccess`. Une facture gratuite ou marquée payée hors Stripe n'ouvre aucun accès.
4. Les statuts d'abonnement bloquants révoquent les droits. La période acquittée ne s'allonge jamais sur un simple événement d'abonnement. Un remboursement total de la dernière facture révoque le droit ; les remboursements partiels réduisent le total payé. Le montant EUR de règlement et celui des remboursements sont lus sur les transactions de solde Stripe lorsqu'ils sont disponibles. L'administrateur voit les montants facturés nets par devise, sans conversion fictive.
5. Un portail Stripe permet au titulaire de gérer sa souscription. Tester avec Stripe en mode test : premier paiement, renouvellement, facture échouée, annulation, remboursement partiel/total, événement rejoué et événements inversés. La gestion des litiges et des paiements multiples d'une même facture nécessite encore une règle métier : le traitement des paiements multiples échoue sans ouvrir de droit.

Pour septembre–juillet, Checkout est en mode paiement unique. `SeasonPurchase` fige le tarif, les programmes et le 1er août comme borne exclusive ; `checkout.session.completed` ou `checkout.session.async_payment_succeeded` ne marque l'achat payé qu'après relecture de la session, du PaymentIntent et de la charge. Un remboursement total le marque remboursé et ferme l'accès. Les anciennes souscriptions annuelles restent dans l'historique Stripe et en base, sans nouvelle vente annuelle.

## Variables à compléter

Le fichier `.env` contient les emplacements vides, avec Checkout désactivé par défaut. Les mêmes variables devront être configurées dans le déploiement ; `.env` local n'y est pas transféré automatiquement.

- `STRIPE_SECRET_KEY` : clé secrète Stripe, uniquement côté serveur.
- `STRIPE_WEBHOOK_SECRET` : secret de signature du point de terminaison `/api/webhooks/stripe`.
- `STRIPE_CHECKOUT_BASE_URL` : origine publique HTTPS du site, sans chemin.
- Le catalogue est désormais saisi dans `/account/admin/tarifs` : brouillon avec programmes, périodicité et montants EUR/ILS, puis publication qui crée le produit et les prix Stripe. `STRIPE_OFFER_CATALOG_JSON` est abandonné. Les anciens prix restent en base avec leur correspondance de programmes pour les renouvellements et les webhooks. Une modification de montant ne change pas un abonnement déjà souscrit ; ce cas doit être géré dans Stripe avec l'accord du client si une hausse est envisagée.
- `STRIPE_CHECKOUT_ENABLED` : `false` jusqu'à validation des offres, des conditions commerciales, du portail et des tests Stripe ; `true` seulement après contrôle.

Le compte Stripe réel utilise Managed Payments par défaut. La catégorie produit validée pour les préparations autonomes est `txcd_20060058` ; le code de publication la place sur chaque nouveau produit Stripe et la remet à jour sur un produit réutilisé. Le produit AMIRNET existant a été mis à jour le 6 décembre 2026 et une session Checkout mensuelle a pu être créée sans prélèvement. La tarification, le webhook et l'accès après un paiement réel restent à vérifier.

Configurer des événements **snapshot** `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `customer.subscription.paused`, `customer.subscription.resumed`, `invoice.paid`, `invoice.payment_failed` et `charge.refunded` dans Stripe. Le second événement Checkout couvre les moyens de paiement asynchrones de la formule septembre–juillet. Configurer le portail client dans le tableau Stripe, notamment ses règles d'annulation. Le webhook doit être enregistré à l'URL HTTPS publique `/api/webhooks/stripe` avec son secret propre à l'environnement test ou production.

## Sources Stripe vérifiées

- [Devises de paiement et de règlement](https://docs.stripe.com/currencies) : EUR et ILS sont des devises de présentation ; le règlement peut nécessiter une conversion.
- [Prix en devise locale](https://docs.stripe.com/payments/checkout/localize-prices) : les prix fixes manuels par devise sont pris en charge et exposent le commerçant au risque de change.
- [Traitement après Checkout](https://docs.stripe.com/payments/existing-customers?platform=web&ui=stripe-hosted) : traiter les événements serveur, y compris les paiements différés, au lieu de se fier au retour navigateur.

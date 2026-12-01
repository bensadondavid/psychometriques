<!-- Cadrage technique à relire avant activation des paiements. -->
# Fondation Stripe Checkout — 1er décembre 2026

## Décisions et état

- Stripe Checkout est le fournisseur retenu. Le compte Stripe est enregistré en France d'après le responsable.
- Chaque offre finalement approuvée aura **deux prix fixes distincts**, en EUR et en ILS. Les montants, durées, regroupements et limites gratuites ne sont pas encore décidés. Les cinq clés d'offres historiques ne sont pas des prix Stripe approuvés.
- Le client paie dans la devise du prix sélectionné. Pour un paiement ILS vers un compte versé en EUR, Stripe effectue la conversion de règlement selon la configuration réelle du compte ; l'application doit enregistrer le montant EUR effectivement fourni par la transaction de solde Stripe, sans recalculer un taux elle-même. La possibilité et les frais de versement doivent être vérifiés dans le tableau de bord Stripe du compte concerné.
- Les routes Checkout, webhook et portail client sont codées depuis le 1er décembre 2026. Checkout reste fermé tant que `STRIPE_CHECKOUT_ENABLED` vaut `false` ou que clés, URL et catalogue ne sont pas renseignés. Aucun prix ni pack commercial n'est encore validé ; aucun paiement réel ni webhook n'a été vérifié.

## Tables appliquées à Neon

- `StripeCustomer` : correspondance unique entre compte élève et client Stripe.
- `StripeSubscription` : abonnement Stripe, propriétaire, client, prix, devise, état et période. L'offre est conservée comme clé de référence, à valider avant création de Checkout.
- `StripePayment` : PaymentIntent, facture éventuelle, montant facturé et devise EUR/ILS, remboursement et montant EUR réellement réglé lorsqu'il est disponible. Le total payé devra tenir compte des paiements confirmés et des remboursements ; afficher séparément la devise facturée et le montant EUR réglé.
- `StripeWebhookEvent` : identifiant d'événement unique et état de traitement, pour rendre les relectures et tentatives répétées idempotentes.
- `ProgramAccess` reste la seule table de droits. Une souscription couvrant plusieurs programmes peut désormais fournir plusieurs droits, un par programme. Le retour navigateur depuis Checkout ne doit jamais ouvrir les droits.

## Flux codé, à vérifier avec Stripe Test avant activation

1. L'élève authentifié choisit une offre configurée et EUR ou ILS. Le serveur vérifie le prix récurrent réel chez Stripe ; aucun montant ni identifiant de prix du navigateur n'est accepté. Une session ouverte pour le même choix est réutilisée, et un droit déjà actif bloque un nouvel achat qui chevauche ce programme.
   Les montants publics affichés sont lus chez Stripe et mis en cache cinq minutes ; la création de Checkout revérifie le prix en direct.
2. Le serveur crée ou retrouve le client Stripe, puis une session Checkout en mode abonnement avec une clé d'idempotence. La sélection survit à l'authentification. Le retour navigateur ne donne aucun droit.
3. Le webhook vérifie la signature sur le **corps brut**, relit l'état actuel chez Stripe, puis journalise et applique l'événement dans une transaction verrouillée. `invoice.paid` exige une facture acquittée par PaymentIntent, une charge confirmée, le client et le prix attendus, puis une période facturée identifiable avant d'accorder `ProgramAccess`. Une facture gratuite ou marquée payée hors Stripe n'ouvre aucun accès.
4. Les statuts d'abonnement bloquants révoquent les droits. La période acquittée ne s'allonge jamais sur un simple événement d'abonnement. Un remboursement total de la dernière facture révoque le droit ; les remboursements partiels réduisent le total payé. Le montant EUR de règlement et celui des remboursements sont lus sur les transactions de solde Stripe lorsqu'ils sont disponibles. L'administrateur voit les montants facturés nets par devise, sans conversion fictive.
5. Un portail Stripe permet au titulaire de gérer sa souscription. Tester avec Stripe en mode test : premier paiement, renouvellement, facture échouée, annulation, remboursement partiel/total, événement rejoué et événements inversés. La gestion des litiges et des paiements multiples d'une même facture nécessite encore une règle métier : le traitement des paiements multiples échoue sans ouvrir de droit.

## Variables à compléter

Le fichier `.env` contient les emplacements vides, avec Checkout désactivé par défaut. Les mêmes variables devront être configurées dans le déploiement ; `.env` local n'y est pas transféré automatiquement.

- `STRIPE_SECRET_KEY` : clé secrète Stripe, uniquement côté serveur.
- `STRIPE_WEBHOOK_SECRET` : secret de signature du point de terminaison `/api/webhooks/stripe`.
- `STRIPE_CHECKOUT_BASE_URL` : origine publique HTTPS du site, sans chemin.
- `STRIPE_OFFER_CATALOG_JSON` : liste serveur des seules offres approuvées. Exemple **fictif**, avec identifiants à remplacer : `[{"key":"psychometriques","programSlugs":["psychometriques"],"prices":{"EUR":"price_EUR_EXEMPLE","ILS":"price_ILS_EXEMPLE"}}]`. Les clés possibles sont `psychometriques`, `amirnet`, `yaelnet`, `langues`, `complet` ; aucun regroupement n'est présumé. Ne pas modifier ni supprimer le lien prix → programmes d'un abonnement actif sans procédure de migration.
- `STRIPE_CHECKOUT_ENABLED` : `false` jusqu'à validation des offres, des conditions commerciales, du portail et des tests Stripe ; `true` seulement après contrôle.

Configurer des événements **snapshot** `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `customer.subscription.paused`, `customer.subscription.resumed`, `invoice.paid`, `invoice.payment_failed` et `charge.refunded` dans Stripe. Configurer le portail client dans le tableau Stripe, notamment ses règles d'annulation. Le webhook doit être enregistré à l'URL HTTPS publique `/api/webhooks/stripe` avec son secret propre à l'environnement test ou production.

## Sources Stripe vérifiées

- [Devises de paiement et de règlement](https://docs.stripe.com/currencies) : EUR et ILS sont des devises de présentation ; le règlement peut nécessiter une conversion.
- [Prix en devise locale](https://docs.stripe.com/payments/checkout/localize-prices) : les prix fixes manuels par devise sont pris en charge et exposent le commerçant au risque de change.
- [Traitement après Checkout](https://docs.stripe.com/payments/existing-customers?platform=web&ui=stripe-hosted) : traiter les événements serveur, y compris les paiements différés, au lieu de se fier au retour navigateur.

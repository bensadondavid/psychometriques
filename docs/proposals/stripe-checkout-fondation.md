<!-- Cadrage technique à relire avant activation des paiements. -->
# Fondation Stripe Checkout — 1er décembre 2026

## Décisions et état

- Stripe Checkout est le fournisseur retenu. Le compte Stripe est enregistré en France d'après le responsable.
- Chaque offre finalement approuvée aura **deux prix fixes distincts**, en EUR et en ILS. Les montants, durées, regroupements et limites gratuites ne sont pas encore décidés. Les cinq clés d'offres historiques ne sont pas des prix Stripe approuvés.
- Le client paie dans la devise du prix sélectionné. Pour un paiement ILS vers un compte versé en EUR, Stripe effectue la conversion de règlement selon la configuration réelle du compte ; l'application doit enregistrer le montant EUR effectivement fourni par la transaction de solde Stripe, sans recalculer un taux elle-même. La possibilité et les frais de versement doivent être vérifiés dans le tableau de bord Stripe du compte concerné.
- Les routes `/api/checkout/stripe` et `/api/webhooks/stripe` restent volontairement à `501` : aucune clé, aucun prix validé ni traitement complet des événements n'est présent. La fondation Prisma appliquée ne rend pas le paiement actif.

## Tables appliquées à Neon

- `StripeCustomer` : correspondance unique entre compte élève et client Stripe.
- `StripeSubscription` : abonnement Stripe, propriétaire, client, prix, devise, état et période. L'offre est conservée comme clé de référence, à valider avant création de Checkout.
- `StripePayment` : PaymentIntent, facture éventuelle, montant facturé et devise EUR/ILS, remboursement et montant EUR réellement réglé lorsqu'il est disponible. Le total payé devra tenir compte des paiements confirmés et des remboursements ; afficher séparément la devise facturée et le montant EUR réglé.
- `StripeWebhookEvent` : identifiant d'événement unique et état de traitement, pour rendre les relectures et tentatives répétées idempotentes.
- `ProgramAccess` reste la seule table de droits. Une souscription couvrant plusieurs programmes peut désormais fournir plusieurs droits, un par programme. Le retour navigateur depuis Checkout ne doit jamais ouvrir les droits.

## Flux à construire après validation des offres et de la migration

1. L'élève authentifié choisit une offre approuvée et EUR ou ILS. Le serveur retrouve l'identifiant du prix Stripe dans une liste contrôlée ; aucun montant ni identifiant de prix envoyé par le navigateur n'est accepté tel quel.
2. Le serveur crée ou retrouve le client Stripe, puis crée une session Checkout en mode abonnement avec une clé d'idempotence. La sélection de l'offre est conservée à travers l'authentification.
3. Le webhook vérifie la signature sur le **corps brut**, journalise l'identifiant unique de l'événement, puis traite les changements d'abonnement et les factures payées de façon idempotente. Il vérifie le client, le prix et la période avant de créer ou mettre à jour `ProgramAccess`. Les événements tardifs et les échecs ne doivent pas prolonger un droit par erreur.
4. Les remboursements, annulations et fins de période mettent à jour les registres et droits selon des règles explicites. Le tableau administrateur ne présente un total payé que depuis les transactions confirmées ; le montant EUR réellement encaissé reste distinct du prix facturé en ILS.
5. Tester avec Stripe en mode test, des événements rejoués et des paiements EUR/ILS avant toute activation. Ajouter les clés uniquement dans les variables d'environnement des serveurs concernés.

## Sources Stripe vérifiées

- [Devises de paiement et de règlement](https://docs.stripe.com/currencies) : EUR et ILS sont des devises de présentation ; le règlement peut nécessiter une conversion.
- [Prix en devise locale](https://docs.stripe.com/payments/checkout/localize-prices) : les prix fixes manuels par devise sont pris en charge et exposent le commerçant au risque de change.
- [Traitement après Checkout](https://docs.stripe.com/payments/existing-customers?platform=web&ui=stripe-hosted) : traiter les événements serveur, y compris les paiements différés, au lieu de se fier au retour navigateur.

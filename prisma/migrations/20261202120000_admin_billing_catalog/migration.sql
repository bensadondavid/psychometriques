-- Catalogue éditable ; aucun ancien abonnement ou prix Stripe n'est supprimé.
CREATE TABLE "billing_offer" (
    "key" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "programSlugs" TEXT[],
    "interval" TEXT NOT NULL DEFAULT 'month',
    "eurAmountMinor" INTEGER,
    "ilsAmountMinor" INTEGER,
    "stripeProductId" TEXT,
    "currentEurPrice" TEXT,
    "currentIlsPrice" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "billing_offer_pkey" PRIMARY KEY ("key")
);

CREATE TABLE "billing_price" (
    "stripePriceId" TEXT NOT NULL,
    "offerKey" TEXT NOT NULL,
    "currency" "PaymentCurrency" NOT NULL,
    "amountMinor" INTEGER NOT NULL,
    "programSlugs" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "billing_price_pkey" PRIMARY KEY ("stripePriceId")
);

CREATE UNIQUE INDEX "billing_offer_stripeProductId_key" ON "billing_offer"("stripeProductId");
CREATE INDEX "billing_price_offerKey_currency_idx" ON "billing_price"("offerKey", "currency");
ALTER TABLE "billing_price" ADD CONSTRAINT "billing_price_offerKey_fkey" FOREIGN KEY ("offerKey") REFERENCES "billing_offer"("key") ON DELETE RESTRICT ON UPDATE CASCADE;

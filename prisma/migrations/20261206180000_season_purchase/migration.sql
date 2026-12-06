-- Un paiement unique conserve prix, période et programmes convenus avant Checkout.
-- La ligne PENDING ne donne aucun droit ; seul le webhook la passe à PAID.
CREATE TYPE "SeasonPurchaseStatus" AS ENUM ('PENDING', 'PAID', 'REFUNDED');

CREATE TABLE "season_purchase" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "stripeCustomerId" TEXT NOT NULL,
    "stripeSessionId" TEXT,
    "stripePaymentIntentId" TEXT,
    "offerKey" TEXT NOT NULL,
    "programSlugs" TEXT[] NOT NULL,
    "currency" "PaymentCurrency" NOT NULL,
    "amountMinor" INTEGER NOT NULL,
    "seasonStartsAt" TIMESTAMP(3) NOT NULL,
    "seasonEndsAt" TIMESTAMP(3) NOT NULL,
    "status" "SeasonPurchaseStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "paidAt" TIMESTAMP(3),
    "refundedAt" TIMESTAMP(3),
    CONSTRAINT "season_purchase_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "season_purchase_stripeSessionId_key" ON "season_purchase"("stripeSessionId");
CREATE UNIQUE INDEX "season_purchase_stripePaymentIntentId_key" ON "season_purchase"("stripePaymentIntentId");
CREATE INDEX "season_purchase_userId_status_seasonEndsAt_idx" ON "season_purchase"("userId", "status", "seasonEndsAt");
ALTER TABLE "season_purchase" ADD CONSTRAINT "season_purchase_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Migration additive préparée pour revue : aucune offre Stripe ni droit d'accès
-- n'est activé par ces tables. Les données de découverte sont conservées.
-- Appliquer uniquement après contrôle des doublons et de la base cible.

-- CreateEnum
CREATE TYPE "PaymentCurrency" AS ENUM ('EUR', 'ILS');

-- CreateEnum
CREATE TYPE "StripePaymentStatus" AS ENUM ('PENDING', 'PAID', 'PARTIALLY_REFUNDED', 'REFUNDED', 'FAILED');

-- CreateEnum
CREATE TYPE "StripeEventStatus" AS ENUM ('RECEIVED', 'PROCESSED', 'FAILED');

-- DropForeignKey
ALTER TABLE "attempt" DROP CONSTRAINT "attempt_exerciseId_fkey";

-- DropForeignKey
ALTER TABLE "training_attempt" DROP CONSTRAINT "training_attempt_planSessionId_programId_fkey";

-- DropForeignKey
ALTER TABLE "revision_plan_session" DROP CONSTRAINT "revision_plan_session_planId_programId_fkey";

-- DropForeignKey
ALTER TABLE "ai_run" DROP CONSTRAINT "ai_run_planId_fkey";

-- DropIndex
DROP INDEX "program_access_verifiedSubscriptionKey_key";

-- AlterTable
ALTER TABLE "exercise" ADD COLUMN     "courseId" TEXT;

-- AlterTable
-- Le programme est déduit de la série déjà liée à chaque découverte.
ALTER TABLE "attempt" ADD COLUMN "programId" TEXT;
UPDATE "attempt" AS a SET "programId" = e."programId"
  FROM "exercise" AS e WHERE e.id = a."exerciseId";
ALTER TABLE "attempt" ALTER COLUMN "programId" SET NOT NULL;

-- AlterTable
-- La séance hérite de l'élève du plan avant la nouvelle clé étrangère composée.
ALTER TABLE "revision_plan_session" ADD COLUMN "userId" TEXT;
UPDATE "revision_plan_session" AS s SET "userId" = p."userId"
  FROM "revision_plan" AS p WHERE p.id = s."planId";
ALTER TABLE "revision_plan_session" ALTER COLUMN "userId" SET NOT NULL;

-- CreateTable
CREATE TABLE "training_attempt_result" (
    "attemptId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "firstCorrect" INTEGER NOT NULL,
    "firstAnswered" INTEGER NOT NULL,
    "rawPercent" DECIMAL(5,2) NOT NULL,
    "scoringVersion" TEXT NOT NULL,
    "scaledScore" DECIMAL(7,2),
    "computedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "training_attempt_result_pkey" PRIMARY KEY ("attemptId")
);

-- CreateTable
CREATE TABLE "stripe_customer" (
    "userId" TEXT NOT NULL,
    "stripeCustomerId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "stripe_customer_pkey" PRIMARY KEY ("userId")
);

-- CreateTable
CREATE TABLE "stripe_subscription" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "stripeCustomerId" TEXT NOT NULL,
    "stripePriceId" TEXT NOT NULL,
    "offerKey" TEXT NOT NULL,
    "currency" "PaymentCurrency" NOT NULL,
    "status" TEXT NOT NULL,
    "currentPeriodStart" TIMESTAMP(3),
    "currentPeriodEnd" TIMESTAMP(3),
    "cancelAtPeriodEnd" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "stripe_subscription_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stripe_payment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "subscriptionId" TEXT,
    "stripeInvoiceId" TEXT,
    "stripeBalanceTransactionId" TEXT,
    "chargedAmountMinor" INTEGER NOT NULL,
    "chargedCurrency" "PaymentCurrency" NOT NULL,
    "settledAmountEurMinor" INTEGER,
    "refundedAmountMinor" INTEGER NOT NULL DEFAULT 0,
    "refundedSettledEurMinor" INTEGER,
    "status" "StripePaymentStatus" NOT NULL DEFAULT 'PENDING',
    "confirmedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "stripe_payment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stripe_webhook_event" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "status" "StripeEventStatus" NOT NULL DEFAULT 'RECEIVED',
    "receivedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processedAt" TIMESTAMP(3),
    "errorCode" TEXT,

    CONSTRAINT "stripe_webhook_event_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "training_attempt_result_userId_programId_computedAt_idx" ON "training_attempt_result"("userId", "programId", "computedAt");

-- CreateIndex
CREATE UNIQUE INDEX "training_attempt_result_attemptId_userId_programId_key" ON "training_attempt_result"("attemptId", "userId", "programId");

-- CreateIndex
CREATE UNIQUE INDEX "stripe_customer_stripeCustomerId_key" ON "stripe_customer"("stripeCustomerId");

-- CreateIndex
CREATE UNIQUE INDEX "stripe_customer_userId_stripeCustomerId_key" ON "stripe_customer"("userId", "stripeCustomerId");

-- CreateIndex
CREATE INDEX "stripe_subscription_userId_status_idx" ON "stripe_subscription"("userId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "stripe_subscription_id_userId_key" ON "stripe_subscription"("id", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "stripe_payment_stripeBalanceTransactionId_key" ON "stripe_payment"("stripeBalanceTransactionId");

-- CreateIndex
CREATE INDEX "stripe_payment_userId_confirmedAt_idx" ON "stripe_payment"("userId", "confirmedAt");

-- CreateIndex
CREATE INDEX "stripe_payment_stripeInvoiceId_idx" ON "stripe_payment"("stripeInvoiceId");

-- CreateIndex
CREATE INDEX "stripe_webhook_event_status_receivedAt_idx" ON "stripe_webhook_event"("status", "receivedAt");

-- CreateIndex
CREATE UNIQUE INDEX "program_access_verifiedSubscriptionKey_programId_key" ON "program_access"("verifiedSubscriptionKey", "programId");

-- CreateIndex
CREATE INDEX "exercise_courseId_programId_idx" ON "exercise"("courseId", "programId");

-- CreateIndex
CREATE UNIQUE INDEX "attempt_userId_programId_key" ON "attempt"("userId", "programId");

-- CreateIndex
CREATE UNIQUE INDEX "training_attempt_id_userId_programId_key" ON "training_attempt"("id", "userId", "programId");

-- CreateIndex
CREATE UNIQUE INDEX "revision_plan_id_programId_userId_key" ON "revision_plan"("id", "programId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "revision_plan_id_userId_key" ON "revision_plan"("id", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "revision_plan_session_id_programId_userId_key" ON "revision_plan_session"("id", "programId", "userId");

-- AddForeignKey
ALTER TABLE "exercise" ADD CONSTRAINT "exercise_courseId_programId_fkey" FOREIGN KEY ("courseId", "programId") REFERENCES "course"("id", "programId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "attempt" ADD CONSTRAINT "attempt_programId_fkey" FOREIGN KEY ("programId") REFERENCES "program"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attempt" ADD CONSTRAINT "attempt_exerciseId_programId_fkey" FOREIGN KEY ("exerciseId", "programId") REFERENCES "exercise"("id", "programId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "training_attempt" ADD CONSTRAINT "training_attempt_planSessionId_programId_userId_fkey" FOREIGN KEY ("planSessionId", "programId", "userId") REFERENCES "revision_plan_session"("id", "programId", "userId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "training_attempt_result" ADD CONSTRAINT "training_attempt_result_attemptId_userId_programId_fkey" FOREIGN KEY ("attemptId", "userId", "programId") REFERENCES "training_attempt"("id", "userId", "programId") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "revision_plan_session" ADD CONSTRAINT "revision_plan_session_planId_programId_userId_fkey" FOREIGN KEY ("planId", "programId", "userId") REFERENCES "revision_plan"("id", "programId", "userId") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "ai_run" ADD CONSTRAINT "ai_run_planId_userId_fkey" FOREIGN KEY ("planId", "userId") REFERENCES "revision_plan"("id", "userId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "stripe_customer" ADD CONSTRAINT "stripe_customer_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stripe_subscription" ADD CONSTRAINT "stripe_subscription_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stripe_subscription" ADD CONSTRAINT "stripe_subscription_userId_stripeCustomerId_fkey" FOREIGN KEY ("userId", "stripeCustomerId") REFERENCES "stripe_customer"("userId", "stripeCustomerId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "stripe_payment" ADD CONSTRAINT "stripe_payment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stripe_payment" ADD CONSTRAINT "stripe_payment_subscriptionId_userId_fkey" FOREIGN KEY ("subscriptionId", "userId") REFERENCES "stripe_subscription"("id", "userId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- Les résultats et montants restent bornés même si une future mutation est erronée.
ALTER TABLE "training_attempt_result" ADD CONSTRAINT "training_attempt_result_counts_check"
  CHECK ("firstAnswered" >= 0 AND "firstCorrect" >= 0
    AND "firstCorrect" <= "firstAnswered" AND "rawPercent" >= 0 AND "rawPercent" <= 100);
ALTER TABLE "stripe_payment" ADD CONSTRAINT "stripe_payment_amounts_check"
  CHECK ("chargedAmountMinor" >= 0 AND "refundedAmountMinor" >= 0
    AND "refundedAmountMinor" <= "chargedAmountMinor"
    AND ("settledAmountEurMinor" IS NULL OR "settledAmountEurMinor" >= 0)
    AND ("refundedSettledEurMinor" IS NULL OR "refundedSettledEurMinor" >= 0));

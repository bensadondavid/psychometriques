-- Un seul essai par compte ; la ligne reste après expiration pour éviter un second essai.
-- L'accès est dérivé de endsAt et revokedAt, sans tâche planifiée ni lien à Stripe.
CREATE TABLE "program_trial" (
    "userId" TEXT NOT NULL,
    "offerKey" TEXT NOT NULL,
    "programSlugs" TEXT[] NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "revokedAt" TIMESTAMP(3),
    CONSTRAINT "program_trial_pkey" PRIMARY KEY ("userId")
);

CREATE INDEX "program_trial_endsAt_idx" ON "program_trial"("endsAt");
ALTER TABLE "program_trial" ADD CONSTRAINT "program_trial_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

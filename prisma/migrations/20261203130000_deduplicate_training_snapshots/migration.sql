-- Stocke chaque version de question une fois ; les anciennes tentatives JSON restent lisibles.
-- AlterTable
ALTER TABLE "training_attempt_question" ADD COLUMN     "snapshotHash" TEXT;

-- CreateTable
CREATE TABLE "training_question_snapshot" (
    "hash" TEXT NOT NULL,
    "content" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "training_question_snapshot_pkey" PRIMARY KEY ("hash")
);

-- CreateIndex
CREATE INDEX "training_attempt_question_snapshotHash_idx" ON "training_attempt_question"("snapshotHash");

-- AddForeignKey
ALTER TABLE "training_attempt_question" ADD CONSTRAINT "training_attempt_question_snapshotHash_fkey" FOREIGN KEY ("snapshotHash") REFERENCES "training_question_snapshot"("hash") ON DELETE RESTRICT ON UPDATE CASCADE;

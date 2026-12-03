-- Extension additive pour les series d exercices et les competences ; aucune donnee supprimee.
-- AlterTable
ALTER TABLE "exercise" ADD COLUMN     "objective" TEXT,
ADD COLUMN     "targetMinutes" INTEGER;

-- AlterTable
ALTER TABLE "question_option" ADD COLUMN     "trapNote" TEXT;

-- AlterTable
ALTER TABLE "training_attempt" ADD COLUMN     "selectionReason" TEXT,
ADD COLUMN     "startKey" TEXT;

-- AlterTable
ALTER TABLE "training_answer" ADD COLUMN     "durationSeconds" INTEGER;

-- CreateTable
CREATE TABLE "competency" (
    "id" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "chapterId" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "competency_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "question_competency" (
    "questionId" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "chapterId" TEXT NOT NULL,
    "competencyId" TEXT NOT NULL,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "question_competency_pkey" PRIMARY KEY ("questionId","competencyId")
);

-- CreateTable
CREATE TABLE "competency_lesson" (
    "competencyId" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "lessonId" TEXT NOT NULL,
    "anchor" TEXT,

    CONSTRAINT "competency_lesson_pkey" PRIMARY KEY ("competencyId","lessonId")
);

-- CreateTable
CREATE TABLE "competency_progress" (
    "userId" TEXT NOT NULL,
    "competencyId" TEXT NOT NULL,
    "firstAttempts" INTEGER NOT NULL DEFAULT 0,
    "firstCorrect" INTEGER NOT NULL DEFAULT 0,
    "helpedQuestions" INTEGER NOT NULL DEFAULT 0,
    "recentQuestionIds" TEXT[],
    "lastPracticedAt" TIMESTAMP(3) NOT NULL,
    "lastMistakeAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "competency_progress_pkey" PRIMARY KEY ("userId","competencyId")
);

-- CreateIndex
CREATE INDEX "competency_programId_chapterId_status_idx" ON "competency"("programId", "chapterId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "competency_chapterId_slug_key" ON "competency"("chapterId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "competency_id_programId_key" ON "competency"("id", "programId");

-- CreateIndex
CREATE UNIQUE INDEX "competency_id_programId_chapterId_key" ON "competency"("id", "programId", "chapterId");

-- CreateIndex
CREATE INDEX "question_competency_competencyId_questionId_idx" ON "question_competency"("competencyId", "questionId");

-- CreateIndex
CREATE INDEX "competency_lesson_lessonId_idx" ON "competency_lesson"("lessonId");

-- CreateIndex
CREATE INDEX "competency_progress_userId_lastPracticedAt_idx" ON "competency_progress"("userId", "lastPracticedAt");

-- CreateIndex
CREATE INDEX "question_chapterId_status_id_idx" ON "question"("chapterId", "status", "id");

-- CreateIndex
CREATE UNIQUE INDEX "question_id_programId_chapterId_key" ON "question"("id", "programId", "chapterId");

-- CreateIndex
CREATE UNIQUE INDEX "training_attempt_startKey_key" ON "training_attempt"("startKey");

-- AddForeignKey
ALTER TABLE "competency" ADD CONSTRAINT "competency_programId_fkey" FOREIGN KEY ("programId") REFERENCES "program"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "competency" ADD CONSTRAINT "competency_chapterId_programId_fkey" FOREIGN KEY ("chapterId", "programId") REFERENCES "question_chapter"("id", "programId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "question_competency" ADD CONSTRAINT "question_competency_questionId_programId_chapterId_fkey" FOREIGN KEY ("questionId", "programId", "chapterId") REFERENCES "question"("id", "programId", "chapterId") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "question_competency" ADD CONSTRAINT "question_competency_competencyId_programId_chapterId_fkey" FOREIGN KEY ("competencyId", "programId", "chapterId") REFERENCES "competency"("id", "programId", "chapterId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "competency_lesson" ADD CONSTRAINT "competency_lesson_competencyId_programId_fkey" FOREIGN KEY ("competencyId", "programId") REFERENCES "competency"("id", "programId") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "competency_lesson" ADD CONSTRAINT "competency_lesson_lessonId_programId_fkey" FOREIGN KEY ("lessonId", "programId") REFERENCES "lesson"("id", "programId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "competency_progress" ADD CONSTRAINT "competency_progress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "competency_progress" ADD CONSTRAINT "competency_progress_competencyId_fkey" FOREIGN KEY ("competencyId") REFERENCES "competency"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Une question peut avoir plusieurs competences, mais une seule principale.
CREATE UNIQUE INDEX "question_competency_one_primary_per_question_idx" ON "question_competency"("questionId") WHERE "isPrimary" = true;

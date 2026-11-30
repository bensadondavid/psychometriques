-- CreateEnum
CREATE TYPE "TrainingKind" AS ENUM ('EXERCISE', 'TEST');

-- CreateEnum
CREATE TYPE "TrainingSource" AS ENUM ('PREPARED', 'PERSONALIZED');

-- CreateEnum
CREATE TYPE "RevisionPreferenceMode" AS ENUM ('ORGANIZE_FOR_ME', 'WITH_CONSTRAINTS');

-- CreateEnum
CREATE TYPE "RevisionPlanStatus" AS ENUM ('PROPOSED', 'ACTIVE', 'REJECTED', 'SUPERSEDED');

-- CreateEnum
CREATE TYPE "RevisionPlanSource" AS ENUM ('RULES', 'AI');

-- CreateEnum
CREATE TYPE "RevisionSessionStatus" AS ENUM ('PLANNED', 'COMPLETED', 'SKIPPED');

-- CreateEnum
CREATE TYPE "AiTask" AS ENUM ('ANSWER_REFORMULATION', 'LESSON_REEXPLANATION', 'REVISION_PLANNING');

-- CreateEnum
CREATE TYPE "AiRunStatus" AS ENUM ('PENDING', 'SUCCEEDED', 'FAILED', 'DENIED');

-- CreateEnum
CREATE TYPE "TrainingHelpKind" AS ENUM ('HINT', 'CORRECTION', 'LESSON');

-- CreateTable
CREATE TABLE "question_hint" (
    "id" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "content" TEXT NOT NULL,
    "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "question_hint_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "training_attempt" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "exerciseId" TEXT,
    "planSessionId" TEXT,
    "kind" "TrainingKind" NOT NULL,
    "source" "TrainingSource" NOT NULL,
    "mode" "AttemptMode" NOT NULL,
    "status" "AttemptStatus" NOT NULL DEFAULT 'IN_PROGRESS',
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deadlineAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "training_attempt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "training_attempt_question" (
    "id" TEXT NOT NULL,
    "attemptId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "chapterId" TEXT NOT NULL,
    "domain" "QuestionDomain" NOT NULL,
    "difficulty" INTEGER NOT NULL,
    "position" INTEGER NOT NULL,
    "questionVersion" INTEGER NOT NULL,
    "snapshot" JSONB NOT NULL,

    CONSTRAINT "training_attempt_question_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "training_answer" (
    "id" TEXT NOT NULL,
    "attemptQuestionId" TEXT NOT NULL,
    "number" INTEGER NOT NULL,
    "value" JSONB NOT NULL,
    "isCorrect" BOOLEAN,
    "answeredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "training_answer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "training_help" (
    "id" TEXT NOT NULL,
    "attemptQuestionId" TEXT NOT NULL,
    "kind" "TrainingHelpKind" NOT NULL,
    "referenceId" TEXT,
    "shownAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "training_help_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "revision_preference" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "mode" "RevisionPreferenceMode" NOT NULL DEFAULT 'ORGANIZE_FOR_ME',
    "examDate" DATE,
    "sessionsPerWeek" INTEGER,
    "sessionMinutes" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "revision_preference_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "revision_plan" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "version" INTEGER NOT NULL,
    "status" "RevisionPlanStatus" NOT NULL DEFAULT 'PROPOSED',
    "source" "RevisionPlanSource" NOT NULL,
    "rulesVersion" TEXT NOT NULL,
    "inputSnapshot" JSONB NOT NULL,
    "summary" TEXT,
    "proposedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "decidedAt" TIMESTAMP(3),
    "supersededAt" TIMESTAMP(3),

    CONSTRAINT "revision_plan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "revision_plan_session" (
    "id" TEXT NOT NULL,
    "planId" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "scheduledOn" DATE,
    "chapterId" TEXT,
    "kind" "TrainingKind" NOT NULL,
    "durationMinutes" INTEGER,
    "reason" TEXT NOT NULL,
    "status" "RevisionSessionStatus" NOT NULL DEFAULT 'PLANNED',
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "revision_plan_session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ai_policy" (
    "task" "AiTask" NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "provider" TEXT,
    "model" TEXT,
    "maxCallsPerUserDay" INTEGER,
    "maxCallsPerUserMonth" INTEGER,
    "maxMonthlyCostMicros" BIGINT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ai_policy_pkey" PRIMARY KEY ("task")
);

-- CreateTable
CREATE TABLE "ai_policy_change" (
    "id" TEXT NOT NULL,
    "task" "AiTask" NOT NULL,
    "actorId" TEXT NOT NULL,
    "before" JSONB NOT NULL,
    "after" JSONB NOT NULL,
    "changedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ai_policy_change_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ai_run" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "task" "AiTask" NOT NULL,
    "planId" TEXT,
    "status" "AiRunStatus" NOT NULL DEFAULT 'PENDING',
    "provider" TEXT,
    "model" TEXT,
    "idempotencyKey" TEXT,
    "inputTokens" INTEGER,
    "outputTokens" INTEGER,
    "estimatedCostMicros" BIGINT,
    "latencyMs" INTEGER,
    "errorCode" TEXT,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "ai_run_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "question_hint_questionId_position_key" ON "question_hint"("questionId", "position");

-- CreateIndex
CREATE INDEX "training_attempt_userId_programId_startedAt_idx" ON "training_attempt"("userId", "programId", "startedAt");

-- CreateIndex
CREATE INDEX "training_attempt_programId_status_idx" ON "training_attempt"("programId", "status");

-- CreateIndex
CREATE INDEX "training_attempt_exerciseId_programId_idx" ON "training_attempt"("exerciseId", "programId");

-- CreateIndex
CREATE UNIQUE INDEX "training_attempt_id_programId_key" ON "training_attempt"("id", "programId");

-- CreateIndex
CREATE INDEX "training_attempt_question_questionId_programId_idx" ON "training_attempt_question"("questionId", "programId");

-- CreateIndex
CREATE INDEX "training_attempt_question_chapterId_difficulty_idx" ON "training_attempt_question"("chapterId", "difficulty");

-- CreateIndex
CREATE UNIQUE INDEX "training_attempt_question_attemptId_position_key" ON "training_attempt_question"("attemptId", "position");

-- CreateIndex
CREATE UNIQUE INDEX "training_attempt_question_attemptId_questionId_key" ON "training_attempt_question"("attemptId", "questionId");

-- CreateIndex
CREATE INDEX "training_answer_answeredAt_idx" ON "training_answer"("answeredAt");

-- CreateIndex
CREATE UNIQUE INDEX "training_answer_attemptQuestionId_number_key" ON "training_answer"("attemptQuestionId", "number");

-- CreateIndex
CREATE INDEX "training_help_attemptQuestionId_shownAt_idx" ON "training_help"("attemptQuestionId", "shownAt");

-- CreateIndex
CREATE UNIQUE INDEX "revision_preference_userId_programId_key" ON "revision_preference"("userId", "programId");

-- CreateIndex
CREATE INDEX "revision_plan_userId_programId_status_idx" ON "revision_plan"("userId", "programId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "revision_plan_userId_programId_version_key" ON "revision_plan"("userId", "programId", "version");

-- CreateIndex
CREATE UNIQUE INDEX "revision_plan_id_programId_key" ON "revision_plan"("id", "programId");

-- CreateIndex
CREATE INDEX "revision_plan_session_planId_scheduledOn_idx" ON "revision_plan_session"("planId", "scheduledOn");

-- CreateIndex
CREATE UNIQUE INDEX "revision_plan_session_planId_position_key" ON "revision_plan_session"("planId", "position");

-- CreateIndex
CREATE UNIQUE INDEX "revision_plan_session_id_programId_key" ON "revision_plan_session"("id", "programId");

-- CreateIndex
CREATE INDEX "ai_policy_change_task_changedAt_idx" ON "ai_policy_change"("task", "changedAt");

-- CreateIndex
CREATE UNIQUE INDEX "ai_run_idempotencyKey_key" ON "ai_run"("idempotencyKey");

-- CreateIndex
CREATE INDEX "ai_run_userId_task_startedAt_idx" ON "ai_run"("userId", "task", "startedAt");

-- CreateIndex
CREATE INDEX "ai_run_task_startedAt_idx" ON "ai_run"("task", "startedAt");

-- AddForeignKey
ALTER TABLE "question_hint" ADD CONSTRAINT "question_hint_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "question"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "training_attempt" ADD CONSTRAINT "training_attempt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "training_attempt" ADD CONSTRAINT "training_attempt_programId_fkey" FOREIGN KEY ("programId") REFERENCES "program"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "training_attempt" ADD CONSTRAINT "training_attempt_exerciseId_programId_fkey" FOREIGN KEY ("exerciseId", "programId") REFERENCES "exercise"("id", "programId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "training_attempt" ADD CONSTRAINT "training_attempt_planSessionId_programId_fkey" FOREIGN KEY ("planSessionId", "programId") REFERENCES "revision_plan_session"("id", "programId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "training_attempt_question" ADD CONSTRAINT "training_attempt_question_attemptId_programId_fkey" FOREIGN KEY ("attemptId", "programId") REFERENCES "training_attempt"("id", "programId") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "training_attempt_question" ADD CONSTRAINT "training_attempt_question_questionId_programId_fkey" FOREIGN KEY ("questionId", "programId") REFERENCES "question"("id", "programId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "training_answer" ADD CONSTRAINT "training_answer_attemptQuestionId_fkey" FOREIGN KEY ("attemptQuestionId") REFERENCES "training_attempt_question"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "training_help" ADD CONSTRAINT "training_help_attemptQuestionId_fkey" FOREIGN KEY ("attemptQuestionId") REFERENCES "training_attempt_question"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "revision_preference" ADD CONSTRAINT "revision_preference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "revision_preference" ADD CONSTRAINT "revision_preference_programId_fkey" FOREIGN KEY ("programId") REFERENCES "program"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "revision_plan" ADD CONSTRAINT "revision_plan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "revision_plan" ADD CONSTRAINT "revision_plan_programId_fkey" FOREIGN KEY ("programId") REFERENCES "program"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "revision_plan_session" ADD CONSTRAINT "revision_plan_session_planId_programId_fkey" FOREIGN KEY ("planId", "programId") REFERENCES "revision_plan"("id", "programId") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "revision_plan_session" ADD CONSTRAINT "revision_plan_session_chapterId_programId_fkey" FOREIGN KEY ("chapterId", "programId") REFERENCES "question_chapter"("id", "programId") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "ai_policy_change" ADD CONSTRAINT "ai_policy_change_task_fkey" FOREIGN KEY ("task") REFERENCES "ai_policy"("task") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ai_policy_change" ADD CONSTRAINT "ai_policy_change_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ai_run" ADD CONSTRAINT "ai_run_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ai_run" ADD CONSTRAINT "ai_run_task_fkey" FOREIGN KEY ("task") REFERENCES "ai_policy"("task") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ai_run" ADD CONSTRAINT "ai_run_planId_fkey" FOREIGN KEY ("planId") REFERENCES "revision_plan"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Guard the core state transitions and counters that Prisma cannot express.
ALTER TABLE "training_attempt" ADD CONSTRAINT "training_attempt_source_exercise_check"
  CHECK (("source" = 'PREPARED' AND "exerciseId" IS NOT NULL) OR ("source" = 'PERSONALIZED' AND "exerciseId" IS NULL));
ALTER TABLE "training_answer" ADD CONSTRAINT "training_answer_number_check" CHECK ("number" > 0);
ALTER TABLE "revision_plan" ADD CONSTRAINT "revision_plan_version_check" CHECK ("version" > 0);
ALTER TABLE "revision_preference" ADD CONSTRAINT "revision_preference_sessions_check"
  CHECK (("sessionsPerWeek" IS NULL OR "sessionsPerWeek" > 0) AND ("sessionMinutes" IS NULL OR "sessionMinutes" > 0));
ALTER TABLE "revision_plan_session" ADD CONSTRAINT "revision_plan_session_duration_check"
  CHECK ("durationMinutes" IS NULL OR "durationMinutes" > 0);
ALTER TABLE "ai_policy" ADD CONSTRAINT "ai_policy_limits_check"
  CHECK (("maxCallsPerUserDay" IS NULL OR "maxCallsPerUserDay" >= 0)
    AND ("maxCallsPerUserMonth" IS NULL OR "maxCallsPerUserMonth" >= 0)
    AND ("maxMonthlyCostMicros" IS NULL OR "maxMonthlyCostMicros" >= 0));
CREATE UNIQUE INDEX "revision_plan_one_active_per_user_program"
  ON "revision_plan"("userId", "programId") WHERE "status" = 'ACTIVE';

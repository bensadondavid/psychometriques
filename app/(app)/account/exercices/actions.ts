"use server";

// Entrées des formulaires d'exercices. Les services revérifient droits et propriété ;
// seules les erreurs inattendues sont envoyées à Sentry, sans réponses de l'élève.
import * as Sentry from "@sentry/nextjs";
import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/get-current-session";
import { startPreparedExercise } from "@/lib/training/catalog";
import {
  recommendNextExercise,
  startChapterExercise,
  startCompetencyExercise,
} from "@/lib/training/personalized";
import {
  finishExercise,
  showExerciseHint,
  submitExerciseAnswer,
} from "@/lib/training/attempt";

async function currentUserId() {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  return session.user.id;
}

function report(error: unknown) {
  Sentry.captureException(error);
  return "/account/exercices?erreur=serveur";
}

export async function startExerciseAction(form: FormData) {
  const userId = await currentUserId();
  const kind = form.get("kind")?.toString();
  const id = form.get("id")?.toString() ?? "";
  const key = form.get("key")?.toString() ?? "";
  const mode = form.get("mode") === "EXAM" ? "EXAM" : "LEARNING";
  let destination = "/account/exercices?erreur=indisponible";
  try {
    const proposed =
      kind === "prepared" && form.get("recommended") === "1"
        ? await recommendNextExercise(
            userId,
            String(form.get("programSlug") ?? ""),
          )
        : null;
    const reason =
      proposed?.kind === "prepared" && proposed.seriesId === id
        ? proposed.reason
        : undefined;
    const attemptId =
      kind === "prepared"
        ? await startPreparedExercise(userId, id, key, mode, reason)
        : kind === "chapter"
          ? await startChapterExercise(userId, id, key, mode)
          : kind === "competency"
            ? await startCompetencyExercise(userId, id, key, mode)
            : null;
    if (attemptId) destination = `/account/exercices/${attemptId}`;
  } catch (error) {
    destination = report(error);
  }
  redirect(destination);
}

export async function answerExerciseAction(form: FormData) {
  const userId = await currentUserId();
  const attemptId = form.get("attemptId")?.toString() ?? "";
  const questionId = form.get("questionId")?.toString() ?? "";
  const optionId = form.get("optionId")?.toString() ?? "";
  const position = Number(form.get("position"));
  const number = Number(form.get("number"));
  const duration = Number(form.get("durationSeconds"));
  let destination = `/account/exercices/${attemptId}?position=${position}`;
  try {
    const okay = await submitExerciseAnswer(
      userId,
      attemptId,
      questionId,
      optionId,
      number,
      Number.isInteger(duration) ? duration : null,
    );
    if (!okay) destination += "&erreur=reponse";
  } catch (error) {
    report(error);
    destination += "&erreur=serveur";
  }
  redirect(destination);
}

export async function showExerciseHintAction(form: FormData) {
  const userId = await currentUserId();
  const attemptId = form.get("attemptId")?.toString() ?? "";
  const questionId = form.get("questionId")?.toString() ?? "";
  const hintId = form.get("hintId")?.toString() ?? "";
  const position = Number(form.get("position"));
  let destination = `/account/exercices/${attemptId}?position=${position}`;
  try {
    if (!(await showExerciseHint(userId, attemptId, questionId, hintId)))
      destination += "&erreur=indice";
  } catch (error) {
    report(error);
    destination += "&erreur=serveur";
  }
  redirect(destination);
}

export async function finishExerciseAction(form: FormData) {
  const userId = await currentUserId();
  const attemptId = form.get("attemptId")?.toString() ?? "";
  let destination = `/account/exercices/${attemptId}`;
  try {
    if (!(await finishExercise(userId, attemptId)))
      destination += "?erreur=incomplet";
  } catch (error) {
    report(error);
    destination += "?erreur=serveur";
  }
  redirect(destination);
}

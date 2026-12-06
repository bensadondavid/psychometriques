// L'essai dure exactement 72 heures après son activation confirmée en base.
// Les accès comparent les dates à chaque lecture : aucun cron n'est nécessaire.
export const PROGRAM_TRIAL_DURATION_MS = 3 * 24 * 60 * 60 * 1000;

export function trialEndsAt(startedAt: Date) {
  return new Date(startedAt.getTime() + PROGRAM_TRIAL_DURATION_MS);
}

export function isActiveTrial(
  trial: { startedAt: Date; endsAt: Date; revokedAt: Date | null } | null,
  now: Date,
) {
  return trial !== null && trial.revokedAt === null &&
    trial.startedAt <= now && trial.endsAt > now;
}

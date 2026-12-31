// A fixed demonstration. It never reads or writes an actual student's results.
export const tuesdayExamples = [
  { initial: 40, final: 50, unit: "places" },
  { initial: 60, final: 90, unit: "inscrits" },
] as const;

export const wednesdayPlan = [
  { minutes: 10, activity: "Rappel ciblé" },
  { minutes: 50, activity: "Probabilités" },
] as const;

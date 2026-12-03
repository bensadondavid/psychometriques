// Copie minimale de la question montrée à l'élève. La correction reste côté serveur
// jusqu'à la validation de la réponse (ou la fin d'un test ultérieur).
export type TrainingSnapshot = {
  statement: string;
  explanation: string;
  language: string;
  chapter: string;
  passage: { title: string; text: string; language: string } | null;
  figure: { svg: string; alt: string } | null;
  options: { id: string; text: string; isCorrect: boolean }[];
  competencyIds: string[];
  hints: { id: string; content: string }[];
};

/** Refuse un instantané incomplet plutôt que de révéler une correction incohérente. */
export function parseTrainingSnapshot(value: unknown): TrainingSnapshot | null {
  if (!value || typeof value !== "object") return null;
  const item = value as Partial<TrainingSnapshot>;
  if (
    typeof item.statement !== "string" ||
    typeof item.explanation !== "string" ||
    typeof item.language !== "string" ||
    typeof item.chapter !== "string" ||
    !Array.isArray(item.options) ||
    item.options.length !== 4 ||
    item.options.some(
      (option) =>
        !option ||
        typeof option.id !== "string" ||
        typeof option.text !== "string" ||
        typeof option.isCorrect !== "boolean",
    ) ||
    item.options.filter((option) => option.isCorrect).length !== 1 ||
    !Array.isArray(item.competencyIds) ||
    !item.competencyIds.every((id) => typeof id === "string") ||
    !Array.isArray(item.hints) ||
    !item.hints.every(
      (hint) =>
        hint && typeof hint.id === "string" && typeof hint.content === "string",
    )
  )
    return null;
  if (
    item.passage !== null &&
    item.passage !== undefined &&
    (typeof item.passage.title !== "string" ||
      typeof item.passage.text !== "string" ||
      typeof item.passage.language !== "string")
  )
    return null;
  if (
    item.figure !== null &&
    item.figure !== undefined &&
    (typeof item.figure.svg !== "string" || typeof item.figure.alt !== "string")
  )
    return null;
  return item as TrainingSnapshot;
}

/** Projection sûre avant réponse : ni solution, ni explication, ni piège éditorial. */
export function publicTrainingQuestion(snapshot: TrainingSnapshot) {
  return {
    statement: snapshot.statement,
    language: snapshot.language,
    chapter: snapshot.chapter,
    passage: snapshot.passage,
    figure: snapshot.figure,
    options: snapshot.options.map(({ id, text }) => ({ id, text })),
  };
}

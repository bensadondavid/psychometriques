"use client";

// Le chronomètre vit dans le navigateur et n'envoie sa durée qu'à la validation.
// La réponse et sa justesse sont déterminées uniquement par le serveur.
import { useEffect, useRef } from "react";
import { answerExerciseAction } from "@/app/(app)/account/exercices/actions";

type Props = {
  attemptId: string;
  questionId: string;
  position: number;
  number: number;
  language: string;
  options: { id: string; text: string }[];
};

export function AnswerForm({
  attemptId,
  questionId,
  position,
  number,
  language,
  options,
}: Props) {
  const hebrew = language.startsWith("he");
  const startedAt = useRef<number | null>(null);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  return (
    <form
      action={answerExerciseAction}
      onSubmit={(event) => {
        const field = event.currentTarget.elements.namedItem(
          "durationSeconds",
        ) as HTMLInputElement;
        field.value = String(
          Math.min(
            900,
            Math.max(
              1,
              Math.round(
                (Date.now() - (startedAt.current ?? Date.now())) / 1000,
              ),
            ),
          ),
        );
      }}
      className="mt-6 space-y-3"
    >
      <input type="hidden" name="attemptId" value={attemptId} />
      <input type="hidden" name="questionId" value={questionId} />
      <input type="hidden" name="position" value={position} />
      <input type="hidden" name="number" value={number} />
      <input type="hidden" name="durationSeconds" defaultValue="" />
      {options.map((option) => (
        <label
          key={option.id}
          className="flex gap-3 border border-border bg-card p-4 text-sm"
        >
          <input type="radio" name="optionId" value={option.id} required />
          <span
            lang={language}
            dir={hebrew ? "rtl" : undefined}
            className={hebrew ? "min-w-0 flex-1 text-right" : undefined}
          >
            {option.text}
          </span>
        </label>
      ))}
      <button className="bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
        {number === 1 ? "Valider la réponse" : "Réessayer"}
      </button>
    </form>
  );
}

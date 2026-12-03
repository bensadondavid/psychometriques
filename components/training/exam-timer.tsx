"use client";

// Affichage local du temps restant ; le serveur garde l'heure limite faisant foi.
import { useEffect, useState } from "react";

export function ExamTimer({ deadline }: { deadline: string }) {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    const update = () =>
      setSeconds(
        Math.max(
          0,
          Math.ceil((new Date(deadline).getTime() - Date.now()) / 1000),
        ),
      );
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [deadline]);
  return (
    <p role="timer" className="mt-3 text-sm font-semibold">
      Temps restant :{" "}
      {seconds === null
        ? "…"
        : `${Math.floor(seconds / 60)} min ${String(seconds % 60).padStart(2, "0")} s`}
    </p>
  );
}

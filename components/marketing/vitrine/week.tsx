import { useRef, useState, useLayoutEffect } from "react";
import { examNames, type ExamIndex } from "./shared";
import { days, duration, exams, schedule, sessionLengths } from "./schedule";

function Choices<T extends number>({
  label,
  items,
  active,
  select,
}: {
  label: string;
  items: readonly string[];
  active: T;
  select: (index: T) => void;
}) {
  return (
    <fieldset className="pick">
      <legend>{label}</legend>
      <div>
        {items.map((item, i) => (
          <button
            type="button"
            key={item}
            aria-pressed={active === i}
            onClick={() => select(i as T)}
          >
            {item}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Week({
  exam,
  setExam,
  fast,
  setFast,
}: {
  exam: ExamIndex;
  setExam: (exam: ExamIndex) => void;
  fast: boolean;
  setFast: (fast: boolean) => void;
}) {
  const [lengthIndex, setLengthIndex] = useState(1);
  const [selected, setSelected] = useState([0, 1, 2, 3, 4]);
  const [showWeek, setShowWeek] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const switched = useRef(false);
  const minutes = sessionLengths[lengthIndex];
  const total = duration(minutes * selected.length);
  const count =
    selected.length +
    " séance" +
    (selected.length === 1 ? "" : "s") +
    " de " +
    duration(minutes);

  function toggle(i: number) {
    setSelected((current) =>
      current.includes(i)
        ? current.filter((d) => d !== i)
        : [...current, i].sort((a, b) => a - b),
    );
  }

  useLayoutEffect(() => {
    const box = panel.current;
    if (!switched.current || !box) return;
    box
      .querySelector<HTMLElement>(showWeek ? "h3" : "button[aria-pressed=true]")
      ?.focus({ preventScroll: true });
    // A small screen may only show the bottom of the form when the user submits it.
    if (box.getBoundingClientRect().top < 80)
      box.scrollIntoView({ block: "start", behavior: "instant" });
  }, [showWeek]);
  function switchView(next: boolean) {
    switched.current = true;
    setShowWeek(next);
  }

  return (
    <div
      ref={panel}
      id="semaine"
      className={"paper preferences" + (showWeek ? " showingWeek" : "")}
      role="group"
      aria-label={
        showWeek ? "Votre semaine type" : "Simulation de votre semaine"
      }
    >
      <div className="bookmark" aria-hidden="true" />
      {showWeek ? (
        <>
          <p className="over">Simulation pour {examNames[exam]}</p>
          <h3 tabIndex={-1}>Votre semaine type</h3>
          <div className="weekTotals">
            <span>{count}</span>
            <b>{total} au total</b>
          </div>
          <ol className="weekList">
            {schedule(exams[exam], fast, minutes, selected).map(
              ({ day, title, adjustment }) => (
                <li key={day} className={adjustment ? "adjusted" : ""}>
                  <strong>{days[day]}</strong>
                  <div>
                    {adjustment && (
                      <span className="weekLabel">Séance ajustée</span>
                    )}
                    <span className="weekTask">{title}</span>
                    {adjustment && (
                      <p className="whyAdjusted">
                        Sur deux exercices, {adjustment.reason}. Vous consacrez{" "}
                        {adjustment.minutes} minutes à cette difficulté à la
                        place de la révision générale.
                      </p>
                    )}
                  </div>
                </li>
              ),
            )}
          </ol>
          <button
            type="button"
            className="linebtn"
            onClick={() => switchView(false)}
          >
            Modifier mes choix
          </button>
        </>
      ) : (
        <>
          <Choices
            label="Quel examen préparez-vous ?"
            items={examNames}
            active={exam}
            select={setExam}
          />
          <Choices
            label="Votre priorité du moment"
            items={["Comprendre mes erreurs", "Gagner en rapidité"]}
            active={fast ? 1 : 0}
            select={(i) => setFast(i === 1)}
          />
          <Choices
            label="Temps par séance"
            items={sessionLengths.map(duration)}
            active={lengthIndex}
            select={setLengthIndex}
          />
          <fieldset className="pick">
            <legend>Vos jours de révision</legend>
            <div className="days">
              {days.map((day, i) => (
                <button
                  key={day}
                  type="button"
                  disabled={selected.length === 1 && selected[0] === i}
                  aria-label={day}
                  aria-pressed={selected.includes(i)}
                  onClick={() => toggle(i)}
                >
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="total" role="status">
            <span>{count}</span>
            <strong>{total} par semaine</strong>
          </div>
          <button
            className="solid"
            type="button"
            onClick={() => switchView(true)}
          >
            Voir ma semaine type
          </button>
        </>
      )}
    </div>
  );
}

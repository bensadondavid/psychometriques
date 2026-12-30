import { useState } from "react";
import { hints, explanations } from "./hints";
import sets from "./practice.json";

const price = sets.psy.find((q) => q.source === "Q-PCT-040")!;

function reveal(id: string) {
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "nearest" });
  });
}

function GuidedHelp({ picked }: { picked: number }) {
  const [used, setUsed] = useState<number[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const options = hints.map((hint, i) =>
    i === 1
      ? [explanations[picked][3], hint[1], explanations[picked][4]]
      : hint,
  );
  const remaining = 3 - used.length;
  return (
    <section id="access">
      <button
        className="solid"
        id="help"
        aria-expanded={open}
        onClick={() => {
          setOpen(!open);
          if (!open) reveal("tutor");
        }}
      >
        {open ? "Fermer le professeur" : "Demander au professeur IA"}
      </button>
      {open && (
        <div id="tutor" tabIndex={-1}>
          <h3>Quel point souhaitez-vous éclaircir ?</h3>
          <p>
            Dans cette démonstration, les réponses sont préparées à l’avance.
          </p>
          <div id="questions">
            {options.map(([label], i) => (
              <button
                data-i={i}
                key={label}
                disabled={remaining === 0 && !used.includes(i)}
                aria-pressed={active === i}
                onClick={() => {
                  if (!used.includes(i)) setUsed([...used, i]);
                  setActive(i);
                  reveal("response");
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="fine">
            {remaining} demande{remaining === 1 ? "" : "s"} disponible
            {remaining === 1 ? "" : "s"} · Relecture libre
          </p>
          {active !== null && (
            <article id="response" tabIndex={-1}>
              <h3>{options[active][1]}</h3>
              {options[active].slice(2).map((text) => (
                <p key={text}>{text}</p>
              ))}
              <button
                className="linebtn"
                onClick={() => {
                  setOpen(false);
                  reveal("worked");
                }}
              >
                Revenir au corrigé
              </button>
            </article>
          )}
        </div>
      )}
    </section>
  );
}

function Solution({ picked }: { picked: number }) {
  const [aid, setAid] = useState<"visual" | "alternate" | null>(null);
  const [seen, setSeen] = useState(false);
  const [review, setReview] = useState(false);
  const [parts, setParts] = useState<number | null>(null);
  const [title, first, second] = explanations[picked];
  const toggle = (name: "visual" | "alternate") => {
    setAid(name === aid ? null : name);
    setSeen(true);
    if (name !== aid) reveal("explanation");
  };
  return (
    <div id="worked" tabIndex={-1}>
      <p className="over">
        {picked === price.correct ? "Bonne réponse" : "Réponse incorrecte"} ·
        Réponse attendue D
      </p>
      <h3>Retrouver le prix avant la remise</h3>
      <p>{price.explanation}</p>
      <div className="equation">54 ÷ 0,90 = 60 €</div>
      <h3>{title}</h3>
      <p>
        {first} {second}
      </p>
      <div className="aids">
        <button
          id="visual"
          aria-expanded={aid === "visual"}
          onClick={() => toggle("visual")}
        >
          Une explication plus simple
        </button>
        <button
          id="alternate"
          aria-expanded={aid === "alternate"}
          onClick={() => toggle("alternate")}
        >
          Une autre méthode
        </button>
      </div>
      {aid && (
        <article tabIndex={-1} id="explanation">
          {aid === "visual" ? (
            <>
              <h3>Dix parts égales</h3>
              <div className="ten" aria-hidden="true">
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i}>6</span>
                ))}
              </div>
              <p>
                Les neuf parts payées représentent 54 €. La dixième correspond à
                la remise.
              </p>
              <p>{price.simple}</p>
            </>
          ) : (
            <>
              <h3>Vérifier les propositions</h3>
              <p>
                Une remise de 10 % réduit forcément le prix. Écartez 48,60 €,
                puis testez 60 €. Sa remise vaut 6 €. Il reste exactement 54 €.
              </p>
              <p>
                La vérification suffit ici, sans division par un nombre décimal.
              </p>
            </>
          )}
        </article>
      )}
      <button
        className="linebtn"
        id="self"
        aria-expanded={review}
        onClick={() => {
          setReview(!review);
          if (!review) reveal("review");
        }}
      >
        Vérifier ma compréhension
      </button>
      {review && (
        <article id="review" tabIndex={-1}>
          <p>
            Par combien faut-il diviser 54 € pour retrouver le montant de la
            remise ?
          </p>
          <div className="aids">
            {[9, 10].map((n) => (
              <button
                data-calc={n}
                key={n}
                aria-pressed={parts === n}
                onClick={() => setParts(n)}
              >
                54 ÷ {n}
              </button>
            ))}
          </div>
          {parts && (
            <p role="status">
              {parts === 9
                ? "Exact. Les neuf parts payées valent 54 €. Une part vaut 6 €, le montant de la remise."
                : "54 ÷ 10 donne 5,40 €, soit 10 % du prix réduit. Les 54 € correspondent à neuf parts du prix de départ."}
            </p>
          )}
        </article>
      )}
      {seen && <GuidedHelp picked={picked} />}
    </div>
  );
}

export default function GuidedExample() {
  const [picked, setPicked] = useState<number | null>(1);
  const [example, setExample] = useState(true);
  const [choice, setChoice] = useState<number | null>(null);
  return (
    <div className="worked-example">
      <div className="worked-title">
        <p className="over">Raisonnement quantitatif</p>
        {picked !== null && (
          <button
            id="again"
            onClick={() => {
              setPicked(null);
              setChoice(null);
              setExample(false);
              reveal("price-options");
            }}
          >
            Essayer une autre réponse
          </button>
        )}
      </div>
      <h3>{price.stem}</h3>
      {picked === null ? (
        <form
          id="price-options"
          tabIndex={-1}
          onSubmit={(e) => {
            e.preventDefault();
            if (choice !== null) {
              setPicked(choice);
              reveal("worked");
            }
          }}
        >
          <fieldset>
            <legend>Choisissez une réponse.</legend>
            <div className="aids">
              {price.choices.map((amount, n) => (
                <label key={amount}>
                  <input
                    type="radio"
                    name="price"
                    checked={n === choice}
                    onChange={() => setChoice(n)}
                  />
                  <span>
                    {"ABCD"[n]} · {amount}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <button type="submit" disabled={choice === null} className="solid">
            Valider ma réponse
          </button>
        </form>
      ) : (
        <>
          <p>
            {example ? "Exemple de réponse" : "Votre réponse"} ·{" "}
            <strong>
              {"ABCD"[picked]} · {price.choices[picked]}
            </strong>
          </p>
          <Solution picked={picked} />
        </>
      )}
    </div>
  );
}

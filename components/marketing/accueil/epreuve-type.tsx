const etapes = [
  {
    numero: "Étape 1",
    titre: "Identifier l’angle au centre",
    texte:
      "L’arc AB mesure 180°. L’arc AC en représente le tiers : l’angle AOC mesure donc 60°.",
  },
  {
    numero: "Étape 2",
    titre: "Lire le triangle rectangle",
    texte:
      "Le rayon du demi-cercle vaut 4 cm. OCD est rectangle en D et OC en est l’hypoténuse.",
  },
  {
    numero: "Étape 3",
    titre: "Appliquer la relation directe",
    texte:
      "Dans OCD, sin(60°) = CD ÷ OC. On obtient CD = 4 × √3 ÷ 2, soit 2√3 cm.",
  },
] as const;

export function WorkedExample() {
  return (
    <section id="question" className="example">
      <div className="wrap block-space split">
        <div>
          <p className="eyebrow">Exemple illustratif · Géométrie</p>
          <h2>Du schéma au calcul</h2>
          <p>
            Dans un demi-cercle de diamètre AB = 8 cm et de centre O, l’arc AC
            vaut un tiers de l’arc AB. D est le projeté orthogonal de C sur AB.
          </p>
          <p className="mt-4 font-semibold">Quelle est la longueur de CD ?</p>
          <svg
            className="mt-6 block h-auto w-full max-w-sm text-[#45121d]"
            viewBox="0 0 400 210"
            role="img"
            aria-labelledby="geometry-title geometry-description"
          >
            <title id="geometry-title">Demi-cercle de diamètre AB</title>
            <desc id="geometry-description">
              Le point C est placé sur le demi-cercle et sa projection D se
              trouve sur le diamètre AB.
            </desc>
            <line
              x1="40"
              x2="360"
              y1="180"
              y2="180"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M 40 180 A 160 160 0 0 1 360 180"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <line
              x1="200"
              x2="120"
              y1="180"
              y2="41.4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1="120"
              x2="120"
              y1="41.4"
              y2="180"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M 120 168 L 132 168 L 132 180"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M 175 180 A 25 25 0 0 0 187 158"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
            />
            <circle cx="200" cy="180" r="2.5" fill="currentColor" />
            <circle cx="120" cy="41.4" r="3" fill="currentColor" />
            <circle cx="120" cy="180" r="2.5" fill="currentColor" />
            <g
              fill="currentColor"
              fontFamily="Plus Jakarta Sans"
              fontSize="12"
              fontWeight="600"
            >
              <text x="24" y="184">
                A
              </text>
              <text x="368" y="184">
                B
              </text>
              <text x="114" y="30">
                C
              </text>
              <text x="115" y="200">
                D
              </text>
              <text x="196" y="200">
                O
              </text>
              <text x="165" y="160" fontSize="9">
                60°
              </text>
            </g>
          </svg>
        </div>
        <div className="solution">
          <p className="eyebrow">Le corrigé</p>
          {etapes.map((step) => (
            <div key={step.numero}>
              <h3>{step.titre}</h3>
              <p>{step.texte}</p>
            </div>
          ))}
          <p className="font-serif text-3xl border-t border-current/30 pt-5">
            CD = 2√3 cm
          </p>
        </div>
      </div>
    </section>
  );
}

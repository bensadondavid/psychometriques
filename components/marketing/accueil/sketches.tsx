export function Geometry() {
  return (
    <svg
      viewBox="0 0 460 261"
      className="geometry"
      role="img"
      aria-labelledby="diagramTitle diagramDesc"
    >
      <title id="diagramTitle">Demi-cercle de diamètre AB</title>
      <desc id="diagramDesc">
        O est le milieu de AB. C est situé sur le demi-cercle au-dessus de D,
        entre A et O. CD est perpendiculaire à AB.
      </desc>
      <g fill="none" stroke="currentColor" strokeWidth="1.65">
        <path d="M36 218 A194 194 0 0 1 424 218 H36Z" />
        <path
          stroke="var(--accent)"
          strokeWidth="3"
          d="M36 218 A194 194 0 0 1 133 49.991"
        />
        <path
          d="M133 49.991L230 218"
          strokeDasharray="5 5"
          strokeWidth="1.25"
        />
        <path d="M133 49.991V218" strokeWidth="2.3" />
        <path d="M133 204h14v14" strokeWidth="1.25" />
      </g>
      <g fill="currentColor">
        <circle cx="36" cy="218" r="3" />
        <circle cx="424" cy="218" r="3" />
        <circle cx="230" cy="218" r="3" />
        <circle cx="133" cy="218" r="3" />
        <circle cx="133" cy="49.991" r="3" />
      </g>
      <g textAnchor="middle">
        <text x="31" y="246">
          A
        </text>
        <text x="428" y="246">
          B
        </text>
        <text x="132" y="246">
          D
        </text>
        <text x="230" y="246">
          O
        </text>
        <text x="122" y="35">
          C
        </text>
        <text x="113" y="159" className="hint blank">
          ?
        </text>
      </g>
      <g className="annotation">
        <path
          d="M190 218 A40 40 0 0 1 210 183.36"
          fill="none"
          stroke="var(--accent)"
        />
        <text x="160" y="193" className="hint">
          60°
        </text>
        <text x="193" y="123" className="hint">
          4 cm
        </text>
      </g>
    </svg>
  );
}
export function Cover() {
  return (
    <svg
      viewBox="0 0 180 118"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    >
      <path d="M12 94a78 78 0 0 1 156 0H12L51 26.45L168 94M51 26.45V94M51 85H60V94" />
      <path
        stroke="var(--etch)"
        d="M51 26.45L90 94M12 94A78 78 0 0 1 51 26.45"
        strokeWidth="2"
      />
      <circle cx="90" cy="94" r="2" fill="currentColor" />
    </svg>
  );
}
export function PhaseDrawing({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 280 186">
      <use href={"#phase-" + index} />
    </svg>
  );
}
export function CheckDrawing({ subject }: { subject: number }) {
  switch (subject) {
    case 0:
      return (
        <svg
          viewBox="0 0 320 191"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M22 160A138 138 0 0 1 298 160Z" />
          <path
            d="M22 160A138 138 0 0 1 62.42 62.42L160 160Z"
            fill="#f3dfbc"
            stroke="var(--etch)"
          />
          <path
            d="M62.42 62.42L160 160L257.58 62.42M160 22V160"
            strokeDasharray="4 4"
          />
          <path
            d="M22 160A138 138 0 0 1 62.42 62.42"
            stroke="var(--etch)"
            strokeWidth="4"
          />
          <path d="M123 160A37 37 0 0 1 133.84 133.84" />
          <circle cx="160" cy="160" r="3" fill="currentColor" />
          <text x="98" y="145">
            ?
          </text>
          <text x="154" y="183" style={{ fontSize: 18 }}>
            O
          </text>
        </svg>
      );
    case 1:
      return (
        <span>
          Certains… <i>Tous ?</i>
        </span>
      );
    case 2:
      return (
        <span lang="en">
          Despite <i>the rain…</i>
        </span>
      );
    case 3:
      return (
        <span dir="rtl" lang="he">
          התלמידות <i>של המורה</i>
        </span>
      );
  }
  return null;
}
export function LessonDrawing({
  subject,
  branch,
}: {
  subject: number;
  branch: number;
}) {
  if (branch === 2) return <PhaseDrawing index={2} />;
  switch (subject * 2 + branch) {
    case 0:
      return (
        <svg
          viewBox="0 0 160 114"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.6"
        >
          <path d="M10 93A70 70 0 01150 93ZM45 32.38L80 93L115 32.38" />
          <path
            d="M10 93A70 70 0 0145 32.38L80 93Z"
            fill="#f4dfbd"
            stroke="#ae793c"
          />
          <path d="M56 93A24 24 0 0168 72.22" stroke="#ae793c" />
          <text x="29" y="75">
            60°
          </text>
          <text x="98" y="75">
            60°
          </text>
          <text x="67" y="49">
            60°
          </text>
        </svg>
      );
    case 1:
      return (
        <svg
          viewBox="0 0 160 114"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.6"
        >
          <path d="M50 15V95H96.188Z" />
          <path d="M50 85h10v10M77 95A19 19 0 0186.688 78.546" />
          <path d="M50 15V95" strokeWidth="4" stroke="#b17f44" />
          <text x="32" y="17">
            C
          </text>
          <text x="31" y="104">
            D
          </text>
          <text x="103" y="104">
            O
          </text>
          <text x="56" y="81" style={{ fontSize: 15 }}>
            60°
          </text>
        </svg>
      );
    case 2:
      return (
        <span>
          Certains
          <br />
          <em>≠ tous</em>
        </span>
      );
    case 3:
      return (
        <span>
          Un fait
          <br />
          <em>ou une idée ?</em>
        </span>
      );
    case 4:
      return (
        <span lang="en">
          Despite
          <br />
          <em>because of</em>
        </span>
      );
    case 5:
      return (
        <span lang="en">
          Approval
          <br />
          <em>skepticism</em>
        </span>
      );
    case 6:
      return (
        <span lang="he" dir="rtl">
          התלמידות
          <br />
          <em>מתכוננות</em>
        </span>
      );
    case 7:
      return (
        <span lang="he" dir="rtl">
          מתכונן
          <br />
          <em>מתכוננות</em>
        </span>
      );
  }
  return null;
}

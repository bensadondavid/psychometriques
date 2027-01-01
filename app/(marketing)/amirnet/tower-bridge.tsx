function Tower({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path
        d="M-26 148h52v-6l-5-5V65l3-3v-5h-7V46L0 17l-17 29v11h-7v5l3 3v72l-5 5z"
        fill="var(--wine)"
      />
      <path d="M0 4v13m0-10 12 3-12 2m-17 34H17M-12 46 0 17l12 29M-6 46 0 17l6 29M-23 61h46m-44 5h42m-42 26h42m-42 4h42m-42 39h42m-47 8h52" />
      <path d="M-12 133v-17q0-9 12-16 12 7 12 16v17m-21 0v-16q0-8 9-13 9 5 9 13v16" />
      {[-19, 19].map((dx) => (
        <g key={dx} transform={`translate(${dx} 0)`}>
          <path d="M-3 57V43l3-14 3 14v14zm3-28v-6m-4 21h8m-4 3v7m-2 12v69m4-69v69" />
        </g>
      ))}
      {[-10, -5, 0, 5, 10].map((dx) => (
        <path
          key={dx}
          d={`M${dx - 1.5} 88V74l1.5-4 1.5 4v14zm0-33v-5l1.5-2 1.5 2v5z`}
        />
      ))}
    </g>
  );
}

export function TowerBridge() {
  return (
    <svg
      className="amLandscape"
      viewBox="0 0 500 175"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g opacity=".55" strokeWidth=".85">
        <path d="M12 132v-22h18v-9h10v9h25V95l10-10 9 10v15h17v-10h29m245 28v-16h13v-9h19V84h12v19h4v-6h14v15h12v-5h26v22M85 40q6-2 12 3 4-8 12-8m-49 21q6-2 10 2 4-7 10-7m180-20q8-2 14 4 6-8 16-7" />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M${25 + i * 11} 117v9m${360 + i * 3} -9v9`} />
        ))}
      </g>
      <path d="M4 132h492M9 137h482M158 59h184v8H158zM158 80h184M17 132Q99 110 131 60M17 128Q98 105 131 55M483 132Q401 110 369 60M483 128Q402 105 369 55" />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M${170 + 10 * i} 59l5 8 5-8m-10 11 5 10 5-10`} />
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const x = 36 + i * 10,
          y = 126 - i * 3.1 - i * i * 0.39;
        return <path key={x} d={`M${x} 132V${y}M${500 - x} 132V${y}`} />;
      })}
      <Tower x={150} />
      <Tower x={350} />
      <path
        d="M27 149h439M65 153h117m4 0h45m20 0h151m16 0h24m-329 5h54m134 0h69m-231 5h19m172-1h22m-135-4h42"
        opacity=".7"
      />
    </svg>
  );
}

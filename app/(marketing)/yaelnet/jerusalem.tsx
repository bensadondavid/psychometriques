function Dome({ x, y, radius: r }: { x: number; y: number; radius: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 24})`} strokeWidth={24 / r}>
      <path
        d="M-28 46V7h3V0h2Q-23-16 0-26Q23-16 23 0h2v7h3v39Z"
        fill="var(--wine)"
      />
      <path d="M-25 0h50m-51 4h52m-54 4h56M0-36v10M-15 0q1-17 15-26 14 9 15 26M-7 0q1-17 7-26 6 9 7 26" />
      <circle cy="-30" r="1.4" />
      {[-21, -14, -7, 0, 7, 14, 21].map((i) => (
        <path key={i} d={`M${i - 2} 24v-9q2-6 4 0v9z`} />
      ))}
    </g>
  );
}

function Cypress({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M0 0c-6-1-7-14-1-32Q0-36 1-32C7-14 6-1 0 0Z"
        fill="var(--wine)"
      />
      <path d="M0 7v-30m0 15 3-7m-3 3-2-6" />
    </g>
  );
}

export function Jerusalem() {
  return (
    <svg
      className="amLandscape"
      viewBox="0 0 510 180"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.12"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g opacity=".62">
        <path d="M10 137Q47 95 104 96T208 76Q260 55 326 76T414 93Q467 96 501 133M34 129Q59 111 99 111T216 84M300 78Q380 106 415 102T481 127" />
        <path d="M92 50q10-5 16 2 6-9 16-9m-50 19q6-4 11 0 3-6 11-6m303-21q8-3 14 2 6-8 14-7m1 25q5-4 10 0 4-6 10-5" />
        <circle cx="199" cy="57" r="27" />
      </g>
      <path
        d="M22 141v-14h22v-9h25v-10h22V91h26v16h55V90h52V77h27v13h98V79h24v18h42v-9h27v22h27v14h20v17Z"
        fill="var(--wine)"
      />
      <Dome x={105} y={98} radius={15} />
      <Dome x={303} y={73} radius={37} />
      <Dome x={388} y={99} radius={20} />
      <Dome x={218} y={97} radius={17} />
      <g transform="translate(156 0)">
        <path
          d="M-14 136V54l-4-5v-6h5V31h3Q-10 21 0 16q10 5 10 15h3v12h5v6l-4 5v82Z"
          fill="var(--wine)"
        />
        <path d="M0 7v9m-13 15h26m-26 3h26m-31 9h36m-36 5h36m-32 6h28m-24 0v44m19-44v44M-3 78V63q3-8 6 0v15zm-11 9h28" />
        {[-8, 0, 8].map((x) => (
          <path key={x} d={`M${x - 2} 43v-5q2-4 4 0v5`} />
        ))}
      </g>
      <Cypress x={61} y={134} />
      <Cypress x={73} y={125} />
      <Cypress x={194} y={119} />
      <Cypress x={354} y={113} />
      <Cypress x={441} y={125} />
      <Cypress x={453} y={131} />
      <path
        d="M50 150V132h40v-12h38V98h46v21h54v-10h46v8h46v-8h51v9h47v16h40v16Z"
        fill="var(--wine)"
      />
      <path d="M128 98v-4h8v4h9v-4h10v4h10v-4h9v4m-44 5h42m-42 5h42m58 6h41m53 0h44M89 125h38m49-1h45m150-1h45" />
      <path d="M9 151h492M23 145h463M40 157h144m21 0h259m-334 5h71m15 0h34m48 1h60m5-2h29m-209 7h80" />
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          d={`M${99 + 33 * i} 145v-9q0-6 7-9 7 3 7 9v9m-11 0v-9q4-10 8 0v9`}
        />
      ))}
      <g opacity=".7">
        {[39, 80, 122, 166, 207, 248, 287, 328, 371, 418, 463].map((x) => (
          <path key={x} d={`M${x} 139h8m-4-4h6m-3 0v4`} />
        ))}
      </g>
    </svg>
  );
}

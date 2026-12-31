import type { ReactNode } from "react";
const repeat = (n: number, fn: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => fn(i));
const ink = "#701d32",
  brass = "#a36d33";
function Instrument({ geo }: { geo: boolean }) {
  return (
    <svg
      viewBox="0 0 500 425"
      className="technicalPlate"
      fill="none"
      aria-hidden="true"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="alloy">
          <stop stopColor="#884f26" />
          <stop offset=".15" stopColor="#d0a869" />
          <stop offset=".36" stopColor="#ffebbd" />
          <stop offset=".54" stopColor="#c49353" />
          <stop offset=".79" stopColor="#f6dc9f" />
          <stop offset="1" stopColor="#8c5427" />
        </linearGradient>
        <linearGradient id="lacquer">
          <stop stopColor="#350c1a" />
          <stop offset=".2" stopColor="#701d32" />
          <stop offset=".4" stopColor="#a34f56" />
          <stop offset=".57" stopColor="#70192b" />
          <stop offset="1" stopColor="#3a101d" />
        </linearGradient>
        <pattern
          id="engrave"
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(30)"
        >
          <path stroke={ink} strokeWidth=".75" d="M0 0V5" />
        </pattern>
        <pattern id="mesh" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M26 0H0V26" stroke={brass} strokeWidth=".6" opacity=".5" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".35" stopColor="white" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id="gridmask">
          <ellipse cx="250" cy="218" rx="250" ry="207" fill="url(#fade)" />
        </mask>
      </defs>
      <rect width="500" height="425" fill="url(#mesh)" mask="url(#gridmask)" />
      <g stroke={brass} strokeWidth=".9" opacity=".74">
        <circle cx="249" cy="219" r="173" strokeDasharray="1 5" />
        <circle cx="249" cy="219" r="166" />
        <circle cx="249" cy="219" r="146" strokeWidth=".6" />
        <path
          d="M16 219H487M249 10V413M55 348L442 90M59 90L440 348"
          strokeWidth=".55"
        />
        {repeat(144, (i) => (
          <path
            key={i}
            d={"M249 54v" + (i % 6 === 0 ? 14 : i % 3 === 0 ? 9 : 4)}
            transform={"rotate(" + i * 2.5 + " 249 219)"}
            strokeWidth={i % 6 === 0 ? 1.3 : 0.8}
          />
        ))}
        {repeat(4, (i) => (
          <path
            key={i}
            d="M249 31l4 9-4 9-4-9Z"
            fill={brass}
            transform={"rotate(" + i * 90 + " 249 219)"}
          />
        ))}
      </g>
      {geo ? (
        <g>
          <g stroke={brass} strokeWidth="1">
            <ellipse cx="248" cy="312" rx="175" ry="56" />
            <ellipse cx="248" cy="312" rx="143" ry="45" strokeDasharray="3 4" />
            <path d="M90 258 249 48 406 258M48 312H451M249 36V382" />
          </g>
          <g stroke={ink} strokeWidth="1.6">
            <path d="M117 153 243 207 385 153 252 100Z" fill="#fff7e6" />
            <path d="M117 153V294L243 355V207Z" fill="#edd6ae" />
            <path d="M243 207V355L385 293V153Z" fill="#fffaf1" />
            <path d="M117 153V294L243 355V207Z" fill="url(#engrave)" />
            <path
              d="M117 294 252 241 385 293M252 100V241"
              strokeDasharray="4 6"
              opacity=".65"
            />
            <path
              d="M117 153 385 293 243 207Z"
              fill="#b3885c"
              fillOpacity=".22"
            />
            <path d="m117 153 126 202 142-202Z" strokeWidth="2.2" />
            <path d="M192 271q45-24 99 12" stroke={brass} strokeWidth="1.4" />
          </g>
          <g fill={ink}>
            {[
              [117, 153],
              [243, 355],
              [385, 153],
              [243, 207],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="5" />
            ))}
          </g>
          <g
            fill={ink}
            fontFamily="EB Garamond"
            fontStyle="italic"
            fontSize="27"
          >
            <text x="90" y="146">
              A
            </text>
            <text x="395" y="148">
              B
            </text>
            <text x="220" y="378">
              C
            </text>
            <text x="251" y="306">
              α
            </text>
          </g>
        </g>
      ) : (
        <>
          <g stroke={ink} strokeWidth="1.35">
            <path
              d="M111 321Q249 172 387 321"
              strokeDasharray="4 5"
              opacity=".64"
            />
            <ellipse
              cx="249"
              cy="321"
              rx="194"
              ry="57"
              stroke={brass}
              strokeWidth=".9"
            />
            <path
              d="M111 321H387M111 321 387 219M111 321 251 119"
              stroke={brass}
              strokeWidth=".85"
            />
            <path
              className="arcDraw"
              d="M70 342C120 398 424 390 443 321 452 279 282 230 111 280"
              strokeWidth="2.4"
            />
            <circle cx="111" cy="321" r="5" fill={ink} />
            <circle cx="387" cy="321" r="5" fill={ink} />
          </g>
          <g
            fill={brass}
            fontFamily="EB Garamond"
            fontStyle="italic"
            fontSize="25"
          >
            <text x="92" y="346">
              A
            </text>
            <text x="390" y="348">
              B
            </text>
            <text x="245" y="347">
              r
            </text>
          </g>
          <g stroke="#61381f" strokeWidth="1.05">
            <g transform="translate(249 76)">
              <path d="M-8-48H8V-8H-8Z" fill="url(#alloy)" />
              <rect
                x="-10"
                y="-53"
                width="20"
                height="29"
                rx="3"
                fill="url(#lacquer)"
              />
              <path
                d="M-10-51H10M-10-26H10M-8-21H8"
                stroke="#eac682"
                strokeWidth="2"
              />
              {[-1, 1].map((s) => (
                <g key={s} transform={"rotate(" + -s * 29.4 + ")"}>
                  <path
                    d="M-15 4H15L10 205 6 242H-6L-10 205Z"
                    fill="url(#alloy)"
                  />
                  <path d="M-10 29H10L6 172-6 172Z" fill="url(#lacquer)" />
                  <path d="M-5 33-3 165" stroke="#e9b67b" opacity=".6" />
                  <path d="M-11 182H11V213H-11Z" fill="url(#alloy)" />
                  <circle cy="197" r="7.5" fill="#f6d696" />
                  <circle cy="197" r="4.5" fill="#b77e3f" />
                  <path d="M-3 200 3 194M-11 210H11M-11 185H11" />
                  <path
                    d="M-5 215H5V259L0 281-5 259Z"
                    fill={s > 0 ? "url(#lacquer)" : "url(#alloy)"}
                  />
                  <path d="M-2 269 0 281 2 269" fill={ink} stroke={ink} />
                  <path
                    d="M-7 227H7M-7 232H7"
                    stroke="#d8a95f"
                    strokeWidth="3"
                  />
                </g>
              ))}
              <path d="M-89 127H89V133H-89Z" fill="url(#alloy)" />
              {repeat(40, (i) => (
                <path
                  key={i}
                  d={"M" + (i * 4 - 78) + " 128l-1 4"}
                  strokeWidth=".75"
                />
              ))}
              <rect
                x="-6"
                y="112"
                width="12"
                height="36"
                rx="4"
                fill="url(#alloy)"
              />
              {repeat(9, (i) => (
                <path
                  key={i}
                  d={"M-6 " + (118 + i * 3) + "h12"}
                  strokeWidth=".8"
                />
              ))}
              <circle r="24" fill="url(#alloy)" />
              <circle r="19" fill="#641b2b" />
              <circle r="15" fill="url(#alloy)" />
              <circle r="9" fill="none" />
              <path d="M-5 5 5-5" strokeWidth="3" />
            </g>
          </g>
        </>
      )}
    </svg>
  );
}
function Pen() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 290 70"
      className="quill"
      stroke="#4a2030"
      strokeWidth="1"
    >
      <defs>
        <linearGradient id="ruby" x2="0" y2="1">
          <stop stopColor="#31151c" />
          <stop offset=".35" stopColor="#984556" />
          <stop offset=".53" stopColor="#68122b" />
          <stop offset="1" stopColor="#27151d" />
        </linearGradient>
      </defs>
      <path d="M9 35 49 20 80 27V43L49 50Z" fill="#d3a369" />
      <path d="M9 35H43M39 30l13-6L70 35 52 46 39 40" fill="none" />
      <circle cx="43" cy="35" r="2.6" fill="#65172c" />
      <path
        d="M69 22Q85 27 110 18H254Q288 19 288 35T254 52H110Q85 43 69 48Z"
        fill="url(#ruby)"
      />
      <g fill="#d9ae78">
        <path d="M69 22H77V48H69ZM106 18H117V52H106ZM234 18H241V52H234ZM248 18H252V52H248Z" />
        <path d="M152 23 270 22Q281 23 281 29L153 28Q144 25 152 23" />
      </g>
    </svg>
  );
}
export { Instrument, Pen };

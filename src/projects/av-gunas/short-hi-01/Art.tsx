import { DEVANAGARI_FONT_FAMILY } from "../../av-legacy-short-hi/short-hi-01/scenes/constants";

export const ink = "#09132a",
  cream = "#fff4d9",
  gold = "#ffd47a",
  fire = "#ff7756",
  violet = "#cebaff";
export const list = (n: number) => Array.from({ length: n }, (_, i) => i);
export const ease = (t: number, a = 0, b = 1) => {
  const v = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return v * v * (3 - 2 * v);
};
export const at = (x: number, y: number, s = 1, r = 0) =>
  `translate(${x} ${y}) rotate(${r}) scale(${s})`;

export const Defs = () => (
  <defs>
    {Object.entries({
      night: [ink, "#15476a", "#66889a", "#152442"],
      jade: ["#091b31", "#156068", "#ffcb84", "#14394a"],
      ember: ["#2d1025", "#ac3430", "#ff9652", "#441732"],
      shadow: ["#170e27", "#472e61", "#95668b", "#281833"],
      dawn: ["#11203a", "#83425b", "#ffc171", "#235366"],
      shade: ["#080f2400", "#080f24ca", "#080f24", "#080f24"],
      paper: ["#fff6d4", "#edb974", "#fff5cd", "#cf9251"],
    }).map(([id, colors]) => (
      <linearGradient id={id} key={id} x2="0" y2="1">
        {colors.map((c, i) => (
          <stop key={i} offset={[0, 0.32, 0.57, 1][i]} stopColor={c} />
        ))}
      </linearGradient>
    ))}
    <radialGradient id="shine">
      <stop stopColor="#fff4bf" stopOpacity=".95" />
      <stop offset=".35" stopColor="#ffb951" stopOpacity=".44" />
      <stop offset="1" stopColor="#ffae57" stopOpacity="0" />
    </radialGradient>
    <pattern width="54" height="54" id="weave" patternUnits="userSpaceOnUse">
      <path
        d="M0 27L27 0L54 27L27 54Z"
        stroke={gold}
        strokeWidth="1.5"
        fill="none"
      />
      <circle cx="27" cy="27" r="3" fill={gold} />
    </pattern>
  </defs>
);

export const Title = ({
  top,
  big,
  p = 1,
  color = gold,
}: {
  top: string;
  big: string;
  p?: number;
  color?: string;
}) => (
  <g
    transform={at(510, 235 + 12 * (1 - p))}
    textAnchor="middle"
    fontFamily={DEVANAGARI_FONT_FAMILY}
    fontWeight="700"
    opacity={0.95 + 0.05 * p}
  >
    <path
      d="M-350 -15H-288M288 -15H350"
      stroke={color}
      strokeWidth="2"
      opacity=".7"
    />
    <text y="0" fontSize={top.length > 15 ? 49 : 57} fill={cream}>
      {top}
    </text>
    <text
      y="150"
      fontSize={big.length > 16 ? 94 : big.length > 10 ? 116 : 148}
      fill={color}
      style={{ textShadow: "0 5px 20px #100b20aa" }}
    >
      {big}
    </text>
  </g>
);

export const Lotus = ({ open = 1 }: { open?: number }) => (
  <g fill="url(#paper)" stroke="#a65929" strokeWidth="2.5">
    {[-1, 1].map((k) => (
      <path
        key={k}
        transform={`scale(${k} 1)`}
        d="M0 52Q34 95 120 59Q64 37 0 52Z"
        fill="#68beb1"
        stroke="#134c59"
      />
    ))}
    {[-3, 3, -2, 2, -1, 1, 0].map((k) => (
      <path
        key={k}
        transform={`translate(0 49) rotate(${k * (6 + 19 * open)})`}
        d="M0 0C-48 -20 -44 -83 0 -135C44 -83 48 -20 0 0Z"
      />
    ))}
    <path d="M0 46V-54" strokeWidth="2" />
  </g>
);
export const Mark = ({ kind, t }: { kind: number; t: number }) =>
  kind === 0 ? (
    <Lotus />
  ) : kind === 1 ? (
    <g transform={`skewX(${4 * Math.sin(t * 7)})`}>
      <path
        fill={fire}
        stroke="#ffb65c"
        strokeWidth="4"
        d="M-8 -113C46 -76 20 -37 45 -25Q61 -51 57 -63C132 50 38 104 -17 89Q-116 67 -59 -43Q-62 -5 -40 5C-66 -58 -7 -58 -8 -113Z"
      />
      <path
        fill={gold}
        d="M-5 -19Q-5 6 -26 22C-74 80 28 126 43 43Q41 22 25 8Q26 28 16 34Z"
      />
    </g>
  ) : (
    <g transform="rotate(-12)">
      <rect
        x="-79"
        y="-79"
        width="158"
        height="158"
        rx="24"
        fill="#321d47"
        stroke={violet}
        strokeWidth="8"
      />
      <rect
        x="-65"
        y="-65"
        width="130"
        height="130"
        rx="15"
        stroke={violet}
        strokeWidth="2"
        fill="none"
      />
      <text
        fill={violet}
        fontSize="95"
        fontWeight="700"
        fontFamily={DEVANAGARI_FONT_FAMILY}
        y="35"
        textAnchor="middle"
      >
        मैं
      </text>
    </g>
  );

export const Wheel = ({ t, r = 355 }: { t: number; r?: number }) => (
  <g transform={`rotate(${t * 4})`} fill="none" stroke={gold}>
    <circle r={r} opacity=".55" strokeWidth="3" />
    <circle r={r - 16} opacity=".65" />
    {list(36).map((i) => (
      <g key={i} transform={`rotate(${i * 10}) translate(0 ${-r})`}>
        <path d="M0 0Q-47 52 0 90Q47 52 0 0" opacity=".34" strokeWidth="2" />
        <circle cy="27" r="4" fill={gold} opacity=".7" />
      </g>
    ))}
  </g>
);

export const Phone = ({ t, off = 0 }: { t: number; off?: number }) => (
  <g>
    <rect
      x="-189"
      y="-337"
      rx="50"
      width="378"
      height="674"
      stroke="#e8c598"
      strokeWidth="6"
      fill="#100f20"
    />
    <g opacity={1 - off}>
      <rect
        x="-174"
        y="-320"
        rx="37"
        width="348"
        height="638"
        fill="url(#dawn)"
      />
      <circle cy="57" r="73" fill={gold} />
      <path d="M-174 81Q-99 -3 0 91T174 31V263H-174Z" fill="#603657" />
      <path
        d="M-174 156Q55 237 174 90V278Q174 318 130 318H-130Q-174 318 -174 278Z"
        fill="#191933"
      />
      <text
        y="-143"
        textAnchor="middle"
        fill="white"
        fontFamily="Arial"
        fontSize="89"
      >
        6:00
      </text>
      {list(3).map((i) => {
        const p = ease(t, 0.45 + i * 0.48, 0.75 + i * 0.48);
        return (
          <g key={i} transform={at(-25 + 65 * i, -48 + i * 110, p)}>
            <rect
              x="-216"
              y="-46"
              rx="24"
              width="432"
              height="92"
              fill={cream}
              stroke="#c7a385"
              strokeWidth="2"
            />
            <circle
              cx="-158"
              r="31"
              fill={["#ff5549", "#327b97", "#e69c24"][i]}
            />
            <path d="M-174 -12H-142V9H-157L-167 18V9H-174Z" fill="white" />
            <path
              d="M-96 -10H146M-96 12H58"
              stroke="#48334c"
              strokeWidth="12"
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </g>
    <path
      d="M-35 -294H35M-54 287H54"
      stroke="#9894a1"
      strokeWidth="9"
      strokeLinecap="round"
    />
  </g>
);

export const Landscape = ({
  t,
  sunY,
  moon = false,
}: {
  t: number;
  sunY: number;
  moon?: boolean;
}) => (
  <>
    <g transform={at(540, sunY)}>
      <circle r="492" fill="url(#shine)" opacity={moon ? 0.35 : 0.95} />
      <circle r={moon ? 108 : 158} fill="#fff4c9" />
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          r={(moon ? 130 : 180) + i * 29 + 5 * Math.sin(t * 1.4)}
          fill="none"
          stroke={cream}
          strokeWidth="2"
          opacity={0.48 - i * 0.11}
        />
      ))}
    </g>
    {[0, 1, 2].map((k) => (
      <path
        key={k}
        fill={["#624660", "#293954", "#10273b"][k]}
        opacity={0.55 + 0.18 * k}
        transform={at(30 * Math.sin(t * 0.18 + k), k * 69)}
        d={
          k === 1
            ? "M-60 862Q154 837 361 923Q459 995 685 829T1150 752V1200H-60Z"
            : "M-60 750L70 723Q214 781 320 877T634 906Q962 736 1150 852V1200H-60Z"
        }
      />
    ))}
    <path d="M0 1050H1080V1550H0Z" fill="#194554" />
    {list(36).map((i) => (
      <path
        key={i}
        d={`M${((i * 313) % 1140) - 80 + 24 * Math.sin(i + t)} ${1060 + i * 11}h${40 + ((i * 13) % 183)}`}
        stroke={i % 3 === 1 ? cream : "#68c2b9"}
        strokeWidth={2 + (i % 4)}
        opacity=".45"
        strokeLinecap="round"
      />
    ))}
    {list(14).map((i) => (
      <path
        key={i}
        d={`M${540 - 120 + 30 * Math.sin(t + i) + 5 * i} ${1056 + i * 14}h${200 - i * 10}`}
        stroke={gold}
        strokeWidth={7 - i * 0.35}
        opacity=".72"
        strokeLinecap="round"
      />
    ))}
  </>
);

export const Leaves = ({ t }: { t: number }) => (
  <>
    {[-1, 1].map((k) => (
      <g
        key={k}
        transform={`translate(${k === 1 ? 0 : 1080} 1350) scale(${k} 1) rotate(${2 * Math.sin(t + k)})`}
        fill="#09162b"
      >
        {list(9).map((i) => (
          <path
            key={i}
            transform={`rotate(${-10 + i * 10}) scale(${0.75 + 0.29 * Math.cos(i * 2)})`}
            d="M-16 0Q-69 -265 66 -442Q27 -360 41 -252Q60 -99 -16 0Z"
          />
        ))}
      </g>
    ))}
  </>
);

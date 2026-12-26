import React from "react";

export const INK = "#252b29";
export const PAPER = "#eee7d7";
export const RED = "#b64832";
export const COPPER = "#b48b50";
export const smooth = (x: number) => {
  const a = Math.max(0, Math.min(1, x));
  return a * a * (3 - 2 * a);
};
export const ramp = (t: number, a: number, b: number) =>
  smooth((t - a) / (b - a));

/** Original botanical construction: animated petals and engraved veins, no raster. */
export const Flower: React.FC<{
  t: number;
  bloom?: number;
  color?: string;
}> = ({ t, bloom = 1, color = INK }) => (
  <g stroke={color} fill="none" strokeLinecap="round">
    <path d="M0 285 C-28 190 35 112 0 0" strokeWidth="3" />
    {[-1, 1].map((s) => (
      <g
        key={s}
        transform={`translate(0 ${s === 1 ? 180 : 120}) scale(${s} 1)`}
      >
        <path
          d="M0 0 Q92 -105 132 -72 Q105 9 0 0Z"
          fill={color}
          fillOpacity=".055"
          strokeWidth="2"
        />
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M${i * 12} ${-i * 6} l${22 - i} ${-30 + i * 2}`}
            opacity=".4"
          />
        ))}
      </g>
    ))}
    <g transform={`rotate(${t * 7})`}>
    {Array.from({ length: 13 }, (_, i) => {
      const angle = (i * 360) / 13;
      const len = 145 + (i % 3) * 18;
      return (
        <g key={i} transform={`rotate(${angle}) scale(${0.16 + bloom * 0.84})`}>
          <path
            d={`M0 9 C-110 -50 -76 -${len} 0 -${len + 25} C76 -${len} 110 -50 0 9Z`}
            fill={PAPER}
            fillOpacity=".8"
            strokeWidth="1.7"
          />
          {Array.from({ length: 8 }, (_, k) => (
            <path
              key={k}
              d={`M0 0 Q${(k - 3.5) * 16} -${len * 0.55} 0 -${len + 13}`}
              strokeWidth=".65"
              opacity=".45"
            />
          ))}
        </g>
      );
    })}
    <circle r="31" fill={COPPER} strokeWidth="2" />
    {Array.from({ length: 80 }, (_, i) => {
      const r = 2.8 * Math.sqrt(i);
      return (
        <circle
          key={i}
          cx={Math.cos(i * 2.399) * r}
          cy={Math.sin(i * 2.399) * r}
          r="1.2"
          fill={color}
          stroke="none"
        />
      );
    })}
    </g>
  </g>
);

export const Mountain: React.FC<{ t: number }> = ({ t }) => (
  <g fill="none" stroke={INK} strokeLinejoin="round">
    <defs>
      <clipPath id="mountain-silhouette">
        <path d="M-470 175 L-340 17 -269 92 -108 -195 -48 -123 25 -250 162 -55 218 -106 440 175Z" />
      </clipPath>
    </defs>
    <path
      d="M-470 175 L-340 17 -269 92 -108 -195 -48 -123 25 -250 162 -55 218 -106 440 175Z"
      fill={INK}
      fillOpacity=".06"
      strokeWidth="3"
    />
    <g clipPath="url(#mountain-silhouette)">
      {Array.from({ length: 28 }, (_, i) => {
        const y = i * 10;
        return (
          <path
            key={i}
            d={`M${-440 + i * 3} ${168 + y * 0.23} L-340 ${17 + y * 1.6} -269 ${92 + y * 0.7} -108 ${-195 + y * 1.38} -48 ${-123 + y} 25 ${-250 + y * 1.6} 162 ${-55 + y} 218 ${-106 + y * 1.2} ${425 - i * 2} ${174 + y * 0.18}`}
            strokeWidth={i % 4 === 0 ? 1.5 : 0.6}
            opacity={0.3 + 0.08 * Math.sin(t * 0.3 + i)}
          />
        );
      })}
      {Array.from({ length: 55 }, (_, i) => (
        <path
          key={`h${i}`}
          d={`M${-440 + i * 16} -280 l-120 490`}
          strokeWidth=".6"
          opacity=".14"
        />
      ))}
    </g>
    <path
      d="M25 -250 L-6 -172 36 -132 -13 -64 54 42 13 175 M-108 -195 L-146 -90 -102 -60 -161 49 -137 175"
      strokeWidth="2"
    />
  </g>
);

export const River: React.FC<{ t: number }> = ({ t }) => (
  <g stroke={INK} fill="none">
    {Array.from({ length: 24 }, (_, i) => (
      <path
        key={i}
        d={`M${-170 + i * 11} -210 C${270 - i * 10} -125 ${-360 + i * 6} -15 ${-90 + i * 11} 70 S${390 - i * 3} 210 ${i * 21 - 240} 330`}
        strokeWidth={i % 5 === 0 ? 2 : 0.8}
        opacity={0.3 + 0.15 * Math.sin(i + t * 0.6)}
      />
    ))}
    <path
      d="M-25 -210 C140 -125 -276 -15 31 70 S333 210 12 330"
      stroke={RED}
      strokeWidth="3"
      pathLength="1"
      strokeDasharray=".1 .9"
      strokeDashoffset={-((t * 0.075) % 1)}
    />
  </g>
);

const branches = (
  x: number,
  y: number,
  len: number,
  angle: number,
  depth: number,
  t: number,
  key: string,
): React.ReactNode => {
  const a = angle + Math.sin(t * 0.35 + depth + key.length) * 0.012;
  const nx = x + Math.sin(a) * len,
    ny = y - Math.cos(a) * len;
  return (
    <g key={key}>
      <path
        d={`M${x} ${y} Q${x + Math.sin(a) * len * 0.35} ${y - len * 0.5} ${nx} ${ny}`}
        strokeWidth={Math.max(0.7, depth * 1.25)}
      />
      {depth > 0 ? (
        [-1, 1].map((d) =>
          branches(
            nx,
            ny,
            len * (d < 0 ? 0.69 : 0.79),
            a + d * (0.36 + Math.sin(depth * 3 + d) * 0.12),
            depth - 1,
            t,
            key + d,
          ),
        )
      ) : (
        <ellipse
          cx={nx}
          cy={ny}
          rx="10"
          ry="4"
          fill={INK}
          opacity=".65"
          transform={`rotate(${(a * 180) / Math.PI} ${nx} ${ny})`}
        />
      )}
    </g>
  );
};
export const Tree: React.FC<{ t: number }> = ({ t }) => (
  <g stroke={INK} fill="none" strokeLinecap="round">
    {branches(0, 235, 112, 0, 6, t, "b")}
    <path d="M-130 242 Q0 230 130 242" strokeWidth="2" />
  </g>
);

export const Eye: React.FC<{
  t: number;
  openness?: number;
  color?: string;
}> = ({ t, openness = 1, color = INK }) => (
  <g fill="none" stroke={color}>
    <g transform={`scale(1 ${Math.max(0.04, openness)})`}>
      <path d="M-480 0 Q0 -340 480 0 Q0 340 -480 0Z" strokeWidth="3" />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M${-480 + i * 8} ${-18 - i * 11} Q0 ${-353 - i * 17} ${480 - i * 8} ${-18 - i * 11}`}
          strokeWidth=".8"
          opacity=".3"
        />
      ))}
      <circle r="156" strokeWidth="2" />
      {Array.from({ length: 100 }, (_, i) => {
        const a = (i * Math.PI) / 50;
        const r = 82 + 12 * Math.sin(i * 7);
        return (
          <path
            key={i}
            d={`M${Math.cos(a) * r} ${Math.sin(a) * r} Q${Math.cos(a + 0.035) * 117} ${Math.sin(a + 0.035) * 117} ${Math.cos(a) * 153} ${Math.sin(a) * 153}`}
            strokeWidth={i % 3 === 0 ? 1.6 : 0.6}
            opacity=".7"
          />
        );
      })}
      <circle r={72 + Math.sin(t * 0.35) * 3} fill={INK} />
      <circle cx="-31" cy="-34" r="13" fill={PAPER} stroke="none" />
    </g>
  </g>
);

export const Profile: React.FC<{ color?: string }> = ({ color = INK }) => (
  <g fill="none" stroke={color} strokeWidth="2">
    <path d="M-205 355 Q-155 200 -182 85 C-260 -130 -175 -305 -11 -315 C130 -322 156 -226 132 -128 L185 -40 Q199 -20 151 -13 L154 18 174 36 150 56 Q162 120 102 129 L80 238 Q125 275 245 312" />
    <path d="M77 -112 Q106 -139 136 -111 M84 -102 Q105 -85 133 -104 M105 -107 L106 -91 M-17 -18 C-94 -96 -113 52 -33 62 M-43 30 Q-82 -26 -45 -35" />
    {Array.from({ length: 22 }, (_, i) => (
      <path
        key={i}
        d={`M${-190 + i * 6} ${140 + i * 4} Q${-215 + i * 7} ${-210 + i * 5} ${-80 + i * 9} ${-292 + i * 4}`}
        opacity=".23"
        strokeWidth="1"
      />
    ))}
  </g>
);

export const PaperDefs: React.FC = () => (
  <defs>
    <filter id="paper-grain">
      <feTurbulence
        type="fractalNoise"
        baseFrequency=".72"
        numOctaves="3"
        seed="12"
        stitchTiles="stitch"
      />
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer>
        <feFuncA type="linear" slope=".09" />
      </feComponentTransfer>
      <feBlend in="SourceGraphic" mode="multiply" />
    </filter>
    <radialGradient id="paper-light">
      <stop stopColor="#fbf6e8" />
      <stop offset="1" stopColor="#dfd4bd" />
    </radialGradient>
    <radialGradient id="night-light">
      <stop stopColor="#303c3b" />
      <stop offset="1" stopColor="#141f22" />
    </radialGradient>
    <linearGradient id="edge-shadow">
      <stop stopColor={INK} stopOpacity="0" />
      <stop offset="1" stopColor={INK} stopOpacity=".2" />
    </linearGradient>
  </defs>
);

import React from "react";
import { random } from "remotion";

export const gold = "#f3c47b";
export const ink = "#091528";
export const ivory = "#fff1d1";
export const range = (count: number) =>
  Array.from({ length: count }, (_, i) => i);
export const ease = (time: number, start: number, end: number) => {
  const fraction = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return fraction * fraction * (3 - 2 * fraction);
};

const body =
  "M-71 -149 Q-98 -166 -94 -191 C-95 -209 -85 -209 -80 -203 Q-95 -311 0 -313 Q95 -311 80 -203 C85 -209 95 -209 94 -191 Q98 -166 71 -149 L66 -123 Q64 -98 108 -88 C161 -75 185 -72 198 -1 L223 139 L300 218 C390 192 432 258 376 302 Q341 339 232 337 Q0 370 -232 337 Q-341 339 -376 302 C-432 258 -390 192 -300 218 L-223 139 L-198 -1 C-185 -72 -161 -75 -108 -88 Q-64 -98 -66 -123 Z";
export const ArtDefs = () => (
  <defs>
    <linearGradient id="night" x2="0" y2="1">
      <stop stopColor="#080e23" />
      <stop offset=".48" stopColor="#183951" />
      <stop offset=".8" stopColor="#c37653" />
      <stop offset="1" stopColor="#efb574" />
    </linearGradient>
    <linearGradient id="silk" x2="1" y2=".9">
      <stop stopColor="#f3b864" />
      <stop offset=".38" stopColor="#ab492c" />
      <stop offset=".8" stopColor="#57273a" />
      <stop offset="1" stopColor="#301f32" />
    </linearGradient>
    <radialGradient id="aureole">
      <stop stopColor="#fff6c9" />
      <stop offset=".23" stopColor="#ffc56c" stopOpacity=".8" />
      <stop offset="1" stopColor="#f0864f" stopOpacity="0" />
    </radialGradient>
    <clipPath id="seated">
      <path d={body} />
    </clipPath>
    <path id="petal" d="M0 0 Q-20 -29 0 -66 Q20 -29 0 0 M0 -4 V-53" />
    <g id="flower" fill="none" stroke={gold} strokeWidth="2">
      {range(12).map((i) => (
        <use key={i} href="#petal" transform={`rotate(${i * 30})`} />
      ))}
      <circle r="12" fill={ink} />
      <circle r="6" fill={gold} />
    </g>
  </defs>
);

export const Sky = ({ time }: { time: number }) => (
  <>
    <rect width="1920" height="1080" fill="url(#night)" />
    {range(160).map((i) => {
      const x = random(i) * 1920;
      const y = random(i + 400) * 725;
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={random(i + 1200) * 2.3 + 0.45}
          fill={ivory}
          opacity={0.55 + 0.38 * Math.sin(time * 0.88 + i)}
        />
      );
    })}
  </>
);

export const Valley = ({
  time,
  sunrise = 0,
  sunX = 960,
}: {
  time: number;
  sunrise?: number;
  sunX?: number;
}) => (
  <>
    <Sky time={time} />
    <circle
      cx={sunX}
      cy="520"
      r={530 + sunrise * 670}
      fill="url(#aureole)"
      opacity={0.36 + 0.62 * sunrise}
    />
    <circle cx={sunX} cy={509 - sunrise * 150} r="149" fill="#ffe2a3" />
    {["#614654", "#333347", "#152842"].map((fill, i) => {
      const ridge = range(97).map((j) => {
        const base = 710 + 65 * i - Math.abs(j - 48) * 5;
        const y =
          base + Math.sin(j * 0.2 + i * 5) * 72 + random(i * 100 + j) * 55;
        return [j * 22 - 96 + Math.sin(time * 0.09) * 16 * i, y];
      });
      return (
        <g key={fill}>
          <polygon
            points={ridge.join(" ") + " 2100,1080 -200,1080"}
            fill={fill}
            stroke="#da9e73"
            strokeWidth="1.6"
          />
          {ridge.map(([x, y], j) => (
            <path
              key={j}
              d={`M${x} ${y + 4} l-35 45 12 -6 -44 51`}
              stroke={gold}
              opacity=".18"
              fill="none"
            />
          ))}
        </g>
      );
    })}
    <rect y="858" width="1920" height="225" fill={ink} />
    {range(96).map((i) => (
      <path
        key={i}
        stroke={gold}
        opacity={random(i) * 0.54}
        d={`M${960 + (random(i + 500) - 0.5) * 900 + 35 * Math.sin(time * 0.8 + i)} ${860 + i * 2.3} h${85 * random(i + 50)}`}
      />
    ))}
  </>
);

export const Seeker: React.FC<{
  time: number;
  x?: number;
  scale?: number;
  light?: number;
  scan?: number;
}> = ({ time, x = 960, scale = 1, light = 0, scan }) => {
  const breath = 1 + Math.sin(time * 1.14) * 0.008;
  return (
    <g transform={`translate(${x} 562) scale(${scale} ${scale * breath})`}>
      <circle
        cy="-197"
        r="247"
        fill="url(#aureole)"
        opacity={0.5 + light * 0.48}
      />
      <g
        fill="none"
        stroke={gold}
        opacity=".85"
        transform={`translate(0 -197) rotate(${time * 1.4})`}
      >
        <circle r="143" />
        <circle r="151" strokeDasharray="2 6" strokeWidth="4" />
        {range(36).map((i) => (
          <path
            key={i}
            transform={`rotate(${10 * i})`}
            d="M-12 -158 Q0 -169 0 -188 Q0 -169 12 -158"
          />
        ))}
      </g>
      <path d={body} fill={ink} stroke={gold} strokeWidth="3" />
      <g clipPath="url(#seated)">
        <path
          fill="url(#silk)"
          d="M-166 -125 Q-74 97 222 171 L430 246 V380 H-430 V254 L-211 179 Z"
        />
        {range(16).map((i) => (
          <path
            key={i}
            d={`M-173 ${-75 + i * 15} Q-85 ${118 + i * 17} 231 ${181 + i * 9} T421 323`}
            fill="none"
            stroke={gold}
            strokeWidth={i % 5 === 0 ? 4 : 1.25}
            opacity={i % 5 === 0 ? 0.65 : 0.36}
          />
        ))}
        <path
          d="M-358 216 Q-98 360 286 217 M-273 211 Q-141 269 24 294 M152 -72 Q83 57 104 123"
          fill="none"
          stroke={gold}
          strokeWidth="3"
        />
        {range(12).map((i) => (
          <use
            key={i}
            href="#flower"
            transform={`translate(${-259 + 46 * i} ${319 - i * i * 0.48}) scale(.22)`}
          />
        ))}
        <g opacity={light}>
          <rect x="-430" y="-340" width="860" height="710" fill="#142641" />
          {range(190).map((i) => (
            <circle
              key={i}
              cx={random(i + 8) * 780 - 390}
              cy={random(i + 49) * 700 - 340}
              r={1 + random(i) * 3}
              fill={ivory}
              opacity={0.62 + 0.31 * Math.sin(i + time)}
            />
          ))}
          <circle r="390" fill="url(#aureole)" />
          <use href="#flower" transform={`rotate(${-time * 3}) scale(1.25)`} />
        </g>
        {scan !== undefined && (
          <g transform={`translate(0 ${scan})`}>
            <ellipse rx="510" ry="88" fill="url(#aureole)" />
            <path d="M-410 0H410" stroke={ivory} strokeWidth="5" />
          </g>
        )}
      </g>
    </g>
  );
};

export const Wall = ({ built }: { built: number }) => (
  <g>
    {range(55).map((i) => {
      const row = Math.floor(i / 11);
      const pos = i % 11;
      const progress = ease(built * 59, i, i + 4);
      return (
        <g
          key={i}
          opacity={progress}
          transform={`translate(${pos * 205 - 115 + (row % 2) * 102} ${916 - row * 160 - 85 * (1 - progress)})`}
        >
          <rect
            width="201"
            height="156"
            rx="4"
            fill={["#853a32", "#713137", "#933f2b"][i % 3]}
            stroke={ink}
            strokeWidth="4"
          />
          <path
            d="M5 151V5H196 M14 142V14H187V142Z"
            fill="none"
            stroke={gold}
            opacity=".56"
            strokeWidth="2"
          />
          <use
            href="#flower"
            transform="translate(101 78) scale(.7)"
            opacity=".44"
          />
        </g>
      );
    })}
  </g>
);

export const Ravine = ({ time }: { time: number }) => {
  const failure = ease(time, 348.1, 350);
  const drop = ease(time, 354.8, 355.96);
  const leap = ease(time, 356.7, 359.1);
  const progress = time < 356.4 ? failure * 0.5 : leap;
  const y =
    576 - 600 * progress * (1 - progress) + (time < 356.4 ? drop * 700 : 0);
  return (
    <>
      <Valley time={time} sunX={1570} sunrise={0.88} />
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(1920 0) scale(-1 1)" : undefined}>
          <path
            d="M0 595H620L552 690L586 750L490 1080H0Z"
            fill={ink}
            stroke={gold}
            strokeWidth="4"
          />
          {range(19).map((j) => (
            <path
              key={j}
              d={`M${610 - 28 * j} 613 l-86 125 42 58 -96 328`}
              stroke={gold}
              opacity=".28"
              fill="none"
            />
          ))}
        </g>
      ))}
      <path
        d="M620 677v32m0 -16H1300m0 -16v32"
        stroke={ivory}
        strokeWidth="2"
      />
      <text x="960" y="770" textAnchor="middle" fontSize="49" fill={ivory}>
        6 feet
      </text>
      <path
        d="M620 576Q960 276 1300 576"
        stroke={ivory}
        strokeWidth="3"
        strokeDasharray="6 12"
        fill="none"
      />
      <g
        opacity={time < 356.4 ? 1 : ease(time, 356.4, 356.86)}
        transform={`translate(${620 + 680 * progress} ${y})`}
      >
        <circle r="93" fill="url(#aureole)" />
        <circle r="20" fill={ivory} />
      </g>
    </>
  );
};

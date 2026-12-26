import { random } from "remotion";

export const seated = [
  "M0 -401 C-41 -401 -51 -369 -40 -350",
  "C-85 -335 -94 -292 -87 -247 Q-105 -253 -92 -217 Q-86 -196 -76 -198",
  "Q-70 -170 -48 -151 L-49 -119 C-87 -88 -148 -98 -171 -55",
  "C-188 -24 -180 16 -201 66 Q-225 111 -240 159",
  "L-265 184 C-314 171 -379 181 -384 230 C-401 315 -276 321 -180 318",
  "Q-74 352 0 337 Q74 352 180 318 C276 321 401 315 384 230",
  "C379 181 314 171 265 184 L240 159 Q225 111 201 66",
  "C180 16 188 -24 171 -55 C148 -98 87 -88 49 -119 L48 -151",
  "Q70 -170 76 -198 Q86 -196 92 -217 Q105 -253 87 -247",
  "C94 -292 85 -335 40 -350 C51 -369 41 -401 0 -401Z",
  "M-126 71 Q-144 131 -186 196 L-107 219 Q-136 169 -126 71Z",
  "M126 71 Q144 131 186 196 L107 219 Q136 169 126 71Z",
].join(" ");

export const Pigments = () => (
  <defs>
    <linearGradient id="leafGold" x2="0.8" y2="1">
      {["#974321", "#ffdf93", "#fff4cb", "#c67732", "#ffda82"].map(
        (color, i) => (
          <stop key={color} offset={i / 4} stopColor={color} />
        ),
      )}
    </linearGradient>
    <radialGradient id="sun">
      <stop stopColor="#fffdd9" />
      <stop offset=".34" stopColor="#ffd37d" />
      <stop offset=".75" stopColor="#db7031" />
      <stop offset="1" stopColor="#721d1a" />
    </radialGradient>
    <radialGradient id="amber">
      <stop stopColor="#ffde90" />
      <stop offset=".29" stopColor="#ffae47" stopOpacity=".52" />
      <stop offset="1" stopColor="#ef6424" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="ink" x2="0" y2="1">
      <stop stopColor="#162e49" />
      <stop offset="1" stopColor="#040919" />
    </linearGradient>
    <path id="seated" d={seated} fillRule="evenodd" />
    <path id="star" d="M0 -15 Q1 -1 10 0 Q1 1 0 15 Q-1 1 -10 0 Q-1 -1 0 -15" />
  </defs>
);

const rays = Array.from({ length: 144 }, (_, i) => (
  <path
    key={i}
    transform={`rotate(${i * 2.5})`}
    d={`M0 -188 V-${202 + random(i) * 66 + (i % 6 === 0 ? 32 : 0)}`}
    strokeWidth={i % 6 === 0 ? 3 : 1.4}
  />
));
const ornaments = Array.from({ length: 36 }, (_, i) => (
  <g key={i} transform={`rotate(${i * 10})`}>
    <path d="M0 -344 Q-45 -398 0 -464 Q45 -398 0 -344 M0 -375 Q-15 -393 0 -420 Q15 -393 0 -375" />
    <circle cy="-438" r="3" fill="#ffd388" />
  </g>
));

export const Wheel = ({ frame }: { frame: number }) => (
  <g fill="none" stroke="#ffd082">
    <circle r="340" strokeWidth="2" />
    <circle r="330" strokeDasharray="1 7" strokeWidth="9" />
    <g transform={`rotate(${-frame * 0.052})`} strokeWidth="1.65">
      {ornaments}
    </g>
    <circle r="470" strokeDasharray="2 10" strokeWidth="4" />
    <circle r="481" />
    <g transform={`rotate(${frame * 0.035}) scale(2.6)`}>{rays}</g>
  </g>
);

export const Eye = ({ frame, open }: { frame: number; open: number }) => {
  // Both arcs meet along the same bowed lash line at full closure.
  const upper = `M-495 -28 Q0 ${184 - 663 * open} 495 -28`;
  const lens = `${upper} Q0 ${184 + 200 * open} -495 -28 Z`;
  return (
    <g>
      <clipPath id="lens">
        <path d={lens} />
      </clipPath>
      <path d={lens} fill="url(#leafGold)" stroke="#120e1b" strokeWidth="34" />
      <g clipPath="url(#lens)">
        <circle r="227" fill="#171a27" stroke="#502c26" strokeWidth="12" />
        <circle r="204" fill="url(#sun)" stroke="#ffc365" strokeWidth="4" />
        <g transform={`rotate(${frame * 0.23}) scale(.62)`} stroke="#371628">
          {rays}
        </g>
        <circle r="114" fill="#ffe4a2" stroke="#5c3028" strokeWidth="4" />
        <use
          href="#seated"
          transform="translate(0 8) scale(.215)"
          fill="#091329"
        />
      </g>
      <path
        d={upper}
        fill="none"
        stroke="url(#leafGold)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d={`M-516 -47 Q-100 ${136 - 670 * open} 420 -103 Q0 ${95 - 675 * open} -516 -47`}
        fill="#ffcc76"
        opacity={open}
      />
      <path
        d={`M-456 18 Q0 ${230 + 215 * open} 456 18`}
        stroke="#fdb765"
        fill="none"
        strokeWidth="4"
      />
      {[-1, 1].map((side) => (
        <use
          key={side}
          href="#star"
          transform={`translate(${side * 492} -28) scale(2.6)`}
          fill="#fff4c4"
        />
      ))}
    </g>
  );
};

export const Lamp = ({ frame, lit }: { frame: number; lit: boolean }) => (
  <g transform="translate(0 65)">
    <path
      d="M-165 252 Q-162 213 -72 212 Q-25 193 -38 96 H38 Q25 193 72 212 Q162 213 165 252Z"
      fill="url(#leafGold)"
    />
    <ellipse
      cy="248"
      rx="182"
      ry="18"
      fill="#8f4829"
      stroke="#e4aa59"
      strokeWidth="6"
    />
    <path
      d="M-298 -20 C-248 190 248 190 298 -20Z"
      fill="#682a1c"
      stroke="url(#leafGold)"
      strokeWidth="11"
    />
    {Array.from({ length: 13 }, (_, i) => (
      <path
        key={i}
        transform={`translate(${(i - 6) * 38} 0) scale(1 ${1 - ((i - 6) / 8) ** 2})`}
        d="M0 112 Q-34 69 0 15 Q34 69 0 112"
        fill="url(#leafGold)"
      />
    ))}
    <ellipse
      cy="-22"
      rx="301"
      ry="42"
      stroke="url(#leafGold)"
      strokeWidth="11"
      fill="#341522"
    />
    <ellipse cy="-17" rx="260" ry="25" fill={lit ? "url(#sun)" : "#1a1020"} />
    <path d="M0 -16 L-6 -66" stroke="#b68050" strokeWidth="16" />
    {lit && (
      <g
        transform={`skewX(${2.8 * Math.sin(frame / 7)}) scale(1 ${1 + 0.022 * Math.sin(frame / 3)})`}
      >
        <circle cy="-180" r="416" fill="url(#amber)" />
        <path
          d="M0 -42 C-151 -85 -25 -239 1 -362 C-2 -227 158 -103 0 -42"
          fill="url(#sun)"
          stroke="#ffda80"
          strokeWidth="4"
        />
        <path
          d="M0 -42 C-58 -80 -6 -143 2 -211 C24 -146 65 -79 0 -42"
          fill="#fffbe0"
        />
      </g>
    )}
  </g>
);

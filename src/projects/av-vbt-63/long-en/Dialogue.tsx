import { Img, staticFile } from "remotion";
import { gold, ink, ivory, range } from "./Illustrations";

export const Profile = ({
  time,
  clench = 0,
}: {
  time: number;
  clench?: number;
}) => {
  const skin = "#a75b3d";
  const blink = 1 - Math.pow(Math.max(0, Math.cos(time * 1.36)), 160);
  const jaw = clench * 12;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <circle cx="-30" cy="-45" r="339" fill="url(#aureole)" opacity=".55" />
      <g transform="translate(-30 -45)" stroke={gold} fill="none">
        <circle r="304" />
        <circle r="317" strokeDasharray="3 9" strokeWidth="5" />
        {range(40).map((i) => (
          <path
            key={i}
            transform={`rotate(${i * 9})`}
            d="M-18 -321 Q-3 -326 0 -344 Q3 -326 18 -321"
          />
        ))}
      </g>
      <path
        d="M-131 39Q-92 199 -190 244L-319 310Q-381 346 -397 464H226Q211 350 93 275Q46 241 69 135Z"
        fill={skin}
        stroke={gold}
        strokeWidth="3"
      />
      <path d="M-92 39Q-38 168 55 247L70 133Z" fill={ink} opacity=".48" />
      <path
        d={`M-163 -127 Q-153 -286 16 -264 Q154 -252 165 -133 L160 -86 Q160 -76 173 -56 L218 7 Q220 19 183 21 L172 41 Q192 50 177 59 L182 ${73 + jaw} Q169 ${86 + jaw} 168 108 C177 163 144 176 75 164 Q-12 156 -64 82 L-111 25Z`}
        fill={skin}
        stroke={gold}
        strokeWidth="3"
      />
      <path
        d="M-118 9 C-317 -37 -242 -303 -61 -302 Q82 -340 145 -230 Q31 -254 0 -161 Q-29 -96 -68 -87 L-79 -6Z"
        fill={ink}
        stroke={gold}
        strokeWidth="3"
      />
      {range(9).map((i) => (
        <path
          key={i}
          d={`M${-166 + i * 9} -48 Q-248 ${-258 + i * 9} ${30 + i * 9} ${-288 + i * 6}`}
          fill="none"
          stroke={gold}
          opacity=".36"
          strokeWidth="2"
        />
      ))}
      <path
        d="M41 -104 Q112 -144 152 -109 Q111 -119 41 -104"
        fill={ink}
        transform={`rotate(${clench * 17} 140 -107)`}
      />
      <g transform={`translate(0 -74) scale(1 ${0.1 + 0.9 * blink})`}>
        <path
          d="M57 -10 Q106 -26 143 0 Q103 20 57 -10"
          fill={ivory}
          stroke={ink}
          strokeWidth="6"
        />
        <circle cx="119" r="10" fill={ink} />
        <circle cx="122" cy="-3" r="3" fill={ivory} />
      </g>
      <path
        d="M134 58Q156 62 180 58 M170 14q-12 -9 -17 1"
        stroke={ink}
        strokeWidth={4 + 3 * clench}
        fill="none"
      />
      <path
        d="M-61 -44 C-107 -105 -161 -33 -103 42Q-69 72 -63 20 M-85 13Q-127 -56 -84 -29"
        stroke={gold}
        fill={skin}
        strokeWidth="4"
      />
      <g transform={`translate(-90 43) rotate(${4 * Math.sin(time * 2.2)})`}>
        <circle cy="34" r="34" stroke={gold} strokeWidth="7" fill="none" />
        <use href="#flower" transform="translate(0 71) scale(.36)" />
      </g>
      <path
        d="M-398 464Q-377 269 -167 239L111 469"
        fill="url(#silk)"
        stroke={gold}
        strokeWidth="4"
      />
      {range(15).map((i) => (
        <circle
          key={i}
          cx={-148 + 17 * i}
          cy={245 + 114 * Math.sin(i * 0.13)}
          r="10"
          fill="#622c25"
          stroke={gold}
          strokeWidth="2"
        />
      ))}
    </g>
  );
};

// Each crop is a quarter of the shared 2 × 2 illustration sheet.
const crops = {
  moon: [1, 0],
  meditator: [0, 0],
  book: [1, 1],
} as const;
export type MiniatureView = keyof typeof crops | "parvati";

export const Miniature = ({
  view,
  progress,
  blur,
}: {
  view: MiniatureView;
  progress: number;
  blur: number;
}) => {
  const crop = view === "parvati" ? null : crops[view];
  return (
    <div
      style={{
        position: "absolute",
        left: 1156,
        top: 34,
        width: 566,
        height: 1012,
        borderRadius: "290px 290px 0 0",
        overflow: "hidden",
        boxShadow: "0 0 0 3px #d3a969,0 0 0 14px #10172b,0 0 0 16px #896640",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${1.035 + progress * 0.075})`,
          filter: blur > 0 ? `blur(${blur}px)` : undefined,
        }}
      >
        {crop ? (
          <Img
            src={staticFile("shared/images/shorts-art/01-shaiva.png")}
            style={{
              position: "absolute",
              width: "200%",
              height: "200%",
              left: -566 * crop[0],
              top: -1012 * crop[1],
            }}
          />
        ) : (
          <Img
            src={staticFile("shared/images/shorts-art/parvati.png")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
      </div>
    </div>
  );
};

import React from "react";
import {
  AbsoluteFill,
  Img,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { BrassLotus } from "./BrassLotus";
import { Eye, Lamp, Pigments, seated, Wheel } from "./LotusEngravings";
import { VBT63_CUES as cues } from "./constants";

const progress = (frame: number, start: number, end: number) => {
  const t = Math.max(0, Math.min(1, (frame - start) / (end - start)));
  return t * t * (3 - 2 * t);
};

const centered = { transformOrigin: "540px 750px" };
const Stage: React.FC<React.PropsWithChildren> = ({ children }) => (
  <svg
    viewBox="-540 -750 1080 1920"
    width="1080"
    height="1920"
    style={{ position: "absolute", inset: 0 }}
  >
    {children}
  </svg>
);

// The sky, the mountain within the figure and Shiva come from two painted
// sheets in shared/images/manifest.json. Keep each quadrant clipped at source.
const Mountains = ({ drift }: { drift: number }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Img
      src={staticFile("shared/images/shorts-art/01-shaiva.png")}
      style={{
        position: "absolute",
        width: 2420,
        maxWidth: "none",
        top: -6,
        left: -1266 + drift,
      }}
    />
  </AbsoluteFill>
);

const Portrait = ({ frame }: { frame: number }) => {
  const reveal = progress(frame, 93, 152);
  const pullBack = progress(frame, 130, 279);
  const exit = progress(frame, 302, 350);
  const scale = 4.35 - 2.11 * pullBack + 1.23 * exit;
  const radius = 490 * reveal * (1 - exit);
  const faceY = 310 + pullBack * 60 * (1 - exit);
  return (
    <AbsoluteFill style={{ clipPath: `circle(${radius}px at 540px 750px)` }}>
      <Img
        src={staticFile("shared/images/shorts-art/04.png")}
        style={{
          position: "absolute",
          maxWidth: "none",
          width: 940 * scale,
          left: 540 - (254 - 16 * pullBack) * scale,
          top: 750 - faceY * scale,
        }}
      />
      <Stage>
        <circle
          r={Math.max(0, radius - 7)}
          stroke="url(#leafGold)"
          fill="none"
          strokeWidth="12"
        />
        <circle
          r={Math.max(0, radius - 22)}
          stroke="#ffdc95"
          fill="none"
          strokeWidth="2"
          strokeDasharray="3 7"
        />
        <g
          transform={`translate(${(244 - (254 - 16 * pullBack)) * scale} ${(298 - faceY) * scale}) rotate(${frame * 0.09})`}
        >
          <circle
            r={117 * scale}
            stroke="#fed989"
            fill="none"
            strokeWidth="3"
            strokeDasharray="1 10"
          />
          <use
            href="#star"
            transform={`translate(0 ${-117 * scale}) scale(1.7)`}
            fill="#fff1c2"
          />
        </g>
      </Stage>
    </AbsoluteFill>
  );
};

const stars = Array.from({ length: 590 }, (_, i) => {
  const angle = i * 2.39996;
  const radius = Math.sqrt(random(i + 30)) * 1090;
  const x = radius * Math.cos(angle);
  const y = radius * Math.sin(angle);
  return i % 17 === 0 ? (
    <use
      key={i}
      href="#star"
      transform={`translate(${x} ${y}) scale(${random(i) * 0.9 + 0.2})`}
    />
  ) : (
    <circle
      key={i}
      cx={x}
      cy={y}
      r={0.55 + random(i) * 1.9}
      opacity={0.3 + random(i) * 0.7}
    />
  );
});

const Sky = ({ frame }: { frame: number }) => {
  const cosmos = progress(frame, 1175, 1464) - progress(frame, 1500, 1588);
  return (
    <g
      fill="#ffe5b5"
      opacity={0.55 + 0.45 * cosmos}
      transform={`rotate(${12 * Math.sin((frame * Math.PI) / 1680) + 22 * cosmos}) scale(${1.22 - 0.55 * cosmos})`}
    >
      {stars}
    </g>
  );
};

// Tiny interrupted arcs keep the spiral legible even when the gold
// point field is reduced to phone size. The central opening stays clear.
const spiral = Array.from({ length: 28 }, (_, i) => {
  const points = Array.from({ length: 110 }, (_, j) => {
    const angle = j * 0.038 + (i % 2) * Math.PI + i * 0.018;
    const distance = 205 + 5.3 * j + random(i) * 48;
    return [distance * Math.cos(angle), distance * Math.sin(angle)].join(",");
  });
  return (
    <polyline
      key={i}
      points={points.join(" ")}
      strokeWidth={1 + random(i) * 4}
      strokeDasharray={i % 7 === 0 ? undefined : `1 ${9 + random(i) * 17}`}
      opacity={i % 7 === 0 ? 0.36 : 0.85}
    />
  );
});

const Galaxy = ({ frame }: { frame: number }) => {
  const sweep = progress(frame, 1195, 1535);
  const light = progress(frame, 1452, 1510);
  return (
    <Stage>
      <g
        transform={`rotate(${-22 + 25 * sweep}) scale(1 ${0.36 + 0.55 * sweep}) rotate(${-100 + 167 * sweep})`}
        strokeLinecap="round"
        fill="none"
        stroke="#ffdb93"
      >
        {spiral}
      </g>
      <circle r={790 * light} fill="url(#amber)" opacity={light * 0.86} />
    </Stage>
  );
};

const EmbodiedSky = ({
  frame,
  lit,
  split,
}: {
  frame: number;
  lit: boolean;
  split: number;
}) => {
  const opening = progress(frame, 397, 485);
  const cosmos = progress(frame, cues.shot6Start, 1325);
  const returnToEye = progress(frame, 1500, 1588);
  const breathe = progress(frame, 600, 711) + progress(frame, 1080, 1175);
  const scale =
    (0.11 + 0.93 * opening + 0.06 * breathe) *
    (1 - 0.59 * cosmos) *
    (1 - 0.57 * returnToEye);
  const glow = lit ? 1 : 0;
  const drift = 15 * Math.sin(frame * 0.008);
  return (
    <AbsoluteFill style={{ ...centered, transform: `scale(${scale})` }}>
      <Stage>
        {split > 0 &&
          [-1, 1].map((side) => (
            <use
              key={side}
              href="#seated"
              transform={`translate(${side * split} 0)`}
              fill={side === 1 ? "#b2652c" : "#298596"}
              stroke="#fcce8b"
              strokeWidth="2"
              opacity=".48"
            />
          ))}
        <g opacity={1 - cosmos}>
          <circle
            cy="-248"
            r="145"
            fill="url(#sun)"
            opacity={0.65 + 0.35 * glow}
          />
          <circle
            cy="-248"
            r="156"
            fill="none"
            stroke="#ffc26a"
            strokeWidth="3"
          />
          <circle
            cy="-248"
            r="176"
            fill="none"
            stroke="#ffcd74"
            strokeDasharray="2 7"
            strokeWidth="21"
          />
        </g>
        <use href="#seated" fill="url(#ink)" />
      </Stage>
      {lit && (
        <AbsoluteFill
          style={{
            clipPath: `path(evenodd, '${seated}')`,
            left: 540,
            top: 750,
            overflow: "visible",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 1080,
              height: 1920,
              left: -540,
              top: -750,
            }}
          >
            <AbsoluteFill style={{ opacity: 1 - cosmos * 0.92 }}>
              <Mountains drift={drift} />
            </AbsoluteFill>
            <Stage>
              <Sky frame={frame} />
            </Stage>
          </div>
        </AbsoluteFill>
      )}
      <Stage>
        <use
          href="#seated"
          fill="none"
          stroke={lit ? "#ffde88" : "#879bb1"}
          strokeWidth={lit ? 5 : 2.6}
        />
        {!lit && (
          <g fill="none" stroke="#7790a8" strokeWidth="2.5" opacity=".66">
            <path d="M-168 -55 Q-43 17 139 50 M-160 -38 Q-69 27 135 60 M-251 188 Q-130 252 93 264 Q216 274 275 224 M-279 236 Q-178 297 48 275" />
            <path d="M-65 -112 Q-7 -28 83 -80 M-56 -117 Q-12 -52 66 -95" />
          </g>
        )}
        <use
          href="#star"
          transform={`scale(${lit ? 2.2 : 1})`}
          fill="#fff5d0"
        />
      </Stage>
    </AbsoluteFill>
  );
};

const arch =
  "M-375 540V-80 Q-385 -240 -260 -260 Q-257 -382 -150 -378 Q-116 -443 0 -510 Q116 -443 150 -378 Q257 -382 260 -260 Q385 -240 375 -80 V540";
const Chamber = ({ frame }: { frame: number }) => {
  const lit = frame >= cues.ignitionFrame;
  const settle = progress(frame, cues.ignitionFrame, 833);
  return (
    <Stage>
      <g transform={`scale(${1 - 0.14 * settle})`}>
        <path d={arch} fill="#100f21" />
        {lit && <circle r="614" fill="url(#amber)" opacity=".7" />}
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            d={arch}
            transform={`scale(${0.92 + i * 0.09})`}
            fill="none"
            stroke={lit ? "url(#leafGold)" : "#4e4550"}
            strokeWidth={i % 2 === 0 ? 5 : 14}
            strokeDasharray={i % 2 === 0 ? undefined : "2 10"}
          />
        ))}
        <g stroke={lit ? "#ebaa60" : "#5c4b52"}>
          {[350, 370, 405, 456, 524].map((y) => (
            <path key={y} d={`M-640 ${y} H640`} strokeWidth="3" />
          ))}
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} d={`M${(i - 7) * 54} 350 l${(i - 7) * 100} 260`} />
          ))}
        </g>
        <Lamp frame={frame} lit={lit} />
      </g>
    </Stage>
  );
};

export const LotusFilm = () => {
  const frame = useCurrentFrame();
  const move = (start: number, end: number) => progress(frame, start, end);
  const firstLight = frame >= cues.wholeBodyContourFrame;
  const room = move(704, 732) - move(879, 904);
  const cosmos = move(cues.shot6Start, 1330);
  const home = move(1500, 1588);
  const split = (move(897, 935) - move(935, 974)) * 115;
  const unity = frame >= cues.unifiedFieldFrame;
  const eye = 1 - move(387, 410) + home;
  const daylight = (firstLight && frame < cues.shot4Start) || unity;
  const openness =
    1 - move(cues.eyelidCloseStart, cues.eyelidCloseEnd) + move(1620, 1678);
  const portrait = move(93, 152) - move(302, 350);
  const irisScale =
    1 + 0.19 * move(0, 66) + 1.6 * move(66, 126) - 1.79 * move(291, 349);
  const wheelScale =
    0.93 +
    0.16 * move(0, 110) -
    0.23 * move(350, 480) +
    0.24 * move(566, 720) -
    0.24 * move(908, 980) +
    0.46 * move(1054, 1190) -
    0.78 * cosmos +
    0.39 * home;
  const fold =
    0.24 +
    0.94 * move(46, 112) -
    0.94 * move(135, 270) +
    1.15 * move(350, 399) -
    1.04 * move(406, 485) +
    0.86 * move(665, 744) -
    0.86 * move(903, 1000) -
    0.11 * home;
  const skyReveal = move(1210, 1345) - move(1485, 1575);
  // Reset orientation while the wheel is fully hidden behind the sky.
  const revolve = frame - 1680 * move(1345, 1485);
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 39%, #254259 0%, #0c1a30 41%, #060c1b 77%)",
      }}
    >
      <Stage>
        <Pigments />
        <Sky frame={frame} />
      </Stage>
      {skyReveal > 0 && (
        <AbsoluteFill style={{ opacity: skyReveal }}>
          <Mountains drift={15 * Math.sin(frame * 0.008)} />
          <Stage>
            <Sky frame={frame} />
          </Stage>
        </AbsoluteFill>
      )}
      <BrassLotus
        fold={fold}
        radius={2.54 + portrait * 1.96 + room * 1.1}
        opacity={0.8 - 0.8 * skyReveal - 0.36 * room}
      />
      <Stage>
        <g
          transform={`scale(${wheelScale})`}
          opacity={0.72 - 0.55 * room - 0.72 * skyReveal}
        >
          <Wheel frame={revolve} />
        </g>
        {daylight && (
          <circle
            r={600 + 60 * Math.sin(frame / 43)}
            fill="url(#amber)"
            opacity={(0.82 - 0.5 * skyReveal) * (1 - home) * (1 - room)}
          />
        )}
      </Stage>
      {skyReveal > 0 && (
        <AbsoluteFill style={{ opacity: skyReveal }}>
          <Galaxy frame={frame} />
        </AbsoluteFill>
      )}
      {frame >= 397 && frame <= 1588 && room < 1 && (
        <AbsoluteFill
          style={{ opacity: move(397, 411) * (1 - room) * (1 - home) }}
        >
          <EmbodiedSky frame={frame} lit={daylight} split={split} />
        </AbsoluteFill>
      )}
      {room > 0 && (
        <AbsoluteFill style={{ opacity: room }}>
          <Chamber frame={frame} />
        </AbsoluteFill>
      )}
      {eye > 0 && portrait < 1 && (
        <Stage>
          <g
            opacity={eye * (1 - progress(portrait, 0.6, 1))}
            transform={`scale(${irisScale})`}
          >
            <Eye frame={frame > 1500 ? frame - 1680 : frame} open={openness} />
          </g>
        </Stage>
      )}
      {portrait > 0 && <Portrait frame={frame} />}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(transparent 57%,#060c1be8 69%,#060c1bf5 79%,#060c1b66)",
        }}
      />
    </AbsoluteFill>
  );
};

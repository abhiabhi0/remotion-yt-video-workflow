import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  COPPER,
  Eye,
  Flower,
  INK,
  Mountain,
  PAPER,
  PaperDefs,
  Profile,
  RED,
  River,
  Tree,
  ramp,
} from "./art";
import type { OneTimeline } from "./types";

export const ONE_TIMELINE =
  "av-one-consciousness/long-en/timeline.json";
export const ONE_AUDIO = "av-one-consciousness/long-en/voiceover.wav";

const serif = 'Georgia, "Times New Roman", serif';
const sans = '"Trebuchet MS", sans-serif';
// Blend the flight either side of each cue so the camera carries velocity
// through the subject instead of braking and restarting at every keyframe.
const camera = (t: number, keys: readonly [number, number, number, number][]) => {
  // Average the horizontal path over a longer exposure to round reversals.
  // Keep framing near centre so thin etched lines travel fewer pixels per frame.
  let x = 0, y = 0, logScale = 0, weightSum = 0;
  for (let sample = -8; sample <= 8; sample++) {
    const u = sample / 8;
    const time = t + u * 1.25;
    const weight = (1 - u * u) ** 3;
    const i = keys.findIndex((_, j) => j === keys.length - 1 || time <= keys[j + 1][0]);
    const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
    const mix = a === b ? 0 : Math.max(0, (time - a[0]) / (b[0] - a[0]));
    const panTime = t + u * 3.6;
    const panIndex = keys.findIndex((_, j) => j === keys.length - 1 || panTime <= keys[j + 1][0]);
    const start = keys[panIndex], end = keys[Math.min(panIndex + 1, keys.length - 1)];
    const panMix = start === end ? 0 : Math.max(0, (panTime - start[0]) / (end[0] - start[0]));
    const focus = start[1] + (end[1] - start[1]) * panMix;
    x += weight * (960 + (focus - 960) * 0.53);
    y += weight * (a[2] + (b[2] - a[2]) * mix);
    logScale += weight * (Math.log(a[3]) + Math.log(b[3] / a[3]) * mix);
    weightSum += weight;
  }
  return `translate(960 570) scale(${Math.exp(logScale / weightSum)}) translate(${-x / weightSum} ${-y / weightSum})`;
};
const Thread: React.FC<{ t: number; y?: number; opacity?: number }> = ({
  t,
  y = 795,
  opacity = 1,
}) => (
  <g opacity={opacity}>
    <path
      d={`M-80 ${y} C330 ${y - 65} 530 ${y + 80} 900 ${y} S1510 ${y - 80} 2000 ${y}`}
      fill="none"
      stroke={RED}
      strokeWidth="2.5"
    />
    <path
      d={`M-80 ${y} C330 ${y - 65} 530 ${y + 80} 900 ${y} S1510 ${y - 80} 2000 ${y}`}
      fill="none"
      stroke={COPPER}
      strokeWidth="5"
      pathLength="1"
      strokeDasharray=".027 .973"
      strokeDashoffset={-((t * 0.025) % 1)}
    />
  </g>
);

/** A shared engraved world persists through changes in framing and scale. */
const World: React.FC<{ t: number; detail?: number }> = ({ t, detail = 1 }) => (
  <g>
    <g transform="translate(530 570) scale(.93)">
      <Mountain t={t} />
    </g>
    <g transform="translate(1125 560) scale(.78)">
      <River t={t} />
    </g>
    <g transform="translate(1490 565) scale(.85)">
      <Tree t={t} />
    </g>
    <g transform="translate(1750 725) scale(.7)" stroke={INK} fill="none">
      <path
        d="M-45 -30 Q-72 45 -44 75 L44 75 Q72 45 45 -30Z"
        fill={PAPER}
        strokeWidth="2"
      />
      <ellipse cy="-30" rx="45" ry="12" strokeWidth="2" />
      <path d="M48 -15 C105 -40 108 60 49 47" strokeWidth="4" />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M${-35 + i * 10} -18 Q${-49 + i * 14} 27 ${-35 + i * 10} 70`}
          opacity=".25"
        />
      ))}
    </g>
    <g opacity=".22" fill="none" stroke={INK}>
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d={`M${160 - i * 25} ${820 + i * 8} Q540 ${780 + i * 16} 840 ${840 + i * 8}`}
          strokeWidth=".8"
        />
      ))}
    </g>
    <g opacity={detail}>
      <circle cx="1000" cy="360" r="116" fill={COPPER} opacity=".13" />
      {Array.from({ length: 7 }, (_, i) => (
        <circle
          key={i}
          cx="1000"
          cy="360"
          r={90 + i * 7 + Math.sin(t * 0.25) * 3}
          stroke={COPPER}
          fill="none"
          opacity=".35"
          strokeWidth=".8"
        />
      ))}
      {Array.from({ length: 27 }, (_, i) => {
        const x = 90 + ((i * 137) % 1740),
          y = 225 + ((i * 73) % 260);
        return (
          <g
            key={i}
            transform={`translate(${x} ${y})`}
            opacity={0.2 + 0.22 * Math.sin(t * 0.3 + i) ** 2}
          >
            <path d="M-4 0H4 M0 -4V4" stroke={INK} strokeWidth="1" />
          </g>
        );
      })}
    </g>
    <Thread t={t} />
  </g>
);

const Opening: React.FC<{ t: number }> = ({ t }) => {
  const expand = ramp(t, 4.2, 8.5),
    depart = ramp(t, 17.1, 22.68);
  return (
    <g>
      <defs>
        <clipPath id="opening-window">
          <circle cx="1370" cy="485" r={320 + expand * 260} />
        </clipPath>
      </defs>
      <g
        opacity={1 - depart}
        transform={`translate(${depart * -440} ${depart * 130}) scale(${1 - depart * 0.25})`}
      >
        <circle cx="1370" cy="485" r="330" fill={COPPER} opacity=".09" />
        <g clipPath="url(#opening-window)">
          {Array.from({ length: 17 }, (_, i) => (
            <circle
              key={i}
              cx="1370"
              cy="485"
              r={210 + i * 18}
              fill="none"
              stroke={INK}
              opacity=".1"
              strokeWidth=".8"
            />
          ))}
          <g
            transform={`translate(1370 485) scale(${1.35 + expand * 0.26})`}
          >
            <Flower t={t} bloom={0.75 + expand * 0.25} />
          </g>
          {[0, 1, 2].map((i) => (
            <g
              key={i}
              transform={`translate(${(1 - expand) * (i - 1) * 21} 0)`}
            >
              <rect
                x={1150 + i * 145}
                y="105"
                width="1.5"
                height="780"
                fill={RED}
                opacity={1 - expand}
              />
              <rect
                x={1152 + i * 145}
                y="105"
                width={25 * (1 - expand)}
                height="780"
                fill="url(#edge-shadow)"
              />
            </g>
          ))}
        </g>
      </g>
      <g opacity={depart} transform={`translate(${(1 - depart) * 250} 0)`}>
        <World t={t} detail={depart} />
      </g>
      <Thread t={t} y={870} opacity={1 - depart} />
    </g>
  );
};

const Manifestation: React.FC<{ t: number }> = ({ t }) => {
  const press = ramp(t, 34.64, 38.5) * (1 - ramp(t, 53.32, 57.88));
  const form = ramp(t, 47.52, 53.32);
  return (
    <g>
      <g
        transform={camera(t, [
          [22.68, 960, 570, 1],
          [23.8, 960, 570, 1],
          [24.9, 925, 530, 1.17],
          [25.8, 1060, 495, 1.29],
          [27.2, 1290, 530, 1.38],
          [29.5, 1620, 650, 1.65],
          [33.5, 1190, 570, 1],
          [36.2, 990, 570, 1.06],
          [38, 960, 570, 1.17],
          [46.5, 1040, 545, 1.31],
          [53.32, 990, 565, 1.16],
          [57.88, 960, 570, 1],
        ])}
      >
        <World t={t} />
        <g opacity={press}>
          <path
            d="M120 830 Q960 1000 1800 830"
            fill="none"
            stroke={INK}
            strokeWidth="1"
          />
          <path
            d="M120 260 L120 830 M1800 260 L1800 830"
            stroke={RED}
            strokeWidth="2"
          />
          <rect
            x="120"
            y="260"
            width={1560 * (1 - form)}
            height="4"
            fill={RED}
          />
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M${180 + i * 195} 840 Q${180 + i * 195} 900 960 947`}
              stroke={RED}
              strokeWidth="1"
              opacity=".25"
              fill="none"
            />
          ))}
        </g>
      </g>
      <path
        d={`M0 ${930 - ramp(t, 53.32, 56.72) * 85} Q960 850 1920 ${930 - ramp(t, 53.32, 56.72) * 85}`}
        stroke={RED}
        fill="none"
        strokeWidth="2"
        opacity={ramp(t, 47.52, 50)}
      />
    </g>
  );
};

const Distinction: React.FC<{ t: number }> = ({ t }) => {
  const open = ramp(t, 68.6, 76),
    release = ramp(t, 106.14, 110.5);
  const isolate = ramp(t, 77.14, 81) * (1 - release);
  const emphasis = [[85.7, 89.1], [89.1, 92.3], [92.3, 95.2]].map(
    ([start, end]) => ramp(t, start - 0.6, start + 0.6) * (1 - ramp(t, end - 0.6, end + 0.6)),
  );
  const pose = camera(t, [
    [62.96, 960, 570, 1],
    [68.6, 960, 570, 1.12],
    [77.14, 960, 570, 1],
    [106.14, 960, 570, 1],
    [112.58, 960, 550, 1.16],
    [119.3, 960, 570, 1],
  ]);
  return (
    <g>
      <g transform={pose}>
        <defs>
          {[0, 1, 2].map((i) => (
            <clipPath id={`form-${i}`} key={i}>
              <rect x={90 + i * 600} y="290" width="540" height="530" />
            </clipPath>
          ))}
        </defs>
        {isolate < 1 && open > 0 && <g
          opacity={(1 - isolate) * open}
          transform={`translate(960 570) scale(${0.55 + open * 0.45}) translate(-960 -570)`}
        >
          <World t={t} />
        </g>}
        {open < 1 && <g opacity={1 - open} transform="translate(960 590)">
          {Array.from({ length: 42 }, (_, i) => {
            const k = i / 41;
            const points = Array.from({ length: 161 }, (_, j) => {
              const a = (j / 160) * Math.PI * 2;
              const r =
                180 + 70 * Math.sin(a * 3 + (t - 62.96) * 0.35) + k * 110;
              return `${j ? "L" : "M"}${Math.cos(a) * r * (1 + open * 0.7)} ${Math.sin(a) * r * 0.77 + Math.sin(a * 2 + t * 0.25) * k * 45}`;
            }).join(" ");
            return (
              <path
                key={i}
                d={points + "Z"}
                stroke={i === 20 ? RED : INK}
                strokeWidth={i === 20 ? 3 : 0.8}
                opacity={i === 20 ? 1 : 0.4}
                fill="none"
              />
            );
          })}
        </g>}
        <g opacity={isolate}>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={90 + i * 600}
                y="290"
                width="540"
                height="530"
                fill={PAPER}
                stroke={INK}
                strokeWidth="1"
              />
              <g clipPath={`url(#form-${i})`}>
                <rect x={90 + i * 600} y="290" width="540" height="530" fill={COPPER} opacity={emphasis[i] * 0.18} />
                <g transform={`translate(${360 + i * 600} 565) scale(${1 + emphasis[i] * 0.09})`}>
                  {i === 0 ? (
                    <g transform="scale(.78)">
                      <Tree t={t} />
                    </g>
                  ) : i === 1 ? (
                    <g transform="scale(.65)">
                      <Mountain t={t} />
                    </g>
                  ) : (
                    <g transform="scale(.82)">
                      <River t={t} />
                    </g>
                  )}
                </g>
              </g>
            </g>
          ))}
        </g>
        <Thread t={t} y={950} />
        {t >= 98.64 && t < 106.14 ? (
          <g transform={`translate(${360 + 1200 * ramp(t, 98.64, 106.14)} 570)`}>
            <circle r="210" stroke={RED} strokeWidth="2" fill="none" />
            <circle r="219" stroke={RED} strokeWidth=".7" fill="none" />
          </g>
        ) : null}
        <g opacity={release}>
          {[0, 1].map((i) => (
            <g
              key={i}
              transform={`translate(${i === 0 ? 270 : 1650} 575) scale(${i === 0 ? 0.34 : -0.34} .34)`}
            >
              <Profile />
            </g>
          ))}
          <path
            d="M270 680 Q960 975 1650 680"
            stroke={RED}
            strokeWidth="2"
            fill="none"
          />
        </g>
      </g>
      {isolate > 0.9 ? (
        <text
          x="960"
          y="945"
          textAnchor="middle"
          fill={INK}
          fontFamily={serif}
          fontSize="42"
        >
          {t >= 86.37 && t < 89.1
            ? "tree"
            : t >= 89.1 && t < 92.3
              ? "mountain"
              : t >= 92.3 && t < 95.2
                ? "river"
                : "distinct appearances"}
        </text>
      ) : null}
    </g>
  );
};

const ObserverReveal: React.FC<{ t: number }> = ({ t }) => {
  const zoom = ramp(t, 120.6, 129.12);
  const eyeScale = 16 * Math.pow(1.32 / 16, zoom);
  const viewScale = Math.pow(0.3, zoom);
  return (
    <g>
      <defs>
        <clipPath id="eye-world">
          <circle cx="960" cy="580" r={72 * eyeScale} />
        </clipPath>
      </defs>
      <g transform={`translate(960 580) scale(${eyeScale})`}>
        <Eye t={t} color={PAPER} />
        <g transform="scale(.22)" opacity={ramp(t, 126.2, 130.26)}>
          <Flower t={t} color={COPPER} />
        </g>
      </g>
      <g clipPath="url(#eye-world)" opacity={1 - ramp(t, 123.72, 128)}>
        <rect width="1920" height="1080" fill="url(#paper-light)" />
        <g transform={`translate(960 580) scale(${viewScale}) translate(-960 -580)`}>
          <World t={t} />
        </g>
      </g>
      <path
        d="M120 930 Q960 760 1800 930"
        fill="none"
        stroke={COPPER}
        strokeWidth="2"
        opacity={zoom}
      />
      <g opacity={ramp(t, 134.28, 138)}>
        <text x="500" y="925" fill={PAPER} fontFamily={serif} fontSize="40">
          the world
        </text>
        <text x="1210" y="925" fill={PAPER} fontFamily={serif} fontSize="40">
          the experiencer
        </text>
      </g>
    </g>
  );
};

const Experience: React.FC<{ t: number }> = ({ t }) => {
  const reveal = ramp(t, 143.74, 146.2);
  const union = ramp(t, 153.2, 155.56);
  const veil = ramp(t, 172.86, 176) * (1 - ramp(t, 185.8, 189.7));
  const turn = ramp(t, 164.88, 171.58);
  const handoff = ramp(t, 186.3, 189.7);
  return (
    <g>
      <g
        opacity={1 - handoff}
        transform={`translate(${485 - turn * 60} 590) scale(${0.88 + turn * 0.09})`}
      >
        <Profile />
      </g>
      <g
        transform={`translate(${1360 + turn * 35 * (1 - handoff)} 520) scale(${1.16 + turn * 0.12 + handoff * 0.07})`}
      >
        <Flower t={t} bloom={0.55 + reveal * 0.45} />
      </g>
      <g opacity={1 - handoff}>
      <path
        d="M580 502 C830 285 1120 296 1360 520 C1120 810 790 815 580 502"
        stroke={RED}
        fill="none"
        strokeWidth="2.5"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={1 - ramp(t, 147, 153)}
      />
      <path
        d="M580 502 C830 285 1120 296 1360 520 C1120 810 790 815 580 502"
        stroke={COPPER}
        fill="none"
        strokeWidth="6"
        pathLength="1"
        strokeDasharray=".035 .965"
        strokeDashoffset={-((t * 0.075) % 1)}
        opacity={union}
      />
      <g opacity={union} transform="translate(965 530)">
        <circle
          r={72 + Math.sin(t * 0.3) * 4}
          fill="none"
          stroke={RED}
          strokeWidth="1"
        />
        <text
          textAnchor="middle"
          y="14"
          fontFamily={serif}
          fontSize="44"
          fill={RED}
        >
          one
        </text>
      </g>
      <g opacity={veil} transform={`translate(${960 + (1 - veil) * 640} 0)`}>
        <path
          d="M-100 230 Q-150 550 -100 880 L100 880 Q150 550 100 230Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1"
        />
        {Array.from({ length: 18 }, (_, i) => (
          <path
            key={i}
            d={`M${-88 + i * 10} 230 Q${-138 + i * 15} 550 ${-88 + i * 10} 880`}
            stroke={INK}
            strokeWidth=".7"
            opacity=".18"
            fill="none"
          />
        ))}
      </g>
      <text
        x="470"
        y="950"
        textAnchor="middle"
        fontFamily={serif}
        fontSize="37"
        fill={INK}
      >
        experiencing
      </text>
      <text
        x="1380"
        y="950"
        textAnchor="middle"
        fontFamily={serif}
        fontSize="37"
        fill={INK}
      >
        experienced
      </text>
      </g>
      <Thread t={t} y={985 - 85 * handoff} />
    </g>
  );
};

const Return: React.FC<{ t: number }> = ({ t }) => {
  const whole = ramp(t, 198.72, 210.86);
  const end = ramp(t, 218.22, 223.2);
  return (
    <g>
      <g
        opacity={1 - whole}
        transform={`translate(${1360 - whole * 400} 520) scale(${1.35 - whole * 0.7})`}
      >
        <Flower t={t} />
      </g>
      <g
        opacity={whole}
        transform={`translate(960 580) scale(${1.35 - end * 0.35})`}
      >
        <Eye t={t} color={INK} />
        <g transform="scale(.29)" opacity={1 - end}>
          <Flower t={t} color={COPPER} />
        </g>
      </g>
      <g opacity={whole * (1 - end)} transform="translate(0 100)">
        <g transform="translate(270 550) scale(.36)">
          <Mountain t={t} />
        </g>
        <g transform="translate(1650 550) scale(.48)">
          <Tree t={t} />
        </g>
        <path
          d="M270 650 Q960 960 1650 650"
          stroke={RED}
          strokeWidth="2"
          fill="none"
        />
      </g>
      <Thread t={t} y={900} opacity={1 - end} />
      <g opacity={end}>
        <rect x="0" y="0" width="1920" height="1080" fill="url(#paper-light)" />
        <path
          d={`M-50 600 C360 ${600 - 120 * (1 - end)} 550 ${600 + 180 * (1 - end)} 960 600 S1540 ${600 - 180 * (1 - end)} 1970 600`}
          fill="none"
          stroke={RED}
          strokeWidth="3"
        />
        <circle cx="960" cy="600" r="7" fill={RED} />
      </g>
    </g>
  );
};

const phrases: Record<number, [string, string?]> = {
  0: ["Everything is Shiva.", "Why so different?"],
  1: ["Infinite consciousness"],
  2: ["One nature."],
  4: ["Creator. Creation."],
  5: ["His own nature."],
  7: ["How does one become many?"],
  8: ["Unfolding."],
  9: ["Distinct forms."],
  12: ["Undivided."],
  14: ["Look again."],
  15: ["Who is experiencing it?"],
  16: ["Shiva himself."],
  19: ["The same reality."],
  22: ["A flower."],
  23: ["Even the sense of separation."],
  24: ["The ordinary.", "The infinite."],
  26: ["One becomes many."],
  27: ["Many distinct experiences."],
  28: ["Eternally one."],
};

export const OneConsciousnessEpisode: React.FC<{
  timeline: OneTimeline;
  audioSrc?: string;
  showSubtitles?: boolean;
  hasBgm?: boolean;
}> = ({
  timeline,
  audioSrc = ONE_AUDIO,
  showSubtitles = false,
  hasBgm = false,
}) => {
  const frame = useCurrentFrame(),
    { fps } = useVideoConfig(),
    t = frame / fps;
  const beat =
    [...timeline.beats].reverse().find((b) => t >= b.start) ||
    timeline.beats[0];
  const local = t - beat.start;
  const night = t >= 120.6 && t < 143.74;
  const title = phrases[beat.id];
  const opening = t < 5.34,
    closing = t >= 218.22;
  const side = t < 22.68 || beat.id === 24;
  const textOpacity =
    opening || closing
      ? 1
      : ramp(local, 0, 0.4) *
        (1 -
          ramp(
            local,
            Math.min(5, beat.end - beat.start - 0.5),
            Math.min(6, beat.end - beat.start + 0.1),
          ));
  const words = beat.words.filter(
    (w) => t >= w.start - 0.05 && t < w.end + 0.12,
  );
  const chunkIndex = Math.max(
    0,
    beat.words.findIndex((w) => w === words[0]),
  );
  const chunk = beat.words.slice(
    Math.floor(chunkIndex / 7) * 7,
    Math.floor(chunkIndex / 7) * 7 + 7,
  );
  return (
    <AbsoluteFill style={{ background: PAPER, color: night ? PAPER : INK }}>
      <Audio src={staticFile(audioSrc)} volume={2.2} />
      {hasBgm ? (
        <Audio
          src={staticFile("av-one-consciousness/long-en/assets/fs-867409.mp3")}
          volume={(f) => {
            const s = f / fps;
            return (
              0.065 *
              ramp(s, 3, 12) *
              (1 - ramp(s, 218, 224)) *
              (1 -
                0.98 * ramp(s, 120.6, 123.72) * (1 - ramp(s, 130.26, 134.28)))
            );
          }}
        />
      ) : null}
      <svg
        viewBox="0 0 1920 1080"
        width="1920"
        height="1080"
        style={{ position: "absolute" }}
      >
        <PaperDefs />
        <rect
          width="1920"
          height="1080"
          fill={night ? "url(#night-light)" : "url(#paper-light)"}
        />
        <g opacity={night ? 0.04 : 0.13}>
          {Array.from({ length: 30 }, (_, i) => (
            <path
              key={i}
              d={`M-80 ${i * 42} Q${730 + Math.sin(t * 0.1) * 120} ${i * 42 - 100} 2000 ${i * 42 + 20}`}
              stroke={night ? PAPER : COPPER}
              strokeWidth=".8"
              fill="none"
            />
          ))}
        </g>
        <g transform={camera(t, [[0,960,570,1],[8,1030,535,1.12],[22.68,960,570,1],[143.74,960,570,1],[151,1070,535,1.14],[159,910,550,1.07],[170,985,545,1.13],[180,1090,545,1.16],[189.7,960,570,1],[197,1050,540,1.12],[209,960,555,1.05],[224,960,570,1]])}>
        {t < 22.68 ? (
          <Opening t={t} />
        ) : t < 62.96 ? (
          <Manifestation t={t} />
        ) : t < 120.6 ? (
          <Distinction t={t} />
        ) : t < 143.74 ? (
          <ObserverReveal t={t} />
        ) : t < 189.7 ? (
          <Experience t={t} />
        ) : (
          <Return t={t} />
        )}
        </g>
        <g transform="translate(1780 135)" opacity={Math.max(
          ramp(t, 17.1, 22.68) * (1 - ramp(t, 126.2, 130.26)),
          ramp(t, 218.22, 223.2)
        )}>
          <g transform={`rotate(${t * 7})`} stroke={night ? PAPER : COPPER} fill="none">
            <circle r="35" strokeWidth="1" />
            <path d="M0 -35 A35 35 0 0 1 33 12" strokeWidth="3" />
            <path d="M0 -46 Q12 -24 0 -5 Q-12 -24 0 -46Z" fill={night ? PAPER : COPPER} />
            <circle cy="35" r="4" fill={RED} stroke="none" />
          </g>
        </g>
        <rect
          width="1920"
          height="1080"
          fill={PAPER}
          filter="url(#paper-grain)"
          opacity=".12"
          style={{ mixBlendMode: "multiply", pointerEvents: "none" }}
        />
        <path
          d="M60 100V60H100 M1820 60H1860V100 M60 980V1020H100 M1820 1020H1860V980"
          fill="none"
          stroke={night ? PAPER : INK}
          strokeWidth="1"
          opacity=".4"
        />
      </svg>
      {title ? (
        <div
          style={{
            position: "absolute",
            left: side ? 120 : 110,
            right: side ? 1040 : 110,
            top: side ? 250 : closing ? 285 : 105,
            textAlign: side ? "left" : "center",
            color: night && t < 123 ? INK : undefined,
            fontFamily: serif,
            fontSize: opening ? 83 : side ? 80 : closing ? 98 : 67,
            lineHeight: 1.13,
            letterSpacing: "-.035em",
            opacity: textOpacity,
            transform: `translateY(${opening ? 0 : (1 - ramp(local, 0, 0.55)) * 14}px)`,
          }}
        >
          {title[0]}
          {title[1] ? (
            <div style={{ fontStyle: "italic", color: RED, marginTop: 25 }}>
              {title[1]}
            </div>
          ) : null}
        </div>
      ) : null}
      {t >= 5.34 && t < 17.08 ? (
        <div
          style={{
            position: "absolute",
            left: 125,
            top: 570,
            fontFamily: sans,
            fontSize: 31,
            letterSpacing: ".06em",
            opacity: ramp(t, 5.34, 6),
          }}
        >
          KASHMIR SHAIVISM
        </div>
      ) : null}
      {t >= 130.26 && t < 134.28 ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 78,
            textAlign: "center",
            fontFamily: sans,
            fontSize: 31,
            letterSpacing: ".04em",
          }}
        >
          According to Kashmir Shaivism
        </div>
      ) : null}
      {showSubtitles && words.length > 0 ? (
        <div
          style={{
            position: "absolute",
            bottom: 39,
            left: 240,
            right: 240,
            textAlign: "center",
            fontFamily: sans,
            fontSize: 35,
            lineHeight: 1.35,
          }}
        >
          <span
            style={{
              background: night ? "#142023ed" : "#eee7d7f0",
              padding: "8px 18px",
              boxDecorationBreak: "clone",
            }}
          >
            {chunk.map((w) => w.word).join(" ")}
          </span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

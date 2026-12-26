import {
  AbsoluteFill,
  Audio,
  Img,
  staticFile,
  useCurrentFrame,
  random,
} from "remotion";
import type { StoryProps } from '../../av-english-shorts/PortraitStory';

// Start time, panel, entry and exit camera magnification, dissolve length.
const shots: [number, number, number, number, number][] = [
  [0, 0, 1.03, 1.48, 0],
  [2.24, 4, 1.46, 1.04, 0.56],
  [4.12, 0, 1.55, 1.14, 0.4],
  [6.44, 1, 1.29, 1.025, 0.85],
  [10.6, 3, 1.03, 1.27, 0.5],
  [12.65, 2, 1.05, 1.39, 0.55],
  [15.25, 0, 1.05, 1.47, 0.74],
  [18, 4, 1.2, 1.55, 0.75],
  [20.14, 5, 1.21, 1.03, 0.8],
  [23.5, 1, 1.04, 1.22, 0.6],
  [25.1, 2, 1.31, 1.04, 0.48],
  [26.64, 5, 1.04, 1.18, 0.75],
  [31.55, 3, 1.22, 1.04, 0.82],
  [33.35, 2, 1.03, 1.35, 0.45],
  [35.5, 0, 1.47, 1.03, 0.88],
];
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => x * x * (3 - 2 * x);
const sparks = Array.from({ length: 115 }, (_, i) => ({
  angle: random(i) * Math.PI * 2,
  r: random("r" + i),
  depth: random("z" + i),
}));

export const ObserverShort = ({ captions }: StoryProps) => {
  const t = useCurrentFrame() / 30;
  const cue = captions.find(
    (c, i) =>
      t * 1000 >= (i ? c.startMs : 0) &&
      t * 1000 < Math.min(c.endMs + 290, captions[i + 1]?.startMs ?? 39100),
  );
  return (
    <AbsoluteFill style={{ background: "#071521", overflow: "hidden" }}>
      <Audio src={staticFile("av-observer/short-en-01/mix.wav")} />
      {shots.map(([start, panel, a, b, fade], i) => {
        const next = shots[i + 1];
        if (t < start || (next && t > next[0] + next[4])) return null;
        const u = clamp((t - start) / ((next?.[0] ?? 39.26) - start));
        const zoom = a + (b - a) * (0.55 * u + 0.45 * smooth(u));
        const x = panel === 0 ? 60 : panel === 3 ? 68 : 50;
        return (
          <AbsoluteFill
            key={start}
            style={{
              opacity: fade ? smooth(clamp((t - start) / fade)) : 1,
              transformOrigin: x + "% 44%",
              transform: "scale(" + zoom + ")",
            }}
          >
            <Img
              src={staticFile(
                "shared/images/shorts-art/14-" +
                  (panel < 3 ? "eye" : "observer") +
                  ".png",
              )}
              style={{
                position: "absolute",
                width: 3240,
                height: 2160,
                left: -1080 * (panel % 3),
                top: panel === 5 ? -200 : -128,
              }}
            />
            <AbsoluteFill
              style={{
                mixBlendMode: "screen",
                opacity: 0.45 + 0.19 * Math.sin(4 * u),
                background:
                  "radial-gradient(ellipse 38% 16% at " +
                  x +
                  "% " +
                  [45, 27, 49, 43, 44, 62][panel] +
                  "%, #ffc86370, transparent)",
              }}
            />
          </AbsoluteFill>
        );
      })}
      <svg
        width="1080"
        height="1920"
        style={{ position: "absolute", mixBlendMode: "screen" }}
      >
        {sparks.map(({ angle, r, depth }, i) => {
          const phase = (t * 2 * Math.PI) / 39.3;
          const theta = angle + phase * (1 + Math.floor(depth * 3));
          const radius = 90 + 790 * r;
          const vortex = shots
            .filter((s) => s[1] === 4)
            .reduce(
              (v, s) =>
                Math.max(
                  v,
                  clamp((t - s[0]) * 2) * clamp((s[0] + 2.6 - t) * 2),
                ),
              0,
            );
          const x =
            540 +
            radius * Math.cos(theta) * vortex +
            (1 - vortex) * (1080 * r - 540 + 52 * Math.sin(theta));
          const y =
            850 +
            radius * Math.sin(theta) * vortex +
            (1 - vortex) *
              (((angle * 324 -
                ((t * 1920) / 39.3) * (1 + Math.floor(depth * 2)) +
                3840) %
                1920) -
                850);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={1 + depth * 4}
              fill="#ffde96"
              opacity={0.35 + 0.29 * Math.sin(theta * 3)}
            />
          );
        })}
      </svg>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(transparent 54%,rgba(2,10,18,.12) 61%,rgba(2,9,16,.86) 79%,#030a10 104%)",
        }}
      />
      {cue && (
        <div
          style={{
            position: "absolute",
            top: 1305,
            left: 76,
            width: 880,
            height: 212,
            display: "grid",
            placeItems: "center",
            textAlign: "center",
            color: "#fff9ed",
            fontFamily: "Georgia,serif",
            fontSize: 74,
            lineHeight: 1.1,
            textShadow: "0 4px 13px #000",
          }}
        >
          <div style={{ textWrap: "balance" }}>
            {cue.text.split(" ").map((word, i) => (
              <span
                key={i}
                style={
                  /^(shiva|everything|flower|consciousness|experiencing|reality|himself|recognizing|shaivism)\b/i.test(
                    word,
                  )
                    ? { color: "#ffda86", fontStyle: "italic" }
                    : {}
                }
              >
                {word}{" "}
              </span>
            ))}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

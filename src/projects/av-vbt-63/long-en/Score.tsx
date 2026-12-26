import { AbsoluteFill } from "remotion";
import { DOC_FONTS } from '../../../utils/docFonts';
import { EditorialEye } from "../../av-gunas/long-en/ApartmentProps";
import {
  ArtDefs,
  ease,
  gold,
  ink,
  ivory,
  range,
  Ravine,
  Seeker,
  Sky,
  Valley,
  Wall,
} from "./Illustrations";
import { Miniature, type MiniatureView } from "./Dialogue";
import {
  BodyShell,
  Doubt,
  ExitDoor,
  Inversion,
  PracticeTools,
  Present,
  Repetition,
  Struggle,
} from "./Attention";
import { Cosmos, Field, SequenceTrap } from "./Field";
import { Cathedral } from "./Cathedral";

// Cut times are in seconds in the original WAV. Hold a single camera through
// the practice so that people can follow the instructions with eyes closed.
type View =
  | MiniatureView
  | "methods"
  | "invert"
  | "present"
  | "awakening"
  | "pause"
  | "cosmos"
  | "shell"
  | "repeat"
  | "quiet"
  | "doubt"
  | "drain"
  | "struggle"
  | "fact"
  | "trap"
  | "void"
  | "radiance"
  | "field"
  | "eye"
  | "valley"
  | "wall"
  | "doors"
  | "dual"
  | "scan"
  | "whole"
  | "split"
  | "critic"
  | "gap"
  | "slices"
  | "church"
  | "practice"
  | "seal"
  | "night"
  | "close";
type Shot = [start: number, view: View, title?: string, context?: string];
export const score: Shot[] = [
  [0, "valley", "Backward?", "Meditating"],
  [4.1, "eye"],
  [9.94, "scan"],
  [16.2, "wall"],
  [26.84, "moon", "Kashmir", "The Śaiva tradition"],
  [32.46, "meditator", "Shiva"],
  [37.22, "wall"],
  [41.7, "book", "Vijñāna Bhairava", "Verse 63"],
  [47.12, "methods"],
  [58.7, "eye"],
  [62.56, "whole"],
  [65.54, "seal", "Two conditions"],
  [72.4, "wall"],
  [77.3, "invert"],
  [83.5, "book", "The dialogue"],
  [87.54, "parvati", "Bhairavī", "Parvati  ·  The questioner"],
  [92.5, "meditator", "Bhairava", "Shiva  ·  The teacher"],
  [97.56, "night", "What is real?"],
  [104.62, "present"],
  [110.86, "doors", "112 doorways"],
  [117.24, "methods"],
  [123.2, "book", "Verse 63", "Vijñāna Bhairava"],
  [130.12, "dual"],
  [136.02, "whole"],
  [140.48, "seal", "An unwavering mind"],
  [145.16, "awakening"],
  [148.12, "pause"],
  [153.42, "dual"],
  [158.4, "moon", "The universe"],
  [163.2, "meditator", "Your own body"],
  [166.44, "dual"],
  [173.78, "whole"],
  [177.88, "cosmos"],
  [183.26, "shell"],
  [201.78, "valley"],
  [208.42, "whole"],
  [213.58, "scan"],
  [220.26, "repeat"],
  [226.16, "eye"],
  [230.3, "quiet"],
  [234.82, "night", "Why doesn’t it happen?"],
  [238.92, "eye"],
  [244.88, "doubt"],
  [249.32, "seal", "Two conditions"],
  [256.88, "doors"],
  [262.12, "meditator", "An unwavering mind", "First condition"],
  [270.94, "valley"],
  [278.44, "eye"],
  [282.44, "night", "Let me try…"],
  [286.78, "split", "try"],
  [292.56, "split"],
  [300.68, "critic"],
  [307.48, "critic"],
  [313.64, "critic"],
  [319.84, "doors"],
  [327.84, "doors", "An exit door"],
  [331.88, "drain"],
  [341.76, "gap"],
  [361.82, "valley", "Total commitment"],
  [366.48, "struggle"],
  [378.44, "split"],
  [385.44, "split"],
  [392.4, "critic"],
  [399.6, "whole"],
  [406.4, "fact"],
  [413.24, "trap", "A second trap"],
  [420.52, "scan"],
  [426.6, "slices"],
  [431.92, "book", "All at once", "Second condition"],
  [436.76, "whole"],
  [440.38, "slices", "Not in succession."],
  [443.82, "slices", "Not in bits."],
  [449.02, "night", "Why all at once?"],
  [452.56, "meditator", "A separate self"],
  [458.1, "slices"],
  [467.02, "scan"],
  [475.48, "scan"],
  [482.2, "slices"],
  [487.14, "eye"],
  [492, "valley"],
  [496.7, "whole"],
  [504.4, "moon", "At the same instant"],
  [509.54, "church"],
  [552.02, "scan"],
  [557.44, "whole"],
  [563.36, "dual"],
  [569.02, "seal"],
  [581.2, "awakening", "Supreme Awakening"],
  [584.06, "book", "Paramodaya", "Verse 63  ·  J. Singh’s reading"],
  [591.38, "void"],
  [599.44, "radiance", "Divine Light"],
  [604.9, "eye"],
  [608.84, "field"],
  [629.4, "valley"],
  [635.42, "night", "Try it here"],
  [640.62, "eye"],
  [645.64, "practice"],
  [707.46, "close"],
];

const CaptionTitle = ({
  title,
  context,
  opacity,
  left = false,
}: {
  title: string;
  context?: string;
  opacity: number;
  left?: boolean;
}) => {
  const x = left ? 590 : 960;
  return (
    <g
      textAnchor="middle"
      opacity={opacity}
      transform={`translate(${x} ${520 + (1 - opacity) * 16})`}
    >
      {context && (
        <text
          y="-89"
          letterSpacing="6"
          fill={gold}
          fontFamily={DOC_FONTS.sans}
          fontSize="35"
        >
          {context.toUpperCase()}
        </text>
      )}
      <text
        y="34"
        fill={ivory}
        fontSize={Math.min(153, (left ? 1780 : 2480) / title.length)}
        fontWeight="600"
      >
        {title}
      </text>
      <path d="M-151 111H-31M31 111H151" stroke={gold} strokeWidth="2" />
      <use href="#flower" transform="translate(0 111) scale(.32)" />
    </g>
  );
};

const Doorways = ({ time }: { time: number }) => (
  <>
    <Sky time={time} />
    <rect width="1920" height="1080" fill={ink} opacity=".64" />
    {range(112).map((i) => {
      const open =
        time < 120
          ? ease(time, 110.86 + i * 0.028, 111.6 + i * 0.028)
          : time < 270
            ? 1 - ease(time, 257 + i * 0.013, 258.46 + i * 0.013)
            : ease(time, 319.84 + i * 0.05, 321 + i * 0.05);
      return (
        <g
          key={i}
          transform={`translate(${134 + (i % 16) * 110} ${150 + Math.floor(i / 16) * 125})`}
        >
          <path
            d="M-36 42V-14Q-32 -38 0 -53Q32 -38 36 -14V42Z"
            fill={ink}
            stroke={gold}
            strokeWidth="2"
          />
          <path
            d="M-28 35V-11Q-28 -29 0 -42Q28 -29 28 -11V35Z"
            fill={gold}
            opacity={open * 0.68}
          />
          <path d="M-25 35H25L45 59H-45Z" fill={gold} opacity={open * 0.22} />
        </g>
      );
    })}
  </>
);

const Mirror = ({ time }: { time: number }) => {
  const split = ease(time, 294, 296.8) * (1 - ease(time, 385.8, 391));
  return (
    <>
      <Sky time={time} />
      <Seeker time={time} x={960 - 416 * split} scale={1 - 0.21 * split} />
      <g opacity={split * 0.78}>
        <path
          d="M960 97V944"
          stroke={gold}
          strokeDasharray="4 10"
          strokeWidth="3"
        />
        <Seeker
          time={time + 2}
          x={960 + 416 * split}
          scale={0.79}
          light={0.56}
        />
        <text x="544" y="160" textAnchor="middle" fill={ivory} fontSize="68">
          Meditating
        </text>
        <text x="1376" y="160" textAnchor="middle" fill={ivory} fontSize="68">
          Checking
        </text>
      </g>
    </>
  );
};

const Clipboard = ({ time }: { time: number }) => {
  const questions = [
    "Is it working yet?",
    "Am I doing this right?",
    "Do I feel anything different?",
    "What if I am just imagining it?",
  ];
  const statements = [
    "No backup plan.",
    "No checking the clock.",
    "No grading yourself.",
  ];
  const release = time > 390;
  return (
    <>
      <Sky time={time} />
      <Seeker time={time} x={475} scale={0.89} />
      <g
        transform={`translate(1360 ${540 + 1100 * ease(time, 397.5, 399.5) + 600 * (1 - ease(time, 300.68, 302.88))}) rotate(4)`}
      >
        <rect
          x="-385"
          y="-377"
          width="770"
          height="754"
          rx="22"
          fill="#70342b"
          stroke={gold}
          strokeWidth="5"
        />
        <rect x="-351" y="-340" width="702" height="675" fill="#f7deac" />
        <rect
          x="-109"
          y="-397"
          width="218"
          height="98"
          rx="14"
          fill="#2d2932"
          stroke={gold}
          strokeWidth="5"
        />
        {(release ? statements : questions).map((question, i) => {
          const start = (
            release ? [392.4, 393.5, 395.42] : [310.4, 311.94, 313.64, 316.88]
          )[i];
          return (
            <g key={i} transform={`translate(-305 ${-170 + i * 130})`}>
              <path d="M0 26H610" stroke="#ac7348" strokeWidth="2" />
              <text
                fill={ink}
                fontSize="45"
                fontWeight="600"
                opacity={ease(time, start - 0.15, start + 0.32)}
              >
                {question}
              </text>
              {!release && (
                <path
                  d="M0 0 q10 -27 21 0l31 -47"
                  transform="translate(0 -7) scale(.6)"
                  fill="none"
                  strokeWidth="6"
                  stroke="#953e2f"
                  opacity={
                    ease(time, 304 + i * 0.9, 304.5 + i * 0.9) *
                    (1 - ease(time, 309.6, 310.2))
                  }
                />
              )}
            </g>
          );
        })}
      </g>
    </>
  );
};

const Pair = ({ time }: { time: number }) => {
  const lock = ease(time, time < 100 ? 69 : 574, time < 100 ? 72 : 580);
  return (
    <>
      <Sky time={time} />
      {[-1, 1].map((side) => (
        <g
          key={side}
          transform={`translate(${960 + side * 370 * (1 - lock)} 514)`}
        >
          <circle
            r="267"
            fill={ink}
            fillOpacity=".57"
            stroke={gold}
            strokeWidth="5"
          />
          <circle
            r="280"
            fill="none"
            strokeDasharray="2 10"
            stroke={ivory}
            strokeWidth="4"
          />
          <use
            href="#flower"
            transform={`rotate(${side * time * 4}) scale(3.4)`}
            opacity={0.55 + lock * 0.3}
          />
          {time > 560 && (
            <g opacity={1 - ease(lock, 0.02, 0.51)}>
              <rect x="-260" y="-51" width="520" height="102" fill={ink} />
              <text textAnchor="middle" y="19" fontSize="60" fill={ivory}>
                {side < 0 ? "Unwavering" : "Simultaneous"}
              </text>
            </g>
          )}
        </g>
      ))}
      <circle cx="960" cy="514" r="460" fill="url(#aureole)" opacity={lock} />
    </>
  );
};

function scene(
  view: Exclude<View, MiniatureView>,
  start: number,
  time: number,
  progress: number,
): React.ReactElement {
  switch (view) {
    case "methods":
      return <PracticeTools time={time} />;
    case "invert":
      return <Inversion time={time} progress={progress} />;
    case "present":
      return <Present time={time} progress={progress} />;
    case "cosmos":
      return <Cosmos time={time} progress={progress} />;
    case "shell":
      return <BodyShell time={time} />;
    case "repeat":
    case "quiet":
      return (
        <Repetition
          time={time}
          progress={progress}
          repeated={view === "repeat"}
        />
      );
    case "doubt":
    case "fact":
      return <Doubt time={time} progress={progress} />;
    case "drain":
      return <ExitDoor time={time} />;
    case "struggle":
      return <Struggle time={time} />;
    case "trap":
      return <SequenceTrap time={time} progress={progress} />;
    case "pause":
      return (
        <>
          <Sky time={time} />
          {[-1, 1].map((side) => (
            <g
              key={side}
              transform={`translate(${960 + side * 458 * ease(progress, 0.24, 0.92)} 540)`}
            >
              <circle r="370" fill="url(#aureole)" />
              <use href="#flower" transform="scale(3.1)" />
            </g>
          ))}
        </>
      );
    case "awakening":
    case "void":
    case "radiance":
    case "field":
      return <Field time={time} progress={progress} view={view} />;
    case "night":
      return <Sky time={time} />;
    case "eye": {
      const closing =
        start < 10
          ? ease(time, 5.1, 5.84)
          : start > 640
            ? ease(time, 642, 643.5)
            : start > 238 && start < 290
              ? ease(progress, 0.19, 0.46)
              : 0;
      return (
        <EditorialEye
          cx={960}
          cy={551}
          scale={3.42 + progress * 0.47}
          openAmount={1 - closing}
          reflectionOpacity={0.8}
          shadowSweepX={progress * 2 - 1}
          fullFrameSkin
        />
      );
    }
    case "valley":
    case "close":
    case "practice": {
      const ending = view === "close";
      const guided = view === "practice";
      const opening = start === 0;
      const dawn = ending ? 1 : guided ? ease(time, 669, 697) : 0.1;
      const size = opening
        ? 0.94 + 0.06 * progress
        : guided
          ? 0.9 - 0.34 * ease(time, 685, 700)
          : ending
            ? 0.56 - 0.2 * ease(time, 707, 743)
            : 0.82;
      return (
        <>
          <Valley time={time} sunrise={dawn} sunX={opening ? 1394 : 960} />
          <g transform={`translate(0 ${330 - 345 * size})`}>
            <ellipse
              cx={opening ? 1394 : 960}
              cy={345 * size + 558}
              rx={468 * size}
              ry={28 * size}
              fill={ink}
            />
            <Seeker
              time={time}
              x={opening ? 1394 : 960}
              scale={size}
              light={guided ? ease(time, 670.8, 672) : ending ? 1 : 0}
            />
          </g>
        </>
      );
    }
    case "scan": {
      const y =
        start < 16.2
          ? 40 - 92 * ease(time, 11.7, 12.4) - 190 * ease(time, 13.3, 14)
          : 286 - 552 * progress;
      return (
        <>
          <Sky time={time} />
          <Seeker time={time} scan={y} />
        </>
      );
    }
    case "slices":
      return (
        <>
          <Sky time={time} />
          <Seeker time={time} light={0.8} />
          {range(15).map((i) => (
            <rect
              key={i}
              x={i * 128}
              y="0"
              width={116 * ease(progress, i * 0.038, 0.33 + i * 0.038)}
              height="1080"
              fill={ink}
              opacity=".91"
            />
          ))}
        </>
      );
    case "whole":
      return (
        <>
          <Sky time={time} />
          <Seeker
            time={time}
            light={ease(progress, 0, 0.21)}
            scale={1.06 - 0.22 * progress}
          />
          <circle
            cx="960"
            cy="540"
            r={428 + progress * 410}
            fill="none"
            stroke={gold}
            opacity={1 - progress}
            strokeWidth="2"
          />
        </>
      );
    case "wall":
      return (
        <>
          <Valley time={time} />
          <Seeker time={time} scale={0.76} />
          <Wall
            built={
              start < 27
                ? ease(time, 16.2, 26.34)
                : start < 43
                  ? 0.72 + 0.28 * ease(progress, 0, 0.78)
                  : 1 - ease(time, 74.8, 77.18)
            }
          />
        </>
      );
    case "doors":
      return <Doorways time={time} />;
    case "dual":
      return (
        <>
          <Sky time={time} />
          <circle cx="502" cy="536" r="332" fill="url(#aureole)" />
          {range(15).map((i) => (
            <ellipse
              key={i}
              cx="502"
              cy="536"
              rx="325"
              ry={110 + i * 7}
              fill="none"
              stroke={gold}
              strokeWidth="2"
              transform={`rotate(${time * 3 + i * 12} 502 536)`}
            />
          ))}
          <Seeker
            time={time}
            x={1418}
            scale={0.89}
            light={ease(progress, 0.35, 0.74)}
          />
          <path d="M901 516H1019M901 558H1019" stroke={ivory} strokeWidth="8" />
        </>
      );
    case "split":
      return <Mirror time={time} />;
    case "critic":
      return <Clipboard time={time} />;
    case "gap":
      return <Ravine time={time} />;
    case "seal":
      return <Pair time={time} />;
    case "church":
      return <Cathedral time={time} />;
  }
}

const isMiniature = (view: View): view is MiniatureView =>
  view === "moon" ||
  view === "meditator" ||
  view === "parvati" ||
  view === "book";

// A change in the narration or title can still be part of a single moving shot.
const shots = score.filter(([, view], i) => view !== score[i - 1]?.[1]);

// Center each overlap on the original speech cue. Both shots stay live and
// the upper layer fades over a fully opaque lower layer.
const boundaries = shots.map(([start, view], index) => {
  const previous = shots[index - 1];
  if (!previous) return { half: 0, framed: false };
  const framed = isMiniature(view) && isMiniature(previous[1]);
  const desired = start >= 629 ? 0.85 : framed ? 0.6 : 0.5;
  const gap = Math.min(
    start - previous[0],
    (shots[index + 1]?.[0] ?? Infinity) - start,
  );
  return { half: Math.min(desired, gap * 0.2), framed };
});

const windows = shots.map(([start, view], index) => {
  const end = shots[index + 1]?.[0] ?? 743.93;
  const enter = boundaries[index];
  const exit = boundaries[index + 1] ?? { half: 0, framed: false };
  return {
    start,
    view,
    end,
    enter,
    exit,
    from: start - enter.half,
    to: end + exit.half,
  };
});

export const Picture = ({ time }: { time: number }) => {
  const cueIndex = score.findIndex(
    (_, i) => time < (score[i + 1]?.[0] ?? Infinity),
  );
  const [cueStart, cueView, title, context] = score[cueIndex];
  const cueEnd = score[cueIndex + 1]?.[0] ?? Infinity;
  const titleFade = Math.min(0.58, (cueEnd - cueStart) * 0.19);
  const titleOpacity =
    (cueStart === 0 ? 1 : ease(time, cueStart, cueStart + titleFade)) *
    (1 - ease(time, cueEnd - titleFade, cueEnd));
  const left = isMiniature(cueView) || cueView === "trap" || cueStart === 0;

  return (
    <AbsoluteFill style={{ background: ink, overflow: "hidden" }}>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <ArtDefs />
      </svg>
      {windows.map(({ start, view, end, enter, exit, from, to }) => {
        // Mount painted assets early so Studio can decode them before the first visible frame.
        if (time < from - (isMiniature(view) ? 0.7 : 0) || time >= to)
          return null;
        const mix = enter.half ? ease(time, from, start + enter.half) : 1;
        const progress = Math.max(0, (time - from) / (to - from));
        const framedMix =
          enter.framed && time < start + enter.half
            ? mix
            : exit.framed
              ? ease(time, end - exit.half, to)
              : 0;
        // Defocus only the changing painting. The arch and lettering stay sharp.
        const blur = 22 * Math.sin(Math.PI * framedMix) ** 2;
        const miniature = isMiniature(view);
        return (
          <AbsoluteFill key={start} style={{ background: ink, opacity: mix }}>
            <svg
              viewBox="0 0 1920 1080"
              style={{
                position: "absolute",
                inset: 0,
                fontFamily: DOC_FONTS.serif,
              }}
            >
              {miniature ? (
                <Sky time={time} />
              ) : (
                scene(view, start, time, progress)
              )}
            </svg>
            {miniature && (
              <Miniature view={view} progress={progress} blur={blur} />
            )}
            {miniature && (
              <AbsoluteFill
                style={{
                  background:
                    "linear-gradient(90deg,#051124db, #06122691 46%,transparent 68%)",
                }}
              />
            )}
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse, transparent 45%, rgba(2,6,16,.54) 107%),linear-gradient(165deg,rgba(225,127,75,.04),rgba(245,150,62,.09))",
        }}
      />
      {title && (
        <>
          {!isMiniature(cueView) && (
            <AbsoluteFill
              style={{
                background: left
                  ? "linear-gradient(90deg,#051124db, #06122691 46%,transparent 68%)"
                  : "#03091988",
                opacity: titleOpacity,
              }}
            />
          )}
          <svg
            viewBox="0 0 1920 1080"
            style={{
              position: "absolute",
              inset: 0,
              fontFamily: DOC_FONTS.serif,
            }}
          >
            <CaptionTitle
              title={title}
              context={context}
              left={left}
              opacity={titleOpacity}
            />
          </svg>
        </>
      )}
    </AbsoluteFill>
  );
};

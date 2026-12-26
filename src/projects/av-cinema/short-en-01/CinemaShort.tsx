import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  type CalculateMetadataFunction,
} from "remotion";

type Props = { captions: Caption[]; audioSrc: string };
const image = (name: string) => staticFile(`shared/images/cinema/${name}.png`);

export const cinemaMetadata: CalculateMetadataFunction<Props> = async () => {
  const response = await fetch(staticFile("av-cinema/short-en-01/script.json"));
  if (!response.ok) throw new Error("Missing English Short script");
  const { captions, audioSrc } = (await response.json()) as Props;
  return { props: { captions, audioSrc } };
};

const ramp = (time: number, start: number, end: number) =>
  interpolate(time, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// Frames on the two original contact sheets are numbered in reading order.
const projections = [
  [2.25, 0],
  [4.24, 1],
  [5.08, 2],
  [6, 3],
  [6.68, 4],
  [8.37, 5],
  [11.58, -1],
  [12.66, 1],
  [15.07, -1],
  [16.24, 0],
  [16.96, 2],
  [17.62, 4],
  [18.6, -1],
  [24.76, 4],
  [26.68, -1],
  [39.52, 4],
  [40.72, -1],
];

const Theatre = ({ time }: { time: number }) => {
  const [start, cell] = projections.filter(([at]) => time >= at).pop() ?? [
    0, -1,
  ];
  const age = time - start;
  const zoom =
    time < 21
      ? 1.01 + 0.26 * ramp(time, 0, 8) - 0.21 * ramp(time, 8, 21)
      : 1.26 - 0.1 * ramp(time, 24, 27) - 0.15 * ramp(time, 39, 42);
  return (
    <AbsoluteFill
      style={{ transform: `scale(${zoom})`, transformOrigin: "50% 53%" }}
    >
      <Img src={image("hall")} style={{ width: "100%", height: "100%" }} />
      <div
        style={{
          position: "absolute",
          left: "16.25%",
          top: "42.95%",
          width: "67.5%",
          height: "20.42%",
          overflow: "hidden",
          boxShadow: cell < 0 ? "0 0 100px #ffdc8e55" : "0 0 75px #0008",
        }}
      >
        {cell >= 0 && (
          <AbsoluteFill
            style={{
              transform: `scale(${1.05 + age * 0.047}) translateY(${Math.sin(age) * 2}%)`,
              opacity: 0.94 + 0.035 * Math.sin(time * 47),
            }}
          >
            <Img
              src={image("film")}
              style={{
                position: "absolute",
                width: "200%",
                height: "300%",
                left: cell % 2 ? "-100%" : 0,
                top: `${-100 * Math.floor(cell / 2)}%`,
              }}
            />
          </AbsoluteFill>
        )}
      </div>
    </AbsoluteFill>
  );
};

// The viewer, the projector and the reflection share the same amber light.
const shots = [
  { start: 20.96, end: 24.97, cell: 2 },
  { start: 26.55, end: 29.91, cell: 0 },
  { start: 29.61, end: 32.83, cell: 3 },
  { start: 32.53, end: 35.91, cell: 1 },
  { start: 35.61, end: 39.7, cell: 0 },
];

export const CinemaShort = ({ captions, audioSrc }: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const cue = captions.find(
    (c) => time * 1000 >= c.startMs && time * 1000 < c.endMs,
  );
  return (
    <AbsoluteFill style={{ background: "#100d0a", overflow: "hidden" }}>
      {audioSrc && <Audio src={staticFile(audioSrc)} />}
      <Audio src={staticFile("av-cinema/short-en-01/bgm.mp3")} volume={0.05} />
      <Theatre time={time} />
      {shots.map(({ start, end, cell }) => {
        if (time < start || time >= end) return null;
        const progress = ramp(time, start, end);
        const scale = 1.02 + 0.16 * (cell === 3 ? 1 - progress : progress);
        return (
          <AbsoluteFill
            key={start}
            style={{
              opacity:
                ramp(time, start, start + 0.29) *
                (cell === 2 || end === 39.7 ? 1 - ramp(time, end - 0.29, end) : 1),
              transform: `scale(${scale})`,
            }}
          >
            <Img
              src={image("viewer")}
              style={{
                position: "absolute",
                height: "200%",
                width: "237%",
                left: cell % 2 ? "-127.75%" : "-9.25%",
                top: cell >= 2 ? "-100%" : 0,
              }}
            />
          </AbsoluteFill>
        );
      })}
      {Array.from({ length: 45 }, (_, index) => {
        const size = 1 + 4 * random(index);
        return (
          <div
            key={index}
            style={{
              position: "absolute",
              background: "#ffe3ac",
              borderRadius: "50%",
              width: size,
              height: size,
              opacity: 0.24 + 0.18 * Math.sin(time * 1.8 + index),
              left:
                random("x" + index) * 1080 + 22 * Math.sin(time * 0.48 + index),
              top: (random("y" + index) * 1900 + 1900 - time * size * 4) % 1900,
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(transparent 58%, rgba(8,5,7,.72) 75%, #08050670 100%)",
        }}
      />
      {cue && (
        <div
          style={{
            position: "absolute",
            top: 1285,
            height: 230,
            left: 80,
            right: 122,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontFamily: "Georgia, serif",
            fontSize: 74,
            lineHeight: 1.1,
            textWrap: "balance",
            textShadow: "0 3px 12px black, 0 1px 4px black",
            transform: `translateY(${10 * (1 - ramp(time, cue.startMs / 1000, cue.startMs / 1000 + 0.12))}px)`,
          }}
        >
          <span>
            {cue.text
              .split(
                /(cinema screen|screen|awareness|consciousness|burn|wet|movie|worlds|Shaiva|fire|ocean)/gi,
              )
              .map((part, i) => (
                <span
                  key={i}
                  style={{
                    color: i % 2 ? "#ffcf80" : "#fffaf0",
                    fontStyle: i % 2 ? "italic" : "normal",
                  }}
                >
                  {part}
                </span>
              ))}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

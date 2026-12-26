import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  Audio,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type StoryProps = { captions: Caption[] };
export type Shot = [seconds: number, panel: number];
type Story = StoryProps & {
  episode: string;
  artwork?: string;
  shots: Shot[];
  accent: string;
  emphasis: RegExp;
  children?: React.ReactNode;
};

export const progress = (time: number, start: number, end: number) =>
  Math.min(1, Math.max(0, (time - start) / (end - start)));

const smooth = (value: number) => value * value * (3 - 2 * value);

export const PortraitStory = ({
  episode,
  artwork = episode,
  shots,
  accent,
  emphasis,
  captions,
  children,
}: Story) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const time = frame / fps;
  const cue = captions.find(
    (c) => c.startMs <= time * 1000 && c.endMs > time * 1000,
  );
  const folder = "av-english-shorts/short-en-" + episode;
  return (
    <AbsoluteFill style={{ backgroundColor: "#111014", overflow: "hidden" }}>
      <Audio src={staticFile("audio/" + folder + "/voiceover.wav")} />
      <Audio src={staticFile("audio/" + folder + "/bgm.mp3")} volume={0.05} />
      {shots.map(([start, panel], index) => {
        const end = shots[index + 1]?.[0] ?? durationInFrames / fps;
        const fade = Math.min(0.7, (end - start) * 0.26);
        if (time < start || time >= end + 0.7) return null;
        const position = smooth(progress(time, start, end + 0.7));
        const zoom = 1.06 + (index % 2 ? 1 - position : position) * 0.13;
        // Each quadrant holds a full portrait. Cover it without stretching the artwork.
        const x = panel % 2 ? 75 : 25;
        const y = panel < 2 ? 25 : 75;
        return (
          <AbsoluteFill
            key={start}
            style={{
              opacity: index === 0 ? 1 : smooth(progress(time, start, start + fade)),
              transform: `translateX(${(position - 0.5) * 4 * (index % 2 ? 1 : -1)}%) scale(${zoom})`,
            }}
          >
            <Img
              src={staticFile(`av-english-shorts/short-en-${episode}/assets/${artwork}.png`)}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                minWidth: "200%",
                height: "200%",
                transform: `translate(-${x}%, -${y}%)`,
              }}
            />
          </AbsoluteFill>
        );
      })}
      {children}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(transparent 48%, rgba(6,7,12,.74) 74%, rgba(6,7,12,.35))",
        }}
      />
      {cue && (
        <div
          style={{
            position: "absolute",
            top: 1260,
            left: 76,
            right: 128,
            height: 245,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontFamily: "Georgia, serif",
            fontSize: cue.text.length > 26 ? 68 : 76,
            lineHeight: 1.12,
            textWrap: "balance",
            textShadow: "0 3px 12px #000, 0 1px 4px #000",
            transform: `translateY(${9 * (1 - smooth(progress(time, cue.startMs / 1000, cue.startMs / 1000 + 0.12)))}px)`,
          }}
        >
          <span>
            {cue.text.split(emphasis).map((part, i) => (
              <span
                key={i}
                style={{
                  color: i % 2 ? accent : "#fffaf1",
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

export const Focus = ({
  from,
  to,
  children,
}: {
  from: number;
  to: number;
  children: React.ReactNode;
}) => {
  const time = useCurrentFrame() / useVideoConfig().fps;
  if (time < from || time >= to) return null;
  const fade =
    smooth(progress(time, from, from + 0.45)) *
    (1 - smooth(progress(time, to - 0.45, to)));
  return (
    <div
      style={{
        position: "absolute",
        top: 240,
        left: 60,
        right: 90,
        textAlign: "center",
        color: "#fff5d9",
        font: "italic 54px Georgia",
        textShadow: "0 2px 10px #000, 0 2px 26px #000",
        opacity: fade,
        transform: `translateY(${16 * (1 - fade)}px)`,
      }}
    >
      {children}
    </div>
  );
};

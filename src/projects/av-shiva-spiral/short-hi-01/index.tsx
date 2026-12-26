import React, { useLayoutEffect, useRef } from "react";
import {
  AbsoluteFill,
  Audio,
  getRemotionEnvironment,
  useCurrentScale,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  type CalculateMetadataFunction,
} from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import type { Caption } from "@remotion/captions";
import { loadFont } from "@remotion/google-fonts/TiroDevanagariHindi";
import { DEVANAGARI_FONT_FAMILY } from "../../av-legacy-short-hi/short-hi-01/scenes/constants";
import { paintFrame } from "./film";
import { ease, paperTexture } from "./ink";

const { fontFamily } = loadFont("normal", {
  subsets: ["devanagari"],
  weights: ["400"],
});
export const SPIRAL_FPS = 60;
export const SPIRAL_AUDIO = "av-shiva-spiral/short-hi-01/voiceover.wav";
export const SPIRAL_DATA = "av-shiva-spiral/short-hi-01";
export type Phrase = {
  start: number;
  end: number;
  focus: number;
  words: Caption[];
};
type Props = { phrases?: Phrase[]; audioSrc: string; score: boolean };

const Line: React.FC<{ cue: Phrase; now: number }> = ({ cue, now }) => {
  const count = cue.words.reduce((n, w) => n + w.text.length, 0);
  const accent = cue.words[cue.focus];
  const entered = cue.start === 0 ? 1 : ease(now, cue.start, cue.start + 120);
  const leaving = ease(now, cue.end - 85, cue.end);
  const large = cue.words.length < 3;
  const size = large ? 108 : count > 26 ? 65 : count > 21 ? 73 : 83;
  return (
    <div
      lang="hi"
      style={{
        position: "absolute",
        width: 870,
        left: 78,
        top: 1376,
        height: 240,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        transform: `translateY(${(1 - entered - leaving) * 4}px)`,
        opacity: (0.58 + 0.42 * entered) * (1 - 0.48 * leaving),
      }}
    >
      <div
        style={{
          fontFamily: `"${fontFamily}", ${DEVANAGARI_FONT_FAMILY}`,
          fontSize: size,
          textShadow: "0 4px 12px #000,0 2px 28px #000",
          color: "#fff4d6",
          lineHeight: 1.29,
          textAlign: "center",
          textWrap: "balance",
          WebkitTextStroke: "1px currentColor",
        }}
      >
        {cue.words.map((word, i) => (
          <span
            key={i}
            style={{
              color:
                i === cue.focus && now >= accent.startMs - 66
                  ? "#ffbd60"
                  : undefined,
            }}
          >
            {word.text}
          </span>
        ))}
      </div>
    </div>
  );
};

const Paper = React.memo(function Paper() {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!;
    c.fillStyle = c.createPattern(paperTexture(), "repeat")!;
    c.fillRect(0, 0, 1080, 1920);
  }, []);
  return (
    <>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to bottom, transparent 58.33%, #020b17dc 72.92%, #020b17ee 87.5%)",
        }}
      />
      <canvas
        ref={ref}
        width={1080}
        height={1920}
        style={{
          position: "absolute",
          inset: 0,
          mixBlendMode: "overlay",
          opacity: 0.29,
        }}
      />
    </>
  );
});

export const ShivaSpiral: React.FC<Props> = ({ phrases, audioSrc, score }) => {
  const frame = useCurrentFrame(),
    { fps } = useVideoConfig(),
    t = frame / fps;
  // Rasterize at the size Studio actually displays. Export always uses
  // the full portrait canvas, independent of the preview zoom.
  const scale = useCurrentScale();
  const units = getRemotionEnvironment().isRendering
    ? 120
    : Math.max(32, Math.min(120, Math.ceil(scale * 120)));
  const canvas = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    paintFrame(canvas.current!.getContext("2d")!, t);
  }, [t, units]);
  const line = phrases?.find(
    (cue) => cue.start <= t * 1000 && cue.end > t * 1000,
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#020b17" }}>
      <canvas
        width={9 * units}
        height={16 * units}
        ref={canvas}
        style={{ width: 1080, height: 1920 }}
      />
      <Paper />
      {line ? <Line cue={line} now={t * 1000} /> : null}
      <Audio src={staticFile(audioSrc)} />
      {score ? (
        <Audio
          src={staticFile("av-shiva-spiral/short-hi-01/score.wav")}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <ShivaSpiral
    phrases={props.spiralPhrases as Phrase[] | undefined}
    audioSrc={(props.audioSrc as string) || SPIRAL_AUDIO}
    score={props.hasBgm !== false}
  />
);

export const calculateVideoMetadata: CalculateMetadataFunction<Record<string, unknown>> = async ({
  props,
}) => {
  const spiralAudioSrc = (props.audioSrc as string) || SPIRAL_AUDIO;
  const [timelineRes, duration] = await Promise.all([
    fetch(staticFile(`${SPIRAL_DATA}/timeline.json`)),
    getAudioDurationInSeconds(staticFile(spiralAudioSrc)),
  ]);
  if (!timelineRes.ok || Math.abs(duration - 48.013312) > 1 / 30) {
    throw new Error("Check Shiva Spiral data and voiceover alignment.");
  }
  const spiralPhrases = (await timelineRes.json()) as Phrase[];
  return {
    fps: SPIRAL_FPS,
    durationInFrames: Math.ceil(duration * SPIRAL_FPS),
    props: {
      ...props,
      audioSrc: spiralAudioSrc,
      spiralPhrases,
    },
  };
};

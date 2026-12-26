import React from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Caption } from "@remotion/captions";
import type { AVScriptData } from "../../av-legacy-short-hi/short-hi-01/BookShort";
import { DEVANAGARI_FONT_FAMILY as hindi } from "../../av-legacy-short-hi/short-hi-01/scenes/constants";
import { NeoVedantaDefs } from "../long-en/NeoVedantaDefs";
import { Shot } from "./Shots";
import { Defs, gold, ink, cream } from "./Art";

export type GunaProps = { script: AVScriptData; captions?: Caption[] };
const source = "av-gunas/short-hi-01/AY-YT-Short-hi-three-guna.m4a";
export const gunaMetadata = async (
  props: Record<string, unknown>,
  fps: number,
) => {
  const [story, words] = await Promise.all(
    ["script.json", "captions.json"].map((file) =>
      fetch(staticFile("av-gunas/short-hi-01/" + file)),
    ),
  );
  if (!story.ok || !words.ok)
    throw Error("Missing Hindi three-guna script or captions");
  const script: AVScriptData = await story.json();
  const captions: Caption[] = await words.json();
  const seconds = script.scenes[script.scenes.length - 1].end;
  return {
    durationInFrames: Math.ceil(seconds * fps),
    props: {
      ...props,
      script,
      captions,
      audioSrc: source,
      audioDurationSec: seconds,
      hasBgm: false,
    },
  };
};

const Words = ({ captions, ms }: { captions: Caption[]; ms: number }) => {
  const next = captions.findIndex((c) => c.startMs > ms);
  const current = next === -1 ? captions.length - 1 : Math.max(0, next - 1);
  let a = current,
    b = current;
  while (a > 0 && !captions[a - 1].pageBreakAfter) a--;
  while (b < captions.length - 1 && !captions[b].pageBreakAfter) b++;
  const page = captions.slice(a, b + 1);
  const length = page.map((c) => c.text).join("").length;
  return (
    <div
      lang="hi"
      style={{
        position: "absolute",
        left: 48,
        width: 920,
        top: 1350,
        height: 232,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: hindi,
        fontWeight: 700,
        fontSize: length > 25 ? 74 : length > 20 ? 80 : 91,
        lineHeight: 1.2,
        color: cream,
        textAlign: "center",
        textShadow: "0 4px 12px #05091d",
      }}
    >
      <div style={{ textWrap: "balance" }}>
        {page.map((c, i) => (
          <React.Fragment key={c.startMs}>
            {i > 0 ? " " : ""}
            <span
              style={{
                whiteSpace: "nowrap",
                color: a + i === current && ms < c.endMs + 65 ? gold : cream,
              }}
            >
              {c.text.trim()}
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export const ThreeGuna: React.FC<GunaProps> = ({ script, captions = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const scene = script.scenes.filter((s) => s.start <= time).pop();
  if (!scene || !captions.length) throw Error("Missing Three Guna timeline");
  // Paired scenes continue the same camera move across narration beats.
  const firstBeat =
    ({ 7: 6, 12: 11, 16: 15 } as Record<number, number>)[scene.id] ?? scene.id;
  const start =
    script.scenes.find((s) => s.id === firstBeat)?.start ?? scene.start;
  return (
    <AbsoluteFill style={{ background: ink }}>
      <Audio src={staticFile(source)} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <Defs />
        <NeoVedantaDefs />
        <Shot id={scene.id} t={time - scene.start} elapsed={time - start} />
      </svg>
      <Words captions={captions} ms={Math.round(1000 * time)} />
    </AbsoluteFill>
  );
};

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <ThreeGuna
    script={props.script as AVScriptData}
    captions={props.captions as Caption[] | undefined}
  />
);

import React from "react";
import { AbsoluteFill, Audio, Series, staticFile, useVideoConfig } from "remotion";
import { ShortCaptions, type TimedWord } from "./ShortCaptions";
import { COLORS } from "./scenes/constants";
import type { SceneComponentProps } from "./scenes/Shared";
import { Scene01 } from "./scenes/Scene01";
import { Scene02 } from "./scenes/Scene02";
import { Scene03 } from "./scenes/Scene03";
import { Scene04 } from "./scenes/Scene04";
import { Scene05 } from "./scenes/Scene05";
import { Scene06 } from "./scenes/Scene06";

export interface AVScriptScene {
  readonly id: number;
  readonly start: number;
  readonly end: number;
  readonly narration: string;
  readonly visual: string;
}

export interface AVScriptData {
  readonly title: string;
  readonly description?: string;
  readonly aspectRatio?: string;
  readonly style?: string;
  readonly scenes: readonly AVScriptScene[];
}

export interface AVShortProps {
  readonly script: AVScriptData;
  readonly transcript: string;
  readonly wordTimestamps?: readonly TimedWord[];
  readonly audioDurationSec: number;
  readonly audioSrc: string;
  readonly hasBgm?: boolean;
  readonly bgmSrc?: string;
}

const VISUAL_LEAD_FRAMES = 4;

const SCENE_COMPONENTS: Readonly<Record<number, React.FC<SceneComponentProps>>> = {
  1: Scene01,
  2: Scene02,
  3: Scene03,
  4: Scene04,
  5: Scene05,
  6: Scene06,
};

export const BookShort: React.FC<AVShortProps> = ({
  script,
  transcript,
  wordTimestamps,
  audioDurationSec,
  audioSrc = "audio/AV-YT-Short-hi/voiceover.wav",
  hasBgm = false,
  bgmSrc,
}) => {
  const { fps, durationInFrames: compositionFrames } = useVideoConfig();
  const totalFrames = Math.max(
    compositionFrames,
    Math.round(audioDurationSec * fps)
  );

  const sceneTimings = React.useMemo(() => {
    const scenes = script.scenes;
    return scenes.map((scene, index) => {
      const isFirst = index === 0;
      const isLast = index === scenes.length - 1;

      const rawStartFrame = Math.round(scene.start * fps);
      const startFrame = isFirst
        ? 0
        : Math.max(0, rawStartFrame - VISUAL_LEAD_FRAMES);

      const nextScene = scenes[index + 1];
      const endFrame = isLast
        ? totalFrames
        : Math.max(
            startFrame + 1,
            Math.round((nextScene?.start ?? scene.end) * fps) - VISUAL_LEAD_FRAMES
          );

      return {
        scene,
        durationInFrames: Math.max(1, endFrame - startFrame),
      };
    });
  }, [script.scenes, fps, totalFrames]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      <Series>
        {sceneTimings.map(({ scene, durationInFrames }) => {
          const SceneComponent = SCENE_COMPONENTS[scene.id] ?? Scene01;
          return (
            <Series.Sequence
              key={scene.id}
              durationInFrames={durationInFrames}
            >
              <SceneComponent durationInFrames={durationInFrames} />
            </Series.Sequence>
          );
        })}
      </Series>

      <ShortCaptions
        transcript={transcript}
        audioDurationSec={audioDurationSec}
        wordTimestamps={wordTimestamps}
      />

      {audioSrc ? <Audio src={staticFile(audioSrc)} volume={1} /> : null}
      {hasBgm && bgmSrc ? (
        <Audio src={staticFile(bgmSrc)} volume={0.14} loop />
      ) : null}
    </AbsoluteFill>
  );
};

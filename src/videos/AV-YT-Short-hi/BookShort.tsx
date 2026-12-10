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
import { Scene07 } from "./scenes/Scene07";
import { Scene08 } from "./scenes/Scene08";
import { Scene09 } from "./scenes/Scene09";
import { Scene10 } from "./scenes/Scene10";
import { Scene11 } from "./scenes/Scene11";
import { Scene12 } from "./scenes/Scene12";
import { Scene13 } from "./scenes/Scene13";
import { Scene14 } from "./scenes/Scene14";

export interface AVScriptScene {
  readonly id: number;
  readonly start: number;
  readonly end: number;
  readonly narration: string;
  readonly visual: string;
  readonly highlight?: string;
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
  7: Scene07,
  8: Scene08,
  9: Scene09,
  10: Scene10,
  11: Scene11,
  12: Scene12,
  13: Scene13,
  14: Scene14,
};

export const BookShort: React.FC<AVShortProps> = ({
  script,
  transcript,
  wordTimestamps,
  audioDurationSec,
  audioSrc = "audio/AV-YT-Short-hi/voiceover_2min.wav",
  hasBgm = true,
  bgmSrc = "audio/AV-YT-Short-hi/bgm.mp3",
}) => {
  const { fps, durationInFrames: compositionFrames } = useVideoConfig();
  const totalFrames = Math.max(
    compositionFrames,
    Math.round(audioDurationSec * fps),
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
            Math.round((nextScene?.start ?? scene.end) * fps) - VISUAL_LEAD_FRAMES,
          );

      return {
        scene,
        durationInFrames: Math.max(1, endFrame - startFrame),
      };
    });
  }, [script.scenes, fps, totalFrames]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.backgroundDeep }}>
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
        <Audio src={staticFile(bgmSrc)} volume={1} />
      ) : null}
    </AbsoluteFill>
  );
};

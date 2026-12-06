import { Audio } from "@remotion/media";
import React, { useMemo } from "react";
import { AbsoluteFill, Series, staticFile, useVideoConfig } from "remotion";
import { ShortCaptions } from "./ShortCaptions";
import { COLORS } from "./scenes/constants";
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

export type AVScriptScene = {
  readonly id: number;
  readonly start: number;
  readonly end: number;
  readonly narration: string;
  readonly visual: string;
};

export type AVScriptData = {
  readonly title: string;
  readonly description?: string;
  readonly aspectRatio?: string;
  readonly style?: string;
  readonly scenes: readonly AVScriptScene[];
};

export type AVShortProps = {
  readonly script: AVScriptData;
  readonly transcript: string;
  readonly audioDurationSec: number;
  readonly audioSrc: string;
  readonly hasBgm?: boolean;
  readonly bgmSrc?: string;
};

const VISUAL_LEAD_FRAMES = 4;

const SCENE_COMPONENTS: Record<number, React.FC> = {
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
  audioDurationSec,
  audioSrc = "audio/AV-YT-Short-hi/voiceover.m4a",
  hasBgm = false,
  bgmSrc = "audio/AV-YT-Short-hi/bgm.mp3",
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  // Compute exact contiguous frame durations from script.json start/end timings
  // with a 4-frame visual lead on Scenes 2-14, strictly summing to durationInFrames.
  const timedScenes = useMemo(() => {
    const scenes = script.scenes;
    if (scenes.length === 0) return [];

    const startFrames = scenes.map((scene, idx) =>
      idx === 0
        ? 0
        : Math.min(
            durationInFrames - (scenes.length - idx),
            Math.max(1, Math.round(scene.start * fps) - VISUAL_LEAD_FRAMES),
          ),
    );

    return scenes.map((scene, idx) => {
      const startFrame = startFrames[idx];
      const endFrame =
        idx === scenes.length - 1 ? durationInFrames : startFrames[idx + 1];
      return {
        scene,
        durationInFrames: Math.max(1, endFrame - startFrame),
      };
    });
  }, [script.scenes, fps, durationInFrames]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      <Audio src={staticFile(audioSrc)} volume={1} />
      {hasBgm ? <Audio src={staticFile(bgmSrc)} volume={0.1} loop /> : null}

      <Series>
        {timedScenes.map(({ scene, durationInFrames: sceneFrames }) => {
          const SceneComponent = SCENE_COMPONENTS[scene.id];
          return (
            <Series.Sequence
              key={scene.id}
              name={`Scene ${scene.id} (${scene.start}s-${scene.end}s)`}
              durationInFrames={sceneFrames}
            >
              {SceneComponent ? <SceneComponent /> : null}
            </Series.Sequence>
          );
        })}
      </Series>

      <ShortCaptions
        transcript={transcript}
        audioDurationSec={audioDurationSec}
      />
    </AbsoluteFill>
  );
};

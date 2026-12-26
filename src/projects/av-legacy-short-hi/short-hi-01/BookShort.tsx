import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  Series,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { ShortCaptions, type TimedWord } from '../../../components/captions/ShortCaptions';
import { CLAMP, COLORS } from "./scenes/constants";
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

export type ShortEpisodeId = "legacy";

export interface AVShortProps {
  readonly episode?: ShortEpisodeId;
  readonly artwork?: "shrine" | "lotus";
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
};

export const BookShort: React.FC<AVShortProps> = (props) => {
  return <LegacyBookShort {...props} />;
};

const LegacyBookShort: React.FC<AVShortProps> = ({
  script,
  transcript,
  wordTimestamps,
  audioDurationSec,
  audioSrc = "av-legacy-short-hi/short-hi-01/voiceover.wav",
  hasBgm = true,
  bgmSrc = "av-legacy-short-hi/short-hi-01/assets/tanpura-drone.mp3",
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
        startFrame,
        sceneStartSec: startFrame / fps,
        durationInFrames: Math.max(1, endFrame - startFrame),
      };
    });
  }, [script.scenes, fps, totalFrames]);

  // Dynamic tanpura volume ducking keyed to global timeline seconds so narration
  // always remains primary and Scene K (82.4s -> 85.85s) drops to near-silence.
  const tanpuraVolumeAtSec = React.useCallback(
    (sec: number) => {
      const fadeIn = interpolate(sec, [0, 1.2], [0, 1], CLAMP);
      const fadeOut = interpolate(
        sec,
        [Math.max(0, audioDurationSec - 1.6), audioDurationSec],
        [1, 0],
        CLAMP,
      );

      // Gentle contemplative lift during the Scene G mystery transition
      const hookLift = interpolate(
        sec,
        [47.8, 49.0, 51.8, 52.8],
        [0, 0.025, 0.025, 0],
        CLAMP,
      );

      // Deep duck during the two-second direct experience (79.2s -> 85.9s)
      const silenceDuck = interpolate(
        sec,
        [79.2, 82.4, 85.7, 86.4],
        [1, 0.12, 0.12, 1],
        { ...CLAMP, easing: Easing.inOut(Easing.sin) },
      );

      // Base level ~0.068 sits ~23-25 dB below the -24.4 LUFS voiceover
      return Math.max(0, (0.068 + hookLift) * silenceDuck * fadeIn * fadeOut);
    },
    [audioDurationSec],
  );

  // Soft bronze temple bowl accents (CC0-1.0 temple-bowl.mp3, 5.75s)
  const bowlCues = React.useMemo(
    () => [
      { id: "bowl-sanctum", startSec: 10.1, peakVolume: 0.075 },
      { id: "bowl-unmesh", startSec: 42.45, peakVolume: 0.068 },
      { id: "bowl-return", startSec: 85.9, peakVolume: 0.075 },
    ],
    [],
  );

  // tanpura-drone.mp3 is 49.0s long; two crossfaded segments cover 90.28s cleanly
  const seg1End = Math.min(totalFrames, Math.round(47.5 * fps));
  const crossfade = 18;
  const seg2From = Math.max(0, seg1End - crossfade);
  const seg2Dur = Math.max(1, totalFrames - seg2From);
  const bowlFrames = Math.min(Math.floor(5.6 * fps), totalFrames);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.espressoVoid }}>
      <Series>
        {sceneTimings.map(({ scene, sceneStartSec, durationInFrames }) => {
          const SceneComponent = SCENE_COMPONENTS[scene.id];
          if (!SceneComponent) {
            throw new Error(
              `Unknown scene id ${scene.id} in AV-YT-Short-hi script.json`,
            );
          }
          return (
            <Series.Sequence
              key={scene.id}
              durationInFrames={durationInFrames}
            >
              <SceneComponent
                durationInFrames={durationInFrames}
                sceneStartSec={sceneStartSec}
              />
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
        <>
          <Sequence durationInFrames={seg1End}>
            <Audio
              src={staticFile(bgmSrc)}
              volume={(f) => {
                const segOut = interpolate(
                  f,
                  [Math.max(0, seg1End - crossfade), seg1End],
                  [1, 0],
                  CLAMP,
                );
                return tanpuraVolumeAtSec(f / fps) * segOut;
              }}
            />
          </Sequence>
          {totalFrames > seg2From ? (
            <Sequence from={seg2From} durationInFrames={seg2Dur}>
              <Audio
                src={staticFile(bgmSrc)}
                volume={(f) => {
                  const segIn = interpolate(f, [0, crossfade], [0, 1], CLAMP);
                  return tanpuraVolumeAtSec((seg2From + f) / fps) * segIn;
                }}
              />
            </Sequence>
          ) : null}
        </>
      ) : null}

      {hasBgm
        ? bowlCues.map((cue) => {
            const from = Math.round(cue.startSec * fps);
            const dur = Math.min(bowlFrames, Math.max(1, totalFrames - from));
            if (from >= totalFrames) return null;
            return (
              <Sequence key={cue.id} from={from} durationInFrames={dur}>
                <Audio
                  src={staticFile("av-legacy-short-hi/short-hi-01/assets/temple-bowl.mp3")}
                  volume={(f) => {
                    const fadeIn = interpolate(f, [0, 8], [0, 1], CLAMP);
                    const fadeOut = interpolate(
                      f,
                      [Math.max(1, dur - 24), dur],
                      [1, 0],
                      CLAMP,
                    );
                    return cue.peakVolume * fadeIn * fadeOut;
                  }}
                />
              </Sequence>
            );
          })
        : null}
    </AbsoluteFill>
  );
};

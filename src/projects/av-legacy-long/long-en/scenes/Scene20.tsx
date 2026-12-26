import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  CinematicImage,
  DocumentaryCaptionBadge,
  VolumetricLightShaft,
} from './CinematicPrimitives';
import {
  CANVAS,
  DocumentaryStage,
  PALETTE,
  clampInterpolate,
  cueWindow,
  useBreath,
  useSceneFade,
} from './Shared';

/**
 * Scene 20 (641.17s–691.41s): Philosophical Conclusion.
 * Emotionally integrates motifs from the entire journey (celestial moon clouds, temple candle,
 * quiet ocean waters) before simplifying peacefully into stillness ahead of Scene 21.
 */
const Scene20: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 20, 26);
  const breath = useBreath(8);

  // Beat 20A (0–22.5s): Moon clouds & serene sky halo
  const moonCloudsOp = clampInterpolate(t, [0, 2.0, 21.0, 24.0], [0, 0.85, 0.85, 0]);
  const haloOp = clampInterpolate(t, [10.0, 14.0, 22.0, 25.0], [0, 0.45, 0.45, 0]);
  // Beat 20B (22.3–35.0s): Intimate temple flame glow ("look within our own experience")
  const candleOp = clampInterpolate(t, [22.0, 24.5, 34.0, 36.5], [0, 0.75, 0.72, 0]);
  // Beat 20C (34.8–50.24s): Ocean stillness melting cleanly into pure midnight mirror
  const oceanOp = clampInterpolate(t, [34.5, 37.0, 45.5, 50.24], [0, 0.76, 0.55, 0.14]);

  const bPeace = cueWindow(t, 6.2, 15.6, 0.7, 0.7);
  const bNeverWithout = cueWindow(t, 16.0, 22.2, 0.7, 0.7);
  const bWithin = cueWindow(t, 28.5, 35.0, 0.6, 0.6);
  const bSilenceBefore = cueWindow(t, 43.0, 49.8, 0.7, 0.6);

  return (
    <DocumentaryStage
      scenePrefix="s20"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.72}
      backdrop={
        <>
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/moon_clouds.mp4"
            opacity={moonCloudsOp}
            playbackRate={0.72}
            grade="silver-moon"
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/moon_halo_clouds.jpg"
            opacity={haloOp}
            scaleFrom={1.06}
            scaleTo={1.0}
            grade="silver-moon"
            mixBlendMode="screen"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/candle_flame.mp4"
            opacity={candleOp}
            playbackRate={0.7}
            grade="temple-amber"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/ocean_waves.mp4"
            opacity={oceanOp}
            playbackRate={0.68}
            grade="midnight"
          />
          <VolumetricLightShaft
            opacity={0.14 * (1 - clampInterpolate(t, [38, 50], [0, 0.85]))}
            angleDeg={0}
            xPercent={50}
            widthPercent={36}
            color={PALETTE.goldSoft}
          />
        </>
      }
      defs={
        <radialGradient id="s20-center" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={PALETTE.ivory} stopOpacity={0.78} />
          <stop offset="45%" stopColor={PALETTE.gold} stopOpacity={0.22} />
          <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
        </radialGradient>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="Realization"
            headline="Peace Is Discovered When We Stop Reaching"
            opacity={bPeace}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            headline="Consciousness Is Something You Have Never Been Without"
            opacity={bNeverWithout}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            headline="Look Within Your Own Experience"
            opacity={bWithin}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Vijñāna Bhairava Tantra · Verses 61 & 62"
            headline="Waiting in the Silence Before Your Next Thought"
            opacity={bSilenceBefore}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Progressive simplification: subtle geometric light anchor fading softly down ahead of stillness */}
      <circle
        cx={CANVAS.centerX}
        cy={CANVAS.centerY}
        r={84 + 14 * breath}
        fill="url(#s20-center)"
        opacity={clampInterpolate(t, [0, 10, 44, 50.24], [0.25, 0.55, 0.45, 0.18])}
      />
    </DocumentaryStage>
  );
};

export default Scene20;

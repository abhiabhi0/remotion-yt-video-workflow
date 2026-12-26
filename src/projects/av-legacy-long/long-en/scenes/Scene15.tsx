import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  CinematicImage,
  DocumentaryCaptionBadge,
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
 * Scene 15 (419.99s–473.45s): Guided Experiential Practice (Dhāraṇā 39).
 * Deep intentional visual simplicity: spacious nocturnal void, one gentle disappearing
 * ember representing a single thought fading naturally without replacement.
 */
const Scene15: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 26, 28);
  const breath = useBreath(9.2);

  // One solitary fragile thought-spark arises around 14.3s ("Now allow a thought to arise") and fades cleanly by 25.0s
  const singleEmberOp = clampInterpolate(
    t,
    [14.0, 16.5, 22.0, 25.0],
    [0, 0.82, 0.65, 0],
    Easing.inOut(Easing.sin),
  );
  const singleEmberY = clampInterpolate(t, [14.0, 25.0], [CANVAS.centerY + 40, CANVAS.centerY - 45]);

  // Subtle horizon whisper late in stillness
  const dawnHintOp = clampInterpolate(t, [44.0, 49.0, 53.46], [0, 0.16, 0.24]);
  const smokeSubtle = clampInterpolate(t, [0, 8, 26, 40], [0.08, 0.16, 0.1, 0.04]);

  // Restraint: only one whispered anchor line during deepest quiet
  const awareWhisper = cueWindow(t, 34.0, 38.2, 0.8, 0.8);

  const haloR = 135 + 32 * breath;

  return (
    <DocumentaryStage
      scenePrefix="s15"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.42}
      backdrop={
        <>
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/dark_smoke.mp4"
            opacity={smokeSubtle}
            playbackRate={0.55}
            grade="silver-moon"
            mixBlendMode="screen"
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/himalayas_misty_lake.jpg"
            opacity={dawnHintOp}
            scaleFrom={1.0}
            scaleTo={1.03}
            grade="midnight"
          />
        </>
      }
      defs={
        <radialGradient id="s15-breath" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={PALETTE.goldSoft} stopOpacity={0.22} />
          <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
        </radialGradient>
      }
      overlay={
        <DocumentaryCaptionBadge
          headline="Simply Be Aware"
          opacity={awareWhisper}
          position="bottom-center"
        />
      }
    >
      {/* Ultra-subtle breathing presence halo */}
      <circle cx={CANVAS.centerX} cy={CANVAS.centerY} r={haloR * 1.4} fill="url(#s15-breath)" />
      <circle
        cx={CANVAS.centerX}
        cy={CANVAS.centerY}
        r={haloR}
        fill="none"
        stroke={PALETTE.goldSoft}
        strokeWidth={1.0}
        opacity={0.22 + 0.12 * breath}
      />

      {/* Solitary thought rising softly & fading without force (14s–25s) */}
      {singleEmberOp > 0.01 && (
        <g transform={`translate(${CANVAS.centerX}, ${singleEmberY})`} opacity={singleEmberOp}>
          <circle r={26} fill="rgba(255, 153, 51, 0.14)" stroke={PALETTE.goldSoft} strokeWidth={1.2} />
          <circle r={6} fill={PALETTE.ivory} />
        </g>
      )}
    </DocumentaryStage>
  );
};

export default Scene15;

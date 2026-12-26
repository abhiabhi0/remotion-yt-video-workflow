import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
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
 * Scene 3 (31.63s–45.18s): The Unseen Fundamental — expanding a fraction of a second
 * into an open cosmic horizon beneath ordinary perception.
 */
const Scene3: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 18, 22);
  const breath = useBreath(8);

  const horizonSlide = clampInterpolate(t, [0.4, 7.2], [0, 1], Easing.out(Easing.cubic));
  const revealPeak = clampInterpolate(t, [7.3, 9.5, 13.5], [0, 0.85, 0.95], Easing.inOut(Easing.sin));
  const veilGap = clampInterpolate(t, [7.2, 12.2], [80, 620], Easing.out(Easing.cubic));

  const titleA = cueWindow(t, 1.0, 6.8, 0.6, 0.6);
  const titleB = cueWindow(t, 8.2, 13.1, 0.7, 0.6);

  return (
    <DocumentaryStage
      scenePrefix="s3"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.7}
      backdrop={
        <>
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/himalayas_misty_lake.jpg"
            opacity={revealPeak}
            scaleFrom={1.12}
            scaleTo={1.02}
            grade="midnight"
            vignette={0.78}
            windowSec={[7.2, 13.5]}
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/dark_smoke.mp4"
            opacity={0.42 * (1 - 0.5 * revealPeak)}
            playbackRate={0.65}
            grade="silver-moon"
            mixBlendMode="screen"
          />
          <VolumetricLightShaft
            opacity={0.14 + 0.22 * revealPeak}
            angleDeg={-18}
            xPercent={52}
            widthPercent={34}
            color={PALETTE.goldSoft}
          />
        </>
      }
      defs={
        <linearGradient id="s3-axis" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={PALETTE.silver} stopOpacity={0} />
          <stop offset="25%" stopColor={PALETTE.goldSoft} stopOpacity={0.5} />
          <stop offset="50%" stopColor={PALETTE.ivory} stopOpacity={1} />
          <stop offset="75%" stopColor={PALETTE.goldSoft} stopOpacity={0.5} />
          <stop offset="100%" stopColor={PALETTE.silver} stopOpacity={0} />
        </linearGradient>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="Even a Fraction of a Second"
            headline="When One Disappears Before the Next Arrives"
            opacity={titleA}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Hidden in Plain Sight"
            headline="Overlooked Your Entire Life"
            opacity={titleB}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Expanding micro-second zero crossing waveform */}
      <g opacity={1 - 0.55 * revealPeak}>
        <line
          x1={260}
          y1={CANVAS.centerY}
          x2={1660}
          y2={CANVAS.centerY}
          stroke="url(#s3-axis)"
          strokeWidth={1.6}
        />
        <circle
          cx={CANVAS.centerX}
          cy={CANVAS.centerY}
          r={14 + 6 * breath}
          fill={PALETTE.ivory}
          opacity={0.92}
        />
        <circle
          cx={CANVAS.centerX}
          cy={CANVAS.centerY}
          r={48 + 44 * horizonSlide}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={1.4}
          opacity={0.75}
        />
      </g>

      {/* Architectural horizon veil opening to expose the ground */}
      <line
        x1={CANVAS.centerX - veilGap * 0.8}
        y1={CANVAS.centerY - 120}
        x2={CANVAS.centerX + veilGap * 0.8}
        y2={CANVAS.centerY - 120}
        stroke={PALETTE.goldSoft}
        strokeWidth={1.2}
        opacity={0.45 * revealPeak}
      />
      <line
        x1={CANVAS.centerX - veilGap * 0.8}
        y1={CANVAS.centerY + 120}
        x2={CANVAS.centerX + veilGap * 0.8}
        y2={CANVAS.centerY + 120}
        stroke={PALETTE.goldSoft}
        strokeWidth={1.2}
        opacity={0.45 * revealPeak}
      />
    </DocumentaryStage>
  );
};

export default Scene3;

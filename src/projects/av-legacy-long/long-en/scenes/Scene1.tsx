import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  DocumentaryCaptionBadge,
  VolumetricLightShaft,
} from './CinematicPrimitives';
import {
  CANVAS,
  DocumentaryStage,
  PALETTE,
  clampInterpolate,
  cueWindow,
  generateParticles,
  particleColor,
  useBreath,
  useSceneFade,
} from './Shared';

const HOOK_EMBERS = generateParticles(18, 101, {
  xMin: 260,
  xMax: 1660,
  yMin: 200,
  yMax: 880,
});

/**
 * Scene 1 (0.00s–11.54s): Cold open hook — experiencing the sudden mystery of the gap between two thoughts.
 */
const Scene1: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 10, 22);
  const breath = useBreath(7);
  const cameraScale = clampInterpolate(t, [0, 11.5], [1.0, 1.07], Easing.inOut(Easing.sin));

  // Twin luminous thought forms drift inward and halt short of touching
  const leftOrbX = clampInterpolate(t, [0.3, 4.9], [440, 815], Easing.out(Easing.cubic));
  const rightOrbX = clampInterpolate(t, [0.8, 5.2], [1480, 1105], Easing.out(Easing.cubic));
  const leftFade = clampInterpolate(t, [2.4, 3.8, 6.2, 9.2], [0.95, 0.55, 0.45, 0.16]);
  const rightFade = clampInterpolate(t, [4.2, 5.6, 6.4, 9.2], [0.95, 0.65, 0.48, 0.18]);

  // Luminous golden vertical interval opens precisely on "the tiny, almost invisible space between them" (6.4s)
  const slitHeight = clampInterpolate(t, [5.9, 9.8], [16, 540], Easing.out(Easing.cubic));
  const slitGlow = clampInterpolate(t, [5.9, 8.4], [0.06, 0.96], Easing.inOut(Easing.sin));
  const slitWidth = 2.6 + 1.4 * breath;

  // Smoke whisper drifts cleanly around the opening central gap
  const smokeOpacity = clampInterpolate(t, [0.2, 2.5, 9.5, 11.5], [0.18, 0.48, 0.4, 0.25]);

  // Immediate hook question early + space reveal caption late
  const hookQuestionOpacity = cueWindow(t, 0.15, 3.6, 0.3, 0.6);
  const gapBadgeOpacity = cueWindow(t, 6.4, 11.2, 0.7, 0.6);

  return (
    <DocumentaryStage
      scenePrefix="s1"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="50%"
      bgGlowRadius="54%"
      bgGlowOpacity={0.68 + 0.2 * slitGlow}
      cameraScale={cameraScale}
      backdrop={
        <>
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/dark_smoke.mp4"
            opacity={smokeOpacity}
            playbackRate={0.7}
            grade="silver-moon"
            vignette={0.84}
            mixBlendMode="screen"
          />
          <VolumetricLightShaft
            opacity={0.05 + 0.22 * slitGlow}
            angleDeg={0}
            xPercent={50}
            widthPercent={18 + 10 * slitGlow}
            color={PALETTE.goldSoft}
          />
        </>
      }
      defs={
        <>
          <radialGradient id="s1-orb-gold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.ivory} stopOpacity={0.9} />
            <stop offset="30%" stopColor={PALETTE.gold} stopOpacity={0.55} />
            <stop offset="70%" stopColor={PALETTE.saffron} stopOpacity={0.14} />
            <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
          </radialGradient>

          <linearGradient id="s1-slit-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={PALETTE.gold} stopOpacity={0} />
            <stop offset="24%" stopColor={PALETTE.saffron} stopOpacity={0.82} />
            <stop offset="50%" stopColor={PALETTE.ivory} stopOpacity={1} />
            <stop offset="76%" stopColor={PALETTE.saffron} stopOpacity={0.82} />
            <stop offset="100%" stopColor={PALETTE.gold} stopOpacity={0} />
          </linearGradient>

          <radialGradient id="s1-gap-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0.48} />
            <stop offset="48%" stopColor={PALETTE.gold} stopOpacity={0.14} />
            <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
          </radialGradient>

          <filter id="s1-blur-lg" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            headline="What happens between two thoughts?"
            opacity={hookQuestionOpacity}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Vijñāna Bhairava Tantra"
            headline="The Invisible Space Between Them"
            opacity={gapBadgeOpacity}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Subtle drifting luminous motes */}
      {HOOK_EMBERS.map((p, i) => {
        const py = p.y - ((t * p.speed * 16 + p.phase * 18) % 90);
        const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 1.4 + p.phase));
        return (
          <circle
            key={i}
            cx={p.x}
            cy={py < 140 ? py + 760 : py}
            r={p.r}
            fill={particleColor(p.tone)}
            opacity={p.opacity * twinkle}
          />
        );
      })}

      {/* Thought A (Just Had) */}
      <g opacity={leftFade} transform={`translate(${leftOrbX}, ${CANVAS.centerY})`}>
        <circle r={120} fill="url(#s1-orb-gold)" filter="url(#s1-blur-lg)" />
        <circle
          r={48}
          fill="none"
          stroke={PALETTE.goldSoft}
          strokeWidth={1.3}
          strokeDasharray="6 8"
          opacity={0.7}
        />
        <circle r={13} fill={PALETTE.ivory} opacity={0.92} />
      </g>

      {/* Thought B (About to Have) */}
      <g opacity={rightFade} transform={`translate(${rightOrbX}, ${CANVAS.centerY})`}>
        <circle r={116} fill="url(#s1-orb-gold)" filter="url(#s1-blur-lg)" />
        <circle
          r={46}
          fill="none"
          stroke={PALETTE.silver}
          strokeWidth={1.3}
          strokeDasharray="6 8"
          opacity={0.68}
        />
        <circle r={13} fill={PALETTE.silver} opacity={0.92} />
      </g>

      {/* Luminous Threshold Aperture */}
      <ellipse
        cx={CANVAS.centerX}
        cy={CANVAS.centerY}
        rx={92 + 52 * slitGlow}
        ry={slitHeight * 0.54}
        fill="url(#s1-gap-halo)"
        opacity={slitGlow}
      />
      <rect
        x={CANVAS.centerX - slitWidth / 2}
        y={CANVAS.centerY - slitHeight / 2}
        width={slitWidth}
        height={slitHeight}
        rx={slitWidth}
        fill="url(#s1-slit-grad)"
        opacity={0.25 + 0.75 * slitGlow}
      />
    </DocumentaryStage>
  );
};

export default Scene1;

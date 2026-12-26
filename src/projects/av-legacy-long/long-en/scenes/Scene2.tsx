import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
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
 * Scene 2 (11.54s–31.63s): The Moon-to-Ocean thought experiment.
 * Uses real nocturnal moon clouds & aerial ocean waves footage converging into the hidden interval.
 */
const Scene2: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 18, 22);
  const breath = useBreath(6.5);

  // Beat 2A (0.0–6.4s): Think of the moon
  const moonVidOp = clampInterpolate(t, [0.2, 1.4, 5.8, 7.0], [0, 0.94, 0.94, 0]);

  // Beat 2B (6.4–11.8s): Think of the ocean
  const oceanVidOp = clampInterpolate(t, [6.1, 7.4, 11.2, 12.6], [0, 0.94, 0.94, 0]);

  // Beat 2C (11.8–17.2s): Dual comparison — Moon fades away while Ocean flashes in
  const dualPhase = clampInterpolate(t, [11.7, 12.8, 16.5, 17.6], [0, 1, 1, 0]);
  const leftGhostFade = clampInterpolate(t, [12.5, 15.8], [0.88, 0.14]);
  const rightFlashIn = clampInterpolate(t, [13.2, 16.2], [0.22, 0.9]);

  // Beat 2D (17.2–20.1s): Empty interval between vanished appearances
  const voidSmokeOp = clampInterpolate(t, [16.8, 18.0, 19.6, 20.1], [0, 0.38, 0.3, 0.15]);
  const gapPulse = clampInterpolate(t, [16.8, 18.6], [0, 1], Easing.out(Easing.cubic));

  const moonLabelOp = cueWindow(t, 0.6, 5.6, 0.5, 0.5);
  const oceanLabelOp = cueWindow(t, 6.5, 11.2, 0.5, 0.5);
  const gapLabelOp = cueWindow(t, 16.8, 19.8, 0.5, 0.4);

  return (
    <DocumentaryStage
      scenePrefix="s2"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.75}
      backdrop={
        <>
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/moon_clouds.mp4"
            opacity={moonVidOp}
            playbackRate={0.8}
            scaleFrom={1.01}
            scaleTo={1.08}
            grade="silver-moon"
            windowSec={[0, 7]}
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/ocean_waves.mp4"
            opacity={oceanVidOp}
            playbackRate={0.9}
            scaleFrom={1.06}
            scaleTo={1.0}
            grade="midnight"
            windowSec={[6, 12.5]}
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/dark_smoke.mp4"
            opacity={voidSmokeOp}
            playbackRate={0.7}
            grade="silver-moon"
            mixBlendMode="screen"
          />
        </>
      }
      defs={
        <radialGradient id="s2-interval-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={PALETTE.ivory} stopOpacity={0.8} />
          <stop offset="28%" stopColor={PALETTE.gold} stopOpacity={0.34} />
          <stop offset="70%" stopColor={PALETTE.saffron} stopOpacity={0.08} />
          <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
        </radialGradient>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="Thought Experiment · 1"
            headline="Think of the Moon"
            opacity={moonLabelOp}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Thought Experiment · 2"
            headline="Now Think of the Ocean"
            opacity={oceanLabelOp}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="The Transition"
            headline="What Existed Between Those Two Thoughts?"
            opacity={gapLabelOp}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Split dissolve diagram (11.7s–17.6s): Moon disappearing left -> Ocean appearing right */}
      {dualPhase > 0.01 && (
        <g opacity={dualPhase}>
          {/* Vanishing Moon Ring */}
          <g transform={`translate(560, ${CANVAS.centerY})`} opacity={leftGhostFade}>
            <circle
              r={165}
              fill="rgba(15, 19, 40, 0.55)"
              stroke={PALETTE.silver}
              strokeWidth={1.6}
              strokeDasharray="8 6"
            />
            <circle r={42} fill={PALETTE.silver} opacity={0.45} />
            <text
              y={220}
              textAnchor="middle"
              fill={PALETTE.mist}
              fontSize={24}
              letterSpacing="0.16em"
            >
              MOON DISSOLVES
            </text>
          </g>

          {/* Arriving Ocean Ring */}
          <g transform={`translate(1360, ${CANVAS.centerY})`} opacity={rightFlashIn}>
            <circle
              r={165}
              fill="rgba(15, 28, 52, 0.55)"
              stroke={PALETTE.goldSoft}
              strokeWidth={1.8}
            />
            <path
              d="M -95 0 Q -48 -28 0 0 T 95 0"
              fill="none"
              stroke={PALETTE.ivory}
              strokeWidth={3}
            />
            <path
              d="M -78 32 Q -38 8 0 32 T 78 32"
              fill="none"
              stroke={PALETTE.goldSoft}
              strokeWidth={2}
              opacity={0.75}
            />
            <text
              y={220}
              textAnchor="middle"
              fill={PALETTE.goldSoft}
              fontSize={24}
              letterSpacing="0.16em"
            >
              OCEAN APPEARS
            </text>
          </g>

          {/* Luminous center interval line */}
          <line
            x1={CANVAS.centerX}
            y1={280}
            x2={CANVAS.centerX}
            y2={800}
            stroke={PALETTE.gold}
            strokeWidth={2.5}
            strokeDasharray="6 10"
            opacity={0.75}
          />
          <circle cx={CANVAS.centerX} cy={CANVAS.centerY} r={18 + 8 * breath} fill="url(#s2-interval-halo)" />
        </g>
      )}

      {/* Beat 2D: Clean empty interval holding the question */}
      {gapPulse > 0.01 && (
        <g opacity={gapPulse}>
          <circle
            cx={560}
            cy={CANVAS.centerY}
            r={165}
            fill="none"
            stroke={PALETTE.silver}
            strokeWidth={1}
            strokeDasharray="4 10"
            opacity={0.22}
          />
          <circle
            cx={1360}
            cy={CANVAS.centerY}
            r={165}
            fill="none"
            stroke={PALETTE.gold}
            strokeWidth={1}
            strokeDasharray="4 10"
            opacity={0.22}
          />
          <circle
            cx={CANVAS.centerX}
            cy={CANVAS.centerY}
            r={90 + 20 * breath}
            fill="url(#s2-interval-halo)"
          />
        </g>
      )}
    </DocumentaryStage>
  );
};

export default Scene2;

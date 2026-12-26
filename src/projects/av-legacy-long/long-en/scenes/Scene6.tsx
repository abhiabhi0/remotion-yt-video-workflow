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
 * Scene 6 (109.33s–129.87s): Thoughts vs. Awareness.
 * Contrasts the volatile changing upper plane (thoughts, emotions, memories)
 * with the serene, invariant lower plane of witness awareness.
 */
const Scene6: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 18, 22);
  const breath = useBreath(6.8);

  // Phenomena arise at exact lineCues: Thought (+9.1s), Emotion (+10.95s), Memory (+13.15s)
  const thoughtPop = cueWindow(t, 8.8, 16.5, 0.5, 0.8);
  const emotionPop = cueWindow(t, 10.7, 16.8, 0.5, 0.8);
  const memoryPop = cueWindow(t, 12.9, 17.2, 0.5, 0.8);

  // Upper band fades cleanly after 15.6s leaving only the silent knowing subject below
  const upperBandFade = clampInterpolate(t, [0.4, 1.5, 15.8, 18.8], [0, 1, 1, 0.16]);
  const witnessLift = clampInterpolate(t, [16.5, 19.5], [0, -140], Easing.inOut(Easing.sin));

  // Build deterministic wave path for upper changing stream
  const wavePoints: string[] = [];
  for (let x = 260; x <= 1660; x += 28) {
    const phase = (x - 260) * 0.012 + t * 2.2;
    const y = 320 + Math.sin(phase) * 32 + Math.cos(phase * 1.9 - t * 1.4) * 18;
    wavePoints.push(`${x === 260 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`);
  }

  const labelChange = cueWindow(t, 0.6, 8.2, 0.5, 0.5);
  const labelKnows = cueWindow(t, 17.5, 20.3, 0.5, 0.5);

  return (
    <DocumentaryStage
      scenePrefix="s6"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="68%"
      bgGlowOpacity={0.78}
      backdrop={
        <AtmosphericVideo
          src="av-legacy-long/long-en/assets/video/dark_smoke.mp4"
          opacity={0.28}
          playbackRate={0.65}
          grade="silver-moon"
          mixBlendMode="screen"
        />
      }
      defs={
        <radialGradient id="s6-witness-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={PALETTE.ivory} stopOpacity={0.92} />
          <stop offset="32%" stopColor={PALETTE.gold} stopOpacity={0.45} />
          <stop offset="75%" stopColor={PALETTE.saffron} stopOpacity={0.12} />
          <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
        </radialGradient>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="Dual Plane"
            headline="Contents Change · Awareness Remains"
            opacity={labelChange}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Essential Question"
            headline="What Is It That Knows These Changes?"
            opacity={labelKnows}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Upper Changing Layer */}
      <g opacity={upperBandFade}>
        <text
          x={CANVAS.centerX}
          y={195}
          textAnchor="middle"
          fill={PALETTE.mist}
          fontSize={20}
          letterSpacing="0.22em"
        >
          CHANGING OBJECTS OF MIND
        </text>
        <path
          d={wavePoints.join(' ')}
          fill="none"
          stroke={PALETTE.silver}
          strokeWidth={2}
          opacity={0.7}
        />

        {[
          { label: 'THOUGHT', x: 520, op: thoughtPop, color: PALETTE.ivory },
          { label: 'EMOTION', x: 960, op: emotionPop, color: PALETTE.saffron },
          { label: 'MEMORY', x: 1400, op: memoryPop, color: PALETTE.silver },
        ].map((item) => (
          <g key={item.label} transform={`translate(${item.x}, 320)`} opacity={item.op}>
            <circle r={54} fill="rgba(15, 22, 42, 0.72)" stroke={item.color} strokeWidth={1.6} />
            <text
              y={6}
              textAnchor="middle"
              fill={item.color}
              fontSize={19}
              letterSpacing="0.18em"
              fontWeight={500}
            >
              {item.label}
            </text>
          </g>
        ))}
      </g>

      {/* Dividing Horizon */}
      <line
        x1={240}
        y1={510}
        x2={1680}
        y2={510}
        stroke={PALETTE.gold}
        strokeWidth={1.4}
        opacity={0.45 * upperBandFade}
      />

      {/* Lower Invariant Witness Awareness */}
      <g transform={`translate(${CANVAS.centerX}, ${710 + witnessLift})`}>
        <circle r={126 + 16 * breath} fill="url(#s6-witness-glow)" />
        <circle
          r={68}
          fill="none"
          stroke={PALETTE.goldSoft}
          strokeWidth={1.8}
          opacity={0.85}
        />
        <circle r={11} fill={PALETTE.ivory} />
        <line
          x1={-190}
          y1={0}
          x2={-86}
          y2={0}
          stroke={PALETTE.gold}
          strokeWidth={1.2}
          opacity={0.55}
        />
        <line
          x1={86}
          y1={0}
          x2={190}
          y2={0}
          stroke={PALETTE.gold}
          strokeWidth={1.2}
          opacity={0.55}
        />
        <text
          y={114}
          textAnchor="middle"
          fill={PALETTE.goldSoft}
          fontSize={22}
          letterSpacing="0.22em"
        >
          UNCHANGING WITNESS AWARENESS
        </text>
      </g>
    </DocumentaryStage>
  );
};

export default Scene6;

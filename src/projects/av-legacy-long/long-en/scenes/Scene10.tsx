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
 * Scene 10 (241.35s–288.62s): Guided Mountain & River Practice (Meditation 1).
 * Intentionally slowed pacing, muted natural imagery fading into minimal darkness so
 * the viewer can genuinely experience the transition directly without distraction.
 */
const Scene10: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 24, 28);
  const breath = useBreath(8.5);

  // Beat 10A (2.2–7.6s): Think of a mountain
  const mtnOp = clampInterpolate(t, [1.8, 3.2, 6.8, 8.6], [0, 0.85, 0.85, 0]);
  // Beat 10B (7.2–12.6s): Think of a flowing river -> let mountain disappear
  const riverOp = clampInterpolate(t, [7.0, 8.4, 11.4, 13.4], [0, 0.84, 0.84, 0]);
  // Beat 10D (21.0–32.0s): Whisper-soft repeat dissolves gently to empty midnight
  const repeatMtn = clampInterpolate(t, [20.5, 22.0, 24.8, 27.2], [0, 0.28, 0.22, 0]);
  const calmMist = clampInterpolate(t, [35.0, 39.0, 47.27], [0, 0.36, 0.44]);

  // Restraint: minimal subtle anchor words only during active visualization, silence during inquiry
  const mtnLabel = cueWindow(t, 2.4, 6.6, 0.6, 0.6);
  const riverLabel = cueWindow(t, 7.6, 11.6, 0.6, 0.6);
  const calmClosing = cueWindow(t, 41.8, 46.8, 0.8, 0.6);

  const ringRadius = 110 + 26 * breath;

  return (
    <DocumentaryStage
      scenePrefix="s10"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.55}
      backdrop={
        <>
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/snowy_mountain_fog.mp4"
            opacity={mtnOp}
            playbackRate={0.68}
            scaleFrom={1.0}
            scaleTo={1.04}
            grade="earth-calm"
            windowSec={[1.8, 8.6]}
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/forest_river.mp4"
            opacity={riverOp}
            playbackRate={0.72}
            scaleFrom={1.02}
            scaleTo={1.05}
            grade="earth-calm"
            windowSec={[7.0, 13.4]}
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/himalayas_misty_lake.jpg"
            opacity={repeatMtn + calmMist}
            scaleFrom={1.0}
            scaleTo={1.04}
            grade="midnight"
          />
        </>
      }
      defs={
        <radialGradient id="s10-still-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={PALETTE.goldSoft} stopOpacity={0.28} />
          <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
        </radialGradient>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge headline="Mountain" opacity={mtnLabel} position="bottom-center" />
          <DocumentaryCaptionBadge headline="Flowing River" opacity={riverLabel} position="bottom-center" />
          <DocumentaryCaptionBadge
            headline="Present Beneath the Movement of Mind"
            opacity={calmClosing}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Minimal breathing stillness focus ring during silent transition pauses */}
      <g opacity={clampInterpolate(t, [12.0, 14.0, 35.0, 41.0], [0.22, 0.82, 0.65, 0.3], Easing.inOut(Easing.sin))}>
        <circle
          cx={CANVAS.centerX}
          cy={CANVAS.centerY}
          r={ringRadius * 1.45}
          fill="url(#s10-still-glow)"
        />
        <circle
          cx={CANVAS.centerX}
          cy={CANVAS.centerY}
          r={ringRadius}
          fill="none"
          stroke={PALETTE.goldSoft}
          strokeWidth={1.1}
          opacity={0.45}
        />
        <circle
          cx={CANVAS.centerX}
          cy={CANVAS.centerY}
          r={4}
          fill={PALETTE.ivory}
          opacity={0.72}
        />
      </g>
    </DocumentaryStage>
  );
};

export default Scene10;

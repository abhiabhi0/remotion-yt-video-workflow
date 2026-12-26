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
  useSceneFade,
} from './Shared';

/**
 * Scene 11 (288.62s–323.34s): Anālocana — Gentle Non-Observation.
 * Standing beside a tranquil stream watching golden leaves float downstream without grabbing or fighting them.
 */
const Scene11: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 20, 22);

  // Beat timings: 0–14.0s gentle non-observation concept; 14.0–25.0s river + leaves; 25.0–34.72s letting thoughts glide past
  const leafPhotoOp = clampInterpolate(t, [0, 1.4, 13.4, 14.8], [0, 0.78, 0.78, 0]);
  const riverVidOp = clampInterpolate(t, [13.5, 14.8, 27.5, 30.5], [0, 0.9, 0.9, 0.3]);
  const waterEndOp = clampInterpolate(t, [26.8, 29.5, 34.72], [0, 0.78, 0.72]);

  const forceBarsBreak = clampInterpolate(t, [4.5, 8.8], [1, 0], Easing.out(Easing.cubic));
  const badgeAnalochana = cueWindow(t, 10.5, 14.2, 0.6, 0.6);
  const badgeRiver = cueWindow(t, 14.4, 24.5, 0.6, 0.6);
  const badgeLetGo = cueWindow(t, 26.5, 34.1, 0.6, 0.6);

  return (
    <DocumentaryStage
      scenePrefix="s11"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.72}
      backdrop={
        <>
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/autumn_leaf_water.jpg"
            opacity={leafPhotoOp + waterEndOp}
            scaleFrom={1.03}
            scaleTo={1.09}
            panX={[-18, 22]}
            grade="temple-amber"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/forest_river.mp4"
            opacity={riverVidOp}
            playbackRate={0.8}
            grade="earth-calm"
          />
        </>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="अनालोचन · Anālocana"
            headline="Gentle Non-Observation — Never Force or Suppression"
            opacity={badgeAnalochana}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="By the River"
            headline="Allow Each Leaf to Pass Downstream Untouched"
            opacity={badgeRiver}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="With Thoughts"
            headline="Let Them Come · Let Them Go"
            opacity={badgeLetGo}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Force barrier dissolving (4.5s–8.8s) */}
      {t < 13.5 && (
        <g opacity={0.8 * forceBarsBreak} transform={`translate(${CANVAS.centerX}, ${CANVAS.centerY})`}>
          <line x1={-120} y1={-90} x2={-120} y2={90} stroke={PALETTE.saffron} strokeWidth={3} strokeDasharray="8 6" />
          <line x1={120} y1={-90} x2={120} y2={90} stroke={PALETTE.saffron} strokeWidth={3} strokeDasharray="8 6" />
        </g>
      )}

      {/* Drifting sunlit leaf-thoughts passing serenely right across water (15s–34.7s) */}
      {t >= 14.5 && (
        <g opacity={clampInterpolate(t, [14.5, 16.5, 34.72], [0, 0.92, 0.72])}>
          {[
            { delay: 14.8, y: 420, label: 'thought' },
            { delay: 20.5, y: 540, label: 'memory' },
            { delay: 26.8, y: 470, label: 'story' },
          ].map((leaf, idx) => {
            const x = clampInterpolate(t, [leaf.delay, leaf.delay + 9.0], [180, 1780]);
            const driftY = leaf.y + Math.sin(t * 0.9 + idx) * 18;
            const op = clampInterpolate(x, [180, 360, 1540, 1780], [0, 0.9, 0.9, 0]);
            return (
              <g key={leaf.label} transform={`translate(${x}, ${driftY})`} opacity={op}>
                <path
                  d="M -42 0 Q 0 -26 42 0 Q 0 26 -42 0 Z"
                  fill="rgba(212, 175, 55, 0.25)"
                  stroke={PALETTE.goldSoft}
                  strokeWidth={1.6}
                />
                <text
                  y={44}
                  textAnchor="middle"
                  fill={PALETTE.ivory}
                  fontSize={19}
                  letterSpacing="0.16em"
                  opacity={0.75}
                >
                  {leaf.label.toUpperCase()}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </DocumentaryStage>
  );
};

export default Scene11;

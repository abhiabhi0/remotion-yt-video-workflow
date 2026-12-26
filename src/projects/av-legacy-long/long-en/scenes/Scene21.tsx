import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import { DOC_FONTS } from '../../../../utils/docFonts';
import {
  CANVAS,
  DocumentaryStage,
  PALETTE,
  clampInterpolate,
  cueWindow,
  useSceneFade,
} from './Shared';

/**
 * Scene 21 (691.41s–707.68s): Final Experiential Silence.
 * Preserves pure intentional quiet — zero motion distractions, zero logos,
 * zero subscribe CTAs. Softly dims all elements to open midnight stillness.
 */
const Scene21: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 24, 30);

  // Whisper-faint warm light slowly extinguishes into spacious quiet darkness
  const emberDim = clampInterpolate(t, [0, 9.5, 14.5], [0.22, 0.08, 0]);
  const horizonDim = clampInterpolate(t, [0, 8.0], [0.16, 0]);

  // "Notice what remains" (subtle whisper line right before 13.8s, fading cleanly by 14.8s)
  const remainWhisper = cueWindow(t, 12.2, 15.2, 0.6, 0.7);

  return (
    <DocumentaryStage
      scenePrefix="s21"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.28 * (1 - clampInterpolate(t, [0, 12], [0, 0.85]))}
      vignetteOpacity={0.92}
      defs={
        <radialGradient id="s21-ember" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={PALETTE.goldSoft} stopOpacity={emberDim} />
          <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
        </radialGradient>
      }
      overlay={
        remainWhisper > 0.01 ? (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: remainWhisper * 0.72,
              fontFamily: DOC_FONTS.serif,
              fontSize: 44,
              letterSpacing: '0.04em',
              color: PALETTE.silver,
            }}
          >
            Notice What Remains
          </div>
        ) : null
      }
    >
      <circle cx={CANVAS.centerX} cy={CANVAS.centerY} r={220} fill="url(#s21-ember)" />
      <line
        x1={560}
        y1={CANVAS.centerY}
        x2={1360}
        y2={CANVAS.centerY}
        stroke={PALETTE.goldSoft}
        strokeWidth={1}
        opacity={horizonDim}
      />
    </DocumentaryStage>
  );
};

export default Scene21;

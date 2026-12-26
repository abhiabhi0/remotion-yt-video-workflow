import React from 'react';
import { AbsoluteFill } from 'remotion';
import { GUNAS_PALETTE } from './theme';

interface PaperStageProps {
  /** Ambient darkness factor [0 = full Antique Ivory paper, 1 = Midnight Indigo-Teal night void]. */
  indigoWash?: number;
  /** Optional warm saffron/ivory morning glow [0..1]. */
  morningGlow?: number;
  /** Sunbeam focal center [0..1920, 0..1080] when morningGlow > 0. */
  glowX?: number;
  glowY?: number;
  /** Optional deep Warm Charcoal chiaroscuro wash for Tamas scenes [0..1]. */
  charcoalWash?: number;
  /** Optional subtle Muted Teal atmospheric mist wash [0..1]. */
  tealWash?: number;
  /** Unique filter/gradient prefix per mounted scene to prevent SVG ID collisions. */
  idPrefix?: string;
}

/**
 * Editorial cotton-rag paper ground (#F2E6CE) with seeded tactile paper tooth,
 * luminous saffron-gold morning warmth, Midnight Indigo nocturnal void,
 * and optional Tamas chiaroscuro shading. Preserves untouched ivory paper essence beneath every mark.
 */
export const PaperStage: React.FC<PaperStageProps> = ({
  indigoWash = 0,
  morningGlow = 0,
  glowX = 1180,
  glowY = 360,
  charcoalWash = 0,
  tealWash = 0,
  idPrefix = 'ps',
}) => {
  const glowId = `${idPrefix}-dawn-glow`;
  const toothId = `${idPrefix}-paper-tooth`;
  const sleepVoidId = `${idPrefix}-sleep-void`;
  const charcoalVigId = `${idPrefix}-charcoal-vig`;
  const tealMistId = `${idPrefix}-teal-mist`;

  return (
    <AbsoluteFill style={{ backgroundColor: GUNAS_PALETTE.paper }}>
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <filter id={toothId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="4"
              seed="21"
              result="noise"
            />
            <feDiffuseLighting in="noise" lightingColor="#FAF2E2" surfaceScale="0.9" result="lit">
              <feDistantLight azimuth="48" elevation="66" />
            </feDiffuseLighting>
            <feColorMatrix
              in="lit"
              type="matrix"
              values="0.98 0 0 0 0.01  0 0.94 0 0 0.01  0 0 0.87 0 0.01  0 0 0 0.11 0"
            />
          </filter>

          <radialGradient
            id={glowId}
            cx={glowX / 1920}
            cy={glowY / 1080}
            r="0.62"
          >
            <stop offset="0%" stopColor="#FAF2DE" stopOpacity="0.48" />
            <stop offset="46%" stopColor="#EBD09B" stopOpacity="0.22" />
            <stop offset="78%" stopColor={GUNAS_PALETTE.saffron} stopOpacity="0.06" />
            <stop offset="100%" stopColor={GUNAS_PALETTE.paper} stopOpacity="0" />
          </radialGradient>

          <radialGradient id={sleepVoidId} cx="72%" cy="34%" r="76%">
            <stop offset="0%" stopColor={GUNAS_PALETTE.teal} stopOpacity="0.62" />
            <stop offset="42%" stopColor={GUNAS_PALETTE.indigo} stopOpacity="0.94" />
            <stop offset="100%" stopColor={GUNAS_PALETTE.indigoDeep} stopOpacity="1" />
          </radialGradient>

          <radialGradient id={charcoalVigId} cx="46%" cy="54%" r="68%">
            <stop offset="0%" stopColor="#5C493E" stopOpacity="0.88" />
            <stop offset="56%" stopColor="#352B27" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#1B1716" stopOpacity="1" />
          </radialGradient>

          <radialGradient id={tealMistId} cx="68%" cy="44%" r="58%">
            <stop offset="0%" stopColor={GUNAS_PALETTE.tealSoft} stopOpacity="0.34" />
            <stop offset="65%" stopColor={GUNAS_PALETTE.teal} stopOpacity="0.12" />
            <stop offset="100%" stopColor={GUNAS_PALETTE.paper} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm cotton paper ground */}
        <rect width="1920" height="1080" fill={GUNAS_PALETTE.paper} />

        {/* Sunlit dawn warmth */}
        {morningGlow > 0.01 && (
          <rect
            width="1920"
            height="1080"
            fill={`url(#${glowId})`}
            opacity={morningGlow}
          />
        )}

        {/* Midnight Indigo-Teal sleep expanse */}
        {indigoWash > 0.01 && (
          <rect
            width="1920"
            height="1080"
            fill={`url(#${sleepVoidId})`}
            opacity={indigoWash}
          />
        )}

        {/* Soft Muted Teal gouache wash */}
        {tealWash > 0.01 && (
          <rect
            width="1920"
            height="1080"
            fill={`url(#${tealMistId})`}
            opacity={tealWash}
          />
        )}

        {/* Warm Charcoal Tamas chiaroscuro room wash */}
        {charcoalWash > 0.01 && (
          <rect
            width="1920"
            height="1080"
            fill={`url(#${charcoalVigId})`}
            opacity={charcoalWash}
          />
        )}

        {/* Handmade cotton-rag paper texture */}
        <rect
          width="1920"
          height="1080"
          filter={`url(#${toothId})`}
          opacity={indigoWash > 0.5 || charcoalWash > 0.5 ? 0.52 : 0.88}
        />
      </svg>
    </AbsoluteFill>
  );
};

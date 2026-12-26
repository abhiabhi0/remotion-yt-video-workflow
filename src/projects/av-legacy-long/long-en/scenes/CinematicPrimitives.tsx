import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Video } from '@remotion/media';
import { DOC_FONTS } from '../../../../utils/docFonts';
import { PALETTE, clampInterpolate, useBreath } from './Shared';

export type DocumentaryGrade =
  | 'midnight'
  | 'temple-amber'
  | 'silver-moon'
  | 'earth-calm'
  | 'natural-muted'
  | 'none';

const GRADE_STYLES: Record<
  DocumentaryGrade,
  { filter: string; overlay: string; blend: React.CSSProperties['mixBlendMode'] }
> = {
  midnight: {
    filter: 'contrast(1.08) saturate(0.76) brightness(0.72)',
    overlay:
      'linear-gradient(180deg, rgba(7, 10, 24, 0.42) 0%, rgba(10, 14, 34, 0.25) 48%, rgba(4, 5, 11, 0.68) 100%)',
    blend: 'normal',
  },
  'temple-amber': {
    filter: 'contrast(1.12) saturate(0.86) brightness(0.78) sepia(0.14)',
    overlay:
      'radial-gradient(circle at 52% 45%, rgba(212, 175, 55, 0.14) 0%, rgba(10, 8, 16, 0.48) 65%, rgba(4, 5, 11, 0.82) 100%)',
    blend: 'normal',
  },
  'silver-moon': {
    filter: 'contrast(1.14) saturate(0.55) brightness(0.82)',
    overlay:
      'radial-gradient(circle at 50% 42%, rgba(203, 213, 225, 0.08) 0%, rgba(7, 12, 30, 0.45) 60%, rgba(4, 5, 11, 0.80) 100%)',
    blend: 'normal',
  },
  'earth-calm': {
    filter: 'contrast(1.04) saturate(0.82) brightness(0.76)',
    overlay:
      'linear-gradient(180deg, rgba(8, 12, 24, 0.34) 0%, rgba(15, 22, 36, 0.18) 50%, rgba(5, 7, 15, 0.62) 100%)',
    blend: 'normal',
  },
  'natural-muted': {
    filter: 'contrast(1.06) saturate(0.72) brightness(0.66)',
    overlay:
      'linear-gradient(180deg, rgba(6, 8, 18, 0.40) 0%, rgba(7, 10, 22, 0.28) 50%, rgba(4, 5, 11, 0.68) 100%)',
    blend: 'normal',
  },
  none: {
    filter: 'none',
    overlay: 'transparent',
    blend: 'normal',
  },
};

export interface CinematicImageProps {
  src: string;
  opacity?: number;
  scaleFrom?: number;
  scaleTo?: number;
  panX?: [number, number];
  panY?: [number, number];
  rotateDeg?: [number, number];
  objectPosition?: string;
  grade?: DocumentaryGrade;
  blurPx?: number;
  vignette?: number;
  /** Time window in scene seconds for camera motion; defaults to full scene duration [0, sceneDurationSec]. */
  windowSec?: [number, number];
  mixBlendMode?: React.CSSProperties['mixBlendMode'];
}

/**
 * Deterministic documentary still frame with smooth dolly/pan motion,
 * unified indigo/amber color grading, and optical edge vignetting.
 */
export const CinematicImage: React.FC<CinematicImageProps> = ({
  src,
  opacity = 1,
  scaleFrom = 1.02,
  scaleTo = 1.10,
  panX = [0, 0],
  panY = [0, 0],
  rotateDeg = [0, 0],
  objectPosition = 'center center',
  grade = 'midnight',
  blurPx = 0,
  vignette = 0.72,
  windowSec,
  mixBlendMode = 'normal',
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const maxSec = durationInFrames / fps;
  const [wStart, wEnd] = windowSec ?? [0, Math.max(1, maxSec)];

  const progress = clampInterpolate(
    t,
    [wStart, Math.max(wStart + 0.1, wEnd)],
    [0, 1],
    Easing.inOut(Easing.sin),
  );
  const scale = interpolate(progress, [0, 1], [scaleFrom, scaleTo]);
  const tx = interpolate(progress, [0, 1], panX);
  const ty = interpolate(progress, [0, 1], panY);
  const rot = interpolate(progress, [0, 1], rotateDeg);

  if (opacity <= 0.005) {
    return null;
  }

  const g = GRADE_STYLES[grade];
  const filterStr =
    blurPx > 0.05
      ? `${g.filter === 'none' ? '' : `${g.filter} `}blur(${blurPx.toFixed(1)}px)`
      : g.filter;

  return (
    <AbsoluteFill
      style={{
        overflow: 'hidden',
        opacity,
        mixBlendMode,
        pointerEvents: 'none',
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          filter: filterStr,
          transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`,
          transformOrigin: 'center center',
        }}
      />
      {grade !== 'none' && (
        <AbsoluteFill
          style={{
            background: g.overlay,
            mixBlendMode: g.blend,
          }}
        />
      )}
      {vignette > 0 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 50%, rgba(4, 5, 11, 0) 42%, rgba(4, 5, 11, ${vignette.toFixed(2)}) 100%)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export interface AtmosphericVideoProps {
  src: string;
  opacity?: number;
  playbackRate?: number;
  scaleFrom?: number;
  scaleTo?: number;
  panX?: [number, number];
  panY?: [number, number];
  grade?: DocumentaryGrade;
  blurPx?: number;
  vignette?: number;
  windowSec?: [number, number];
  mixBlendMode?: React.CSSProperties['mixBlendMode'];
}

/**
 * Silent, looped, seek-safe documentary video plate rendered via @remotion/media <Video>.
 * Applies consistent indigo/gold color grading and subtle optical vignette.
 */
export const AtmosphericVideo: React.FC<AtmosphericVideoProps> = ({
  src,
  opacity = 1,
  playbackRate = 0.85,
  scaleFrom = 1.01,
  scaleTo = 1.07,
  panX = [0, 0],
  panY = [0, 0],
  grade = 'midnight',
  blurPx = 0,
  vignette = 0.65,
  windowSec,
  mixBlendMode = 'normal',
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const maxSec = durationInFrames / fps;
  const [wStart, wEnd] = windowSec ?? [0, Math.max(1, maxSec)];

  const progress = clampInterpolate(
    t,
    [wStart, Math.max(wStart + 0.1, wEnd)],
    [0, 1],
    Easing.inOut(Easing.sin),
  );
  const scale = interpolate(progress, [0, 1], [scaleFrom, scaleTo]);
  const tx = interpolate(progress, [0, 1], panX);
  const ty = interpolate(progress, [0, 1], panY);

  if (opacity <= 0.005) {
    return null;
  }

  const g = GRADE_STYLES[grade];
  const filterStr =
    blurPx > 0.05
      ? `${g.filter === 'none' ? '' : `${g.filter} `}blur(${blurPx.toFixed(1)}px)`
      : g.filter;

  return (
    <AbsoluteFill
      style={{
        overflow: 'hidden',
        opacity,
        mixBlendMode,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)})`,
          transformOrigin: 'center center',
        }}
      >
        <Video
          src={staticFile(src)}
          muted
          loop
          playbackRate={playbackRate}
          objectFit="cover"
          style={{
            width: '100%',
            height: '100%',
            filter: filterStr,
          }}
        />
      </div>
      {grade !== 'none' && (
        <AbsoluteFill
          style={{
            background: g.overlay,
            mixBlendMode: g.blend,
          }}
        />
      )}
      {vignette > 0 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 50%, rgba(4, 5, 11, 0) 40%, rgba(4, 5, 11, ${vignette.toFixed(2)}) 100%)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * Diagonal atmospheric volumetric light beam for temple interiors,
 * cinema projections, and meditative shafts of awareness.
 */
export const VolumetricLightShaft: React.FC<{
  opacity?: number;
  angleDeg?: number;
  color?: string;
  xPercent?: number;
  widthPercent?: number;
}> = ({
  opacity = 0.25,
  angleDeg = -22,
  color = PALETTE.goldSoft,
  xPercent = 48,
  widthPercent = 36,
}) => {
  const breath = useBreath(9);
  if (opacity <= 0.005) {
    return null;
  }

  const modOpacity = opacity * (0.88 + 0.12 * breath);

  return (
    <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: '-25%',
          left: `${xPercent - widthPercent / 2}%`,
          width: `${widthPercent}%`,
          height: '150%',
          transform: `rotate(${angleDeg}deg)`,
          background: `linear-gradient(90deg, transparent 0%, ${color}14 35%, ${color}40 50%, ${color}14 65%, transparent 100%)`,
          opacity: modOpacity,
          filter: 'blur(18px)',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Museum-grade Sanskrit & English scripture plate with frosted obsidian glass
 * and delicate gold hairline rules for mobile & desktop legibility.
 */
export const ScripturePlate: React.FC<{
  devanagari: string;
  transliteration?: string;
  translation: string;
  reference: string;
  opacity?: number;
  maxWidth?: number;
  align?: 'center' | 'bottom' | 'left';
}> = ({
  devanagari,
  transliteration,
  translation,
  reference,
  opacity = 1,
  maxWidth = 1180,
  align = 'center',
}) => {
  if (opacity <= 0.01) {
    return null;
  }

  const posStyle: React.CSSProperties =
    align === 'bottom'
      ? { alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 78 }
      : align === 'left'
        ? { alignItems: 'flex-start', justifyContent: 'center', paddingLeft: 100 }
        : { alignItems: 'center', justifyContent: 'center' };

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        pointerEvents: 'none',
        opacity,
        ...posStyle,
      }}
    >
      <div
        style={{
          maxWidth,
          padding: '38px 54px',
          borderRadius: 12,
          backgroundColor: 'rgba(6, 8, 17, 0.78)',
          border: '1px solid rgba(212, 175, 55, 0.28)',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.75)',
          textAlign: align === 'left' ? 'left' : 'center',
        }}
      >
        <div
          style={{
            fontFamily: DOC_FONTS.sans,
            fontSize: 16,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: PALETTE.gold,
            marginBottom: 18,
          }}
        >
          {reference}
        </div>
        <div
          style={{
            fontFamily: DOC_FONTS.devanagari,
            fontSize: 42,
            lineHeight: 1.52,
            fontWeight: 500,
            color: PALETTE.ivory,
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.85)',
            marginBottom: transliteration ? 14 : 20,
          }}
        >
          {devanagari}
        </div>
        {transliteration && (
          <div
            style={{
              fontFamily: DOC_FONTS.serif,
              fontSize: 22,
              fontStyle: 'italic',
              letterSpacing: '0.03em',
              color: PALETTE.goldSoft,
              marginBottom: 20,
            }}
          >
            {transliteration}
          </div>
        )}
        <div
          style={{
            width: 140,
            height: 1,
            background: `linear-gradient(90deg, transparent, ${PALETTE.gold}, transparent)`,
            margin: align === 'left' ? '0 0 20px 0' : '0 auto 20px auto',
          }}
        />
        <div
          style={{
            fontFamily: DOC_FONTS.serif,
            fontSize: 28,
            lineHeight: 1.44,
            fontWeight: 400,
            color: PALETTE.silver,
          }}
        >
          {translation}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Editorial documentary lower/upper conceptual statement card.
 * Keeps on-screen highlights refined, mobile-legible, and unobtrusive.
 */
export const DocumentaryCaptionBadge: React.FC<{
  kicker?: string;
  headline: string;
  opacity: number;
  position?: 'top-left' | 'bottom-center' | 'center';
}> = ({ kicker, headline, opacity, position = 'bottom-center' }) => {
  if (opacity <= 0.01) {
    return null;
  }

  const posStyle: React.CSSProperties =
    position === 'top-left'
      ? { top: 86, left: 76, right: 'auto', textAlign: 'left', maxWidth: 680 }
      : position === 'center'
        ? { top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', maxWidth: 1100 }
        : { bottom: 68, left: '50%', transform: 'translateX(-50%)', textAlign: 'center', maxWidth: 1080 };

  return (
    <div
      style={{
        position: 'absolute',
        padding: '18px 32px',
        borderRadius: 10,
        backgroundColor: 'rgba(6, 8, 17, 0.72)',
        border: '1px solid rgba(212, 175, 55, 0.22)',
        boxShadow: '0 14px 40px rgba(0, 0, 0, 0.65)',
        pointerEvents: 'none',
        opacity,
        ...posStyle,
      }}
    >
      {kicker && (
        <div
          style={{
            fontFamily: DOC_FONTS.sans,
            fontSize: 15,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: PALETTE.gold,
            marginBottom: 8,
          }}
        >
          {kicker}
        </div>
      )}
      <div
        style={{
          fontFamily: DOC_FONTS.serif,
          fontSize: 38,
          lineHeight: 1.25,
          fontWeight: 500,
          color: PALETTE.ivory,
          textShadow: '0 2px 14px rgba(0, 0, 0, 0.85)',
        }}
      >
        {headline}
      </div>
    </div>
  );
};

/**
 * Lightweight, deterministic 35mm atmospheric texture veil without expensive SVG filters.
 */
export const SubtleVignetteFrame: React.FC<{
  strength?: number;
  letterboxPx?: number;
}> = ({ strength = 0.62, letterboxPx = 0 }) => {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(4, 5, 11, 0) 48%, rgba(4, 5, 11, ${strength}) 100%)`,
        }}
      />
      {letterboxPx > 0 && (
        <>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: letterboxPx,
              backgroundColor: PALETTE.bgDeep,
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: letterboxPx,
              backgroundColor: PALETTE.bgDeep,
            }}
          />
        </>
      )}
    </AbsoluteFill>
  );
};

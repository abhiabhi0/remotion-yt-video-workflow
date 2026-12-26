import { emphasis, sources, practice } from './viewerCopy';
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ANGER_FONTS, ANGER_PALETTE, EASE_ARRIVE, EASE_EDITORIAL, GRADE_FILTERS } from './theme';
import { KenBurnsImage } from './transitions';

/**
 * Framed authentic historical photograph card for Sri Aurobindo.
 * Keeps lower-resolution historical scans sharp inside a museum-grade editorial matte.
 * Image-source/license labels are omitted on screen (kept in CREDITS.json & youtube-credits.md).
 */
export const ArchivalPortraitCard: React.FC<{
  src: string;
  citation: keyof typeof sources;
  durationInFrames: number;
  labelAt?: number;
  kb?: {
    startScale?: number;
    endScale?: number;
    startX?: number;
    endX?: number;
    startY?: number;
    endY?: number;
    focalPoint?: { x: number; y: number };
  };
}> = ({ src, citation, durationInFrames, labelAt = 16, kb }) => {
  const frame = useCurrentFrame();
  const textP = interpolate(frame, [labelAt, labelAt + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 36% 48%, #1f282a 0%, #111517 72%, #0c0e10 100%)`,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 132px',
        gap: 88,
      }}
    >
      {/* Framed historical matte photograph with varied Ken Burns motion */}
      <div
        style={{
          width: 820,
          aspectRatio: '16 / 10.6',
          padding: 18,
          backgroundColor: 'rgba(242, 232, 213, 0.05)',
          border: '1px solid rgba(214, 166, 83, 0.32)',
          boxShadow: '0 32px 90px rgba(0, 0, 0, 0.62)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            position: 'relative',
            backgroundColor: '#141718',
          }}
        >
          <KenBurnsImage
            src={src}
            grade="archival"
            durationInFrames={durationInFrames}
            startScale={kb?.startScale ?? 1.02}
            endScale={kb?.endScale ?? 1.08}
            startX={kb?.startX ?? 0}
            endX={kb?.endX ?? 0}
            startY={kb?.startY ?? 0}
            endY={kb?.endY ?? 0}
            focalPoint={kb?.focalPoint ?? { x: 50, y: 24 }}
          />
        </div>
      </div>

      {/* Clean editorial citation */}
      <div
        style={{
          flex: 1,
          maxWidth: 680,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          opacity: textP,
          transform: `translateY(${(1 - textP) * 16}px)`,
        }}
      >
        <div
          style={{
            fontFamily: ANGER_FONTS.sans,
            fontSize: 36,
            fontWeight: 500,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: ANGER_PALETTE.gold,
          }}
        >
          Sri Aurobindo
        </div>
        <div
          style={{
            fontFamily: ANGER_FONTS.serif,
            fontSize: 78,
            fontWeight: 600,
            lineHeight: 1.08,
            color: ANGER_PALETTE.ivory,
          }}
        >
          {sources[citation].title}
        </div>
        <div
          style={{
            width: 84,
            height: 2,
            backgroundColor: 'rgba(214, 166, 83, 0.65)',
            marginTop: 6,
          }}
        />
        <div
          style={{
            fontFamily: ANGER_FONTS.sans,
            fontSize: 34,
            fontWeight: 400,
            color: ANGER_PALETTE.mist,
            letterSpacing: '0.02em',
          }}
        >
          {sources[citation].reference}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Subtle warm ivory handmade paper backdrop used across SOURCE quotations and TRIAD. */
export const IvoryPaperGround: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: '#EFE6D5' }}>
    <Img
      src={staticFile('av-anger/long-en/assets/images/s3b/s05-ivory-paper.jpg')}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: GRADE_FILTERS.paper,
      }}
    />
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 48%, rgba(245,236,218,0.08) 0%, rgba(168,144,108,0.22) 100%)',
        pointerEvents: 'none',
      }}
    />
    {children}
  </AbsoluteFill>
);

/** Descender-safe left-to-right animated underline token. */
export const UnderlinedWord: React.FC<{
  children: React.ReactNode;
  startAt: number;
  darkInk?: boolean;
  dur?: number;
}> = ({ children, startAt, darkInk = true, dur = 18 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startAt, startAt + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_EDITORIAL,
  });
  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      {children}
      <span
        style={{
          position: 'absolute',
          left: 0,
          bottom: -10,
          height: 5,
          width: `${p * 100}%`,
          background: darkInk
            ? `linear-gradient(90deg, #1E1C19 0%, ${ANGER_PALETTE.amber} 100%)`
            : `linear-gradient(90deg, ${ANGER_PALETTE.ivory} 0%, ${ANGER_PALETTE.gold} 100%)`,
          borderRadius: 2,
        }}
      />
    </span>
  );
};

/** Small unboxed editorial label over negative space (never a slide bullet or card). */
export const EditorialLabel: React.FC<{
  copy: keyof typeof emphasis;
  appearAt?: number;
  align?: 'left' | 'right' | 'center';
  top?: number;
  bottom?: number;
  fontSize?: number;
  serif?: boolean;
  color?: string;
  scrim?: 'left' | 'right' | 'bottom' | 'none';
  fadeOutAt?: number;
}> = ({
  copy,
  appearAt = 0,
  align = 'left',
  top,
  bottom,
  fontSize = 68,
  serif = true,
  color = ANGER_PALETTE.ivory,
  scrim = 'none',
  fadeOutAt,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [appearAt, appearAt + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });
  const outP =
    fadeOutAt !== undefined
      ? interpolate(frame, [fadeOutAt, fadeOutAt + 20], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const scrimBg =
    scrim === 'left'
      ? 'linear-gradient(90deg, rgba(16,18,20,0.72) 0%, rgba(16,18,20,0.22) 50%, rgba(16,18,20,0) 80%)'
      : scrim === 'right'
        ? 'linear-gradient(270deg, rgba(16,18,20,0.72) 0%, rgba(16,18,20,0.22) 50%, rgba(16,18,20,0) 80%)'
        : scrim === 'bottom'
          ? 'linear-gradient(0deg, rgba(14,16,18,0.76) 0%, rgba(14,16,18,0.18) 44%, rgba(14,16,18,0) 75%)'
          : 'none';

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        background: scrimBg,
        justifyContent:
          top !== undefined ? 'flex-start' : bottom !== undefined ? 'flex-end' : 'center',
        alignItems: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
        paddingTop: top ?? 0,
        paddingBottom: bottom ?? 0,
        paddingLeft: align === 'left' ? 128 : 96,
        paddingRight: align === 'right' ? 128 : 96,
      }}
    >
      <div
        style={{
          opacity: p * outP,
          transform: `translateY(${(1 - p) * 14}px)`,
          textAlign: align,
          maxWidth: 1080,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: serif ? ANGER_FONTS.serif : ANGER_FONTS.sans,
            fontSize,
            fontWeight: 600,
            lineHeight: 1.12,
            letterSpacing: serif ? '-0.01em' : '-0.02em',
            color,
            textShadow: '0 2px 24px rgba(0,0,0,0.45)',
          }}
        >
          {emphasis[copy]}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Three minimalist warm-ink SVG contours (TRIAD):
 *   1. Flame / wick (Aspire)
 *   2. Interrupted diagonal line with visible gap (Reject impulse)
 *   3. Upward open bowl (Call in Divine)
 */
export const TriadIcon: React.FC<{
  index: 1 | 2 | 3;
  size?: number;
  startAt?: number;
  inkColor?: string;
  accentColor?: string;
}> = ({
  index,
  size = 136,
  startAt = 0,
  inkColor = '#1E1B18',
  accentColor = ANGER_PALETTE.amber,
}) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [startAt, startAt + 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      {index === 1 ? (
        <>
          <path
            d="M60 18 C78 44 82 64 74 78 C69 86 64 89 60 89 C56 89 51 86 46 78 C38 64 42 44 60 18 Z"
            stroke={inkColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - draw}
          />
          <circle
            cx="60"
            cy="72"
            r="5"
            fill={accentColor}
            opacity={interpolate(draw, [0.6, 1], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          />
          <path
            d="M36 96 Q60 104 84 96"
            stroke={inkColor}
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - draw}
          />
        </>
      ) : index === 2 ? (
        <>
          <path
            d="M22 94 L58 58"
            stroke={inkColor}
            strokeWidth="3.8"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - draw}
          />
          <circle
            cx="62"
            cy="54"
            r="4.5"
            fill={accentColor}
            opacity={interpolate(draw, [0.45, 0.85], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          />
          <path
            d="M84 32 L98 18"
            stroke={inkColor}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeOpacity="0.45"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - draw}
          />
          <path
            d="M90 18 L98 18 L98 26"
            stroke={inkColor}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.45"
            opacity={interpolate(draw, [0.65, 1], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          />
        </>
      ) : (
        <>
          <path
            d="M20 58 C20 84 38 96 60 96 C82 96 100 84 100 58"
            stroke={inkColor}
            strokeWidth="3.6"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - draw}
          />
          <path
            d="M60 22 L60 52"
            stroke={accentColor}
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - draw}
          />
          <circle
            cx="60"
            cy="64"
            r="4"
            fill={accentColor}
            opacity={interpolate(draw, [0.6, 1], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          />
        </>
      )}
    </svg>
  );
};

/** Small corner Triad cue overlay (keeps the three aspects visually unified across S17, S18, S21). */
export const TriadCornerCue: React.FC<{
  index: 1 | 2 | 3;
  appearAt?: number;
}> = ({ index, appearAt = 0 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [appearAt, appearAt + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });
  return (
    <div
      style={{
        position: 'absolute',
        top: 120,
        left: index === 1 ? undefined : 132,
        right: index === 1 ? 144 : undefined,
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        opacity: p,
        transform: `translateY(${(1 - p) * 10}px)`,
        pointerEvents: 'none',
      }}
    >
      <TriadIcon
        index={index}
        size={64}
        startAt={appearAt}
        inkColor={ANGER_PALETTE.ivory}
        accentColor={ANGER_PALETTE.gold}
      />
      <div
        style={{
          fontFamily: ANGER_FONTS.serif,
          fontSize: 60,
          fontWeight: 600,
          color: ANGER_PALETTE.ivory,
          textShadow: '0 2px 12px rgba(0,0,0,0.78)',
        }}
      >
        {practice[index]}
      </div>
    </div>
  );
};

/**
 * Translucent 6px amber SVG ring marking repeated habits on weathered wood (S12 & S13).
 * First pass stays slightly open; second pass adds an overlapping closed ring.
 */
export const LoopRingsOverlay: React.FC<{
  doubleRing?: boolean;
  startAt?: number;
  secondRingAt?: number;
}> = ({ doubleRing = false, startAt = 0, secondRingAt = 24 }) => {
  const frame = useCurrentFrame();
  const r1 = interpolate(frame, [startAt, startAt + 64], [0, 0.86], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_EDITORIAL,
  });
  const r2 = doubleRing
    ? interpolate(frame, [secondRingAt, secondRingAt + 32], [0, 1.0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: EASE_EDITORIAL,
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
      }}
    >
      <svg width={760} height={500} viewBox="0 0 760 500" fill="none">
        <circle
          cx={330}
          cy={250}
          r={155}
          stroke={ANGER_PALETTE.gold}
          strokeWidth="8"
          strokeOpacity="0.95"
          strokeLinecap="round"
          transform="rotate(30 330 250)"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - (doubleRing ? 0.86 : r1)}
        />
        {doubleRing ? (
          <circle
            cx={438}
            cy={250}
            r={155}
            stroke={ANGER_PALETTE.gold}
            strokeWidth="8"
            strokeOpacity="0.82"
            strokeLinecap="round"
            transform="rotate(-20 438 250)"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - r2}
          />
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

/** S18 broken impulse diagonal stopping 50px short of the unbranded send target. */
export const ImpulseGapOverlay: React.FC<{ startAt?: number }> = ({ startAt = 16 }) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [startAt, startAt + 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        background: 'linear-gradient(90deg, rgba(18,20,22,.55),rgba(23,56,58,.68))',
      }}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" fill="none">
        {/* Interrupted impulse line stopping clearly before target */}
        <line
          x1={880}
          y1={790}
          x2={1190}
          y2={565}
          stroke={ANGER_PALETTE.ivory}
          strokeWidth="5"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - draw}
          strokeLinecap="round"
          opacity={draw}
        />
        {/* Stop bar */}
        <line
          x1={1184}
          y1={536}
          x2={1216}
          y2={580}
          stroke={ANGER_PALETTE.gold}
          strokeWidth="8"
          strokeLinecap="round"
          opacity={interpolate(draw, [0.55, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}
        />
        {/* Target send arrow separated by visible open gap */}
        <g transform="translate(1276, 466)" opacity={0.9}>
          <circle cx="40" cy="40" r="40" fill="#17383A" stroke="#F2E8D5" strokeWidth="2.8" />
          <path
            d="M25 40H55M55 40L43 28M55 40L43 52"
            stroke={ANGER_PALETTE.ivory}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** S28 shadow sweep across frozen unsent send arrow — tension without action. */
export const ShadowSweepOverlay: React.FC<{ startAt?: number; durationInFrames: number }> = ({
  startAt = 0,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [startAt, durationInFrames], [-520, 140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_EDITORIAL,
  });
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 82% 56%, rgba(8,10,12,0.82) 0%, rgba(8,10,12,0.34) 36%, rgba(8,10,12,0) 64%)',
          transform: `translateX(${x}px)`,
        }}
      />
    </AbsoluteFill>
  );
};

/** S30 brief neutral receiver call icon cue (zero brand logos, zero ringing animation gimmicks). */
export const CallChoiceOverlay: React.FC<{ appearAt?: number }> = ({ appearAt = 6 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [appearAt, appearAt + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          width: 112,
          height: 112,
          borderRadius: '50%',
          backgroundColor: 'rgba(23, 56, 58, 0.88)',
          border: `2px solid rgba(214, 166, 83, 0.65)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 22px 60px rgba(0,0,0,0.52)',
          opacity: p,
          transform: `scale(${0.92 + 0.08 * p})`,
        }}
      >
        <svg width={48} height={48} viewBox="0 0 24 24" fill="none">
          <path
            d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
            stroke={ANGER_PALETTE.ivory}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

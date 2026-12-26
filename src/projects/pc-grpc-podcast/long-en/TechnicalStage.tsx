import React from 'react';
import { AbsoluteFill, Easing, interpolate } from 'remotion';
import { GRPC_COLORS, GRPC_FONTS, GRPC_SAFE } from './theme';

export const TechnicalStage: React.FC<{
  children: React.ReactNode;
  chapterLabel: string;
  sceneTitle: string;
  evidenceLabel?: string;
  localFrame?: number;
  /** Optional drawn-line transition wipe into midnight from ivory whiteboard */
  entryLineWipe?: boolean;
}> = ({
  children,
  chapterLabel,
  sceneTitle,
  evidenceLabel,
  localFrame = 30,
  entryLineWipe = false,
}) => {
  const wipeProgress = entryLineWipe
    ? interpolate(localFrame, [0, 14], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
      })
    : 1;

  const headerOpacity = interpolate(localFrame, [2, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: entryLineWipe ? GRPC_COLORS.ivoryBg : GRPC_COLORS.midnightBg,
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          backgroundColor: GRPC_COLORS.midnightBg,
          color: GRPC_COLORS.lightInk,
          fontFamily: GRPC_FONTS.body,
          clipPath: entryLineWipe
            ? `inset(0 ${Math.max(0, (1 - wipeProgress) * 100)}% 0 0)`
            : undefined,
        }}
      >
        {/* Architectural grid & subtle radial depth */}
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}
        >
          <defs>
            <radialGradient id="tech-glow" cx="50%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#163254" stopOpacity="0.55" />
              <stop offset="100%" stopColor={GRPC_COLORS.midnightBg} stopOpacity="0" />
            </radialGradient>
            <pattern id="tech-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke={GRPC_COLORS.midnightGrid}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="1920" height="1080" fill="url(#tech-grid)" />
          <rect width="1920" height="1080" fill="url(#tech-glow)" />
        </svg>

        {/* Top header bar inside 7% safe margins */}
        <div
          style={{
            position: 'absolute',
            left: GRPC_SAFE.marginX,
            right: GRPC_SAFE.marginX,
            top: 44,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: headerOpacity,
            zIndex: 5,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                padding: '6px 16px',
                borderRadius: 999,
                backgroundColor: GRPC_COLORS.midnightElevated,
                border: `1.5px solid ${GRPC_COLORS.midnightBorder}`,
                fontFamily: GRPC_FONTS.mono,
                fontSize: 22,
                fontWeight: 600,
                color: GRPC_COLORS.callCyan,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              {chapterLabel}
            </div>
            <div
              style={{
                fontFamily: GRPC_FONTS.question,
                fontSize: 32,
                fontWeight: 700,
                color: GRPC_COLORS.lightInk,
                letterSpacing: '-0.015em',
                whiteSpace: 'nowrap',
              }}
            >
              {sceneTitle}
            </div>
          </div>

          {evidenceLabel && (
            <div
              style={{
                padding: '6px 16px',
                borderRadius: 8,
                backgroundColor: 'rgba(15, 32, 54, 0.9)',
                border: `1px solid ${GRPC_COLORS.midnightBorder}`,
                fontFamily: GRPC_FONTS.mono,
                fontSize: 20,
                color: GRPC_COLORS.mutedInk,
                whiteSpace: 'nowrap',
              }}
            >
              {evidenceLabel}
            </div>
          )}
        </div>

        <div style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%' }}>
          {children}
        </div>
      </AbsoluteFill>

      {/* Drawn cyan/navy portal line sweeping across on entry */}
      {entryLineWipe && wipeProgress > 0 && wipeProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${wipeProgress * 100}%`,
            width: 6,
            backgroundColor: GRPC_COLORS.callCyan,
            boxShadow: `0 0 24px ${GRPC_COLORS.callCyan}`,
            transform: 'translateX(-3px)',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

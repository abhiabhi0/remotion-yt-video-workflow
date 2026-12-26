import React from 'react';
import { interpolate } from 'remotion';
import { GRPC_COLORS, GRPC_FONTS, GRPC_SAFE } from './theme';
import type { GrpcCaptionCue } from './types';

/**
 * Switchable lower-fifth caption overlay.
 * Protects 7% left/right margins and stays inside the bottom 20% (y: 864..1040).
 * Maximum 2 lines, 48px Inter, adaptive dark pill for high contrast on both ivory and midnight grounds.
 */
export const CaptionsOverlay: React.FC<{
  absFrame: number;
  captions: readonly GrpcCaptionCue[];
  showCaptions: boolean;
}> = ({ absFrame, captions, showCaptions }) => {
  if (!showCaptions || captions.length === 0) return null;

  const active = captions.find(
    (c) => absFrame >= c.startFrame && absFrame < c.endFrame,
  );
  if (!active) return null;

  const dur = Math.max(1, active.endFrame - active.startFrame);
  const fadeIn = interpolate(absFrame, [active.startFrame, active.startFrame + 3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut =
    dur > 6
      ? interpolate(absFrame, [active.endFrame - 3, active.endFrame], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: 'absolute',
        left: GRPC_SAFE.marginX,
        right: GRPC_SAFE.marginX,
        top: GRPC_SAFE.captionZoneTopY + 12,
        bottom: 34,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity,
        zIndex: 40,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(9, 20, 35, 0.92)',
          border: '1.5px solid rgba(247, 243, 233, 0.24)',
          borderRadius: 14,
          padding: '14px 32px',
          maxWidth: 1520,
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.38)',
          fontFamily: GRPC_FONTS.body,
          fontSize: 48,
          fontWeight: 500,
          lineHeight: 1.24,
          color: GRPC_COLORS.lightInk,
          textAlign: 'center',
          whiteSpace: 'pre-line',
        }}
      >
        {active.lines.length > 0 ? active.lines.join('\n') : active.text}
      </div>
    </div>
  );
};

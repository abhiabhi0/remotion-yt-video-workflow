import React from 'react';
import { interpolate } from 'remotion';
import { CS_COLORS, CS_FONTS, CS_SAFE } from '../theme';
import type { CsCaptionCue } from '../timelineTypes';

export const CaptionsOverlay: React.FC<{
  absFrame: number;
  captions: readonly CsCaptionCue[];
  showCaptions: boolean;
}> = ({ absFrame, captions, showCaptions }) => {
  if (!showCaptions || captions.length === 0) return null;
  const active = captions.find((c) => absFrame >= c.startFrame && absFrame < c.endFrame);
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

  return (
    <div
      style={{
        position: 'absolute',
        left: CS_SAFE.marginX,
        right: CS_SAFE.marginX,
        top: CS_SAFE.captionTop,
        bottom: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity: Math.min(fadeIn, fadeOut),
        zIndex: 40,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(6, 10, 20, 0.93)',
          border: `1.5px solid ${CS_COLORS.borderBright}`,
          borderRadius: 12,
          padding: '10px 28px',
          maxWidth: 1520,
          boxShadow: '0 8px 28px rgba(0, 0, 0, 0.55)',
          fontFamily: CS_FONTS.body,
          fontSize: 34,
          fontWeight: 500,
          lineHeight: 1.28,
          color: CS_COLORS.white,
          textAlign: 'center',
          whiteSpace: 'pre-line',
        }}
      >
        {active.lines.length > 0 ? active.lines.join('\n') : active.text}
      </div>
    </div>
  );
};

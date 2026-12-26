import React from 'react';
import { interpolate } from 'remotion';
import { LRU_COLORS, LRU_FONTS, LRU_SAFE } from '../theme';

export interface LruCaptionCue {
  id: number;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  text: string;
  lines: string[];
}

export const CaptionsOverlay: React.FC<{
  absFrame: number;
  captions: readonly LruCaptionCue[];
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
        left: LRU_SAFE.marginX,
        right: LRU_SAFE.marginX,
        top: LRU_SAFE.captionTop,
        bottom: 24,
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
          backgroundColor: 'rgba(7, 11, 22, 0.92)',
          border: `1.5px solid ${LRU_COLORS.borderBright}`,
          borderRadius: 12,
          padding: '10px 28px',
          maxWidth: 1520,
          boxShadow: '0 8px 28px rgba(0, 0, 0, 0.55)',
          fontFamily: LRU_FONTS.body,
          fontSize: 38,
          fontWeight: 500,
          lineHeight: 1.25,
          color: LRU_COLORS.offWhite,
          textAlign: 'center',
          whiteSpace: 'pre-line',
        }}
      >
        {active.lines.length > 0 ? active.lines.join('\n') : active.text}
      </div>
    </div>
  );
};

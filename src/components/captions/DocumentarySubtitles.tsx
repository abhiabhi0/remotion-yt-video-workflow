import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { DOC_FONTS } from '../../utils/docFonts';
import { PALETTE } from '../../projects/av-legacy-long/long-en/scenes/Shared';

export interface SubtitleCue {
  sceneId: number;
  sceneType: string;
  text: string;
  start: number;
  end: number;
}

interface DocumentarySubtitlesProps {
  cues: readonly SubtitleCue[];
}

/**
 * Unobtrusive lower-third documentary subtitles synchronized to voiceover.wav.
 * Automatically stays hidden during guided meditation & final stillness scenes.
 */
export const DocumentarySubtitles: React.FC<DocumentarySubtitlesProps> = ({
  cues,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = cues.find((c) => t >= c.start && t <= c.end);
  if (!active || active.sceneType === 'meditation' || active.sceneType === 'stillness') {
    return null;
  }

  const fadeIn = interpolate(t, [active.start, active.start + 0.18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.sin),
  });
  const fadeOut = interpolate(t, [active.end - 0.18, active.end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.sin),
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 42,
        left: 220,
        right: 220,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity: Math.min(fadeIn, fadeOut),
      }}
    >
      <div
        style={{
          padding: '10px 24px',
          borderRadius: 10,
          backgroundColor: 'rgba(7, 8, 17, 0.72)',
          border: '1px solid rgba(212, 175, 55, 0.16)',
          fontFamily: DOC_FONTS.sans,
          fontSize: 30,
          fontWeight: 400,
          lineHeight: 1.4,
          color: PALETTE.ivory,
          textAlign: 'center',
          textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
        }}
      >
        {active.text}
      </div>
    </div>
  );
};

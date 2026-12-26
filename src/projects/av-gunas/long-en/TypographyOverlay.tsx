import React from 'react';
import { Easing, interpolate } from 'remotion';
import { GUNAS_FONTS, GUNAS_FRAME, GUNAS_PALETTE } from './theme';
import type { GunasCaptionCue, GunasEmphasisCue } from './types';

function normalizePhrase(s: string): string {
  return s
    .toLowerCase()
    .replace(/[“”"‘’']/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isPhraseDuplicatedInCaption(emphasisText: string, captionText: string | undefined): boolean {
  if (!captionText) return false;
  const e = normalizePhrase(emphasisText);
  const c = normalizePhrase(captionText);
  if (!e || !c) return false;
  return c.includes(e) || e.includes(c);
}

/**
 * Renders:
 * 1. Spoken emphasis cues (88-116 px literary serif, masked wipe over 5-9 frames,
 *    fixed line box so words never jump, 8% margins, bottom 20% clear).
 * 2. Optional accurate captions (44-50 px sans in bottom 20% zone) when showCaptions is true,
 *    automatically suppressing duplicate emphasis text when captions already show that phrase.
 */
export const TypographyOverlay: React.FC<{
  frame: number;
  cues: readonly GunasEmphasisCue[];
  captions: readonly GunasCaptionCue[];
  showCaptions: boolean;
  /** Dark indigo ground vs warm paper ground for legible contrast. */
  darkGround: boolean;
}> = ({ frame, cues, captions, showCaptions, darkGround }) => {
  const activeCaption = showCaptions ? captions.find((c) => frame >= c.startFrame && frame < c.endFrame) : undefined;

  const activeCue = cues.find((q) => frame >= q.onsetFrame && frame < q.endFrame);
  const suppressCue =
    Boolean(activeCue) && showCaptions && isPhraseDuplicatedInCaption(activeCue!.text, activeCaption?.text);

  const renderCue = () => {
    if (!activeCue || suppressCue) return null;

    const fadeIn = interpolate(frame, [activeCue.onsetFrame, activeCue.onsetFrame + 7], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    const fadeOut =
      activeCue.beatId === 79
        ? 1
        : interpolate(frame, [Math.max(activeCue.onsetFrame + 7, activeCue.endFrame - 8), activeCue.endFrame], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.in(Easing.cubic),
          });
    const wipePct = interpolate(frame, [activeCue.onsetFrame, activeCue.onsetFrame + 8], [0, 100], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });

    const opacity = Math.min(fadeIn, fadeOut);
    const isHero = activeCue.text.length <= 22;
    const fontSize = activeCue.beatId >= 77 ? 94 : isHero ? 96 : 78;

    const textColor = darkGround ? GUNAS_PALETTE.paperLight : GUNAS_PALETTE.indigo;
    const accentColor = darkGround ? GUNAS_PALETTE.turmeric : GUNAS_PALETTE.vermilion;
    const halo = darkGround ? '0 4px 28px rgba(15, 21, 38, 0.82)' : '0 2px 18px rgba(242, 230, 206, 0.94)';

    let boxStyle: React.CSSProperties;
    if (activeCue.placement === 'left') {
      boxStyle = {
        left: GUNAS_FRAME.marginX,
        top: 230,
        width: 820,
        textAlign: 'left',
        alignItems: 'flex-start',
      };
    } else if (activeCue.placement === 'lower-left-safe') {
      boxStyle = {
        left: GUNAS_FRAME.marginX,
        top: 660,
        width: 980,
        textAlign: 'left',
        alignItems: 'flex-start',
      };
    } else if (activeCue.placement === 'center') {
      boxStyle = {
        left: GUNAS_FRAME.marginX,
        right: GUNAS_FRAME.marginX,
        top: 472,
        textAlign: 'center',
        alignItems: 'center',
      };
    } else {
      // 'upper' — cleanly inside 8% top margin, completely clear of bottom 20%
      boxStyle = {
        left: GUNAS_FRAME.marginX,
        right: GUNAS_FRAME.marginX,
        top: 102,
        textAlign: 'center',
        alignItems: 'center',
      };
    }

    if (activeCue.beatId === 28) {
      boxStyle = { ...boxStyle, left: 340, right: undefined, width: 480 };
    }
    if (activeCue.beatId >= 77) {
      boxStyle = { ...boxStyle, width: 990, top: 223 };
    }
    const isItalic =
      activeCue.text === 'The Ultimate Medicine' ||
      activeCue.text === 'sattvaguna' ||
      activeCue.text === 'rajoguna' ||
      activeCue.text === 'tamoguna' ||
      activeCue.text === 'sadhana' ||
      activeCue.text === 'I am' ||
      activeCue.text === 'I did this' ||
      activeCue.text === 'You are simply free.' ||
      activeCue.text === 'the silent witness';

    return (
      <div
        style={{
          position: 'absolute',
          display: 'flex',
          flexDirection: 'column',
          pointerEvents: 'none',
          opacity,
          ...boxStyle,
        }}
      >
        <div
          style={{
            fontFamily: isItalic ? GUNAS_FONTS.serifItalic : GUNAS_FONTS.serif,
            fontStyle: isItalic ? 'italic' : 'normal',
            fontSize,
            fontWeight: 600,
            lineHeight: 1.08,
            letterSpacing: '-0.01em',
            padding: '0.06em 0.1em',
            color: textColor,
            textShadow: halo,
            clipPath: `inset(0 ${100 - wipePct}% 0 0)`,
            whiteSpace: 'pre-wrap',
          }}
        >
          {activeCue.text}
        </div>
        {activeCue.beatId >= 77 && (
          <div
            style={{
              marginTop: 12,
              height: 3,
              width: activeCue.placement === 'left' || activeCue.placement === 'lower-left-safe' ? 120 : 96,
              backgroundColor: accentColor,
              opacity: 0.78 * fadeIn,
              transform: `scaleX(${fadeIn})`,
              transformOrigin:
                activeCue.placement === 'left' || activeCue.placement === 'lower-left-safe'
                  ? 'left center'
                  : 'center center',
            }}
          />
        )}
      </div>
    );
  };

  const renderCaption = () => {
    if (!activeCaption) return null;
    const capOpacity = Math.min(
      interpolate(frame, [activeCaption.startFrame, activeCaption.startFrame + 4], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }),
      activeCaption.endFrame >= GUNAS_FRAME.totalFrames
        ? 1
        : interpolate(
            frame,
            [Math.max(activeCaption.startFrame + 4, activeCaption.endFrame - 4), activeCaption.endFrame],
            [1, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
          ),
    );

    return (
      <div
        style={{
          position: 'absolute',
          left: GUNAS_FRAME.marginX,
          right: GUNAS_FRAME.marginX,
          top: GUNAS_FRAME.captionTopY + 18,
          bottom: 42,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: capOpacity,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(21, 36, 58, 0.88)',
            border: '1px solid rgba(245, 237, 220, 0.22)',
            borderRadius: 10,
            padding: '12px 28px',
            fontFamily: GUNAS_FONTS.sans,
            fontSize: 46,
            fontWeight: 500,
            lineHeight: 1.24,
            color: GUNAS_PALETTE.paperLight,
            textAlign: 'center',
            maxWidth: 1480,
          }}
        >
          {activeCaption.text}
        </div>
      </div>
    );
  };

  return (
    <>
      {renderCue()}
      {renderCaption()}
    </>
  );
};

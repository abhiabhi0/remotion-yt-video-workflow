import React from 'react';
import { Video } from '@remotion/media';
import {
  AbsoluteFill,
  Img,
  Html5Video,
  useRemotionEnvironment,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  ANGER_FONTS,
  ANGER_PALETTE,
  EASE_ARRIVE,
  EASE_EDITORIAL,
  GRADE_FILTERS,
  type GradeKey,
} from './theme';

interface GradedVideoProps {
  src: string;
  /** Exact first source frame behind the decoder while Studio seeks. */
  studioPoster?: string;
  grade: GradeKey;
  /** Start offset inside source clip in seconds. */
  trimBeforeSec?: number;
  /** End offset inside source clip in seconds (optional). */
  trimAfterSec?: number;
  /** Optional subtle scale range (leave undefined if clip already has motion!). */
  scaleRange?: [number, number];
  /** Optional focal point for object-position. */
  objectPosition?: string;
  /** Optional extra CSS transform (e.g. horizontal drift in px). */
  driftX?: [number, number];
  /** Warmth/mood tint overlay rgba. */
  tintColor?: string;
  /** Duration in frames of this shot for subtle interpolation. */
  durationInFrames: number;
  /** Optional fade-in frames (for calm dissolves only; 0 = crisp motivated cut). */
  fadeInFrames?: number;
  /** Optional constant playback rate (e.g. 0.85 to slow a clip cleanly). */
  playbackRate?: number;
}

export const GradedVideo: React.FC<GradedVideoProps> = ({
  src,
  studioPoster,
  grade,
  trimBeforeSec = 0,
  trimAfterSec,
  scaleRange,
  objectPosition = 'center center',
  driftX,
  tintColor,
  durationInFrames,
  fadeInFrames = 0,
  playbackRate,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isStudio } = useRemotionEnvironment();
  // Linear CFR selects have no seeking offset. Let Chrome present them directly in Studio.
  const direct =
    isStudio &&
    !trimBeforeSec &&
    !trimAfterSec &&
    !playbackRate &&
    !scaleRange &&
    !driftX &&
    (src.startsWith('av-anger/long-en/assets/videos/astra/') ||
      src.startsWith('av-anger/long-en/assets/videos/devotion/'));

  const scale = scaleRange
    ? interpolate(frame, [0, durationInFrames], scaleRange, {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: EASE_EDITORIAL,
      })
    : 1;

  const translateX = driftX
    ? interpolate(frame, [0, durationInFrames], driftX, {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: EASE_EDITORIAL,
      })
    : 0;

  const opacity =
    fadeInFrames > 0
      ? interpolate(frame, [0, fadeInFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_EDITORIAL,
        })
      : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: ANGER_PALETTE.charcoal, opacity }}>
      {isStudio && studioPoster ? (
        <Img
          src={staticFile(studioPoster)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: GRADE_FILTERS[grade],
          }}
        />
      ) : null}
      {direct ? (
        <Html5Video
          muted
          pauseWhenBuffering
          src={staticFile(src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: GRADE_FILTERS[grade],
          }}
        />
      ) : (
        <Video
          src={staticFile(src)}
          muted
          playbackRate={playbackRate}
          objectFit="cover"
          trimBefore={trimBeforeSec > 0 ? Math.round(trimBeforeSec * fps) : undefined}
          trimAfter={trimAfterSec ? Math.round(trimAfterSec * fps) : undefined}
          style={{
            position: studioPoster && isStudio ? 'relative' : undefined,
            width: '100%',
            height: '100%',
            objectPosition,
            filter: GRADE_FILTERS[grade],
            transform: `translateX(${translateX}px) scale(${scale})`,
            transformOrigin: objectPosition,
          }}
        />
      )}
      {tintColor ? (
        <AbsoluteFill
          style={{
            backgroundColor: tintColor,
            mixBlendMode: 'multiply',
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

interface GradedImageProps {
  src: string;
  grade: GradeKey;
  durationInFrames: number;
  scaleRange?: [number, number];
  driftX?: [number, number];
  objectPosition?: string;
  tintColor?: string;
  fadeInFrames?: number;
  /** Frame within the shot where subtle tension scale accelerates (e.g. "seconds,"). */
  emphasisFrame?: number;
}

export const GradedImage: React.FC<GradedImageProps> = ({
  src,
  grade,
  durationInFrames,
  scaleRange = [1.0, 1.035],
  driftX,
  objectPosition = 'center center',
  tintColor,
  fadeInFrames = 0,
  emphasisFrame,
}) => {
  const frame = useCurrentFrame();

  const scale =
    emphasisFrame !== undefined
      ? interpolate(
          frame,
          [0, emphasisFrame, durationInFrames],
          [scaleRange[0], scaleRange[0] + (scaleRange[1] - scaleRange[0]) * 0.3, scaleRange[1]],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: EASE_ARRIVE,
          },
        )
      : interpolate(frame, [0, durationInFrames], scaleRange, {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_EDITORIAL,
        });

  const translateX = driftX
    ? interpolate(frame, [0, durationInFrames], driftX, {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: EASE_EDITORIAL,
      })
    : 0;

  const opacity =
    fadeInFrames > 0
      ? interpolate(frame, [0, fadeInFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_EDITORIAL,
        })
      : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: ANGER_PALETTE.charcoal, opacity }}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          filter: GRADE_FILTERS[grade],
          transform: `translateX(${translateX}px) scale(${scale})`,
          transformOrigin: objectPosition,
        }}
      />
      {tintColor ? (
        <AbsoluteFill
          style={{
            backgroundColor: tintColor,
            mixBlendMode: 'multiply',
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/** Subtle cinematic vignette that preserves shadow detail without crushing darks. */
export const CinemaVignette: React.FC<{
  strength?: number;
  tint?: string;
}> = ({ strength = 0.42, tint = '18, 20, 22' }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 48%, rgba(${tint}, 0) 48%, rgba(${tint}, ${strength}) 100%)`,
      pointerEvents: 'none',
    }}
  />
);

/**
 * Editable unbranded message overlay (CHAT) — clean documentary storytelling,
 * zero app logos, zero status bar, zero bouncy popups.
 */
export const ChatOverlay: React.FC<{
  mode: 'incoming' | 'reply';
  /** Local frame inside the shot when incoming message appears (0 = present from start). */
  incomingAt?: number;
  /** Local frame inside the shot when draft turns into sent crimson bubble. */
  sendAt?: number;
  clearAt?: number;
}> = ({ mode, incomingAt = 0, sendAt = Infinity, clearAt = Infinity }) => {
  const frame = useCurrentFrame();

  const incomingProgress = interpolate(frame, [incomingAt, incomingAt + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });

  const isSent = mode === 'reply' && frame >= sendAt;
  const sentProgress = isSent
    ? interpolate(frame, [sendAt, sendAt + 8], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: EASE_ARRIVE,
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'center',
        alignItems: mode === 'incoming' ? 'flex-start' : 'flex-end',
        paddingLeft: mode === 'incoming' ? 140 : 0,
        paddingRight: mode === 'reply' ? 140 : 0,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          maxWidth: 640,
          alignItems: mode === 'incoming' ? 'flex-start' : 'flex-end',
          marginTop: mode === 'incoming' ? -60 : 40,
        }}
      >
        {/* Incoming message bubble (deep teal) */}
        <div
          style={{
            backgroundColor: 'rgba(23, 56, 58, 0.90)',
            border: '1px solid rgba(242, 232, 213, 0.20)',
            borderRadius: '20px 20px 20px 6px',
            padding: '24px 36px',
            boxShadow: '0 18px 48px rgba(0, 0, 0, 0.42)',

            opacity: mode === 'reply' ? 1 : incomingProgress,
            transform:
              mode === 'reply' ? undefined : `translateY(${(1 - incomingProgress) * 18}px)`,
            alignSelf: mode === 'incoming' ? 'flex-start' : 'flex-start',
          }}
        >
          <div
            style={{
              fontFamily: ANGER_FONTS.sans,
              fontSize: 52,
              fontWeight: 600,
              color: ANGER_PALETTE.ivory,
              letterSpacing: '-0.015em',
              lineHeight: 1.2,
            }}
          >
            You never listen.
          </div>
        </div>

        {/* Outgoing retort — charcoal draft shifts crisply to burnt crimson at sendAt */}
        {mode === 'reply' ? (
          <div
            style={{
              opacity: Number.isFinite(clearAt)
                ? interpolate(frame, [clearAt, clearAt + 9], [1, 0], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })
                : 1,
              backgroundColor: isSent ? 'rgba(140, 48, 40, 0.94)' : 'rgba(18, 20, 22, 0.88)',
              border: isSent
                ? '1px solid rgba(242, 232, 213, 0.28)'
                : '1px dashed rgba(242, 232, 213, 0.38)',
              borderRadius: '20px 20px 6px 20px',
              padding: '22px 34px',
              boxShadow: isSent
                ? '0 20px 54px rgba(140, 48, 40, 0.40)'
                : '0 14px 40px rgba(0, 0, 0, 0.38)',

              transform: `translateY(${isSent ? -10 * sentProgress : 0}px) scale(${isSent ? 1 + 0.02 * (1 - sentProgress) : 1})`,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
            }}
          >
            <div
              style={{
                fontFamily: ANGER_FONTS.sans,
                fontSize: 52,
                fontWeight: 600,
                color: ANGER_PALETTE.ivory,
                letterSpacing: '-0.015em',
                lineHeight: 1.2,
                opacity: isSent ? 1 : 0.9,
              }}
            >
              Neither do you.
            </div>
            {/* Unbranded minimal send arrow glyph */}
            <svg
              width={34}
              height={34}
              viewBox="0 0 24 24"
              fill="none"
              style={{
                opacity: 0.98,
                flexShrink: 0,
              }}
            >
              <path
                d={isSent ? 'M4 12L10 18L21 6' : 'M5 12H19M19 12L13 6M19 12L13 18'}
                stroke={isSent ? ANGER_PALETTE.ivory : ANGER_PALETTE.gold}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Restrained Cormorant Garamond editorial question overlay for S04.03 (DOUBT).
 * Positioned cleanly in right-side negative space with antique-gold underline on "angry?".
 */
export const OpeningQuestion: React.FC<{
  line1At: number;
  line2At: number;
  underlineAt: number;
  durationInFrames: number;
}> = ({ line1At, line2At, underlineAt, durationInFrames }) => {
  const frame = useCurrentFrame();

  const p1 = interpolate(frame, [line1At, line1At + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });
  const p2 = interpolate(frame, [line2At, line2At + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });
  const ruleP = interpolate(frame, [underlineAt, underlineAt + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_EDITORIAL,
  });
  const tailFade = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0.92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        background:
          'linear-gradient(90deg, rgba(18,20,22,0.08) 0%, rgba(18,20,22,0.28) 46%, rgba(18,20,22,0.72) 100%)',
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingRight: 96,
        opacity: tailFade,
      }}
    >
      <div
        style={{
          width: 720,
          textAlign: 'left',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: ANGER_FONTS.serif,
            fontSize: 92,
            fontWeight: 600,
            lineHeight: 1.06,
            letterSpacing: '-0.01em',
            color: ANGER_PALETTE.ivory,
            opacity: p1,
            transform: `translateY(${(1 - p1) * 16}px)`,
            textShadow: '0 2px 22px rgba(0, 0, 0, 0.35)',
          }}
        >
          Spiritual…
        </div>
        <div
          style={{
            fontFamily: ANGER_FONTS.serif,
            fontSize: 92,
            fontWeight: 600,
            lineHeight: 1.06,
            letterSpacing: '-0.01em',
            color: ANGER_PALETTE.ivory,
            opacity: p2,
            transform: `translateY(${(1 - p2) * 16}px)`,
            textShadow: '0 2px 22px rgba(0, 0, 0, 0.35)',
          }}
        >
          and still{' '}
          <span style={{ position: 'relative', display: 'inline-block' }}>
            angry?
            <span
              style={{
                position: 'absolute',
                left: 0,
                bottom: -10,
                height: 5,
                width: `${ruleP * 100}%`,
                background: `linear-gradient(90deg, ${ANGER_PALETTE.ivory} 0%, ${ANGER_PALETTE.gold} 100%)`,
                borderRadius: 2,
              }}
            />
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, DEVANAGARI_FONT } from "../utils/fonts";

type TopHighlightBadgeProps = {
  readonly text: string;
  readonly sceneStartFrame: number;
};

/**
 * Displays the active scene's `onScreenHighlight` inside a subtle
 * gold-bordered dark pill badge in the top-center safe zone (y: 220px).
 */
export const TopHighlightBadge: React.FC<TopHighlightBadgeProps> = ({
  text,
  sceneStartFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - sceneStartFrame);
  const entrance = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 160, mass: 0.7 },
  });

  const opacity = interpolate(localFrame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgeScale = interpolate(entrance, [0, 1], [0.92, 1]);
  const translateY = interpolate(entrance, [0, 1], [-10, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 220,
        left: 80,
        right: 80,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          padding: "14px 34px",
          borderRadius: 999,
          backgroundColor: "rgba(15, 14, 23, 0.84)",
          border: "1.5px solid rgba(212, 175, 55, 0.7)",
          boxShadow:
            "0 8px 28px rgba(0, 0, 0, 0.45), inset 0 0 18px rgba(212, 175, 55, 0.1)",
          opacity,
          scale: `${badgeScale}`,
          translate: `0px ${translateY}px`,
        }}
      >
        <svg width={12} height={12} viewBox="-6 -6 12 12">
          <polygon points="0,-5 5,0 0,5 -5,0" fill={COLORS.gold} />
        </svg>
        <span
          style={{
            fontFamily: DEVANAGARI_FONT,
            fontWeight: 600,
            fontSize: 34,
            lineHeight: 1.35,
            color: COLORS.cream,
            letterSpacing: "0.01em",
            textAlign: "center",
          }}
        >
          {text}
        </span>
        <svg width={12} height={12} viewBox="-6 -6 12 12">
          <polygon points="0,-5 5,0 0,5 -5,0" fill={COLORS.gold} />
        </svg>
      </div>
    </div>
  );
};

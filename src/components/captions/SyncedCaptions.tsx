import type { TikTokPage } from "@remotion/captions";
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, DEVANAGARI_FONT } from "../../utils/fonts";

type SyncedCaptionsProps = {
  readonly pages: readonly TikTokPage[];
};

/**
 * Renders 3-4 word synced Hindi caption pages in the lower-center safe zone
 * (y: 1380px), pulsing and highlighting the currently spoken word in #FF9933.
 */
export const SyncedCaptions: React.FC<SyncedCaptionsProps> = ({ pages }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentMs = (frame / fps) * 1000;

  // Find the active page covering currentMs, hiding briefly during long inter-scene pauses.
  const activePage = pages.find((page) => {
    const lastToken = page.tokens[page.tokens.length - 1];
    if (!lastToken) return false;
    const pageEndMs = Math.min(page.startMs + page.durationMs, lastToken.toMs + 220);
    return currentMs >= page.startMs && currentMs <= pageEndMs;
  });

  if (!activePage) {
    return null;
  }

  const pageEnterFrame = Math.max(
    0,
    frame - Math.floor((activePage.startMs / 1000) * fps),
  );
  const pageEntrance = spring({
    frame: pageEnterFrame,
    fps,
    config: { damping: 20, stiffness: 220, mass: 0.6 },
  });
  const pageOpacity = interpolate(pageEnterFrame, [0, 4], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pageTranslateY = interpolate(pageEntrance, [0, 1], [10, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 1380,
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
          padding: "20px 32px",
          borderRadius: 24,
          backgroundColor: "rgba(15, 14, 23, 0.72)",
          border: "1px solid rgba(212, 175, 55, 0.22)",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.5)",
          textAlign: "center",
          maxWidth: 920,
          opacity: pageOpacity,
          translate: `0px ${pageTranslateY}px`,
        }}
      >
        <div
          style={{
            fontFamily: DEVANAGARI_FONT,
            fontWeight: 800,
            fontSize: 54,
            lineHeight: 1.4,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            gap: "6px 16px",
          }}
        >
          {activePage.tokens.map((token, idx) => {
            const isActive =
              currentMs >= token.fromMs && currentMs <= token.toMs;
            const hasSpoken = currentMs > token.toMs;

            const wordElapsedFrames = Math.max(
              0,
              frame - (token.fromMs / 1000) * fps,
            );
            const pulseSpring = isActive
              ? spring({
                  frame: wordElapsedFrames,
                  fps,
                  config: { damping: 14, stiffness: 260, mass: 0.5 },
                })
              : 0;

            const wordScale = isActive
              ? interpolate(pulseSpring, [0, 1], [1, 1.08])
              : 1;

            return (
              <span
                key={`${token.fromMs}-${idx}`}
                style={{
                  display: "inline-block",
                  color: isActive
                    ? COLORS.saffron
                    : hasSpoken
                      ? COLORS.cream
                      : "rgba(250, 246, 238, 0.85)",
                  scale: `${wordScale}`,
                  textShadow: isActive
                    ? "0 0 24px rgba(255, 153, 51, 0.55)"
                    : "0 3px 12px rgba(0, 0, 0, 0.75)",
                }}
              >
                {token.text.trim()}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { easeOutBack, easeOutCubic, prog } from "./math";
import { PALETTE } from "./palette";
import type { SakshiCaptionChunk } from "./types";

interface SakshiCaptionsProps {
  readonly chunks: readonly SakshiCaptionChunk[];
  readonly t: number;
  readonly fontFamily: string;
}

/**
 * Semantic Kinetic Devanagari Caption Rail.
 *
 * Strictly stays inside YouTube Shorts 9:16 mobile safe zone:
 *   left >= 64px, width <= 860px (clears 156px right UI icon rail),
 *   y in 1260–1500px (clears bottom player chrome & top status bar).
 *
 * Unlike generic yellow TikTok subtitles, each phrase adapts both its
 * INK CONTRAST (charcoal on Bone-Paper / Alabaster; cream on Obsidian / Indigo)
 * and its PHYSICAL MOTION MODE (stamp / focus / slip / still / home).
 */
export const SakshiCaptions: React.FC<SakshiCaptionsProps> = ({
  chunks,
  t,
  fontFamily,
}) => {
  const active = React.useMemo(() => {
    for (let i = 0; i < chunks.length; i++) {
      const c = chunks[i];
      if (t >= c.start - 0.04 && t <= c.end + 0.14) return c;
    }
    return null;
  }, [chunks, t]);

  if (!active) return null;

  const isLightBg = active.tone === "light-bg";
  const baseInk = isLightBg ? PALETTE.ink : PALETTE.creamLight;
  const accentColor =
    active.mode === "stamp"
      ? isLightBg
        ? PALETTE.vermilion
        : PALETTE.vermilionBright
      : active.mode === "still" || active.mode === "home"
        ? isLightBg
          ? PALETTE.goldDeep
          : PALETTE.goldBright
        : isLightBg
          ? PALETTE.vermilion
          : PALETTE.goldBright;

  // Hide captions completely during final 0.25s loop snap for clean seam
  const tailFade = 1 - prog(t, 39.72, 39.96);
  const enter = easeOutCubic(prog(t, active.start - 0.04, active.start + 0.14));
  const exit = 1 - prog(t, active.end - 0.04, active.end + 0.14);
  const chunkOpacity = Math.min(enter, exit) * tailFade;
  if (chunkOpacity <= 0.01) return null;

  const topY = active.y ?? 1290;
  const totalChars = active.words.map((w) => w.text).join("").length;
  const fontSize =
    active.mode === "still"
      ? totalChars > 22
        ? 58
        : 68
      : totalChars > 26
        ? 54
        : totalChars > 18
          ? 62
          : 70;

  return (
    <div
      lang="hi"
      style={{
        position: "absolute",
        left: 70,
        width: 870,
        top: topY,
        height: 210,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 40,
        opacity: chunkOpacity,
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize,
          fontWeight: active.mode === "still" ? 600 : 700,
          lineHeight: 1.24,
          textAlign: "center",
          textWrap: "balance",
          letterSpacing: active.mode === "still" ? "0.03em" : "0.005em",
          // Crisp readability backing only on dark acts or stamp clash without clunky boxes
          textShadow: isLightBg
            ? "0 2px 14px rgba(246, 241, 231, 0.9)"
            : "0 4px 20px rgba(8, 8, 10, 0.95), 0 1px 4px rgba(0, 0, 0, 0.95)",
        }}
      >
        {active.words.map((word, idx) => {
          const isSpoken = t >= word.start - 0.05;
          const isCurrent = t >= word.start - 0.04 && t <= word.end + 0.14;
          const isHighlight = idx === active.highlightIndex;
          const wordP = prog(t, word.start - 0.05, word.start + 0.14);

          let tx = 0;
          let ty = 0;
          let scale = 1;
          let wordOpacity = isSpoken ? 1 : isLightBg ? 0.36 : 0.34;

          if (active.mode === "stamp") {
            scale = isSpoken ? 0.92 + 0.12 * easeOutBack(wordP, 1.5) : 0.92;
            ty = isSpoken ? (1 - easeOutCubic(wordP)) * -10 : -8;
          } else if (active.mode === "slip") {
            ty = isSpoken ? easeOutCubic(wordP) * 0 + (isHighlight ? 6 * prog(t, word.start, word.end + 0.3) : 0) : 10;
            tx = isHighlight && isSpoken ? 4 * prog(t, word.start, word.end + 0.3) : 0;
          } else if (active.mode === "focus") {
            scale = isCurrent ? 1.05 : 1.0;
            ty = isSpoken ? (1 - easeOutCubic(wordP)) * 8 : 8;
          } else if (active.mode === "still") {
            wordOpacity = isSpoken ? 0.35 + 0.65 * easeOutCubic(wordP) : 0.14;
            ty = (1 - easeOutCubic(wordP)) * 6;
          } else {
            // home
            scale = isHighlight && isCurrent ? 1.07 : 1.0;
            ty = (1 - easeOutCubic(wordP)) * 8;
          }

          return (
            <React.Fragment key={`${active.id}-${idx}`}>
              {idx > 0 ? " " : ""}
              <span
                style={{
                  display: "inline-block",
                  whiteSpace: "nowrap",
                  color: isHighlight && isSpoken ? accentColor : baseInk,
                  opacity: wordOpacity,
                  transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(3)})`,
                  borderBottom:
                    isHighlight && isSpoken && (active.mode === "stamp" || active.mode === "home")
                      ? `4px solid ${accentColor}`
                      : "none",
                  paddingBottom: isHighlight ? 2 : 0,
                }}
              >
                {word.text}
              </span>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

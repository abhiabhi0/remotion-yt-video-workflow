import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DEVANAGARI_FONT_FAMILY } from "../../av-legacy-short-hi/short-hi-01/scenes/constants";
import { SHRINE_PALETTE, VBT63_CUES } from "./constants";
import type { Vbt63CaptionChunk, Vbt63TimedWord } from "./timelineTypes";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const PAUSE_GAP_SEC = 0.22;

interface RenderTokenGroup {
  readonly words: readonly Vbt63TimedWord[];
  readonly isNowrap: boolean;
  readonly isHighlighted: boolean;
}

/**
 * Groups consecutive words belonging to a protected phrase (e.g. "निर्विकल्प मन",
 * "युगपत् अनुभव।", "विज्ञान भैरव तंत्र") so they stay unbroken across line wraps
 * and highlight together cleanly.
 */
function groupChunkTokens(chunk: Vbt63CaptionChunk): RenderTokenGroup[] {
  const words = chunk.words;
  const groups: RenderTokenGroup[] = [];
  let i = 0;

  while (i < words.length) {
    let matchedLen = 0;
    let matchedNowrap = false;
    let matchedHighlight = false;

    const candidates = Array.from(
      new Set([...chunk.nowrap, ...chunk.highlights]),
    );

    for (const phrase of candidates) {
      const phraseTokens = phrase.trim().split(/\s+/);
      if (i + phraseTokens.length > words.length) continue;

      let matches = true;
      for (let k = 0; k < phraseTokens.length; k++) {
        if (words[i + k].text !== phraseTokens[k]) {
          matches = false;
          break;
        }
      }
      if (matches && phraseTokens.length > matchedLen) {
        matchedLen = phraseTokens.length;
        matchedNowrap = chunk.nowrap.includes(phrase);
        matchedHighlight = chunk.highlights.includes(phrase);
      }
    }

    if (matchedLen > 0) {
      groups.push({
        words: words.slice(i, i + matchedLen),
        isNowrap: matchedNowrap,
        isHighlighted: matchedHighlight,
      });
      i += matchedLen;
    } else {
      const w = words[i];
      groups.push({
        words: [w],
        isNowrap: false,
        isHighlighted: chunk.highlights.includes(w.text),
      });
      i += 1;
    }
  }

  return groups;
}

export const Vbt63ShortCaptions: React.FC<{
  readonly chunks: readonly Vbt63CaptionChunk[];
  readonly lotus?: boolean;
}> = ({ chunks, lotus }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Keep a phrase readable through short gaps. Quantize to the nearest
  // frame so the visible cue and the spoken onset land together.
  const pauseGap = lotus ? 0.38 : PAUSE_GAP_SEC;
  const startTime = (seconds: number) =>
    lotus ? Math.round(seconds * fps) / fps : seconds;
  const index = chunks.findIndex((chunk, i) => {
    const nextStart = startTime(chunks[i + 1]?.start ?? Infinity);
    const bridge = lotus && nextStart - chunk.end < pauseGap;
    const end = bridge ? nextStart : Math.min(chunk.end + 0.14, nextStart);
    return currentSec >= startTime(chunk.start) && currentSec < end;
  });

  if (index < 0) return null;

  const activeChunk = chunks[index];
  const previous = chunks[index - 1];
  const next = chunks[index + 1];

  const elapsedFrames = (currentSec - startTime(activeChunk.start)) * fps;
  const remainingFrames = (activeChunk.end + 0.14 - currentSec) * fps;

  const fadeIn =
    previous && startTime(activeChunk.start) - previous.end < pauseGap
      ? 1
      : interpolate(elapsedFrames, [0, 3], [0.72, 1], CLAMP);
  const fadeOut =
    next && startTime(next.start) - activeChunk.end < pauseGap
      ? 1
      : interpolate(remainingFrames, [0, 3], [0, 1], CLAMP);

  const opacity = Math.min(fadeIn, fadeOut);
  const groups = groupChunkTokens(activeChunk);
  const charCount = activeChunk.text.length;
  const fontSize =
    charCount > 45 ? 48 : charCount > 40 ? 51 : charCount > 30 ? 55 : 60;
  const hasDualEmphasis = activeChunk.highlights.length >= 2;
  const isFinalPortrait = frame >= VBT63_CUES.finalPortraitFrame;

  if (lotus) {
    const size = charCount > 45 ? 60 : charCount > 28 ? 70 : 76;
    return (
      <div
        lang="hi"
        style={{
          position: "absolute",
          top: 1270,
          height: 266,
          left: 64,
          right: 116,
          display: "grid",
          placeItems: "center",
          zIndex: 30,
          opacity: Math.min(
            opacity,
            interpolate(
              frame,
              [VBT63_CUES.totalFrames - 4, VBT63_CUES.totalFrames - 1],
              [1, 0],
              CLAMP,
            ),
          ),
          textAlign: "center",
          fontFamily: DEVANAGARI_FONT_FAMILY,
          fontSize: size,
          fontWeight: 600,
          lineHeight: 1.34,
          textShadow: "0 3px 10px #040816, 0 0 22px #040816",
        }}
      >
        <div
          style={{
            textWrap: "balance",
            maxWidth: activeChunk.id <= 2 || activeChunk.id >= 26 ? 762 : 900,
          }}
        >
          {groups.map(({ words, isHighlighted }, i) => (
            <React.Fragment key={i}>
              {i > 0 && " "}
              <span
                style={{
                  whiteSpace: "nowrap",
                  color:
                    isHighlighted && frame >= Math.round(words[0].start * fps)
                      ? "#ffcd78"
                      : "#fff5df",
                }}
              >
                {words.map((word, index) => (
                  <React.Fragment key={word.start}>
                    {index > 0 && " "}
                    <span
                      style={{
                        opacity:
                          frame >= Math.round(word.start * fps) ? 1 : 0.82,
                      }}
                    >
                      {word.text}
                    </span>
                  </React.Fragment>
                ))}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      lang="hi"
      style={{
        position: "absolute",
        top: isFinalPortrait ? 1220 : 1275,
        bottom: isFinalPortrait ? 480 : 365,
        left: 48,
        right: 122,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      <div
        style={{
          maxWidth: 910,
          padding: "14px 26px",
          borderRadius: 14,
          backgroundColor: "rgba(8, 10, 18, 0.72)",
          border: "1px solid rgba(198, 161, 91, 0.16)",
          boxShadow: "0 12px 32px rgba(4, 6, 12, 0.62)",
          textAlign: "center",
          opacity,
        }}
      >
        <div
          style={{
            fontFamily: DEVANAGARI_FONT_FAMILY,
            fontWeight: 600,
            fontSize,
            lineHeight: 1.38,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            gap: hasDualEmphasis ? "6px 16px" : "4px 14px",
          }}
        >
          {groups.map((group, gIdx) => (
            <span
              key={`grp-${activeChunk.id}-${gIdx}`}
              style={{
                display: "inline-flex",
                flexWrap: group.isNowrap ? "nowrap" : "wrap",
                whiteSpace: group.isNowrap ? "nowrap" : "normal",
                gap: "12px",
                alignItems: "baseline",
                paddingInline:
                  hasDualEmphasis && group.isHighlighted ? "4px" : undefined,
              }}
            >
              {group.words.map((word, wIdx) => {
                const isSpokenOrCurrent = currentSec >= word.start - 0.05;
                const color = group.isHighlighted
                  ? SHRINE_PALETTE.teachingGold
                  : isSpokenOrCurrent
                    ? SHRINE_PALETTE.warmIvory
                    : "rgba(234, 224, 207, 0.76)";

                return (
                  <span
                    key={`${word.start}-${wIdx}`}
                    style={{
                      display: "inline-block",
                      whiteSpace: "nowrap",
                      color,
                      fontWeight: group.isHighlighted ? 700 : 600,
                      textShadow: group.isHighlighted
                        ? `0 0 18px rgba(255, 229, 143, 0.28), 0 2px 10px ${SHRINE_PALETTE.captionShadow}`
                        : `0 2px 10px ${SHRINE_PALETTE.captionShadow}`,
                    }}
                  >
                    {word.text}
                  </span>
                );
              })}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

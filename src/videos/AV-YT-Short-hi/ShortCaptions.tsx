import React, { useMemo } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, COLORS, DEVANAGARI_FONT_FAMILY, SAFE_ZONE } from "./scenes/constants";

export type TranscriptLine = {
  readonly startSec: number;
  readonly endSec: number;
  readonly text: string;
};

export type TimedWord = {
  readonly text: string;
  readonly start: number;
  readonly end: number;
};

type CaptionChunk = {
  readonly start: number;
  readonly end: number;
  readonly words: readonly TimedWord[];
};

const LINE_RE =
  /^(?:(\d+)\s*:\s*)?(\d+)\s*:\s*(\d{2})\s+(?:Speaker\s+\d+\s*:\s*)?(.+)$/i;
const ORPHAN_PUNCTUATION_RE = /^[—–\-|।,?!.]+$/;

// Philosophical keywords highlighted in muted saffron (#D8B879)
const KEYWORD_STEMS = [
  "ब्रह्म",
  "ब्रह्मांड",
  "आत्मा",
  "आत्मज्ञान",
  "अद्वैत",
  "नाम",
  "रूप",
  "अहंकार",
  "सत्ता",
  "चेतना",
  "जगत",
  "संसार",
  "सोना",
  "सोने",
  "कंगन",
  "लहर",
  "जल",
  "शांति",
  "आनंद",
  "आसक्ति",
  "वशिष्ठ",
  "श्रीराम",
  "सत्य",
];

const isHighlightKeyword = (word: string): boolean => {
  const clean = word.replace(/[।,?!.—–\-"'()]/g, "");
  return KEYWORD_STEMS.some((stem) => clean.includes(stem));
};

const tokenizeText = (rawText: string): string[] => {
  const parts = rawText.trim().split(/\s+/).filter(Boolean);
  const tokens: string[] = [];

  for (const part of parts) {
    if (ORPHAN_PUNCTUATION_RE.test(part) && tokens.length > 0) {
      tokens[tokens.length - 1] = `${tokens[tokens.length - 1]} ${part}`;
    } else {
      tokens.push(part);
    }
  }
  return tokens;
};

const weightForWord = (word: string): number => {
  const stripped = word.replace(/[^\p{L}\p{N}\u0900-\u097F]/gu, "");
  const base = Math.max(2, stripped.length);
  const hasSentencePause = /[।?!.]$/.test(word);
  const hasClausePause = /[,—–]$/.test(word);
  return base + (hasSentencePause ? 2.2 : hasClausePause ? 1.1 : 0);
};

export const parseTranscriptTxt = (
  rawTranscript: string,
  audioDurationSec: number,
): TranscriptLine[] => {
  const rawEntries: Array<{ readonly ts: number; readonly text: string }> = [];

  for (const rawLine of rawTranscript.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const match = line.match(LINE_RE);
    if (!match) continue;

    const hours = match[1] ? Number(match[1]) : 0;
    const minutes = Number(match[2]);
    const seconds = Number(match[3]);
    const text = match[4].trim();
    if (!text) continue;

    rawEntries.push({
      ts: hours * 3600 + minutes * 60 + seconds,
      text,
    });
  }

  if (rawEntries.length === 0) {
    return [];
  }

  const blocks: Array<{
    readonly blockStart: number;
    readonly items: Array<{ readonly text: string }>;
  }> = [];

  for (const entry of rawEntries) {
    const lastBlock = blocks[blocks.length - 1];
    if (!lastBlock || entry.ts > lastBlock.blockStart) {
      blocks.push({ blockStart: entry.ts, items: [{ text: entry.text }] });
    } else {
      lastBlock.items.push({ text: entry.text });
    }
  }

  const resolved: TranscriptLine[] = [];

  for (let bIdx = 0; bIdx < blocks.length; bIdx++) {
    const block = blocks[bIdx];
    const blockEnd =
      bIdx < blocks.length - 1
        ? blocks[bIdx + 1].blockStart
        : Math.max(block.blockStart + 0.5, audioDurationSec);

    if (block.items.length === 1) {
      resolved.push({
        startSec: block.blockStart,
        endSec: blockEnd,
        text: block.items[0].text,
      });
      continue;
    }

    const weights = block.items.map((item) => Math.max(1, item.text.length));
    const totalWeight = weights.reduce((acc, w) => acc + w, 0);
    const totalDur = Math.max(0.2, blockEnd - block.blockStart);

    let cursor = block.blockStart;
    for (let i = 0; i < block.items.length; i++) {
      const isLast = i === block.items.length - 1;
      const dur = isLast
        ? Math.max(0.1, blockEnd - cursor)
        : (weights[i] / totalWeight) * totalDur;
      const endSec = isLast ? blockEnd : Math.min(blockEnd, cursor + dur);
      resolved.push({
        startSec: cursor,
        endSec,
        text: block.items[i].text,
      });
      cursor = endSec;
    }
  }

  return resolved;
};

export const buildCaptionChunksFromTranscript = (
  rawTranscript: string,
  audioDurationSec: number,
): CaptionChunk[] => {
  const lines = parseTranscriptTxt(rawTranscript, audioDurationSec);
  const chunks: CaptionChunk[] = [];

  for (const line of lines) {
    const tokens = tokenizeText(line.text);
    if (tokens.length === 0) continue;

    const totalDur = Math.max(0.1, line.endSec - line.startSec);
    const weights = tokens.map(weightForWord);
    const totalWeight = weights.reduce((acc, w) => acc + w, 0);

    let cursor = line.startSec;
    const timedWords: TimedWord[] = tokens.map((token, idx) => {
      const isLast = idx === tokens.length - 1;
      const dur = isLast
        ? Math.max(0.05, line.endSec - cursor)
        : (weights[idx] / totalWeight) * totalDur;
      const start = cursor;
      const end = isLast ? line.endSec : Math.min(line.endSec, cursor + dur);
      cursor = end;
      return { text: token, start, end };
    });

    if (timedWords.length <= 6) {
      chunks.push({
        start: line.startSec,
        end: line.endSec,
        words: timedWords,
      });
      continue;
    }

    const groups: TimedWord[][] = [];
    let current: TimedWord[] = [];

    for (let i = 0; i < timedWords.length; i++) {
      const word = timedWords[i];
      current.push(word);
      const remaining = timedWords.length - 1 - i;
      const endsPhrase = /[।?!—,]$/.test(word.text);

      const shouldSplit =
        current.length >= 5 ||
        (current.length >= 4 && remaining >= 3) ||
        (current.length >= 3 && endsPhrase && remaining >= 3);

      if (shouldSplit && remaining > 0) {
        groups.push(current);
        current = [];
      }
    }

    if (current.length > 0) {
      if (current.length < 3 && groups.length > 0) {
        const prev = groups[groups.length - 1];
        if (prev.length >= 4 && prev.length + current.length >= 5) {
          const borrowed = prev.pop();
          if (borrowed) current.unshift(borrowed);
        } else {
          prev.push(...current);
          current = [];
        }
      }
      if (current.length > 0) {
        groups.push(current);
      }
    }

    for (const group of groups) {
      chunks.push({
        start: group[0].start,
        end: group[group.length - 1].end,
        words: group,
      });
    }
  }

  return chunks;
};

const PAUSE_GAP_SEC = 0.22;

/**
 * Groups exact word-level timestamps into 3-5 word caption chunks
 * (maximum 2 lines), breaking at natural pauses and punctuation.
 */
export const buildCaptionChunksFromWords = (
  words: readonly TimedWord[],
): CaptionChunk[] => {
  if (words.length === 0) return [];

  const groups: TimedWord[][] = [];
  let current: TimedWord[] = [];

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    current.push(word);

    const next = words[i + 1];
    const hasPauseAfter = next ? next.start - word.end >= PAUSE_GAP_SEC : true;
    const endsPhrase = /[।?!—,]$/.test(word.text);
    const remaining = words.length - 1 - i;

    const shouldSplit =
      hasPauseAfter ||
      current.length >= 5 ||
      (current.length >= 4 && remaining >= 3) ||
      (current.length >= 3 && endsPhrase && remaining >= 2);

    if (shouldSplit && remaining > 0) {
      groups.push(current);
      current = [];
    }
  }

  if (current.length > 0) {
    groups.push(current);
  }

  return groups.map((group) => ({
    start: group[0].start,
    end: group[group.length - 1].end,
    words: group,
  }));
};

type ShortCaptionsProps = {
  readonly transcript: string;
  readonly audioDurationSec?: number;
  readonly wordTimestamps?: readonly TimedWord[];
};

/**
 * Contemplative Devanagari captions for Cinematic Illustrated Advaita Storytelling.
 * - Mukta SemiBold + Noto Sans Devanagari fallback
 * - Ivory (#F1E8D7) text with Muted Saffron (#D8B879) philosophical keywords
 * - Smooth word-group reveal (no per-word bounce)
 * - Positioned strictly within Y = 1120–1480 px, left: 80px, right: 150px
 */
export const ShortCaptions: React.FC<ShortCaptionsProps> = ({
  transcript,
  audioDurationSec = 157.8,
  wordTimestamps,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chunks = useMemo(() => {
    if (wordTimestamps && wordTimestamps.length > 0) {
      return buildCaptionChunksFromWords(wordTimestamps);
    }
    return buildCaptionChunksFromTranscript(transcript, audioDurationSec);
  }, [transcript, audioDurationSec, wordTimestamps]);

  const currentSec = frame / fps;

  const activeChunk = chunks.find(
    (chunk) => currentSec >= chunk.start && currentSec <= chunk.end,
  );

  if (!activeChunk) {
    return null;
  }

  const chunkStartFrame = Math.floor(activeChunk.start * fps);
  const chunkEndFrame = Math.ceil(activeChunk.end * fps);
  const elapsedFrames = Math.max(0, frame - chunkStartFrame);
  const remainingFrames = Math.max(0, chunkEndFrame - frame);

  const fadeIn = interpolate(elapsedFrames, [0, 5], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(remainingFrames, [0, 4], [0, 1], CLAMP);
  const opacity = Math.min(fadeIn, fadeOut);

  const translateY = interpolate(elapsedFrames, [0, 5], [6, 0], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_ZONE.captionTop,
        bottom: SAFE_ZONE.captionBottom,
        left: SAFE_ZONE.left,
        right: SAFE_ZONE.right,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      <div
        style={{
          maxWidth: SAFE_ZONE.captionMaxWidth,
          padding: "18px 30px",
          borderRadius: 16,
          backgroundColor: COLORS.captionBg,
          border: `1px solid ${COLORS.borderGold}`,
          boxShadow: `0 14px 36px ${COLORS.captionShadow}`,
          textAlign: "center",
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: DEVANAGARI_FONT_FAMILY,
            fontWeight: 600,
            fontSize: 42,
            lineHeight: 1.46,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            gap: "4px 13px",
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isKeyword = isHighlightKeyword(word.text);
            const isSpokenOrCurrent = currentSec >= word.start;

            const wordColor = isKeyword
              ? COLORS.saffron
              : isSpokenOrCurrent
                ? COLORS.text
                : "rgba(241, 232, 215, 0.78)";

            return (
              <span
                key={`${word.start}-${idx}`}
                style={{
                  display: "inline-block",
                  color: wordColor,
                  textShadow: isKeyword
                    ? `0 0 18px rgba(216, 184, 121, 0.32), 0 2px 10px ${COLORS.captionShadow}`
                    : `0 2px 10px ${COLORS.captionShadow}`,
                }}
              >
                {word.text}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

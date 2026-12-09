import React, { useMemo } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, DEVANAGARI_FONT_FAMILY, SAFE_ZONE } from "./scenes/constants";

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

const LINE_RE = /^(?:(\d+)\s*:\s*)?(\d+)\s*:\s*(\d{2})\s+(?:Speaker\s+\d+\s*:\s*)?(.+)$/i;
const ORPHAN_PUNCTUATION_RE = /^[—–\-|।,?!.]+$/;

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

/**
 * Parses transcript.txt lines (`MM:SS` / `H:MM:SS`, stripping `Speaker N:`)
 * and derives `[startSec, endSec]` per line from the next timestamp or audio end.
 * Consecutive lines sharing an identical block timestamp are distributed
 * proportionally by character length across that block's window.
 */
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

  // Group entries with identical timestamps so shared-timestamp blocks distribute proportionally.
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

/**
 * Splits transcript lines > 6 words into 3-5 word sub-chunks distributed
 * proportionally by character length across the line's `[startSec, endSec]`.
 */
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

    // Group lines > 6 words into punchy 3-5 word sub-chunks.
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

const PAUSE_GAP_SEC = 0.4;

/**
 * Groups exact word-level timestamps into 3-5 word caption chunks,
 * breaking at natural speech pauses (>= 0.4s) and phrase-ending punctuation.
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
 * Live synchronized Hindi captions driven by exact word-level timestamps
 * (with transcript.txt fallback).
 * Positioned in the YouTube Shorts safe zone (bottom: 380px, right >= 140px).
 */
export const ShortCaptions: React.FC<ShortCaptionsProps> = ({
  transcript,
  audioDurationSec = 24,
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
  const elapsedFrames = Math.max(0, frame - chunkStartFrame);
  const entrance = spring({
    frame: elapsedFrames,
    fps,
    config: { damping: 20, stiffness: 240, mass: 0.55 },
  });

  const opacity = interpolate(elapsedFrames, [0, 4], [0.45, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(entrance, [0, 1], [10, 0]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: SAFE_ZONE.captionBottom,
        left: 80,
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
          padding: "16px 28px",
          borderRadius: 20,
          backgroundColor: "rgba(11, 15, 26, 0.78)",
          border: "1px solid rgba(244, 162, 97, 0.24)",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.55)",
          textAlign: "center",
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: DEVANAGARI_FONT_FAMILY,
            fontWeight: 700,
            fontSize: 44,
            lineHeight: 1.48,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            gap: "4px 14px",
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isActive = currentSec >= word.start && currentSec <= word.end;
            const hasSpoken = currentSec > word.end;

            const wordElapsedFrames = Math.max(0, frame - word.start * fps);
            const pop = isActive
              ? spring({
                  frame: wordElapsedFrames,
                  fps,
                  config: { damping: 14, stiffness: 260, mass: 0.5 },
                })
              : 0;
            const scale = isActive ? interpolate(pop, [0, 1], [1, 1.07]) : 1;

            return (
              <span
                key={`${word.start}-${idx}`}
                style={{
                  display: "inline-block",
                  color: isActive
                    ? COLORS.primary
                    : hasSpoken
                      ? COLORS.text
                      : "rgba(248, 241, 227, 0.8)",
                  transform: `scale(${scale})`,
                  textShadow: isActive
                    ? "0 0 22px rgba(244, 162, 97, 0.65), 0 2px 10px rgba(0, 0, 0, 0.9)"
                    : "0 2px 10px rgba(0, 0, 0, 0.85)",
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

import React, { useMemo } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, COLORS, DEVANAGARI_FONT_FAMILY, SAFE_ZONE } from "../../projects/av-legacy-short-hi/short-hi-01/scenes/constants";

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
  readonly highlightIndex: number;
};

const LINE_RE =
  /^(?:(\d+)\s*:\s*)?(\d+)\s*:\s*(\d{2})\s+(?:Speaker\s+\d+\s*:\s*)?(.+)$/i;
const ORPHAN_PUNCTUATION_RE = /^[—–\-|।,?!.]+$/;

// Ordered by conceptual salience so at most one key term highlights per phrase chunk
const PRIORITY_KEYWORDS = [
  "अनालोचन",
  "उन्मेष",
  "शून्य",
  "भावना",
  "साक्षी",
  "शाश्वत",
  "महादेव",
  "विज्ञान",
  "भैरव",
  "तंत्र",
  "शिव",
  "गैप",
  "अंतराल",
  "शांति",
  "गलती",
  "रुकिए",
  "चेतना",
  "विचारों",
  "विचार",
  "खालीपन",
  "खाली",
  "मेडिटेशन",
  "सेकंड",
];

const cleanToken = (word: string): string =>
  word.replace(/[।,?!.—–\-"'():]/g, "");

const keywordPriority = (word: string): number => {
  const clean = cleanToken(word);
  if (!clean) return -1;
  for (let i = 0; i < PRIORITY_KEYWORDS.length; i++) {
    if (clean.includes(PRIORITY_KEYWORDS[i])) {
      return PRIORITY_KEYWORDS.length - i;
    }
  }
  return -1;
};

const pickSingleHighlightIndex = (words: readonly TimedWord[]): number => {
  let bestIdx = -1;
  let bestScore = -1;
  for (let i = 0; i < words.length; i++) {
    const score = keywordPriority(words[i].text);
    if (score > bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }
  return bestIdx;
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
  const hasClausePause = /[,—–:]$/.test(word);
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

    if (timedWords.length <= 5) {
      chunks.push({
        start: line.startSec,
        end: line.endSec,
        words: timedWords,
        highlightIndex: pickSingleHighlightIndex(timedWords),
      });
      continue;
    }

    const groups: TimedWord[][] = [];
    let current: TimedWord[] = [];

    for (let i = 0; i < timedWords.length; i++) {
      const word = timedWords[i];
      current.push(word);
      const remaining = timedWords.length - 1 - i;
      const endsPhrase = /[।?!—,:.]$/.test(word.text);

      const shouldSplit =
        current.length >= 5 ||
        (current.length >= 4 && remaining >= 2) ||
        (current.length >= 2 && endsPhrase && remaining >= 2);

      if (shouldSplit && remaining > 0) {
        groups.push(current);
        current = [];
      }
    }

    if (current.length > 0) {
      groups.push(current);
    }

    for (const group of groups) {
      chunks.push({
        start: group[0].start,
        end: group[group.length - 1].end,
        words: group,
        highlightIndex: pickSingleHighlightIndex(group),
      });
    }
  }

  return chunks;
};

const PAUSE_GAP_SEC = 0.21;

/**
 * Groups exact word-level timestamps into compact 2-5 word Devanagari phrase
 * chunks (<= 2 lines on mobile), breaking naturally at pauses and punctuation.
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
    const endsSentence = /[।?!.]$/.test(word.text);
    const endsClause = /[,—–:]$/.test(word.text) || word.text.includes("...");
    const charCount = current.reduce((acc, w) => acc + w.text.length + 1, 0);
    const remaining = words.length - 1 - i;

    const shouldSplit =
      hasPauseAfter ||
      endsSentence ||
      current.length >= 5 ||
      charCount >= 28 ||
      (current.length >= 3 && endsClause && remaining >= 2);

    if (shouldSplit && remaining > 0) {
      groups.push(current);
      current = [];
    }
  }

  if (current.length > 0) {
    // Merge single trailing orphan word into previous chunk if total remains <= 5 words and same sentence
    if (current.length === 1 && groups.length > 0) {
      const prev = groups[groups.length - 1];
      const gap = current[0].start - prev[prev.length - 1].end;
      if (prev.length <= 4 && gap < 0.35 && !/[।?!.]$/.test(prev[prev.length - 1].text)) {
        prev.push(current[0]);
        current = [];
      }
    }
    if (current.length > 0) {
      groups.push(current);
    }
  }

  return groups.map((group) => ({
    start: group[0].start,
    end: group[group.length - 1].end,
    words: group,
    highlightIndex: pickSingleHighlightIndex(group),
  }));
};

type ShortCaptionsProps = {
  readonly transcript: string;
  readonly audioDurationSec?: number;
  readonly wordTimestamps?: readonly TimedWord[];
};

/**
 * Contemplative Devanagari captions for Ancient Indian Philosophical Cinema.
 * - Mukta + Noto Sans Devanagari (high legibility on mobile)
 * - Soft Ivory (#F4E9D8) text with single Antique Gold (#C6A15B) emphasis per chunk
 * - Smooth fade/rise without distracting bounce or karaoke flash
 * - Positioned inside YouTube Shorts safe zone: Y = 1120–1480 px, left 80, right 150
 */
export const ShortCaptions: React.FC<ShortCaptionsProps> = ({
  transcript,
  audioDurationSec = 90.28,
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

  // A phrase hands off on the next spoken onset. Hold through tiny gaps,
  // and reserve fades for genuine pauses so continuous speech stays legible.
  const index = chunks.findIndex((chunk, i) =>
    currentSec >= chunk.start &&
    currentSec < Math.min(chunk.end + 0.08, chunks[i + 1]?.start ?? Infinity),
  );
  if (index < 0) return null;

  const activeChunk = chunks[index];
  const previous = chunks[index - 1];
  const next = chunks[index + 1];
  const elapsedFrames = (currentSec - activeChunk.start) * fps;
  const remainingFrames = (activeChunk.end + 0.08 - currentSec) * fps;
  const fadeIn = previous && activeChunk.start - previous.end < PAUSE_GAP_SEC
    ? 1
    : interpolate(elapsedFrames, [0, 3], [0.65, 1], CLAMP);
  const fadeOut = next && next.start - activeChunk.end < PAUSE_GAP_SEC
    ? 1
    : interpolate(remainingFrames, [0, 3], [0, 1], CLAMP);
  const opacity = Math.min(fadeIn, fadeOut);

  // Dim captions slightly during Scene K contemplative entry
  const contemplativeScale =
    currentSec >= 78.75 && currentSec < 85.85 ? 0.92 : 1;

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
          padding: "16px 28px",
          borderRadius: 14,
          backgroundColor: COLORS.captionBg,
          border: `1px solid ${COLORS.borderGold}`,
          boxShadow: `0 16px 40px ${COLORS.captionShadow}`,
          textAlign: "center",
          opacity: opacity * contemplativeScale,
        }}
      >
        <div
          style={{
            fontFamily: DEVANAGARI_FONT_FAMILY,
            fontWeight: 600,
            fontSize: 50,
            lineHeight: 1.48,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            gap: "4px 12px",
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isKeyword = idx === activeChunk.highlightIndex;
            const isSpokenOrCurrent = currentSec >= word.start - 0.04;

            const wordColor = isKeyword
              ? COLORS.gold
              : isSpokenOrCurrent
                ? COLORS.ivory
                : "rgba(244, 233, 216, 0.72)";

            return (
              <span
                key={`${word.start}-${idx}`}
                style={{
                  display: "inline-block",
                  color: wordColor,
                  fontWeight: isKeyword ? 700 : 600,
                  textShadow: isKeyword
                    ? `0 0 18px rgba(198, 161, 91, 0.28), 0 2px 10px ${COLORS.captionShadow}`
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

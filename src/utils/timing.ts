import {
  type Caption,
  type TikTokPage,
  createTikTokStyleCaptions,
} from "@remotion/captions";
import { elevenLabsTranscriptToCaptions } from "@remotion/elevenlabs";
import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import type {
  BookShortProps,
  ScriptData,
  TimedScene,
  TimestampsData,
} from "../types/short";

/**
 * Normalizes Devanagari strings so minor orthographic variants (nukta,
 * chandrabindu vs anusvara, punctuation, and dashes) align reliably.
 */
const normalizeHindi = (input: string): string => {
  return input
    .normalize("NFD")
    .replace(/\u093C/g, "")
    .replace(/\u0901/g, "\u0902")
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}]/gu, "");
};

/**
 * Measures the exact duration of an audio file in seconds using Mediabunny.
 */
export const getAudioDurationSeconds = async (src: string): Promise<number> => {
  const input = new Input({
    formats: ALL_FORMATS,
    source: new UrlSource(src),
  });
  try {
    return await input.computeDuration();
  } finally {
    input.dispose();
  }
};

type AlignedSceneWords = {
  readonly sceneIndex: number;
  readonly captions: readonly Caption[];
};

/**
 * Converts ElevenLabs transcript segments into filtered word captions and
 * aligns them sequentially to each scene's Hindi narration text.
 */
export const buildTimedScenesAndCaptions = (
  script: ScriptData,
  timestamps: TimestampsData,
  fps: number,
  totalFrames: number,
): {
  readonly scenes: TimedScene[];
  readonly captionPages: TikTokPage[];
} => {
  const { captions: rawCaptions } = elevenLabsTranscriptToCaptions({
    transcript: timestamps,
  });

  // Filter out standalone whitespace entries (" ") emitted by ElevenLabs segments.
  const wordCaptions: Caption[] = rawCaptions
    .map((c) => ({ ...c, text: c.text.trim() }))
    .filter((c) => c.text.length > 0);

  // Align each scene's narration text sequentially against the spoken Hindi words.
  const alignedGroups: AlignedSceneWords[] = [];
  let cursor = 0;

  for (let sIdx = 0; sIdx < script.scenes.length; sIdx++) {
    const scene = script.scenes[sIdx];
    const target = normalizeHindi(scene.narration);
    const startCursor = cursor;
    let accumulated = "";

    if (sIdx === script.scenes.length - 1) {
      cursor = wordCaptions.length;
    } else {
      while (cursor < wordCaptions.length && accumulated.length < target.length) {
        accumulated += normalizeHindi(wordCaptions[cursor].text);
        cursor++;
      }
    }

    alignedGroups.push({
      sceneIndex: sIdx,
      captions: wordCaptions.slice(startCursor, cursor),
    });
  }

  // Convert each scene's spoken span into contiguous visual frame ranges.
  const speechSpans = alignedGroups.map((group) => {
    const first = group.captions[0];
    const last = group.captions[group.captions.length - 1];
    const speechStartSec = first ? first.startMs / 1000 : 0;
    const speechEndSec = last ? last.endMs / 1000 : speechStartSec;
    return { speechStartSec, speechEndSec };
  });

  const scenes: TimedScene[] = script.scenes.map((scene, idx) => {
    const span = speechSpans[idx];
    const prevSpan = idx > 0 ? speechSpans[idx - 1] : null;
    const nextSpan =
      idx < script.scenes.length - 1 ? speechSpans[idx + 1] : null;

    // Place visual cuts cleanly in the natural breath pause between sentences.
    const startFrame =
      idx === 0 || !prevSpan
        ? 0
        : Math.round(((prevSpan.speechEndSec + span.speechStartSec) / 2) * fps);

    const endFrame =
      idx === script.scenes.length - 1 || !nextSpan
        ? totalFrames
        : Math.round(((span.speechEndSec + nextSpan.speechStartSec) / 2) * fps);

    return {
      ...scene,
      startFrame,
      endFrame,
      durationInFrames: Math.max(1, endFrame - startFrame),
      speechStartFrame: Math.round(span.speechStartSec * fps),
      speechEndFrame: Math.round(span.speechEndSec * fps),
    };
  });

  // Group words 3-4 at a time per scene, avoiding 1-word orphan pages.
  const pagedCaptions: Caption[] = [];
  for (const group of alignedGroups) {
    const words = group.captions;
    const n = words.length;
    let i = 0;

    while (i < n) {
      const remaining = n - i;
      let groupSize = 4;
      if (remaining <= 4) {
        groupSize = remaining;
      } else if (remaining === 5) {
        groupSize = 3; // 3 + 2 instead of 4 + 1
      } else if (remaining === 6) {
        groupSize = 3; // 3 + 3
      } else if (remaining === 9) {
        groupSize = 3; // 3 + 3 + 3
      }

      for (let k = 0; k < groupSize; k++) {
        const w = words[i + k];
        const isFirstInPage = k === 0;
        const isLastInPage = k === groupSize - 1;
        pagedCaptions.push({
          ...w,
          text: isFirstInPage ? w.text : ` ${w.text}`,
          pageBreakAfter: isLastInPage,
        });
      }
      i += groupSize;
    }
  }

  const { pages: captionPages } = createTikTokStyleCaptions({
    captions: pagedCaptions,
    combineTokensWithinMilliseconds: 60_000,
  });

  return { scenes, captionPages };
};

export const buildCompositionMetadata = async (params: {
  readonly scriptUrl: string;
  readonly timestampsUrl: string;
  readonly audioUrl: string;
  readonly fps: number;
  readonly abortSignal: AbortSignal;
}): Promise<{
  readonly durationInFrames: number;
  readonly props: BookShortProps;
}> => {
  const { scriptUrl, timestampsUrl, audioUrl, fps, abortSignal } = params;

  const [scriptRes, timestampsRes, audioDurationSec] = await Promise.all([
    fetch(scriptUrl, { signal: abortSignal }),
    fetch(timestampsUrl, { signal: abortSignal }),
    getAudioDurationSeconds(audioUrl),
  ]);

  if (!scriptRes.ok) {
    throw new Error(`Failed to fetch script.json: ${scriptRes.status}`);
  }
  if (!timestampsRes.ok) {
    throw new Error(`Failed to fetch timestamps.json: ${timestampsRes.status}`);
  }

  const script = (await scriptRes.json()) as ScriptData;
  const timestamps = (await timestampsRes.json()) as TimestampsData;
  const durationInFrames = Math.ceil(audioDurationSec * fps);

  const { scenes, captionPages } = buildTimedScenesAndCaptions(
    script,
    timestamps,
    fps,
    durationInFrames,
  );

  return {
    durationInFrames,
    props: {
      bookTitle: script.bookTitle,
      scenes,
      captionPages,
    },
  };
};

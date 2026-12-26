import type { AngerHiCaptionPlan, AngerHiShotPlan } from "./types";

export const ANGER_HI_EPISODE_ID = "anger-hi" as const;
export const ANGER_HI_WIDTH = 1080;
export const ANGER_HI_HEIGHT = 1920;
export const ANGER_HI_FPS = 30;
export const ANGER_HI_DURATION_SEC = 39.76;
export const ANGER_HI_TOTAL_FRAMES = 1193;
export const ANGER_HI_AUDIO_SRC = "av-anger/short-hi-01/voiceover.wav";
export const ANGER_HI_DATA_DIR = "av-anger/short-hi-01";
export const ANGER_HI_SHOT_PLAN_SRC = `${ANGER_HI_DATA_DIR}/shot-plan.json`;
export const ANGER_HI_CAPTION_PLAN_SRC = `${ANGER_HI_DATA_DIR}/caption-plan.json`;

/** Converts a repository-relative `public/...` path to a Remotion staticFile path by stripping exactly one leading `public/`. */
export function repoPathToStaticFile(repoPath: string): string {
  if (!repoPath.startsWith("public/")) {
    throw new Error(
      `[anger-hi] Expected repository-relative public/ path, got: ${repoPath}`,
    );
  }
  return repoPath.slice("public/".length);
}

/** Validates shot-plan.json invariants before rendering. Fails explicitly on gaps, overlaps, or mismatched frames. */
export function assertValidShotPlan(plan: AngerHiShotPlan): void {
  if (
    plan.episode !== ANGER_HI_EPISODE_ID ||
    plan.compositionId !== "BookShort" ||
    plan.width !== ANGER_HI_WIDTH ||
    plan.height !== ANGER_HI_HEIGHT ||
    plan.fps !== ANGER_HI_FPS ||
    plan.durationInFrames !== ANGER_HI_TOTAL_FRAMES
  ) {
    throw new Error(
      `[anger-hi] shot-plan.json header mismatch: ${plan.episode} ${plan.width}x${plan.height} @${plan.fps} (${plan.durationInFrames}f)`,
    );
  }
  if (!Array.isArray(plan.shots) || plan.shots.length === 0) {
    throw new Error("[anger-hi] shot-plan.json contains no shots");
  }
  let expectedFrame = 0;
  for (const shot of plan.shots) {
    if (shot.startFrame !== expectedFrame) {
      throw new Error(
        `[anger-hi] Shot ${shot.id} starts at f${shot.startFrame}, expected contiguous f${expectedFrame}`,
      );
    }
    if (
      shot.endFrameExclusive <= shot.startFrame ||
      shot.endFrameExclusive - shot.startFrame !== shot.durationInFrames
    ) {
      throw new Error(`[anger-hi] Shot ${shot.id} has invalid duration`);
    }
    if (!shot.path || !shot.path.startsWith("public/")) {
      throw new Error(`[anger-hi] Shot ${shot.id} has invalid asset path`);
    }
    if (shot.overlay && (!shot.overlay.path || !shot.overlay.path.startsWith("public/"))) {
      throw new Error(`[anger-hi] Shot ${shot.id} overlay has invalid path`);
    }
    if (shot.path.includes("s17-shelter-flame")) {
      throw new Error(`[anger-hi] Rejected asset s17-shelter-flame must never be bound`);
    }
    expectedFrame = shot.endFrameExclusive;
  }
  if (expectedFrame !== plan.durationInFrames) {
    throw new Error(
      `[anger-hi] Shots end at f${expectedFrame}, expected ${plan.durationInFrames}`,
    );
  }
  const ledgerIds = new Set(plan.assetLedger.map((item) => item.assetId));
  for (const shot of plan.shots) {
    if (!ledgerIds.has(shot.assetId)) {
      throw new Error(`[anger-hi] Shot ${shot.id} assetId ${shot.assetId} missing from assetLedger`);
    }
    if (shot.overlay && !ledgerIds.has(shot.overlay.assetId)) {
      throw new Error(
        `[anger-hi] Shot ${shot.id} overlay assetId ${shot.overlay.assetId} missing from assetLedger`,
      );
    }
  }
}

/** Validates caption-plan.json invariants before rendering. */
export function assertValidCaptionPlan(plan: AngerHiCaptionPlan): void {
  if (
    plan.episode !== ANGER_HI_EPISODE_ID ||
    plan.compositionId !== "BookShort" ||
    plan.width !== ANGER_HI_WIDTH ||
    plan.height !== ANGER_HI_HEIGHT ||
    plan.fps !== ANGER_HI_FPS ||
    plan.durationInFrames !== ANGER_HI_TOTAL_FRAMES
  ) {
    throw new Error("[anger-hi] caption-plan.json header mismatch");
  }
  if (!Array.isArray(plan.cues) || plan.cues.length === 0) {
    throw new Error("[anger-hi] caption-plan.json contains no cues");
  }
  let expectedFrame = 0;
  for (const cue of plan.cues) {
    if (cue.startFrame !== expectedFrame) {
      throw new Error(
        `[anger-hi] Cue ${cue.id} starts at f${cue.startFrame}, expected f${expectedFrame}`,
      );
    }
    if (cue.endFrameExclusive <= cue.startFrame) {
      throw new Error(`[anger-hi] Cue ${cue.id} has invalid range`);
    }
    if (!Array.isArray(cue.lines) || cue.lines.length === 0 || cue.lines.length > 2) {
      throw new Error(`[anger-hi] Cue ${cue.id} must have 1 or 2 lines`);
    }
    for (const line of cue.lines) {
      if (!line.text || typeof line.text !== "string") {
        throw new Error(`[anger-hi] Cue ${cue.id} contains empty line text`);
      }
    }
    expectedFrame = cue.endFrameExclusive;
  }
  if (expectedFrame !== plan.durationInFrames) {
    throw new Error(
      `[anger-hi] Cues end at f${expectedFrame}, expected ${plan.durationInFrames}`,
    );
  }
}

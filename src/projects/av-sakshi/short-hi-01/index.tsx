export { SakshiFilm, type SakshiFilmProps } from "./SakshiFilm";
export type { SakshiTimeline, SakshiCaptionChunk, SakshiWord } from "./types";

export const SAKSHI_AUDIO_SRC = "av-sakshi/short-hi-01/voiceover.wav";
export const SAKSHI_SFX_SRC = "av-sakshi/short-hi-01/sakshi-sfx.wav";
export const SAKSHI_TIMELINE_SRC = "av-sakshi/short-hi-01/timeline.json";

import React from 'react';
import { staticFile, type CalculateMetadataFunction } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { SakshiFilm } from './SakshiFilm';
import type { SakshiTimeline } from './types';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <SakshiFilm
    timeline={props.sakshiTimeline as SakshiTimeline | undefined}
    audioSrc={(props.audioSrc as string) || SAKSHI_AUDIO_SRC}
    hasSfx={props.hasBgm !== false}
  />
);

export const calculateVideoMetadata: CalculateMetadataFunction<Record<string, unknown>> = async ({
  props,
}) => {
  const timelineRes = await fetch(staticFile(SAKSHI_TIMELINE_SRC));
  if (!timelineRes.ok) {
    throw new Error(`Missing ${SAKSHI_TIMELINE_SRC}`);
  }
  const sakshiTimeline = (await timelineRes.json()) as SakshiTimeline;
  const effectiveAudioSrc = (props.audioSrc as string) || SAKSHI_AUDIO_SRC;
  let durationSec = sakshiTimeline.durationSec;
  try {
    durationSec = await getAudioDurationInSeconds(staticFile(effectiveAudioSrc));
  } catch {
    // Fall back to ffprobe-verified durationSec
  }
  return {
    durationInFrames: Math.max(1, Math.ceil(durationSec * 30)),
    props: {
      ...props,
      audioSrc: effectiveAudioSrc,
      sakshiTimeline,
    },
  };
};

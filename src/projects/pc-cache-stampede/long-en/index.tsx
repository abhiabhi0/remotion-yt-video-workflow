import React from 'react';
import { staticFile, type CalculateMetadataFunction } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { CacheStampedeEpisode } from './CacheStampedeEpisode';
import { CS_AUDIO_SRC, CS_FPS, CS_TIMELINE_SRC } from './theme';
import type { CsTimelineData } from './timelineTypes';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <CacheStampedeEpisode
    timeline={props.csTimeline as CsTimelineData | undefined}
    enableVoiceover={props.enableVoiceover !== false}
    voiceoverPath={(props.voiceoverPath as string) || CS_AUDIO_SRC}
    showCaptions={props.showCaptions !== false}
  />
);

export const calculateVideoMetadata: CalculateMetadataFunction<Record<string, unknown>> = async ({
  props,
}) => {
  const res = await fetch(staticFile(CS_TIMELINE_SRC));
  if (!res.ok) {
    throw new Error(`Missing ${CS_TIMELINE_SRC}`);
  }
  const csTimeline = (await res.json()) as CsTimelineData;
  let durationSec = csTimeline.durationSec;
  try {
    durationSec = await getAudioDurationInSeconds(
      staticFile((props.voiceoverPath as string) || csTimeline.audioSrc),
    );
  } catch {
    // Fall back to ffprobe-verified durationSec in timeline.json
  }
  return {
    durationInFrames: Math.max(1, Math.ceil(durationSec * (csTimeline.fps || CS_FPS))),
    props: {
      ...props,
      csTimeline,
    },
  };
};


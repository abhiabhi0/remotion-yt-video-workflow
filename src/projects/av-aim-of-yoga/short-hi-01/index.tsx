import React from 'react';
import { staticFile, type CalculateMetadataFunction } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { AimOfYogaEpisode } from './AimOfYogaEpisode';
import {
  AIM_AUDIO_SRC,
  AIM_CAPTION_PLAN_SRC,
  AIM_FPS,
  AIM_FULL_DURATION_SEC,
  AIM_FULL_FRAMES,
  AIM_HEIGHT,
  AIM_PROTOTYPE_FRAMES,
  AIM_WIDTH,
} from './math';
import type { AimOfYogaCaptionPlan, QualityProfile } from './types';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => {
  const captionPlan = props.aimOfYogaCaptionPlan as AimOfYogaCaptionPlan | undefined;
  if (!captionPlan) {
    throw new Error('Missing aimOfYogaCaptionPlan for av-aim-of-yoga/short-hi-01.');
  }
  return (
    <AimOfYogaEpisode
      captionPlan={captionPlan}
      audioSrc={(props.audioSrc as string) || AIM_AUDIO_SRC}
      quality={(props.quality as QualityProfile) ?? 'preview'}
    />
  );
};

export const calculateVideoMetadata: CalculateMetadataFunction<Record<string, unknown>> = async ({
  props,
}) => {
  const captionPlanRes = await fetch(staticFile(AIM_CAPTION_PLAN_SRC));
  if (!captionPlanRes.ok) {
    throw new Error(`Missing ${AIM_CAPTION_PLAN_SRC}`);
  }
  const aimOfYogaCaptionPlan = (await captionPlanRes.json()) as AimOfYogaCaptionPlan;
  const probedDurationSec = await getAudioDurationInSeconds(staticFile(AIM_AUDIO_SRC));
  if (Math.abs(probedDurationSec - AIM_FULL_DURATION_SEC) > 1 / AIM_FPS) {
    throw new Error(
      `[aim-of-yoga-hi] Voiceover duration mismatch: got ${probedDurationSec.toFixed(6)}s, expected ${AIM_FULL_DURATION_SEC}s`,
    );
  }
  const prototypeOnly = props.prototypeOnly === true;
  return {
    width: AIM_WIDTH,
    height: AIM_HEIGHT,
    fps: AIM_FPS,
    durationInFrames: prototypeOnly ? AIM_PROTOTYPE_FRAMES : AIM_FULL_FRAMES,
    props: {
      ...props,
      audioSrc: AIM_AUDIO_SRC,
      quality: (props.quality as QualityProfile) ?? 'preview',
      aimOfYogaCaptionPlan,
    },
  };
};


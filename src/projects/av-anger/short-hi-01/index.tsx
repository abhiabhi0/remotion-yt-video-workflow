import React from 'react';
import { staticFile, type CalculateMetadataFunction } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { AngerHiEpisode } from './AngerHiEpisode';
import {
  ANGER_HI_AUDIO_SRC,
  ANGER_HI_CAPTION_PLAN_SRC,
  ANGER_HI_DURATION_SEC,
  ANGER_HI_FPS,
  ANGER_HI_HEIGHT,
  ANGER_HI_SHOT_PLAN_SRC,
  ANGER_HI_TOTAL_FRAMES,
  ANGER_HI_WIDTH,
  assertValidCaptionPlan,
  assertValidShotPlan,
} from './validation';
import type { AngerHiCaptionPlan, AngerHiPlans, AngerHiShotPlan } from './types';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => {
  const plans = props.angerHiPlans as AngerHiPlans | undefined;
  if (!plans) {
    throw new Error('Missing angerHiPlans for av-anger/short-hi-01.');
  }
  return (
    <AngerHiEpisode
      plans={plans}
      audioSrc={(props.audioSrc as string) || ANGER_HI_AUDIO_SRC}
      bgmSrc={props.hasBgm !== false ? ((props.bgmSrc as string) || 'av-anger/short-hi-01/bgm.wav') : undefined}
    />
  );
};

export const calculateVideoMetadata: CalculateMetadataFunction<Record<string, unknown>> = async ({
  props,
}) => {
  const [shotPlanRes, captionPlanRes] = await Promise.all([
    fetch(staticFile(ANGER_HI_SHOT_PLAN_SRC)),
    fetch(staticFile(ANGER_HI_CAPTION_PLAN_SRC)),
  ]);
  if (!shotPlanRes.ok || !captionPlanRes.ok) {
    throw new Error(`Missing anger-hi plan files (${ANGER_HI_SHOT_PLAN_SRC}, ${ANGER_HI_CAPTION_PLAN_SRC})`);
  }
  const shotPlan = (await shotPlanRes.json()) as AngerHiShotPlan;
  const captionPlan = (await captionPlanRes.json()) as AngerHiCaptionPlan;
  assertValidShotPlan(shotPlan);
  assertValidCaptionPlan(captionPlan);

  let durationSec = ANGER_HI_DURATION_SEC;
  try {
    durationSec = await getAudioDurationInSeconds(staticFile(ANGER_HI_AUDIO_SRC));
  } catch {
    // Allow studio to load even if voiceover.wav was previously overwritten
  }
  return {
    width: ANGER_HI_WIDTH,
    height: ANGER_HI_HEIGHT,
    fps: ANGER_HI_FPS,
    durationInFrames: Math.max(ANGER_HI_TOTAL_FRAMES, Math.ceil(durationSec * ANGER_HI_FPS)),
    props: {
      ...props,
      audioSrc: ANGER_HI_AUDIO_SRC,
      hasBgm: props.hasBgm !== false,
      bgmSrc: 'av-anger/short-hi-01/bgm.wav',
      angerHiPlans: { shotPlan, captionPlan },
    },
  };
};


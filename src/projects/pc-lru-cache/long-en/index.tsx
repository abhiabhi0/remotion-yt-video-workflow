import React from 'react';
import { LruCacheEpisode } from './LruCacheEpisode';
import type { LruTimelineData } from './timelineTypes';
import { LRU_AUDIO_SRC } from './theme';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <LruCacheEpisode
    timeline={props.lruTimeline as LruTimelineData | undefined}
    enableVoiceover={props.enableVoiceover !== false}
    voiceoverPath={(props.voiceoverPath as string) || LRU_AUDIO_SRC}
    showCaptions={props.showCaptions !== false}
  />
);


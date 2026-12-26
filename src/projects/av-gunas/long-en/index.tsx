import React from 'react';
import { GunasEpisode } from './GunasEpisode';
import type { GunasTimelineData } from './types';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <GunasEpisode
    timeline={props.timeline as GunasTimelineData | undefined}
    audioSrc={props.audioSrc as string | undefined}
    showCaptions={props.showCaptions === true}
    roomToneVolume={(props.roomToneVolume as number) ?? 0}
    bgmVolume={(props.bgmVolume as number) ?? 0.065}
  />
);


import React from 'react';
import { VasishthaEpisode } from './VasishthaEpisode';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <VasishthaEpisode
    captions={(props.captions as { start: number; text: string }[]) ?? []}
    showCaptions={props.showCaptions === true}
    droneVolume={(props.droneVolume as number) ?? 0.012}
    bgmVolume={(props.bgmVolume as number) ?? 0.065}
  />
);


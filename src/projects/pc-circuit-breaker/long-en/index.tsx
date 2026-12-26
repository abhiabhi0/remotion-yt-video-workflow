import React from 'react';
import { TechLongComposition } from './TechLongComposition';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <TechLongComposition
    enableVoiceover={props.enableVoiceover !== false}
    voiceoverPath={props.voiceoverPath as string | undefined}
    enableBgm={props.enableBgm === true}
    bgmPath={props.bgmPath as string | undefined}
    bgmVolume={props.bgmVolume as number | undefined}
  />
);


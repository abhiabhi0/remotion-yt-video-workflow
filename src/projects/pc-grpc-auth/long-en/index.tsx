import React from 'react';
import { AuthEpisode, type AuthData } from './Episode';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <AuthEpisode
    data={props.authData as AuthData | undefined}
    showCaptions={props.showCaptions !== false}
    enableVoiceover={props.enableVoiceover !== false}
  />
);


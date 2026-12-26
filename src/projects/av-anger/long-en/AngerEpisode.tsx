import React from 'react';
import { AbsoluteFill, Html5Audio, staticFile } from 'remotion';
import {
  Act2Answer,
  Act3Aspiration,
  Act4Cycle,
  Act5ThreeAspects,
  Act6GraceAndUnion,
  Act7ReturnAndClose,
} from './Acts';
import { scoreVolume, voiceVolume } from './mix';
import { OpeningSequence } from './OpeningSequence';
import { ANGER_AUDIO_SRC, ANGER_PALETTE } from './theme';
import type { AngerEpisodeProps } from './types';

export const AngerEpisode: React.FC<AngerEpisodeProps> = ({
  audioSrc = ANGER_AUDIO_SRC,
  hasBgm = false,
  bgmSrc,
  openingOnly = false,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: ANGER_PALETTE.charcoal,
        colorScheme: 'dark',
      }}
    >
      {/* Continuous root-level tracks independent of visual Sequences; Html5Audio avoids @remotion/media pauseWhenBuffering stalls during heavy Video decodes in Studio. */}
      <Html5Audio
        src={staticFile(audioSrc)}
        volume={voiceVolume}
        useWebAudioApi
        allowAmplificationDuringRender
        pauseWhenBuffering={false}
        acceptableTimeShiftInSeconds={0.4}
      />
      {hasBgm && bgmSrc ? (
        <Html5Audio
          src={staticFile(bgmSrc)}
          volume={scoreVolume}
          useWebAudioApi
          pauseWhenBuffering={false}
          acceptableTimeShiftInSeconds={0.4}
        />
      ) : null}
      <OpeningSequence />
      {!openingOnly ? (
        <>
          <Act2Answer />
          <Act3Aspiration />
          <Act4Cycle />
          <Act5ThreeAspects />
          <Act6GraceAndUnion />
          <Act7ReturnAndClose />
        </>
      ) : null}
    </AbsoluteFill>
  );
};

export default AngerEpisode;

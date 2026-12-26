import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Act1OpeningAndWhere } from './acts/Act1OpeningAndWhere';
import { Act2Http2ProtobufWebshop } from './acts/Act2Http2ProtobufWebshop';
import { Act3BrowserTrailersAndGateway } from './acts/Act3BrowserTrailersAndGateway';
import { Act4MtlsAndFridayPitfall } from './acts/Act4MtlsAndFridayPitfall';
import { Act5MetadataInterceptorsClub } from './acts/Act5MetadataInterceptorsClub';
import { Act6StatusCodesScaleProxy } from './acts/Act6StatusCodesScaleProxy';
import { Act7RecapAndClosing } from './acts/Act7RecapAndClosing';
import { CaptionsOverlay } from './CaptionsOverlay';
import { GRPC_AUDIO_SRC, GRPC_COLORS } from './theme';
import type { GrpcBeat, GrpcPodcastProps } from './types';

const BeatDispatcher: React.FC<{ beat: GrpcBeat }> = ({ beat }) => {
  const localFrame = useCurrentFrame();
  const durationInFrames = Math.max(1, beat.endFrame - beat.startFrame);
  const absFrame = beat.startFrame + localFrame;

  const props = {
    beat,
    localFrame,
    durationInFrames,
    absFrame,
  };

  switch (beat.chapterId) {
    case 'opening-whiteboard':
    case 'where-grpc-lives':
      return <Act1OpeningAndWhere {...props} />;
    case 'http2-and-protobuf':
      return <Act2Http2ProtobufWebshop {...props} />;
    case 'browser-and-trailers':
      return <Act3BrowserTrailersAndGateway {...props} />;
    case 'mtls-trust-and-rotation':
    case 'friday-pitfall':
      return <Act4MtlsAndFridayPitfall {...props} />;
    case 'user-identity-metadata':
    case 'interceptors-and-club':
      return <Act5MetadataInterceptorsClub {...props} />;
    case 'status-codes-and-scale':
    case 'proxy-and-study':
      return <Act6StatusCodesScaleProxy {...props} />;
    case 'whiteboard-recap':
    case 'stream-limits-closing':
      return <Act7RecapAndClosing {...props} />;
  }
};

export const GrpcPodcastEpisode: React.FC<GrpcPodcastProps> = ({
  timeline,
  audioSrc = GRPC_AUDIO_SRC,
  showCaptions = true,
}) => {
  const absFrame = useCurrentFrame();
  const beats = timeline?.beats ?? [];
  const captions = timeline?.captions ?? [];

  return (
    <AbsoluteFill style={{ backgroundColor: GRPC_COLORS.ivoryBg }}>
      {/* Single continuous podcast audio track from frame 0 through final sample */}
      {audioSrc ? <Audio src={staticFile(audioSrc)} /> : null}

      {beats.map((beat) => {
        const dur = Math.max(1, beat.endFrame - beat.startFrame);
        return (
          <Sequence
            key={beat.sceneId}
            name={`B${String(beat.id).padStart(2, '0')} · ${beat.title}`}
            from={beat.startFrame}
            durationInFrames={dur}
            premountFor={15}
          >
            <BeatDispatcher beat={beat} />
          </Sequence>
        );
      })}

      <CaptionsOverlay
        absFrame={absFrame}
        captions={captions}
        showCaptions={showCaptions}
      />
    </AbsoluteFill>
  );
};

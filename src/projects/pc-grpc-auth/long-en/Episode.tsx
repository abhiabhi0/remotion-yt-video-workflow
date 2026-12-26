import React from 'react';
import { Audio } from '@remotion/media';
import { staticFile, useCurrentFrame } from 'remotion';
import { loadFont as inter } from '@remotion/google-fonts/Inter';
import { loadFont as jet } from '@remotion/google-fonts/JetBrainsMono';
import type { Caption } from '@remotion/captions';
import { Picture } from './Picture';

inter('normal', { weights: ['700'], subsets: ['latin'] });
jet('normal', { weights: ['600'], subsets: ['latin'] });

export const source = 'pc-grpc-auth/long-en/How_gRPC_Microservice_Authentication_Works.m4a';
export const sourceHash = 'E56677357882796456C213C72C0383C79D00B10247769D44BCCB02B5F15B97F1';
export const fps = 30;
export const frames = Math.ceil(1409.497687 * fps);
export type AuthData = { audioSha256: string; totalFrames: number; captions: Caption[] };
export const AuthEpisode: React.FC<{
  data?: AuthData;
  showCaptions: boolean;
  enableVoiceover: boolean;
}> = ({ data, showCaptions, enableVoiceover }) => {
  const frame = useCurrentFrame();
  if (!data || data.audioSha256 !== sourceHash || data.totalFrames !== frames)
    throw new Error('Check the microservice authentication recording and aligned timeline.');
  return (
    <>
      {enableVoiceover && <Audio src={staticFile(source)} />}
      <Picture frame={frame} captions={showCaptions ? data.captions : []} />
    </>
  );
};

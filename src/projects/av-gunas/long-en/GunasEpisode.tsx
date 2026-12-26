import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Act1Opening } from './acts/Act1Opening';
import { Act2Inversion } from './acts/Act2Inversion';
import { Act3Misery } from './acts/Act3Misery';
import { Act4ThreeGunas } from './acts/Act4ThreeGunas';
import { Act5Witness } from './acts/Act5Witness';
import { Act6Sadhana } from './acts/Act6Sadhana';
import { Act7Detachment } from './acts/Act7Detachment';
import { GUNAS_PALETTE } from './theme';
import type { GunasBeat, GunasEmphasisCue, GunasEpisodeProps } from './types';
import { TypographyOverlay } from './TypographyOverlay';

const DARK_GROUND_BEATS = new Set([1, 2, 14, 15, 16, 17, 34, 35, 36, 37]);

const BeatContent: React.FC<{ beat: GunasBeat }> = ({ beat }) => {
  const localFrame = useCurrentFrame();
  const durFrames = Math.max(1, beat.endFrame - beat.startFrame);

  switch (beat.act) {
    case 'opening':
      return <Act1Opening beatId={beat.id} localFrame={localFrame} durFrames={durFrames} />;
    case 'inversion':
      return <Act2Inversion beatId={beat.id} localFrame={localFrame} durFrames={durFrames} />;
    case 'misery':
      return <Act3Misery beatId={beat.id} localFrame={localFrame} durFrames={durFrames} />;
    case 'three-gunas':
      return <Act4ThreeGunas beatId={beat.id} localFrame={localFrame} durFrames={durFrames} />;
    case 'witness':
      return <Act5Witness beatId={beat.id} localFrame={localFrame} durFrames={durFrames} />;
    case 'sadhana':
      return <Act6Sadhana beatId={beat.id} localFrame={localFrame} durFrames={durFrames} />;
    case 'detachment':
      return <Act7Detachment beatId={beat.id} localFrame={localFrame} durFrames={durFrames} />;
  }
};

export const GunasEpisode: React.FC<GunasEpisodeProps> = ({
  timeline,
  audioSrc = 'av-gunas/long-en/voiceover.wav',
  showCaptions = false,
  roomToneVolume = 0,
  bgmVolume = 0.065,
}) => {
  const frame = useCurrentFrame();
  const beats = timeline?.beats ?? [];
  const captions = timeline?.captions ?? [];
  const emphasisCues: GunasEmphasisCue[] = beats
    // Keep the spoken phrase on its own ground. Beat 26 labels each panel in-scene.
    .map((b) =>
      b.emphasis && b.id !== 26
        ? {
            ...b.emphasis,
            endFrame: Math.min(b.endFrame, b.emphasis.endFrame),
          }
        : null,
    )
    .filter((e): e is GunasEmphasisCue => e !== null);

  const activeBeat = beats.find((b) => frame >= b.startFrame && frame < b.endFrame) ?? beats[beats.length - 1];
  const darkGround = activeBeat ? DARK_GROUND_BEATS.has(activeBeat.id) : false;

  return (
    <AbsoluteFill style={{ backgroundColor: GUNAS_PALETTE.paper }}>
      <Audio src={staticFile(audioSrc)} />
      {bgmVolume > 0 && <Audio src={staticFile('av-gunas/long-en/morning-river.wav')} volume={bgmVolume} />}
      {roomToneVolume > 0 && (
        <Audio src={staticFile('av-gunas/long-en/assets/fs-337692.mp3')} volume={roomToneVolume} loop />
      )}

      {beats.map((beat) => {
        const dur = Math.max(1, beat.endFrame - beat.startFrame);
        return (
          <Sequence key={beat.id} from={beat.startFrame} durationInFrames={dur}>
            <BeatContent beat={beat} />
          </Sequence>
        );
      })}

      <TypographyOverlay
        frame={frame}
        cues={emphasisCues}
        captions={captions}
        showCaptions={showCaptions}
        darkGround={darkGround}
      />
    </AbsoluteFill>
  );
};

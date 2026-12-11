import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Sequence, staticFile } from 'remotion';
import { AUDIO_SRC, COLORS, SCENES, TOTAL_DURATION_FRAMES } from './scenes/constants';
import { ChapterProgressBar } from './scenes/Shared';
import script from '../../../public/data/PC-YT-Long-en/script.json';
import {MigrationScene, type MigrationBeat} from './MigrationScene';
import { Scene1 } from './scenes/Scene1';
import { Scene2 } from './scenes/Scene2';
import { Scene3 } from './scenes/Scene3';
import { Scene4 } from './scenes/Scene4';
import { Scene5 } from './scenes/Scene5';
import { Scene6 } from './scenes/Scene6';
import { Scene7 } from './scenes/Scene7';
import { Scene8 } from './scenes/Scene8';
import { Scene9 } from './scenes/Scene9';
import { Scene10 } from './scenes/Scene10';
import { Scene11 } from './scenes/Scene11';
import { Scene12 } from './scenes/Scene12';
import { Scene13 } from './scenes/Scene13';
import { Scene14 } from './scenes/Scene14';
import { Scene15 } from './scenes/Scene15';
import { Scene16 } from './scenes/Scene16';
import { Scene17 } from './scenes/Scene17';
import { Scene18 } from './scenes/Scene18';
import { Scene19 } from './scenes/Scene19';
import { Scene20 } from './scenes/Scene20';
import { Scene21 } from './scenes/Scene21';
import { Scene22 } from './scenes/Scene22';

export type TechLongCompositionProps = {
  /** Toggle main voiceover audio track. */
  enableVoiceover?: boolean;
  /** Path relative to public/ — supports .m4a, .mp3, or .wav. */
  voiceoverPath?: string;
  /** Optional background music toggle (disabled by default). */
  enableBgm?: boolean;
  /** Path relative to public/ for optional BGM track. */
  bgmPath?: string;
  /** BGM volume (0..1). */
  bgmVolume?: number;
};

const SCENE_COMPONENTS: readonly React.FC[] = [
  Scene1,
  Scene2,
  Scene3,
  Scene4,
  Scene5,
  Scene6,
  Scene7,
  Scene8,
  Scene9,
  Scene10,
  Scene11,
  Scene12,
  Scene13,
  Scene14,
  Scene15,
  Scene16,
  Scene17,
  Scene18,
  Scene19,
  Scene20,
  Scene21,
  Scene22,
];

export const TechLongComposition: React.FC<TechLongCompositionProps> = ({
  enableVoiceover = true,
  voiceoverPath = AUDIO_SRC,
  enableBgm = false,
  bgmPath = 'audio/PC-YT-Long-en/bgm.mp3',
  bgmVolume = 0.08,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background, colorScheme: 'dark' }}>
      {/* Final Narration Voiceover Track */}
      {enableVoiceover && voiceoverPath ? (
        <Audio src={staticFile(voiceoverPath)} />
      ) : null}

      {/* Optional Background Music Track (disabled by default) */}
      {enableBgm && bgmPath ? (
        <Audio src={staticFile(bgmPath)} volume={bgmVolume} loop />
      ) : null}

      {/* 22 Frame-Exact Scene Sequences (00:00 -> 05:42.91, 10,288 frames, zero gaps) */}
      {SCENES.map((scene, index) => {
        const SceneComponent = SCENE_COMPONENTS[index];
        const migration = scene.sceneId.startsWith('migration-');
        return (
          <Sequence
            key={scene.sceneId}
            name={`S${String(scene.sceneNumber).padStart(2, '0')} - ${scene.sceneTitle}`}
            from={scene.startFrame}
            durationInFrames={scene.durationInFrames}
            premountFor={15}
          >
            {migration ? <MigrationScene beat={script.scenes[index] as unknown as MigrationBeat} /> : <SceneComponent />}
          </Sequence>
        );
      })}

      {/* Persistent Top Chapter Progress HUD */}
      {!SCENES[0]?.sceneId.startsWith('migration-') && <ChapterProgressBar />}
    </AbsoluteFill>
  );
};

// Re-export duration constant for verification clarity
export const COMPOSITION_FRAMES = TOTAL_DURATION_FRAMES;

import React from 'react';
import { Audio } from '@remotion/media';
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  DocumentarySubtitles,
  type SubtitleCue,
} from '../../../components/captions/DocumentarySubtitles';
import { DOC_FONTS } from '../../../utils/docFonts';
import { PALETTE } from './scenes/Shared';
import { SoundscapeLayer } from './SoundscapeLayer';
import Scene1 from './scenes/Scene1';
import Scene2 from './scenes/Scene2';
import Scene3 from './scenes/Scene3';
import Scene4 from './scenes/Scene4';
import Scene5 from './scenes/Scene5';
import Scene6 from './scenes/Scene6';
import Scene7 from './scenes/Scene7';
import Scene8 from './scenes/Scene8';
import Scene9 from './scenes/Scene9';
import Scene10 from './scenes/Scene10';
import Scene11 from './scenes/Scene11';
import Scene12 from './scenes/Scene12';
import Scene13 from './scenes/Scene13';
import Scene14 from './scenes/Scene14';
import Scene15 from './scenes/Scene15';
import Scene16 from './scenes/Scene16';
import Scene17 from './scenes/Scene17';
import Scene18 from './scenes/Scene18';
import Scene19 from './scenes/Scene19';
import Scene20 from './scenes/Scene20';
import Scene21 from './scenes/Scene21';

export interface ScriptPalette {
  background: string;
  backgroundGlow: string;
  gold: string;
  saffron: string;
  ivory?: string;
  mist: string;
}

export interface LineCue {
  line: number;
  startSec: number;
  endSec: number;
  relStartSec: number;
  relEndSec: number;
  text: string;
}

export interface SceneData {
  id: number;
  phase: string;
  type: string;
  startSec: number;
  endSec: number;
  durationSec?: number;
  narration: string;
  onScreenHighlight: string;
  sanskritText?: string | null;
  quoteText: string | null;
  visualDescription: string;
  animationCue: string;
  sfxCue: string;
  lineCues?: LineCue[];
}

export interface ScriptData {
  title: string;
  slug: string;
  style: string;
  bookTitle: string;
  reference: string;
  fps: number;
  totalDurationSec: number;
  totalDurationFrames?: number;
  audioSrc?: string;
  palette: ScriptPalette;
  scenes: SceneData[];
}

export type LongScriptData = ScriptData;

export interface SceneComponentProps {
  durationInFrames: number;
  scene: SceneData;
}

export interface LongCompositionProps {
  script?: ScriptData;
  timestamps?: SubtitleCue[];
  audioSrc?: string;
  hasBgm?: boolean;
  bgmSrc?: string;
  enableSoundscape?: boolean;
  showSubtitles?: boolean;
}

const EMPTY_SCRIPT: ScriptData = {
  title: '',
  slug: 'AV-YT-Long-en',
  style: '',
  bookTitle: '',
  reference: '',
  fps: 30,
  totalDurationSec: 0,
  palette: {
    background: PALETTE.bg,
    backgroundGlow: '#0F1328',
    gold: PALETTE.gold,
    saffron: PALETTE.saffron,
    mist: '#94A3B8',
  },
  scenes: [],
};
const EMPTY_TIMESTAMPS: SubtitleCue[] = [];

const SCENE_COMPONENTS: Record<number, React.FC<SceneComponentProps>> = {
  1: Scene1,
  2: Scene2,
  3: Scene3,
  4: Scene4,
  5: Scene5,
  6: Scene6,
  7: Scene7,
  8: Scene8,
  9: Scene9,
  10: Scene10,
  11: Scene11,
  12: Scene12,
  13: Scene13,
  14: Scene14,
  15: Scene15,
  16: Scene16,
  17: Scene17,
  18: Scene18,
  19: Scene19,
  20: Scene20,
  21: Scene21,
};

export const LONG_COMPOSITION_ID = 'LongBookVideo';
export const LONG_COMPOSITION_FPS = 30;
export const LONG_COMPOSITION_DURATION_IN_FRAMES = 300;
export const LONG_AUDIO_SRC = 'av-legacy-long/long-en/voiceover.wav';

interface ChapterTagProps {
  scene: SceneData;
  durationInFrames: number;
}

/**
 * Restrained top-left documentary chapter cue; suppressed during cold open hook,
 * guided meditation, and final silence so contemplation stays uncluttered.
 */
const ChapterTag: React.FC<ChapterTagProps> = ({ scene, durationInFrames }) => {
  const frame = useCurrentFrame();

  if (
    !scene.onScreenHighlight ||
    scene.type === 'hook' ||
    scene.type === 'meditation' ||
    scene.type === 'stillness'
  ) {
    return null;
  }

  const fadeIn = interpolate(frame, [18, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(48, durationInFrames - 45), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.sin),
    }
  );
  const opacity = Math.min(fadeIn, fadeOut) * 0.85;

  return (
    <div
      style={{
        position: 'absolute',
        top: 44,
        left: 60,
        opacity,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: PALETTE.saffron,
          boxShadow: '0 0 8px rgba(255, 153, 51, 0.65)',
        }}
      />
      <span
        style={{
          fontFamily: DOC_FONTS.sans,
          fontSize: 18,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'rgba(212, 175, 55, 0.85)',
          fontWeight: 500,
        }}
      >
        {scene.onScreenHighlight}
      </span>
    </div>
  );
};

export const LongComposition: React.FC<LongCompositionProps> = ({
  script,
  timestamps,
  audioSrc = LONG_AUDIO_SRC,
  hasBgm = false,
  bgmSrc = 'av-legacy-long/long-en/bgm.mp3',
  enableSoundscape = true,
  showSubtitles = false,
}) => {
  const { fps, durationInFrames: compositionFrames } = useVideoConfig();
  const activeScript = script?.scenes?.length ? script : EMPTY_SCRIPT;
  const activeTimestamps = timestamps?.length ? timestamps : EMPTY_TIMESTAMPS;

  // Duck optional BGM softly during introspective guided-meditation & silence scenes
  const bgmVolumeCallback = React.useCallback(
    (f: number) => {
      const sec = f / fps;
      const inQuietScene = activeScript.scenes.some(
        (sc) =>
          (sc.type === 'meditation' || sc.type === 'stillness') &&
          sec >= sc.startSec &&
          sec <= sc.endSec
      );
      const fadeEnd = interpolate(
        f,
        [Math.max(0, compositionFrames - 150), compositionFrames],
        [1, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
      );
      return (inQuietScene ? 0.04 : 0.1) * fadeEnd;
    },
    [activeScript.scenes, compositionFrames, fps]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg, colorScheme: 'dark' }}>
      <Audio src={staticFile(audioSrc)} volume={1} />
      <SoundscapeLayer enabled={enableSoundscape} />
      {hasBgm && bgmSrc ? (
        <Audio src={staticFile(bgmSrc)} volume={bgmVolumeCallback} loop />
      ) : null}

      {activeScript.scenes.map((scene, index) => {
        const isLast = index === activeScript.scenes.length - 1;
        const from = index === 0 ? 0 : Math.round(scene.startSec * fps);
        const end = isLast
          ? compositionFrames
          : Math.round(scene.endSec * fps);
        const durationInFrames = Math.max(1, end - from);
        const SceneComponent = SCENE_COMPONENTS[scene.id];

        if (!SceneComponent) {
          return null;
        }

        return (
          <Sequence
            key={scene.id}
            from={from}
            durationInFrames={durationInFrames}
            premountFor={15}
            name={`Scene ${scene.id}: ${scene.phase}`}
          >
            <SceneComponent durationInFrames={durationInFrames} scene={scene} />
            <ChapterTag scene={scene} durationInFrames={durationInFrames} />
          </Sequence>
        );
      })}

      {showSubtitles ? <DocumentarySubtitles cues={activeTimestamps} /> : null}
    </AbsoluteFill>
  );
};

export default LongComposition;

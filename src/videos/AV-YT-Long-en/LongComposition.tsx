import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import scriptData from '../../../public/data/AV-YT-Long-en/script.json';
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

export interface ScriptPalette {
  background: string;
  backgroundGlow: string;
  gold: string;
  saffron: string;
  mist: string;
}

export interface SceneData {
  id: number;
  phase: string;
  type: string;
  startSec: number;
  endSec: number;
  narration: string;
  onScreenHighlight: string;
  quoteText: string | null;
  visualDescription: string;
  animationCue: string;
  sfxCue: string;
}

export interface ScriptData {
  title: string;
  slug: string;
  style: string;
  bookTitle: string;
  reference: string;
  fps: number;
  totalDurationSec: number;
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
  audioSrc?: string;
  hasBgm?: boolean;
  bgmSrc?: string;
}

const typedScript = scriptData as ScriptData;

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
};

export const LONG_COMPOSITION_FPS = typedScript.fps || 30;
export const LONG_COMPOSITION_DURATION_IN_FRAMES = Math.round(
  typedScript.totalDurationSec * LONG_COMPOSITION_FPS
);

interface HighlightBadgeProps {
  scene: SceneData;
  durationInFrames: number;
}

const HighlightBadge: React.FC<HighlightBadgeProps> = ({
  scene,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!scene.onScreenHighlight) {
    return null;
  }

  const fadeInStart = 18;
  const fadeInEnd = 54;
  const isStillness = scene.type === 'stillness' || scene.id === 11;
  // Scene 11 animationCue: "On-screen badge fades out completely after 5 seconds"
  const fadeOutEnd = isStillness
    ? Math.min(durationInFrames, Math.round(5 * fps))
    : scene.id === 12
      ? Math.max(fadeInEnd + 30, durationInFrames - 120)
      : Math.max(fadeInEnd + 30, durationInFrames - 45);
  const fadeOutStart = Math.max(fadeInEnd + 15, fadeOutEnd - 36);

  const fadeIn = interpolate(frame, [fadeInStart, fadeInEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const fadeOut = interpolate(frame, [fadeOutStart, fadeOutEnd], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(frame, [fadeInStart, fadeInEnd], [6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        left: 64,
        opacity,
        transform: `translateY(${translateY}px)`,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 20px',
        borderRadius: 999,
        backgroundColor: 'rgba(15, 14, 23, 0.55)',
        border: '1px solid rgba(212, 175, 55, 0.28)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: 7,
          height: 7,
          borderRadius: '50%',
          backgroundColor: '#FF9933',
          boxShadow: '0 0 10px rgba(255, 153, 51, 0.7)',
        }}
      />
      <span
        style={{
          fontFamily: '"Cormorant Garamond", "Georgia", serif',
          fontSize: 22,
          letterSpacing: '0.08em',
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
  audioSrc = 'audio/AV-YT-Long-en/voiceover.mp3',
  hasBgm = false,
  bgmSrc = 'audio/AV-YT-Long-en/bgm.mp3',
}) => {
  const { fps } = useVideoConfig();
  const activeScript = script?.scenes?.length ? script : typedScript;

  return (
    <AbsoluteFill style={{ backgroundColor: '#080912' }}>
      <Audio src={staticFile(audioSrc)} volume={1} />
      {hasBgm ? <Audio src={staticFile(bgmSrc)} volume={0.12} loop /> : null}

      {activeScript.scenes.map((scene) => {
        const from = Math.round(scene.startSec * fps);
        const end = Math.round(scene.endSec * fps);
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
            name={`Scene ${scene.id}: ${scene.phase}`}
          >
            <SceneComponent
              durationInFrames={durationInFrames}
              scene={scene}
            />
            <HighlightBadge
              scene={scene}
              durationInFrames={durationInFrames}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export default LongComposition;
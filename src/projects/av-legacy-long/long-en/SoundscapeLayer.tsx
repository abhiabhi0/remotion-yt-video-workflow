import React from 'react';
import { Audio } from '@remotion/media';
import { Easing, Sequence, interpolate, staticFile, useVideoConfig } from 'remotion';

interface AudioCueTrack {
  id: string;
  src: string;
  startSec: number;
  endSec: number;
  baseVolume: number;
  fadeInSec?: number;
  fadeOutSec?: number;
  loop?: boolean;
  /** Optional window [duckStartAbsSec, duckEndAbsSec, targetMultiplier] to lower volume during meditations. */
  duckWindow?: [number, number, number];
}

const SOUNDSCAPE_TRACKS: readonly AudioCueTrack[] = [
  // 1. Opening mystery & cold open inquiry (Scenes 1–3)
  {
    id: 'bgm-opening-expanse',
    src: 'av-legacy-long/long-en/assets/bgm/fs-860432.mp3',
    startSec: 0,
    endSec: 47.0,
    baseVolume: 0.085,
    fadeInSec: 1.5,
    fadeOutSec: 3.5,
    loop: true,
  },
  // Early inquiry spectral undertone (Scene 3–4 handoff)
  {
    id: 'sfx-spectral-undertone',
    src: 'av-legacy-long/long-en/assets/sfx/fs-533532.mp3',
    startSec: 31.5,
    endSec: 47.5,
    baseVolume: 0.055,
    fadeInSec: 2.5,
    fadeOutSec: 3.0,
    loop: false,
  },

  // 2. Temple reveal & Shaiva tradition scripture bed (Scene 4 & Scene 8 & Scene 17)
  {
    id: 'sfx-tanpura-temple-1',
    src: 'av-legacy-long/long-en/assets/sfx/fs-148850.mp3',
    startSec: 45.0,
    endSec: 74.0,
    baseVolume: 0.075,
    fadeInSec: 3.0,
    fadeOutSec: 3.5,
    loop: true,
  },
  {
    id: 'bgm-mid-monolith',
    src: 'av-legacy-long/long-en/assets/bgm/fs-854874.mp3',
    startSec: 71.0,
    endSec: 177.0,
    baseVolume: 0.07,
    fadeInSec: 3.5,
    fadeOutSec: 4.0,
    loop: true,
  },
  {
    id: 'sfx-tanpura-verse61',
    src: 'av-legacy-long/long-en/assets/sfx/fs-148850.mp3',
    startSec: 174.5,
    endSec: 214.0,
    baseVolume: 0.072,
    fadeInSec: 2.5,
    fadeOutSec: 3.5,
    loop: true,
  },

  // 3. Long contemplative Cosmic Expanse drone (Scenes 9–14, heavily ducked in meditation Scene 10)
  {
    id: 'bgm-cosmic-mid',
    src: 'av-legacy-long/long-en/assets/bgm/fs-867409.mp3',
    startSec: 211.0,
    endSec: 422.0,
    baseVolume: 0.078,
    fadeInSec: 3.5,
    fadeOutSec: 5.0,
    loop: true,
    duckWindow: [241.0, 289.0, 0.28],
  },

  // 4. Guided meditation 2 minimal breath pad -> Post-meditation philosophy & lineage (Scenes 15–20)
  {
    id: 'bgm-closing-cosmic',
    src: 'av-legacy-long/long-en/assets/bgm/fs-867409.mp3',
    startSec: 419.5,
    endSec: 695.0,
    baseVolume: 0.075,
    fadeInSec: 4.5,
    fadeOutSec: 8.5,
    loop: true,
    duckWindow: [420.0, 474.0, 0.22],
  },
  {
    id: 'sfx-lineage-tanpura-fx',
    src: 'av-legacy-long/long-en/assets/sfx/fs-618409.mp3',
    startSec: 537.0,
    endSec: 582.0,
    baseVolume: 0.068,
    fadeInSec: 3.0,
    fadeOutSec: 4.0,
    loop: true,
  },
  {
    id: 'sfx-shunya-chord',
    src: 'av-legacy-long/long-en/assets/sfx/fs-649442.mp3',
    startSec: 578.0,
    endSec: 602.0,
    baseVolume: 0.055,
    fadeInSec: 3.0,
    fadeOutSec: 4.5,
    loop: false,
  },

  // 5. Purposeful milestone singing bowls (restrained, never repetitive)
  {
    id: 'sfx-bowl-temple',
    src: 'av-legacy-long/long-en/assets/sfx/fs-810426.mp3',
    startSec: 45.2,
    endSec: 51.0,
    baseVolume: 0.11,
    fadeInSec: 0.25,
    fadeOutSec: 2.0,
  },
  {
    id: 'sfx-bowl-verse61',
    src: 'av-legacy-long/long-en/assets/sfx/fs-810426.mp3',
    startSec: 175.0,
    endSec: 180.8,
    baseVolume: 0.10,
    fadeInSec: 0.25,
    fadeOutSec: 2.0,
  },
  {
    id: 'sfx-bowl-meditation2-in',
    src: 'av-legacy-long/long-en/assets/sfx/fs-196365.mp3',
    startSec: 420.0,
    endSec: 432.0,
    baseVolume: 0.075,
    fadeInSec: 1.5,
    fadeOutSec: 4.5,
  },
  {
    id: 'sfx-bowl-final-resolve',
    src: 'av-legacy-long/long-en/assets/sfx/fs-810426.mp3',
    startSec: 690.5,
    endSec: 696.2,
    baseVolume: 0.09,
    fadeInSec: 0.2,
    fadeOutSec: 2.5,
  },

  // 6. Scene-synced environmental sound effects
  {
    id: 'sfx-ocean-waves',
    src: 'av-legacy-long/long-en/assets/sfx/fs-852826.mp3',
    startSec: 18.0,
    endSec: 27.5,
    baseVolume: 0.12,
    fadeInSec: 1.8,
    fadeOutSec: 2.2,
    loop: true,
  },
  {
    id: 'sfx-cinema-projector',
    src: 'av-legacy-long/long-en/assets/sfx/fs-849795.mp3',
    startSec: 130.0,
    endSec: 152.0,
    baseVolume: 0.085,
    fadeInSec: 1.8,
    fadeOutSec: 2.4,
    loop: true,
  },
  {
    id: 'sfx-sky-wind',
    src: 'av-legacy-long/long-en/assets/sfx/fs-337692.mp3',
    startSec: 212.2,
    endSec: 238.5,
    baseVolume: 0.085,
    fadeInSec: 2.2,
    fadeOutSec: 3.0,
    loop: true,
  },
  {
    id: 'sfx-stream-practice',
    src: 'av-legacy-long/long-en/assets/sfx/fs-548373.mp3',
    startSec: 248.5,
    endSec: 261.0,
    baseVolume: 0.075,
    fadeInSec: 2.0,
    fadeOutSec: 2.5,
    loop: true,
  },
  {
    id: 'sfx-stream-analochana',
    src: 'av-legacy-long/long-en/assets/sfx/fs-548373.mp3',
    startSec: 302.2,
    endSec: 322.5,
    baseVolume: 0.105,
    fadeInSec: 2.2,
    fadeOutSec: 3.0,
    loop: true,
  },
  {
    id: 'sfx-train-passing',
    src: 'av-legacy-long/long-en/assets/sfx/fs-502935.mp3',
    startSec: 393.5,
    endSec: 405.5,
    baseVolume: 0.115,
    fadeInSec: 1.6,
    fadeOutSec: 2.6,
    loop: false,
  },
];

/**
 * Multi-layer evolving documentary soundtrack synchronized with narration scenes.
 * Automatically ducks during guided meditations and fades out cleanly before the final silence.
 */
export const SoundscapeLayer: React.FC<{
  enabled?: boolean;
}> = ({ enabled = true }) => {
  const { fps } = useVideoConfig();

  if (!enabled) {
    return null;
  }

  return (
    <>
      {SOUNDSCAPE_TRACKS.map((track) => {
        const fromFrame = Math.round(track.startSec * fps);
        const durationInFrames = Math.max(
          1,
          Math.round((track.endSec - track.startSec) * fps),
        );
        const fadeInFrames = Math.max(1, Math.round((track.fadeInSec ?? 1.5) * fps));
        const fadeOutFrames = Math.max(1, Math.round((track.fadeOutSec ?? 2.0) * fps));

        return (
          <Sequence
            key={track.id}
            from={fromFrame}
            durationInFrames={durationInFrames}
            name={`Soundscape:${track.id}`}
          >
            <Audio
              src={staticFile(track.src)}
              loop={Boolean(track.loop)}
              loopVolumeCurveBehavior={track.loop ? 'extend' : 'repeat'}
              volume={(localFrame) => {
                const fin = interpolate(localFrame, [0, fadeInFrames], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.sin),
                });
                const fout = interpolate(
                  localFrame,
                  [Math.max(0, durationInFrames - fadeOutFrames), durationInFrames],
                  [1, 0],
                  {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                    easing: Easing.in(Easing.sin),
                  },
                );

                let duck = 1;
                if (track.duckWindow) {
                  const [dStartSec, dEndSec, targetMult] = track.duckWindow;
                  const absSec = track.startSec + localFrame / fps;
                  const transitionSec = 2.5;
                  if (absSec >= dStartSec && absSec <= dEndSec) {
                    const enterDuck = interpolate(
                      absSec,
                      [dStartSec, dStartSec + transitionSec],
                      [1, targetMult],
                      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
                    );
                    const exitDuck = interpolate(
                      absSec,
                      [dEndSec - transitionSec, dEndSec],
                      [targetMult, 1],
                      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
                    );
                    duck = absSec < (dStartSec + dEndSec) / 2 ? enterDuck : exitDuck;
                  }
                }

                return track.baseVolume * fin * fout * duck;
              }}
            />
          </Sequence>
        );
      })}
    </>
  );
};

import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  CinematicImage,
  DocumentaryCaptionBadge,
} from './CinematicPrimitives';
import {
  CANVAS,
  DocumentaryStage,
  PALETTE,
  clampInterpolate,
  cueWindow,
  useBreath,
  useSceneFade,
} from './Shared';

/**
 * Scene 16 (473.45s–537.57s): Consciousness & The Observing Subject.
 * Peels away identity stories ("I am successful...", "I am afraid...") as external observable thoughts,
 * then culminates in the flashlight-source visual illumination analogy.
 */
const Scene16: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 20, 24);
  const breath = useBreath(7);

  // Beat timings:
  // 0–20.4s: Halo nocturnal sky ("did awareness disappear?")
  // 20.4–41.5s: Human dusk silhouette with orbiting self-labels separating from center
  // 41.5–56.0s: Subject vs object structure
  // 56.0–64.12s: Flashlight source analogy + candle glow
  const skyHaloOp = clampInterpolate(t, [0, 1.5, 19.5, 22.0], [0, 0.78, 0.78, 0]);
  const silhouetteOp = clampInterpolate(t, [20.2, 22.0, 39.5, 42.2], [0, 0.76, 0.76, 0]);
  const candleBeamOp = clampInterpolate(t, [54.0, 56.5, 64.12], [0, 0.48, 0.42]);

  // 6 Identity pills appearing at 24.9s..32.3s then floating outward away from Witness Core at 34.5s
  const labels = [
    { text: 'I am successful', appear: 24.8, x: -340, y: -155 },
    { text: 'I am unsuccessful', appear: 26.3, x: 340, y: -155 },
    { text: 'I am intelligent', appear: 27.9, x: -420, y: 15 },
    { text: 'I am afraid', appear: 29.2, x: 420, y: 15 },
    { text: 'This kind of person', appear: 30.6, x: -310, y: 165 },
    { text: 'Not that kind', appear: 32.1, x: 310, y: 165 },
  ];
  const driftOutward = clampInterpolate(t, [34.5, 41.0], [0, 1], Easing.inOut(Easing.cubic));

  const flashlightPhase = clampInterpolate(t, [54.5, 56.5, 64.12], [0, 1, 1]);

  const badgePresence = cueWindow(t, 2.2, 16.5, 0.7, 0.7);
  const badgeObserved = cueWindow(t, 34.4, 41.2, 0.6, 0.6);
  const badgeSubject = cueWindow(t, 41.8, 52.5, 0.6, 0.6);
  const badgeFlashlight = cueWindow(t, 56.2, 63.8, 0.6, 0.6);

  return (
    <DocumentaryStage
      scenePrefix="s16"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.75}
      backdrop={
        <>
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/moon_halo_clouds.jpg"
            opacity={skyHaloOp}
            scaleFrom={1.06}
            scaleTo={1.0}
            grade="silver-moon"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/silhouette_dusk.mp4"
            opacity={silhouetteOp}
            playbackRate={0.78}
            grade="midnight"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/candle_flame.mp4"
            opacity={candleBeamOp}
            playbackRate={0.75}
            grade="temple-amber"
            mixBlendMode="screen"
          />
        </>
      }
      defs={
        <>
          <linearGradient id="s16-cone" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={PALETTE.ivory} stopOpacity={0.82} />
            <stop offset="45%" stopColor={PALETTE.goldSoft} stopOpacity={0.28} />
            <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
          </linearGradient>
          <radialGradient id="s16-source" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.ivory} stopOpacity={1} />
            <stop offset="38%" stopColor={PALETTE.gold} stopOpacity={0.48} />
            <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
          </radialGradient>
        </>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="Quiet Inquiry"
            headline="A Simple Presence Remained"
            opacity={badgePresence}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            headline="Every Self-Description Is an Observed Thought"
            opacity={badgeObserved}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Vijñāna Bhairava Insight"
            headline="Consciousness Is the Observing Subject"
            opacity={badgeSubject}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Analogy"
            headline="A Flashlight Cannot Illuminate Its Own Source"
            opacity={badgeFlashlight}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Center Witness Core with separating Identity Pill Tags (20.4–41.5s) */}
      {t >= 20.4 && t <= 42.5 && (
        <g opacity={clampInterpolate(t, [20.4, 21.8, 39.5, 42.0], [0, 1, 1, 0])}>
          <circle cx={CANVAS.centerX} cy={CANVAS.centerY - 40} r={92 + 12 * breath} fill="url(#s16-source)" />
          <circle cx={CANVAS.centerX} cy={CANVAS.centerY - 40} r={46} fill="none" stroke={PALETTE.ivory} strokeWidth={1.6} />

          {labels.map((lb) => {
            const pop = clampInterpolate(t, [lb.appear - 0.3, lb.appear + 0.5], [0, 1]);
            const x = CANVAS.centerX + lb.x * (1 + 0.45 * driftOutward);
            const y = CANVAS.centerY - 40 + lb.y * (1 + 0.35 * driftOutward);
            const pillOp = pop * (1 - 0.65 * driftOutward);
            if (pillOp <= 0.02) {
              return null;
            }
            return (
              <g key={lb.text} transform={`translate(${x}, ${y})`} opacity={pillOp}>
                <rect
                  x={-135}
                  y={-24}
                  width={270}
                  height={48}
                  rx={24}
                  fill="rgba(7, 8, 17, 0.85)"
                  stroke={PALETTE.silver}
                  strokeWidth={1.2}
                />
                <text y={6} textAnchor="middle" fill={PALETTE.silver} fontSize={19}>
                  {lb.text}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* Subject-Object Separation Diagram (41.5–54.5s) */}
      {t >= 41.5 && t <= 55.2 && (
        <g opacity={clampInterpolate(t, [41.5, 43.0, 53.5, 55.0], [0, 1, 1, 0])}>
          <g transform="translate(520, 480)">
            <circle r={95} fill="url(#s16-source)" />
            <circle r={48} fill="none" stroke={PALETTE.goldSoft} strokeWidth={2} />
            <text y={86} textAnchor="middle" fill={PALETTE.goldSoft} fontSize={22} letterSpacing="0.2em">
              WITNESS SUBJECT
            </text>
          </g>
          <line x1={650} y1={480} x2={1220} y2={480} stroke={PALETTE.gold} strokeWidth={1.8} strokeDasharray="8 8" />
          <g transform="translate(1380, 480)">
            <circle r={74} fill="rgba(15, 22, 42, 0.72)" stroke={PALETTE.silver} strokeWidth={1.6} />
            <text y={6} textAnchor="middle" fill={PALETTE.silver} fontSize={20}>
              MENTAL OBJECTS
            </text>
          </g>
        </g>
      )}

      {/* Flashlight Beam Metaphor (54.5–64.12s) */}
      {flashlightPhase > 0.01 && (
        <g opacity={flashlightPhase}>
          {/* Flashlight Body & Golden Source */}
          <g transform="translate(460, 480)">
            <circle cx={-35} r={84 + 10 * breath} fill="url(#s16-source)" />
            <rect x={-20} y={-24} width={96} height={48} rx={10} fill="rgba(24, 30, 54, 0.92)" stroke={PALETTE.goldSoft} strokeWidth={2} />
            <polygon points="76,-26 76,26 112,38 112,-38" fill="rgba(212, 175, 55, 0.35)" stroke={PALETTE.goldSoft} strokeWidth={1.5} />
            {/* Beam illuminating distant objects while behind remains unseen source */}
            <polygon points="112,-38 960,-230 960,230 112,38" fill="url(#s16-cone)" />
          </g>
          <text
            x={390}
            y={605}
            textAnchor="middle"
            fill={PALETTE.goldSoft}
            fontSize={20}
            letterSpacing="0.18em"
          >
            SOURCE
          </text>
          <text
            x={1240}
            y={486}
            textAnchor="middle"
            fill={PALETTE.ivory}
            fontSize={24}
            letterSpacing="0.16em"
            opacity={0.78}
          >
            THOUGHTS & WORLD ILLUMINATED
          </text>
        </g>
      )}
    </DocumentaryStage>
  );
};

export default Scene16;

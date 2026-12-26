import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CinematicImage,
  DocumentaryCaptionBadge,
  ScripturePlate,
  VolumetricLightShaft,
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
 * Scene 8 (174.91s–212.18s): Dhāraṇā 38 — Verse 61 Revealed.
 * Presents genuine birch-bark manuscript + temple glow, Devanagari ScripturePlate,
 * misconception negation checks, and simultaneous abandonment of two mental poles.
 */
const Scene8: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 20, 24);
  const breath = useBreath(7);

  // Beat 8A: Manuscript -> Sanctum reveal
  const msOp = clampInterpolate(t, [0, 1.0, 4.8, 6.2], [0, 0.85, 0.85, 0]);
  const sanctumOp = clampInterpolate(t, [5.0, 6.6, 36.0, 37.27], [0, 0.88, 0.72, 0.55]);

  // Beat 8B: Verse 61 Plate (5.0s–17.3s)
  const scriptureOp = cueWindow(t, 4.8, 17.4, 0.8, 0.8);

  // Beat 8C: Three clear misconception checks ("Not replace", "Not mantra", "Not divine form")
  const diagPhase = clampInterpolate(t, [17.4, 18.8, 29.8, 31.2], [0, 1, 1, 0]);
  const m1Strike = clampInterpolate(t, [19.7, 21.5], [0, 1]);
  const m2Strike = clampInterpolate(t, [23.6, 25.0], [0, 1]);
  const m3Strike = clampInterpolate(t, [26.2, 27.6], [0, 1]);

  // Beat 8D: Abandon two mental poles simultaneously -> middle gap lights up
  const midReveal = clampInterpolate(t, [29.6, 31.4, 37.27], [0, 1, 1]);
  const badHighlight = cueWindow(t, 29.8, 36.8, 0.6, 0.6);

  return (
    <DocumentaryStage
      scenePrefix="s8"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.78}
      backdrop={
        <>
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/kashmir_birch_bark_ms.jpg"
            opacity={msOp}
            scaleFrom={1.14}
            scaleTo={1.2}
            panX={[-20, 20]}
            panY={[-15, -15]}
            objectPosition="44% 40%"
            grade="temple-amber"
          />
          <CinematicImage
            src="shared/images/temples/shaiva_temple_sanctum.jpg"
            opacity={sanctumOp}
            scaleFrom={1.03}
            scaleTo={1.1}
            grade="temple-amber"
            windowSec={[5, 37]}
          />
          <VolumetricLightShaft
            opacity={0.14 + 0.14 * midReveal}
            angleDeg={0}
            xPercent={50}
            widthPercent={28}
            color={PALETTE.goldSoft}
          />
        </>
      }
      defs={
        <radialGradient id="s8-mid-bloom" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={PALETTE.ivory} stopOpacity={0.95} />
          <stop offset="35%" stopColor={PALETTE.gold} stopOpacity={0.48} />
          <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
        </radialGradient>
      }
      overlay={
        <>
          <ScripturePlate
            reference="Vijñāna Bhairava Tantra · Dhāraṇā 38 (Verse 61)"
            devanagari="उभयोर्भावयोर्ज्ञात्वा ध्यात्वा तन्मध्यसंस्थितिम् । युगपच्च द्वयं त्यक्त्वा मध्ये तत्त्वं प्रकाशते ॥"
            transliteration="Ubhayor bhāvayor jñātvā dhyātvā tan-madhya-saṁsthitim · Yugapac ca dvayaṁ tyaktvā madhye tattvaṁ prakāśate"
            translation="Becoming aware of two mental objects, abandon both simultaneously and rest in their middle — there Reality shines forth."
            opacity={scriptureOp}
            align="center"
            maxWidth={1180}
          />
          <DocumentaryCaptionBadge
            kicker="Core Instruction"
            headline="Direct Attention to the Transition Between Two Thoughts"
            opacity={badHighlight}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Misconception Clarifiers (17.5–31.0s) */}
      {diagPhase > 0.01 && (
        <g opacity={diagPhase}>
          {[
            { label: 'POSITIVE THOUGHT REPLACEMENT', x: 460, strike: m1Strike },
            { label: 'MANTRA REPETITION', x: 960, strike: m2Strike },
            { label: 'IMAGINED DIVINE FORM', x: 1460, strike: m3Strike },
          ].map((c) => (
            <g key={c.label} transform={`translate(${c.x}, 500)`} opacity={1 - 0.55 * c.strike}>
              <rect
                x={-215}
                y={-58}
                width={430}
                height={116}
                rx={12}
                fill="rgba(6, 8, 17, 0.8)"
                stroke={c.strike > 0.5 ? PALETTE.mist : PALETTE.goldSoft}
                strokeWidth={1.4}
              />
              <text
                y={6}
                textAnchor="middle"
                fill={PALETTE.ivory}
                fontSize={19}
                letterSpacing="0.14em"
              >
                {c.label}
              </text>
              {c.strike > 0.05 && (
                <line
                  x1={-170}
                  y1={0}
                  x2={-170 + 340 * c.strike}
                  y2={0}
                  stroke={PALETTE.saffron}
                  strokeWidth={2.5}
                  opacity={0.85}
                />
              )}
            </g>
          ))}
        </g>
      )}

      {/* Simultaneous Release Diagram (29.6–37.27s) */}
      {midReveal > 0.01 && (
        <g opacity={midReveal}>
          <g transform={`translate(${660 - 60 * midReveal}, ${CANVAS.centerY - 40})`} opacity={0.38}>
            <circle r={66} fill="rgba(15, 22, 42, 0.72)" stroke={PALETTE.silver} strokeWidth={1.4} strokeDasharray="6 6" />
            <text y={6} textAnchor="middle" fill={PALETTE.silver} fontSize={20} letterSpacing="0.15em">
              OBJECT A
            </text>
          </g>
          <g transform={`translate(${1260 + 60 * midReveal}, ${CANVAS.centerY - 40})`} opacity={0.38}>
            <circle r={66} fill="rgba(15, 22, 42, 0.72)" stroke={PALETTE.silver} strokeWidth={1.4} strokeDasharray="6 6" />
            <text y={6} textAnchor="middle" fill={PALETTE.silver} fontSize={20} letterSpacing="0.15em">
              OBJECT B
            </text>
          </g>
          <circle
            cx={CANVAS.centerX}
            cy={CANVAS.centerY - 40}
            r={120 + 24 * breath}
            fill="url(#s8-mid-bloom)"
          />
          <line
            x1={CANVAS.centerX}
            y1={240}
            x2={CANVAS.centerX}
            y2={740}
            stroke={PALETTE.ivory}
            strokeWidth={2.5}
            opacity={0.85}
          />
        </g>
      )}
    </DocumentaryStage>
  );
};

export default Scene8;

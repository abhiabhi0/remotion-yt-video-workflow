import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CinematicImage,
  DocumentaryCaptionBadge,
  ScripturePlate,
} from './CinematicPrimitives';
import { DOC_FONTS } from '../../../../utils/docFonts';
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
 * Scene 13 (350.69s–392.76s): Dhāraṇā 39 — Verse 62 Revealed & Structural Comparison.
 * Opens with genuine Kashmiri manuscript heritage, presents Devanagari Verse 62 clearly,
 * then walks visually through the exact structural contrast between Verse 61 and Verse 62.
 */
const Scene13: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 20, 24);
  const breath = useBreath(7);

  // Beat timings:
  // 0–11.8s: Kashmiri manuscript plate & transition from Verse 61
  // 11.8–23.8s: Verse 62 ScripturePlate over Martand stone shrine
  // 23.8–42.07s: Side-by-side structural comparison (27.8s Verse 61 vs 34.4s Verse 62)
  const msOp = clampInterpolate(t, [0, 1.2, 11.0, 12.6], [0, 0.85, 0.85, 0]);
  const martandOp = clampInterpolate(t, [11.6, 13.0, 23.0, 24.8], [0, 0.8, 0.72, 0.25]);
  const plateOp = cueWindow(t, 11.8, 23.9, 0.7, 0.7);
  const compareOp = clampInterpolate(t, [23.8, 25.0, 42.07], [0, 1, 1]);

  const highlightV61 = clampInterpolate(t, [27.5, 28.5, 34.0, 35.0], [0.45, 1, 1, 0.5]);
  const highlightV62 = clampInterpolate(t, [34.1, 35.2, 42.07], [0.45, 1, 1], Easing.out(Easing.cubic));

  const introBadge = cueWindow(t, 2.5, 11.4, 0.6, 0.6);

  return (
    <DocumentaryStage
      scenePrefix="s13"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.78}
      backdrop={
        <>
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/kashmir_birch_bark_ms.jpg"
            opacity={msOp}
            scaleFrom={1.14}
            scaleTo={1.2}
            panX={[20, -20]}
            panY={[-12, -12]}
            objectPosition="45% 42%"
            grade="temple-amber"
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/martand_temple_kashmir.jpg"
            opacity={martandOp}
            scaleFrom={1.02}
            scaleTo={1.08}
            grade="midnight"
            windowSec={[11.6, 25]}
          />
        </>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="Dhāraṇā 39 · Next Verse"
            headline="A Subtle Variation That Transforms Meditation"
            opacity={introBadge}
            position="bottom-center"
          />
          <ScripturePlate
            reference="Vijñāna Bhairava Tantra · Dhāraṇā 39 (Verse 62)"
            devanagari="एकस्मिन् वस्तुनि न्यस्तं मनः क्षीणं यदा भवेत् । तदा नान्यत्र गन्तव्यं तन्मध्यं चितिभासनम् ॥"
            transliteration="Ekasmin vastuni nyastaṁ manaḥ kṣīṇaṁ yadā bhavet · Tadā nānyatra gantavyaṁ tan-madhyaṁ citi-bhāsanam"
            translation="When the mind resting on one object dissolves, do not move towards another — in that middle stillness shines pure consciousness."
            opacity={plateOp}
            align="center"
            maxWidth={1180}
          />
          {compareOp > 0.02 && (
            <div
              style={{
                position: 'absolute',
                top: 112,
                left: 0,
                right: 0,
                textAlign: 'center',
                opacity: compareOp,
                fontFamily: DOC_FONTS.serif,
                fontSize: 42,
                color: PALETTE.ivory,
              }}
            >
              Same Destination · Two Entry Points
            </div>
          )}
        </>
      }
    >
      {/* Clear Two-Column Philosophical Comparison Diagram (23.8s–42.07s) */}
      {compareOp > 0.01 && (
        <g opacity={compareOp}>
          {/* Left Panel: Verse 61 (Two Objects) */}
          <g transform="translate(500, 520)" opacity={highlightV61}>
            <rect
              x={-350}
              y={-230}
              width={700}
              height={460}
              rx={16}
              fill="rgba(8, 12, 26, 0.86)"
              stroke={PALETTE.gold}
              strokeWidth={highlightV61 > 0.7 ? 2.2 : 1.1}
            />
            <text y={-165} textAnchor="middle" fill={PALETTE.gold} fontSize={20} letterSpacing="0.2em">
              VERSE 61 · DHĀRAṆĀ 38
            </text>
            <text y={-122} textAnchor="middle" fill={PALETTE.ivory} fontSize={30} fontWeight={500}>
              Two Thoughts Present
            </text>

            {/* T1 -> [GAP] <- T2 */}
            <g transform="translate(-180, 15)" opacity={0.45}>
              <circle r={48} fill="none" stroke={PALETTE.silver} strokeWidth={1.6} strokeDasharray="5 5" />
              <text y={6} textAnchor="middle" fill={PALETTE.silver} fontSize={18}>
                T₁
              </text>
            </g>
            <g transform="translate(180, 15)" opacity={0.45}>
              <circle r={48} fill="none" stroke={PALETTE.silver} strokeWidth={1.6} strokeDasharray="5 5" />
              <text y={6} textAnchor="middle" fill={PALETTE.silver} fontSize={18}>
                T₂
              </text>
            </g>
            <circle cx={0} cy={15} r={54 + 8 * breath} fill="rgba(212, 175, 55, 0.16)" stroke={PALETTE.goldSoft} strokeWidth={2} />
            <text y={22} textAnchor="middle" fill={PALETTE.ivory} fontSize={19} letterSpacing="0.16em">
              GAP
            </text>

            <text y={145} textAnchor="middle" fill={PALETTE.mist} fontSize={22}>
              Gently release both objects
            </text>
            <text y={178} textAnchor="middle" fill={PALETTE.goldSoft} fontSize={22}>
              Rest in the space between them
            </text>
          </g>

          {/* Right Panel: Verse 62 (One Object Dissolving) */}
          <g transform="translate(1420, 520)" opacity={highlightV62}>
            <rect
              x={-350}
              y={-230}
              width={700}
              height={460}
              rx={16}
              fill="rgba(8, 12, 26, 0.86)"
              stroke={PALETTE.saffron}
              strokeWidth={highlightV62 > 0.7 ? 2.2 : 1.1}
            />
            <text y={-165} textAnchor="middle" fill={PALETTE.saffron} fontSize={20} letterSpacing="0.2em">
              VERSE 62 · DHĀRAṆĀ 39
            </text>
            <text y={-122} textAnchor="middle" fill={PALETTE.ivory} fontSize={30} fontWeight={500}>
              One Existing Thought
            </text>

            {/* Single Thought fades without jumping to T_next */}
            <g transform="translate(-140, 15)" opacity={0.42}>
              <circle r={48} fill="none" stroke={PALETTE.ivory} strokeWidth={1.6} strokeDasharray="5 5" />
              <text y={6} textAnchor="middle" fill={PALETTE.ivory} fontSize={18}>
                T₁
              </text>
            </g>
            {/* Broken habit arrow */}
            <line x1={-60} y1={15} x2={55} y2={15} stroke={PALETTE.saffron} strokeWidth={1.8} strokeDasharray="4 6" opacity={0.5} />
            <circle cx={145} cy={15} r={66 + 8 * breath} fill="rgba(255, 153, 51, 0.14)" stroke={PALETTE.ivory} strokeWidth={2} />
            <text x={145} y={21} textAnchor="middle" fill={PALETTE.ivory} fontSize={15} letterSpacing="0.14em">
              STILLNESS
            </text>

            <text y={145} textAnchor="middle" fill={PALETTE.mist} fontSize={22}>
              Allow it to disappear naturally
            </text>
            <text y={178} textAnchor="middle" fill={PALETTE.goldSoft} fontSize={22}>
              Do not seek the next appearance
            </text>
          </g>

          {/* Converging shared foundation line */}
          <line x1={500} y1={750} x2={960} y2={845} stroke={PALETTE.gold} strokeWidth={1.5} opacity={0.6} />
          <line x1={1420} y1={750} x2={960} y2={845} stroke={PALETTE.saffron} strokeWidth={1.5} opacity={0.6} />
          <text
            x={CANVAS.centerX}
            y={892}
            textAnchor="middle"
            fill={PALETTE.ivory}
            fontSize={25}
            letterSpacing="0.18em"
          >
            PURE CONSCIOUSNESS SHINES FORTH
          </text>
        </g>
      )}
    </DocumentaryStage>
  );
};

export default Scene13;

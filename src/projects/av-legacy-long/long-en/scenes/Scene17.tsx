import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CinematicImage,
  DocumentaryCaptionBadge,
  ScripturePlate,
  VolumetricLightShaft,
} from './CinematicPrimitives';
import { DOC_FONTS } from '../../../../utils/docFonts';
import {
  DocumentaryStage,
  PALETTE,
  clampInterpolate,
  cueWindow,
  useSceneFade,
} from './Shared';

/**
 * Scene 17 (537.57s–578.28s): Śāktopāya & Kashmiri Shaiva Lineage.
 * Honors Śāktopāya, Abhinavagupta's Tantrāloka, and Jayaratha strictly via
 * authentic architectural heritage, genuine Kashmiri birch-bark manuscript, and
 * historically grounded typography — without fabricated portraits.
 */
const Scene17: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 20, 24);

  // Beat 17A (0–21.8s): Śāktopāya inside ancient sanctuary stone light
  const sanctumOp = clampInterpolate(t, [0, 1.4, 21.0, 23.0], [0, 0.88, 0.88, 0]);
  // Beat 17B (21.6–34.2s): Genuine Kashmiri birch-bark MS for Abhinavagupta & Tantrāloka
  const msOp = clampInterpolate(t, [21.5, 23.2, 33.4, 35.0], [0, 0.86, 0.86, 0]);
  // Beat 17C (33.8–40.71s): Martand dusk architecture connecting lineage
  const martandOp = clampInterpolate(t, [33.6, 35.0, 40.71], [0, 0.84, 0.72]);

  const badgeSakto = cueWindow(t, 3.8, 12.6, 0.7, 0.7);
  const plateAbhinava = cueWindow(t, 22.2, 33.4, 0.8, 0.8);
  const badgeLineage = clampInterpolate(t, [34.2, 35.4, 40.3], [0, 1, 0.9]);

  return (
    <DocumentaryStage
      scenePrefix="s17"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.75}
      backdrop={
        <>
          <CinematicImage
            src="shared/images/temples/shaiva_temple_sanctum.jpg"
            opacity={sanctumOp}
            scaleFrom={1.0}
            scaleTo={1.08}
            grade="temple-amber"
            windowSec={[0, 22]}
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/kashmir_birch_bark_ms.jpg"
            opacity={msOp}
            scaleFrom={1.12}
            scaleTo={1.18}
            panX={[-24, 24]}
            panY={[-12, -12]}
            objectPosition="44% 40%"
            grade="temple-amber"
            windowSec={[21.5, 34.5]}
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/martand_temple_kashmir.jpg"
            opacity={martandOp}
            scaleFrom={1.02}
            scaleTo={1.07}
            grade="midnight"
            windowSec={[33.6, 40.71]}
          />
          <VolumetricLightShaft
            opacity={0.2}
            angleDeg={-20}
            xPercent={50}
            widthPercent={34}
            color={PALETTE.goldSoft}
          />
        </>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="शाक्तोपाय · Śāktopāya"
            headline="Refinement of Mental Awareness & Direct Recognition"
            opacity={badgeSakto}
            position="bottom-center"
          />
          <ScripturePlate
            reference="Kashmir Shaivism · Philosophical Tradition"
            devanagari="आचार्य अभिनवगुप्त · तन्त्रालोक"
            transliteration="Ācārya Abhinavagupta · Tantrāloka"
            translation="Contemplation of the middle between presence and absence reveals the unobstructed light of the Self."
            opacity={plateAbhinava}
            align="center"
            maxWidth={1120}
          />
          {badgeLineage > 0.02 && (
            <div
              style={{
                position: 'absolute',
                bottom: 72,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                opacity: badgeLineage,
              }}
            >
              <div
                style={{
                  padding: '18px 40px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(6, 8, 17, 0.82)',
                  border: '1px solid rgba(212, 175, 55, 0.28)',
                  fontFamily: DOC_FONTS.serif,
                  fontSize: 32,
                  color: PALETTE.ivory,
                  letterSpacing: '0.03em',
                }}
              >
                Vijñāna Bhairava Tantra &nbsp;→&nbsp; Abhinavagupta (Tantrāloka) &nbsp;→&nbsp; Jayaratha
              </div>
            </div>
          )}
        </>
      }
    >
      {/* Subtle connecting lineage arc late in scene */}
      {t >= 33.8 && (
        <g opacity={badgeLineage * 0.8}>
          <path
            d="M 460 540 Q 960 320 1460 540"
            fill="none"
            stroke={PALETTE.gold}
            strokeWidth={1.6}
            strokeDasharray="6 8"
          />
          {[
            { x: 460, y: 540, title: 'VIJÑĀNA BHAIRAVA' },
            { x: 960, y: 430, title: 'TANTRĀLOKA' },
            { x: 1460, y: 540, title: 'JAYARATHA' },
          ].map((node) => (
            <g key={node.title} transform={`translate(${node.x}, ${node.y})`}>
              <circle r={12} fill={PALETTE.goldSoft} />
              <circle r={26} fill="none" stroke={PALETTE.gold} strokeWidth={1.2} />
              <text
                y={-38}
                textAnchor="middle"
                fill={PALETTE.ivory}
                fontSize={18}
                letterSpacing="0.16em"
              >
                {node.title}
              </text>
            </g>
          ))}
        </g>
      )}
    </DocumentaryStage>
  );
};

export default Scene17;

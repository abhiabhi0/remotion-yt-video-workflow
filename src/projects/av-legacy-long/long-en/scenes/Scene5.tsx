import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  DocumentaryCaptionBadge,
} from './CinematicPrimitives';
import {
  CANVAS,
  DocumentaryStage,
  PALETTE,
  clampInterpolate,
  cueWindow,
  useSceneFade,
} from './Shared';

/**
 * Scene 5 (71.84s–109.33s): The Restless Human Mind.
 * Relatable contemporary footage (city traffic, work, smartphone, writing, dusk silhouette)
 * contrasting physical stillness with ceaseless internal mental traffic.
 */
const Scene5: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 18, 22);

  // Beat 5A (0–4.4s): Morning waking mind -> city light traffic
  const cityOp = clampInterpolate(t, [0, 0.5, 4.0, 4.35], [0.25, 0.88, 0.88, 0]);
  // Beat 5B (4.3–8.6s): Crisp editorial cuts synced to work / responsibilities / relationships
  const laptopOp = clampInterpolate(t, [4.25, 4.45, 6.65, 6.85], [0, 0.92, 0.92, 0]);
  const phoneOp = clampInterpolate(t, [6.75, 6.95, 8.55, 8.75], [0, 0.92, 0.92, 0]);
  // Beat 5C (8.7–16.3s): Past (notebook) vs Tomorrow (twilight silhouette)
  const writingOp = clampInterpolate(t, [8.65, 8.95, 11.7, 12.1], [0, 0.88, 0.88, 0]);
  const silhouetteOp = clampInterpolate(t, [11.9, 12.3, 28.0, 29.8], [0, 0.85, 0.85, 0]);
  // Beat 5E (28.0–37.5s): Restless conveyor over quiet flame
  const conveyorOp = clampInterpolate(t, [28.0, 29.5, 37.49], [0, 0.76, 0.6]);

  // Animated orbiting thought ripples above still human silhouette (16.3–28.0s)
  const silentRoomOrbit = clampInterpolate(t, [16.2, 17.5, 27.6, 29.5], [0, 1, 1, 0]);
  const pulseOrbit = clampInterpolate(t, [0, 37.49], [0, Math.PI * 10]);

  const badgeMorning = cueWindow(t, 0.6, 4.1, 0.4, 0.4);
  const badgeRoles = cueWindow(t, 4.4, 8.4, 0.3, 0.3);
  const badgeTime = cueWindow(t, 8.7, 15.8, 0.5, 0.5);
  const badgeArgument = cueWindow(t, 22.4, 27.8, 0.5, 0.5);
  const badgeStream = cueWindow(t, 32.5, 37.1, 0.5, 0.5);

  return (
    <DocumentaryStage
      scenePrefix="s5"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.75}
      backdrop={
        <>
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/city_night.mp4"
            opacity={cityOp}
            playbackRate={1.05}
            grade="midnight"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/man_typing_laptop.mp4"
            opacity={laptopOp}
            playbackRate={1.1}
            grade="earth-calm"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/phone_night.mp4"
            opacity={phoneOp}
            playbackRate={1.0}
            grade="earth-calm"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/writing_notebook.mp4"
            opacity={writingOp}
            playbackRate={0.95}
            grade="temple-amber"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/silhouette_dusk.mp4"
            opacity={silhouetteOp}
            playbackRate={0.8}
            grade="midnight"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/candle_flame.mp4"
            opacity={conveyorOp}
            playbackRate={0.75}
            grade="temple-amber"
          />
        </>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="Waking Mind"
            headline="Constantly Moving"
            opacity={badgeMorning}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            headline="Work · Responsibilities · Relationships"
            opacity={badgeRoles}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            headline="Yesterday  ←  Now  →  Tomorrow"
            opacity={badgeTime}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Quiet Body · Restless Mind"
            headline="Arguing With Someone Who Is Not Even There"
            opacity={badgeArgument}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            headline="Carried From One Object to Another"
            opacity={badgeStream}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Swirling restless argument rings above stationary figure (16.3–29s) */}
      {silentRoomOrbit > 0.01 && (
        <g opacity={silentRoomOrbit}>
          {[0, 1, 2, 3, 4].map((idx) => {
            const ang = pulseOrbit * (0.45 + idx * 0.14) + idx * 1.25;
            const rx = 210 + idx * 54;
            const ry = 76 + idx * 24;
            const cx = CANVAS.centerX + Math.cos(ang) * rx;
            const cy = 420 + Math.sin(ang * 1.2) * ry;
            return (
              <g key={idx}>
                <ellipse
                  cx={CANVAS.centerX}
                  cy={420}
                  rx={rx}
                  ry={ry}
                  fill="none"
                  stroke={idx % 2 === 0 ? PALETTE.goldSoft : PALETTE.silver}
                  strokeWidth={1.1}
                  strokeDasharray="6 10"
                  opacity={0.34}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={7}
                  fill={idx % 2 === 0 ? PALETTE.saffron : PALETTE.ivory}
                  opacity={0.85}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Conveyor thought orbs moving continuously left-to-right (28s–37.5s) */}
      {conveyorOp > 0.05 && (
        <g opacity={conveyorOp}>
          <line
            x1={180}
            y1={CANVAS.centerY}
            x2={1740}
            y2={CANVAS.centerY}
            stroke={PALETTE.gold}
            strokeWidth={1.2}
            strokeDasharray="4 10"
            opacity={0.4}
          />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const raw = ((t - 28) * 185 + i * 280) % 1680;
            const x = 140 + raw;
            const active = clampInterpolate(x, [700, 960, 1220], [0.35, 1, 0.35], Easing.inOut(Easing.sin));
            return (
              <g key={i} transform={`translate(${x}, ${CANVAS.centerY})`} opacity={active}>
                <circle r={34} fill="rgba(7, 8, 17, 0.65)" stroke={PALETTE.goldSoft} strokeWidth={1.4} />
                <circle r={8} fill={PALETTE.ivory} />
              </g>
            );
          })}
        </g>
      )}
    </DocumentaryStage>
  );
};

export default Scene5;

import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  CinematicImage,
  DocumentaryCaptionBadge,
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
 * Scene 12 (323.34s–350.69s): Niralamba Bhavana & Unmesha.
 * Demonstrates releasing mental supports (image, sound, sensation, idea) followed by
 * the restrained dawn-opening of Unmesha.
 */
const Scene12: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 20, 24);
  const breath = useBreath(7);

  // Supports retract cleanly synced to lineCues: Image (10.0s), Sound (10.9s), Sensation (11.7s), Idea (12.7s)
  const propsRetract = clampInterpolate(t, [13.5, 19.8], [0, 1], Easing.inOut(Easing.cubic));
  const unmeshaOpen = clampInterpolate(t, [20.2, 26.2], [0, 1], Easing.out(Easing.cubic));

  const propItems = [
    { label: 'IMAGE', angleDeg: -135, appearSec: 9.8 },
    { label: 'SOUND', angleDeg: -45, appearSec: 10.7 },
    { label: 'SENSATION', angleDeg: 45, appearSec: 11.5 },
    { label: 'IDEA', angleDeg: 135, appearSec: 12.4 },
  ];

  const badgeNiralamba = cueWindow(t, 0.5, 7.2, 0.6, 0.6);
  const badgeObjectless = cueWindow(t, 13.8, 20.0, 0.6, 0.6);
  const badgeUnmesha = cueWindow(t, 20.4, 26.9, 0.6, 0.6);

  return (
    <DocumentaryStage
      scenePrefix="s12"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.7 + 0.25 * unmeshaOpen}
      backdrop={
        <>
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/dark_smoke.mp4"
            opacity={0.32 * (1 - 0.5 * unmeshaOpen)}
            playbackRate={0.65}
            grade="silver-moon"
            mixBlendMode="screen"
          />
          <CinematicImage
            src="shared/images/temples/shaiva_temple_sanctum.jpg"
            opacity={0.72 * unmeshaOpen}
            scaleFrom={1.08}
            scaleTo={1.0}
            grade="temple-amber"
            windowSec={[20, 27.35]}
          />
          <VolumetricLightShaft
            opacity={0.08 + 0.32 * unmeshaOpen}
            angleDeg={0}
            xPercent={50}
            widthPercent={22 + 28 * unmeshaOpen}
            color={PALETTE.goldSoft}
          />
        </>
      }
      defs={
        <radialGradient id="s12-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={PALETTE.ivory} stopOpacity={1} />
          <stop offset="32%" stopColor={PALETTE.goldSoft} stopOpacity={0.58} />
          <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
        </radialGradient>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="निरालम्ब भावना · Nirālamba Bhāvanā"
            headline="Contemplation Without Any Object of Support"
            opacity={badgeNiralamba}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            headline="Resting Without Holding Onto Anything"
            opacity={badgeObjectless}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="उन्मेष · Unmeṣa"
            headline="The Sudden Opening Into Recognition of Reality"
            opacity={badgeUnmesha}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Four Radial Prop Anchors retracting away */}
      {propItems.map((item) => {
        const rad = (item.angleDeg * Math.PI) / 180;
        const enterOp = clampInterpolate(t, [item.appearSec - 0.5, item.appearSec + 0.4], [0, 1]);
        const leaveOp = 1 - propsRetract;
        const dist = 230 + 180 * propsRetract;
        const px = CANVAS.centerX + Math.cos(rad) * dist;
        const py = CANVAS.centerY + Math.sin(rad) * dist;
        const visibleOp = Math.max(0.15 * (1 - propsRetract), enterOp * leaveOp);

        if (visibleOp <= 0.02) {
          return null;
        }
        return (
          <g key={item.label} opacity={visibleOp}>
            <line
              x1={CANVAS.centerX + Math.cos(rad) * 68}
              y1={CANVAS.centerY + Math.sin(rad) * 68}
              x2={px}
              y2={py}
              stroke={PALETTE.silver}
              strokeWidth={1.2}
              strokeDasharray="4 6"
              opacity={0.55}
            />
            <g transform={`translate(${px}, ${py})`}>
              <rect
                x={-84}
                y={-26}
                width={168}
                height={52}
                rx={8}
                fill="rgba(7, 8, 17, 0.82)"
                stroke={PALETTE.silver}
                strokeWidth={1.3}
              />
              <text
                y={6}
                textAnchor="middle"
                fill={PALETTE.silver}
                fontSize={18}
                letterSpacing="0.18em"
              >
                {item.label}
              </text>
            </g>
          </g>
        );
      })}

      {/* Unmesha 12-petal iris unfolding around center consciousness point */}
      <g transform={`translate(${CANVAS.centerX}, ${CANVAS.centerY})`}>
        {unmeshaOpen > 0.02 &&
          Array.from({ length: 12 }).map((_, i) => {
            const ang = (i * 30 * Math.PI) / 180;
            const radius = 50 + 210 * unmeshaOpen;
            const petalLen = 50 + 95 * unmeshaOpen;
            return (
              <ellipse
                key={i}
                cx={Math.cos(ang) * (radius * 0.5)}
                cy={Math.sin(ang) * (radius * 0.5)}
                rx={petalLen}
                ry={22 * unmeshaOpen}
                transform={`rotate(${i * 30})`}
                fill="none"
                stroke={PALETTE.goldSoft}
                strokeWidth={1.3}
                opacity={0.58 * unmeshaOpen}
              />
            );
          })}
        <circle r={85 + 75 * unmeshaOpen + 14 * breath} fill="url(#s12-core)" />
        <circle r={42 + 40 * unmeshaOpen} fill="none" stroke={PALETTE.ivory} strokeWidth={1.6} opacity={0.85} />
        <circle r={12 + 8 * unmeshaOpen} fill={PALETTE.ivory} />
      </g>
    </DocumentaryStage>
  );
};

export default Scene12;

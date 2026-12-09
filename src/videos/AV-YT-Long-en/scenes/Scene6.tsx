import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CANVAS,
  MeditatorLinework,
  NocturneCanvas,
  PALETTE,
  ROOM_CUBE_SEGMENTS,
  clampInterpolate,
  seededRandom,
  useBreath,
  useSceneFade,
} from './Shared';

interface WallParticle {
  id: number;
  x: number;
  y: number;
  r: number;
  driftX: number;
  riseSpeed: number;
  releaseAt: number;
  phase: number;
  isMist: boolean;
}

interface MistCloud {
  id: number;
  x: number;
  y: number;
  rx: number;
  ry: number;
  riseSpeed: number;
  driftX: number;
  releaseAt: number;
}

// Deterministically sample particles directly along the room wireframe edges
const WALL_PARTICLES: WallParticle[] = (() => {
  const list: WallParticle[] = [];
  let idx = 0;
  for (const seg of ROOM_CUBE_SEGMENTS) {
    const samples = seg.group === 'back' ? 14 : 9;
    for (let i = 0; i < samples; i++) {
      const s = 606 + idx * 13.7;
      const frac = (i + seededRandom(s + 1) * 0.7) / samples;
      list.push({
        id: idx,
        x: seg.x1 + (seg.x2 - seg.x1) * frac,
        y: seg.y1 + (seg.y2 - seg.y1) * frac,
        r: 1.4 + seededRandom(s + 2) * 2.8,
        driftX: (seededRandom(s + 3) - 0.5) * 65,
        riseSpeed: 60 + seededRandom(s + 4) * 140,
        releaseAt: 0.12 + seededRandom(s + 5) * 0.48,
        phase: seededRandom(s + 6) * Math.PI * 2,
        isMist: seededRandom(s + 7) > 0.38,
      });
      idx++;
    }
  }
  return list;
})();

const MIST_CLOUDS: MistCloud[] = (() => {
  const clouds: MistCloud[] = [];
  const anchors: [number, number][] = [
    [520, 480],
    [520, 310],
    [1400, 480],
    [1400, 310],
    [960, 230],
    [720, 230],
    [1200, 230],
    [290, 140],
    [1630, 140],
    [290, 880],
    [1630, 880],
    [960, 740],
  ];
  anchors.forEach(([x, y], i) => {
    const s = 660 + i * 19.1;
    clouds.push({
      id: i,
      x,
      y,
      rx: 120 + seededRandom(s + 1) * 140,
      ry: 42 + seededRandom(s + 2) * 55,
      riseSpeed: 95 + seededRandom(s + 3) * 90,
      driftX: (seededRandom(s + 4) - 0.5) * 70,
      releaseAt: 0.14 + seededRandom(s + 5) * 0.34,
    });
  });
  return clouds;
})();

/**
 * Scene 6: Dissolving Walls (107.5s–127.5s, 600 frames)
 * The golden room lines break into dashed segments, soften into translucent
 * slate-mist (#94A3B8) clouds and rising particles until all room boundaries
 * completely vanish into open indigo sky.
 */
const Scene6: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 45, 45);
  const breath = useBreath(8);

  // Master dissolve progression across the 20-second scene
  const dissolve = clampInterpolate(
    frame,
    [24, Math.round(durationInFrames * 0.84)],
    [0, 1],
    Easing.inOut(Easing.sin)
  );

  // Solid hairlines -> dashed -> blurred -> vanished
  const goldLineOpacity = clampInterpolate(
    dissolve,
    [0, 0.25, 0.65, 0.85],
    [0.58, 0.44, 0.14, 0],
    Easing.inOut(Easing.sin)
  );
  const mistLineOpacity = clampInterpolate(
    dissolve,
    [0.12, 0.42, 0.82, 0.96],
    [0, 0.28, 0.12, 0],
    Easing.inOut(Easing.sin)
  );

  // Dash gap widens as the lines break apart
  const dashLength = clampInterpolate(dissolve, [0, 0.7], [48, 8]);
  const dashGap = clampInterpolate(dissolve, [0, 0.7], [0, 28]);
  const dashArray = dissolve < 0.04 ? undefined : `${dashLength.toFixed(1)} ${dashGap.toFixed(1)}`;
  const dashOffset = t * 14;

  // Keep floor line slightly longer so Scene 7 can dissolve the floor cleanly
  const horizonCarryOpacity = clampInterpolate(
    dissolve,
    [0, 0.85, 1],
    [0.52, 0.34, 0.28]
  );

  return (
    <NocturneCanvas
      scenePrefix="s6"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="54%"
      bgGlowRadius="62%"
      defs={
        <>
          <radialGradient id="s6-saffron-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0.34} />
            <stop offset="55%" stopColor={PALETTE.gold} stopOpacity={0.12} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <filter id="s6-mist-cloud" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="34" />
          </filter>

          <filter id="s6-line-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" />
          </filter>

          <filter id="s6-fig-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </>
      }
    >
      {/* Translucent slate-mist clouds rising from dissolving boundaries */}
      <g filter="url(#s6-mist-cloud)">
        {MIST_CLOUDS.map((cloud) => {
          const localP = clampInterpolate(
            dissolve,
            [cloud.releaseAt, Math.min(1, cloud.releaseAt + 0.65)],
            [0, 1],
            Easing.inOut(Easing.sin)
          );
          const cy = cloud.y - localP * cloud.riseSpeed;
          const cx = cloud.x + Math.sin(t * 0.35 + cloud.id) * 18 + localP * cloud.driftX;
          const opacity = clampInterpolate(localP, [0, 0.32, 0.72, 1], [0, 0.22, 0.14, 0]);

          return (
            <ellipse
              key={cloud.id}
              cx={cx}
              cy={cy}
              rx={cloud.rx * (1 + localP * 0.45)}
              ry={cloud.ry * (1 + localP * 0.35)}
              fill={PALETTE.mist}
              opacity={opacity}
            />
          );
        })}
      </g>

      {/* Dissolving room boundaries: gold hairlines breaking into dashed mist */}
      <g>
        {ROOM_CUBE_SEGMENTS.map((seg) => {
          const isBackBottom = seg.id === 'back-bottom';
          const groupMult =
            seg.group === 'back' ? 1 : seg.group === 'corner' ? 0.8 : 0.48;

          return (
            <g key={seg.id}>
              {/* Crisp-to-dashed antique gold line */}
              <line
                x1={seg.x1}
                y1={seg.y1}
                x2={seg.x2}
                y2={seg.y2}
                stroke={PALETTE.gold}
                strokeWidth={seg.weight}
                strokeOpacity={
                  isBackBottom ? horizonCarryOpacity : goldLineOpacity * groupMult
                }
                strokeDasharray={isBackBottom ? undefined : dashArray}
                strokeDashoffset={isBackBottom ? 0 : dashOffset}
              />
              {/* Soft blurred slate-mist echo as wall loses density */}
              {!isBackBottom && (
                <line
                  x1={seg.x1}
                  y1={seg.y1}
                  x2={seg.x2}
                  y2={seg.y2 - dissolve * 28}
                  stroke={PALETTE.mist}
                  strokeWidth={seg.weight * 3.5}
                  strokeOpacity={mistLineOpacity * groupMult}
                  strokeDasharray={dashArray}
                  strokeDashoffset={-dashOffset * 0.6}
                  filter="url(#s6-line-soft)"
                />
              )}
            </g>
          );
        })}
      </g>

      {/* Fine gold & mist particles detaching from walls and drifting upward */}
      <g>
        {WALL_PARTICLES.map((p) => {
          const localP = clampInterpolate(
            dissolve,
            [p.releaseAt, Math.min(1, p.releaseAt + 0.55)],
            [0, 1],
            Easing.out(Easing.cubic)
          );
          const px =
            p.x + p.driftX * localP + Math.sin(t * 0.6 + p.phase) * 10 * localP;
          const py = p.y - p.riseSpeed * localP;
          const opacity = clampInterpolate(localP, [0, 0.22, 0.72, 1], [0, 0.52, 0.28, 0]);

          return (
            <circle
              key={p.id}
              cx={px}
              cy={py}
              r={p.r * (1 - localP * 0.3)}
              fill={p.isMist ? PALETTE.mist : PALETTE.gold}
              opacity={opacity}
            />
          );
        })}
      </g>

      {/* Centered seated silhouette remaining serene as walls vanish */}
      <g>
        <circle
          cx={CANVAS.cx}
          cy={575}
          r={235 + 16 * breath}
          fill="url(#s6-saffron-halo)"
          opacity={0.85 + 0.15 * breath}
        />
        <MeditatorLinework
          stroke={PALETTE.gold}
          strokeWidth={2.1}
          opacity={0.74}
          fill={PALETTE.saffron}
          fillOpacity={0.07 + 0.03 * breath}
          filter="url(#s6-fig-glow)"
        />
      </g>
    </NocturneCanvas>
  );
};

export default Scene6;

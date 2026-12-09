import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CANVAS,
  MEDITATOR_PATHS,
  NocturneCanvas,
  PALETTE,
  clampInterpolate,
  seededRandom,
  useBreath,
  useSceneFade,
} from './Shared';

interface SilhouetteParticle {
  id: number;
  baseX: number;
  baseY: number;
  outDirX: number;
  outDirY: number;
  driftDist: number;
  r: number;
  opacity: number;
  phase: number;
  releaseAt: number;
  color: string;
}

// Deterministically sample 185 fine gold & mist particles inside the seated
// meditating silhouette (head, torso, arms, crossed lotus base) with no hard outline.
const SILHOUETTE_PARTICLES: SilhouetteParticle[] = (() => {
  const list: SilhouetteParticle[] = [];
  const centerX = CANVAS.cx;
  const centerY = 575;

  const pushPoint = (idx: number, x: number, y: number, edgeWeight: number) => {
    const s = 909 + idx * 15.73;
    const dx = x - centerX;
    const dy = y - centerY;
    const mag = Math.max(1, Math.hypot(dx, dy));
    const angleJitter = (seededRandom(s + 1) - 0.5) * 0.7;
    const cosA = Math.cos(angleJitter);
    const sinA = Math.sin(angleJitter);
    const nx = (dx / mag) * cosA - (dy / mag) * sinA;
    const ny = (dx / mag) * sinA + (dy / mag) * cosA;

    const tone = seededRandom(s + 2);
    const color =
      tone < 0.48
        ? PALETTE.gold
        : tone < 0.86
          ? PALETTE.mist
          : PALETTE.saffron;

    list.push({
      id: idx,
      baseX: x,
      baseY: y,
      outDirX: nx,
      outDirY: ny,
      driftDist: 160 + seededRandom(s + 3) * 380 + edgeWeight * 120,
      r: 1.2 + seededRandom(s + 4) * 2.6,
      opacity: 0.24 + seededRandom(s + 5) * 0.46,
      phase: seededRandom(s + 6) * Math.PI * 2,
      // Outer boundary particles begin diffusing first, inner core follows
      releaseAt: Math.max(0.02, 0.36 - edgeWeight * 0.26 + seededRandom(s + 7) * 0.24),
      color,
    });
  };

  let idx = 0;
  // 1. Head region (32 particles)
  for (let i = 0; i < 32; i++) {
    const s = 920 + i * 11.3;
    const angle = seededRandom(s + 1) * Math.PI * 2;
    const rad = Math.sqrt(seededRandom(s + 2));
    const x = 960 + Math.cos(angle) * 32 * rad;
    const y = 431 + Math.sin(angle) * 35 * rad;
    pushPoint(idx++, x, y, rad);
  }

  // 2. Torso & shoulders (78 particles)
  for (let i = 0; i < 78; i++) {
    const s = 950 + i * 13.1;
    const v = seededRandom(s + 1); // 0 = neck/shoulder top, 1 = waist/lap
    const y = 478 + v * 170;
    const halfW = 42 + Math.sin(v * Math.PI * 0.85) * 58 + v * 36;
    const u = (seededRandom(s + 2) - 0.5) * 2;
    const x = 960 + u * halfW;
    pushPoint(idx++, x, y, Math.abs(u));
  }

  // 3. Crossed lotus legs base (75 particles)
  for (let i = 0; i < 75; i++) {
    const s = 990 + i * 17.9;
    const angle = seededRandom(s + 1) * Math.PI * 2;
    const rad = Math.sqrt(seededRandom(s + 2));
    const x = 960 + Math.cos(angle) * 176 * rad;
    const y = 696 + Math.sin(angle) * 48 * rad;
    pushPoint(idx++, x, y, rad);
  }

  return list;
})();

/**
 * Scene 9: Inner Śūnya (175.0s–207.5s, 975 frames)
 * Permeable silhouette built from fine gold (#D4AF37) and mist (#94A3B8)
 * particles whose edges gradually diffuse outward (blur + particle drift)
 * until inner glow and outer space merge into one unified tranquil gradient.
 */
const Scene9: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 45, 45);
  const breath = useBreath(9);

  // Master diffusion curve across the 32.5-second scene
  const diffuse = clampInterpolate(
    frame,
    [45, Math.round(durationInFrames * 0.88)],
    [0, 1],
    Easing.inOut(Easing.sin)
  );

  // Inner silhouette glow softens and expands into the unified background
  const silhouetteBlur = clampInterpolate(diffuse, [0, 1], [10, 48]);
  const silhouetteFillOpacity = clampInterpolate(
    diffuse,
    [0, 0.55, 0.92],
    [0.24, 0.14, 0],
    Easing.inOut(Easing.sin)
  );

  // Unified gradient expands seamlessly to fill the entire widescreen canvas
  const unifiedRadius = clampInterpolate(diffuse, [0, 1], [240, 1180]) + 18 * breath;
  const unifiedOpacity =
    clampInterpolate(diffuse, [0, 0.5, 1], [0.42, 0.36, 0.24]) *
    (0.92 + 0.08 * breath);

  return (
    <NocturneCanvas
      scenePrefix="s9"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="52%"
      bgGlowRadius="70%"
      defs={
        <>
          <radialGradient id="s9-unified-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0.34} />
            <stop offset="32%" stopColor={PALETTE.gold} stopOpacity={0.18} />
            <stop offset="68%" stopColor={PALETTE.mist} stopOpacity={0.07} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <filter id="s9-body-diffuse" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation={silhouetteBlur.toFixed(2)} />
          </filter>

          <filter id="s9-particle-soft" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
        </>
      }
    >
      {/* Unified tranquil inner/outer gradient merging seamlessly with #080912 */}
      <circle
        cx={CANVAS.cx}
        cy={565}
        r={unifiedRadius}
        fill="url(#s9-unified-grad)"
        opacity={unifiedOpacity}
      />

      {/* Soft permeable silhouette core with no hard outline */}
      {silhouetteFillOpacity > 0.002 && (
        <path
          d={MEDITATOR_PATHS.closedBody}
          fill={PALETTE.gold}
          fillOpacity={silhouetteFillOpacity}
          filter="url(#s9-body-diffuse)"
        />
      )}

      {/* Fine gold & mist particles forming the permeable silhouette and diffusing outward */}
      <g>
        {SILHOUETTE_PARTICLES.map((p) => {
          const localP = clampInterpolate(
            diffuse,
            [p.releaseAt, Math.min(1, p.releaseAt + 0.62)],
            [0, 1],
            Easing.inOut(Easing.sin)
          );
          const breathExpand = 1 + 0.025 * breath;
          const drift = p.driftDist * localP;
          const swayX = Math.sin(t * 0.35 + p.phase) * (4 + 22 * localP);
          const swayY = Math.cos(t * 0.28 + p.phase) * (3 + 16 * localP);

          const x =
            CANVAS.cx + (p.baseX - CANVAS.cx) * breathExpand + p.outDirX * drift + swayX;
          const y =
            575 + (p.baseY - 575) * breathExpand + p.outDirY * drift + swayY;

          const pOpacity =
            p.opacity *
            clampInterpolate(localP, [0, 0.35, 1], [1, 0.65, 0.06], Easing.inOut(Easing.sin));

          return (
            <circle
              key={p.id}
              cx={x}
              cy={y}
              r={p.r * (1 + localP * 0.45)}
              fill={p.color}
              opacity={pOpacity}
              filter={localP > 0.45 && p.id % 2 === 0 ? 'url(#s9-particle-soft)' : undefined}
            />
          );
        })}
      </g>
    </NocturneCanvas>
  );
};

export default Scene9;

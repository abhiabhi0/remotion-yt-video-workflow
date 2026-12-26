import React from 'react';
import { NV_PALETTE } from './NeoVedantaDefs';

/** Delicate warm sepia fountain-pen contour ink (softened opacity replaces stiff cartoon outlines). */
const INK = '#3D271E';

/**
 * Natural articulated bare foot with ankle curve, arch, heel weight, and five-toe taper.
 */
const BareFoot: React.FC<{
  idPrefix: string;
  x: number;
  y: number;
  dir?: 'right' | 'left' | 'front';
  scale?: number;
}> = ({ idPrefix, x, y, dir = 'right', scale = 1 }) => {
  const sx = dir === 'left' ? -scale : scale;
  if (dir === 'front') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <path
          d="M -15 -7 C -17 6, -15 16, -12 20 C -4 24, 6 24, 14 20 C 17 15, 16 4, 13 -7 Z"
          fill={`url(#${idPrefix}-skin-lit)`}
          stroke={INK}
          strokeWidth={1.35}
          strokeOpacity={0.68}
        />
        <path d="M -8 -2 C -4 8, 4 10, 9 2 L 6 18 C -2 19, -8 14, -8 -2 Z" fill="#633C2B" opacity={0.22} />
        {[-8, -3, 2.5, 8].map((tx) => (
          <line key={tx} x1={tx} y1={14} x2={tx} y2={20} stroke={INK} strokeWidth={0.95} strokeOpacity={0.5} />
        ))}
      </g>
    );
  }
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
      <path
        d="M -13 -12 C -17 0, -16 11, -13 15 C -2 21, 20 21, 34 19 C 43 18, 46 13, 44 9 C 40 5, 28 3, 14 -4 C 7 -7, 4 -10, 2 -13 Z"
        fill={`url(#${idPrefix}-skin-lit)`}
        stroke={INK}
        strokeWidth={1.35}
        strokeOpacity={0.68}
        strokeLinejoin="round"
      />
      {/* Ankle malleolus highlight & heel shadow */}
      <circle cx="-3" cy="2" r="4.5" fill="#D5A07D" opacity={0.35} />
      <path d="M -14 11 Q 6 19 36 16 Q 10 21 -12 16 Z" fill="#5D3828" opacity={0.28} />
      <path d="M 30 11 Q 37 12 42 15 M 26 14 Q 33 15 38 18" fill="none" stroke={INK} strokeWidth={0.95} strokeOpacity={0.5} />
    </g>
  );
};

/**
 * Refined anatomical hand with wrist taper, thenar palm plane, thumb, and cascading tapered fingers.
 */
export const HandPose: React.FC<{
  idPrefix: string;
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
  mirror?: boolean;
  pose?: 'relaxed' | 'reach' | 'knee';
}> = ({ idPrefix, x, y, rotation = 0, scale = 1, mirror = false, pose = 'relaxed' }) => {
  const sx = mirror ? -scale : scale;
  if (pose === 'knee') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale}) rotate(${rotation})`}>
        <path
          d="M -13 -9 C -18 2, -16 13, -7 18 C 3 23, 16 20, 20 10 C 22 2, 16 -5, 10 -10 Z"
          fill={`url(#${idPrefix}-skin-lit)`}
          stroke={INK}
          strokeWidth={1.3}
          strokeOpacity={0.65}
          strokeLinejoin="round"
        />
        <path d="M -8 4 C -3 11, 7 13, 15 8 C 12 16, 1 19, -7 14 Z" fill="#5E3929" opacity={0.22} />
        <path d="M -5 9 Q -1 17 2 19 M 4 10 Q 8 17 10 18 M 11 8 Q 14 13 15 15" fill="none" stroke={INK} strokeWidth={1} strokeOpacity={0.52} />
      </g>
    );
  }
  if (pose === 'reach') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale}) rotate(${rotation})`}>
        {/* Palm & subtle reaching finger silhouette */}
        <path
          d="M -14 -7 C 0 -13, 13 -11, 21 -6 L 45 -11 C 49 -10, 49 -5, 44 -4 L 22 1 L 49 1 C 53 3, 52 7, 47 8 L 22 8 L 43 12 C 46 15, 44 18, 39 18 L 16 14 L 29 21 C 30 24, 27 26, 22 24 L 0 17 C -10 15, -15 8, -14 -7 Z"
          fill={`url(#${idPrefix}-skin-lit)`}
          stroke={INK}
          strokeWidth={1.25}
          strokeOpacity={0.65}
          strokeLinejoin="round"
        />
        {/* Inner palm crease & subtle finger separation */}
        <path d="M -2 -3 Q 10 -1 18 4 M 2 5 Q 11 8 19 10" fill="none" stroke="#6E4432" strokeWidth={0.95} opacity={0.4} />
        <path d="M -3 -8 C 7 -20, 18 -24, 23 -22 C 26 -20, 22 -15, 16 -13 C 9 -10, 4 -6, -1 -3 Z" fill={`url(#${idPrefix}-skin-lit)`} stroke={INK} strokeWidth={1.2} strokeOpacity={0.65} />
        {/* Warm knuckle light */}
        <ellipse cx="14" cy="-3" rx="6" ry="3" fill="#D5A07D" opacity={0.32} />
      </g>
    );
  }
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale}) rotate(${rotation})`}>
      <path
        d="M -9 -10 C -13 6, -11 20, -6 27 C -2 32, 3 30, 5 22 L 7 15 C 9 22, 13 21, 14 14 C 15 4, 12 -5, 9 -10 Z"
        fill={`url(#${idPrefix}-skin-lit)`}
        stroke={INK}
        strokeWidth={1.25}
        strokeOpacity={0.65}
        strokeLinejoin="round"
      />
      <path d="M -4 10 L -3 25 M 2 11 L 3 23" fill="none" stroke={INK} strokeWidth={0.95} strokeOpacity={0.48} />
    </g>
  );
};

/**
 * Editorial 3/4 Indian adult male head (mid-30s) with soft gouache shading planes,
 * organic natural eyes, brow-ridge volume, short beard stubble, and layered wavy dark hair.
 */
export const IndianHead3Q: React.FC<{
  idPrefix?: string;
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  eyeOpen?: number;
  gazeX?: number;
  mirror?: boolean;
}> = ({
  idPrefix = 'nv',
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
  eyeOpen = 1,
  gazeX = 1.2,
  mirror = false,
}) => {
  const open = Math.max(0, Math.min(1, eyeOpen));
  const lidGap = open * 5.6;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${mirror ? -scale : scale}, ${scale}) rotate(${rotation})`}
      filter={`url(#${idPrefix}-ink-wobble)`}
    >
      {/* Ear with subtle concha shadow */}
      <path
        d="M -43 -1 C -56 -3, -57 16, -52 28 C -48 37, -38 38, -36 28 L -38 8 Z"
        fill={`url(#${idPrefix}-skin-shade)`}
        stroke={INK}
        strokeWidth={1.35}
        strokeOpacity={0.65}
      />
      <path d="M -48 7 Q -43 14 -46 25" fill="none" stroke="#4D2D1E" strokeWidth={1.25} opacity={0.6} />

      {/* Cranium, cheekbone, and South Asian jawline */}
      <path
        d="M -42 -22 C -45 -68, 35 -72, 46 -22 C 50 4, 48 25, 40 43 C 32 61, 14 71, -3 69 C -24 67, -39 48, -42 18 Z"
        fill={`url(#${idPrefix}-skin-lit)`}
        stroke={INK}
        strokeWidth={1.45}
        strokeOpacity={0.68}
        strokeLinejoin="round"
      />

      {/* Painterly cheek glow & orbital / jaw shadow planes (stroke-free gouache layering) */}
      <ellipse cx="14" cy="-36" rx="22" ry="15" fill={`url(#${idPrefix}-skin-warmth)`} />
      <ellipse cx="6" cy="14" rx="18" ry="12" fill={`url(#${idPrefix}-skin-warmth)`} />
      <path d="M -41 8 C -28 38, -8 64, 14 68 C -16 69, -37 50, -41 18 Z" fill="#593626" opacity={0.28} />
      <path d="M -22 -24 Q 6 -16 38 -20 Q 12 -10 -18 -12 Z" fill="#633C2B" opacity={0.2} />
      <path d="M -32 -4 Q -10 14 -16 42 Q -34 26 -39 6 Z" fill="#684130" opacity={0.14} />

      {/* Neatly trimmed Indian beard & mustache stubble wash */}
      <path
        d="M -40 16 C -34 46, -13 67, 5 68 C 25 68, 39 52, 42 35 C 35 45, 22 49, 6 47 C -16 45, -31 32, -40 16 Z"
        fill="#241D1B"
        opacity={0.33}
      />
      <path
        d="M 2 34 Q 16 29 29 34 Q 36 35 40 32 Q 35 39 27 38 Q 16 35 2 37 Z"
        fill="#241D1B"
        opacity={0.42}
      />

      {/* Full sculpted wavy hair cleanly seated along temple & forehead */}
      <path
        d="M -43 3 C -49 -18, -53 -44, -35 -67 C -15 -90, 26 -90, 47 -64 C 55 -52, 54 -35, 47 -23 C 42 -36, 26 -45, 5 -44 C -14 -43, -27 -33, -33 -16 C -37 -6, -39 1, -43 3 Z"
        fill={`url(#${idPrefix}-hair)`}
        stroke={INK}
        strokeWidth={1.45}
        strokeOpacity={0.72}
        strokeLinejoin="round"
      />
      {/* Warm highlights & soft lock separation inside hair mass */}
      <path d="M -28 -61 Q -2 -77 27 -60" fill="none" stroke="#6E5B52" strokeWidth={2.2} opacity={0.48} strokeLinecap="round" />
      <path d="M -38 -39 Q -12 -57 18 -47" fill="none" stroke="#625048" strokeWidth={1.6} opacity={0.42} strokeLinecap="round" />
      <path d="M -24 -48 Q -6 -62 12 -56" fill="none" stroke="#181415" strokeWidth={1.8} opacity={0.55} strokeLinecap="round" />

      {/* Natural contoured eyebrows */}
      <path d="M -18 -21 Q -4 -26 10 -20 Q -3 -22 -18 -21 Z" fill="#1C1514" stroke="#1C1514" strokeWidth={2.1} strokeLinecap="round" />
      <path d="M 24 -20 Q 35 -25 45 -19 Q 35 -21 24 -20 Z" fill="#1C1514" stroke="#1C1514" strokeWidth={1.9} strokeLinecap="round" />

      {/* Contemplative eyes with subtle upper lid crease (soft editorial rendering, zero comic outline) */}
      {open > 0.08 ? (
        <>
          <g transform="translate(-4, -9)">
            <path d={`M -12 0 Q 0 ${-lidGap} 12 0 Q 0 ${lidGap * 0.65} -12 0 Z`} fill="#EFE3CE" />
            <circle cx={gazeX} cy={0} r={4.3} fill="#2C1810" />
            <circle cx={gazeX} cy={0} r={2} fill="#120B08" />
            <circle cx={gazeX - 1.3} cy={-1.5} r={1} fill="#FAF3E4" opacity={0.82} />
            <path d={`M -13 0 Q 0 ${-lidGap - 0.8} 12 0`} fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
            <path d={`M -10 -4 Q 0 ${-lidGap - 3.6} 9 -3`} fill="none" stroke="#5A3929" strokeWidth={0.95} opacity={0.55} />
          </g>
          <g transform="translate(33, -9)">
            <path d={`M -9 0 Q 0 ${-lidGap * 0.9} 9 0 Q 0 ${lidGap * 0.65} -9 0 Z`} fill="#EFE3CE" />
            <circle cx={gazeX} cy={0} r={3.9} fill="#2C1810" />
            <circle cx={gazeX} cy={0} r={1.8} fill="#120B08" />
            <circle cx={gazeX - 1.1} cy={-1.4} r={0.95} fill="#FAF3E4" opacity={0.82} />
            <path d={`M -10 0 Q 0 ${-lidGap * 0.9 - 0.6} 9 0`} fill="none" stroke={INK} strokeWidth={1.65} strokeLinecap="round" />
          </g>
        </>
      ) : (
        <>
          <path d="M -16 -9 Q -4 -3 9 -9" fill="none" stroke={INK} strokeWidth={1.9} strokeLinecap="round" />
          <path d="M -12 -14 Q -4 -10 5 -14" fill="none" stroke="#684130" strokeWidth={0.95} opacity={0.45} />
          <path d="M 23 -9 Q 33 -4 43 -9" fill="none" stroke={INK} strokeWidth={1.75} strokeLinecap="round" />
        </>
      )}

      {/* Nasal bridge highlight & nostril shadow */}
      <path d="M 17 -10 Q 22 8 24 20" fill="none" stroke="#DFAD8D" strokeWidth={2} opacity={0.45} strokeLinecap="round" />
      <path d="M 16 -12 Q 21 10 25 21 Q 21 26 14 24" fill="none" stroke={INK} strokeWidth={1.4} strokeOpacity={0.72} strokeLinecap="round" />
      <path d="M 11 22 Q 15 25 19 23" fill="none" stroke="#533223" strokeWidth={1.15} opacity={0.7} />

      {/* Natural lips with subtle shadow plane */}
      <path d="M 6 41 Q 17 38 28 41 Q 17 43 6 41 Z" fill="#5D352A" opacity={0.55} />
      <path d="M 5 41 Q 17 38 28 41" fill="none" stroke="#45271E" strokeWidth={1.45} strokeLinecap="round" />
      <path d="M 9 44 Q 17 47 24 44" fill="none" stroke="#6E4234" strokeWidth={1.15} opacity={0.68} strokeLinecap="round" />
    </g>
  );
};

/**
 * 1. Head & Shoulders 3/4 Portrait with layered khadi cotton folds and throat shadow.
 */
export const ProtagonistPortrait: React.FC<{
  idPrefix?: string;
  x: number;
  y: number;
  scale?: number;
}> = ({ idPrefix = 'nv', x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${idPrefix}-ink-wobble)`}>
    {/* Neck & collarbone shadow plane */}
    <path
      d="M -34 52 L -30 108 Q 2 132 40 106 L 32 52 Z"
      fill={`url(#${idPrefix}-skin-shade)`}
      stroke={INK}
      strokeWidth={1.4}
      strokeOpacity={0.68}
    />
    <path d="M -31 54 C -14 82, 12 86, 33 62 L 32 52 L -34 52 Z" fill="#462A1D" opacity={0.34} />
    <path d="M -22 104 Q -4 118 22 106" fill="none" stroke="#6B4230" strokeWidth={1.4} opacity={0.45} />

    {/* Draped cotton crew-neck tee with painterly cloth shading */}
    <path
      d="M -148 232 C -136 146, -94 112, -38 102 Q 4 134 44 102 C 104 114, 144 150, 156 232 Q 0 242 -148 232 Z"
      fill={`url(#${idPrefix}-cotton-ivory)`}
      stroke={INK}
      strokeWidth={1.55}
      strokeOpacity={0.7}
      strokeLinejoin="round"
    />
    {/* Layered cotton shadow folds (stroke-free shapes) */}
    <path d="M -146 230 C -132 166, -104 136, -68 122 Q -96 184 -92 232 Z" fill={`url(#${idPrefix}-cotton-shadow)`} opacity={0.55} />
    <path d="M 38 140 Q 68 184 56 232 L 152 230 C 144 166, 114 132, 74 118 Q 52 128 38 140 Z" fill={`url(#${idPrefix}-cotton-shadow)`} opacity={0.38} />
    <path d="M -41 102 Q 4 146 47 102" fill="none" stroke={INK} strokeWidth={2} strokeOpacity={0.72} />
    <path d="M -45 109 Q 4 154 51 109" fill="none" stroke="#A68F6B" strokeWidth={1.3} opacity={0.7} />
    <path d="M -76 154 C -58 176, -42 200, -28 228" fill="none" stroke="#B59E78" strokeWidth={1.5} opacity={0.45} />
    <path d="M 66 156 C 52 180, 42 202, 34 228" fill="none" stroke="#B59E78" strokeWidth={1.5} opacity={0.45} />

    <IndianHead3Q idPrefix={idPrefix} x={0} y={0} scale={1.12} eyeOpen={1} />
  </g>
);

/**
 * 2. Seated Cross-Legged on Woven Indian Dhurrie Mat with natural lumbar drape & relaxed hands.
 */
export const ProtagonistSeatedMat: React.FC<{
  idPrefix?: string;
  x: number;
  y: number;
  scale?: number;
  showTumbler?: boolean;
  breath?: number;
  eyeOpen?: number;
  gazeX?: number;
  tumblerCircle?: number;
}> = ({
  idPrefix = 'nv',
  x,
  y,
  scale = 1,
  showTumbler = false,
  breath = 0,
  eyeOpen = 1,
  gazeX = 0,
  tumblerCircle = 0,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${idPrefix}-ink-wobble)`}>
    {/* Woven dhurrie mat with soft perspective & tassels */}
    <polygon points="-215,195 215,195 250,252 -250,252" fill={`url(#${idPrefix}-dhurrie)`} stroke={INK} strokeWidth={1.4} strokeOpacity={0.68} />
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i} stroke={NV_PALETTE.earth} strokeWidth={1.15} opacity={0.58}>
        <line x1={-219 - i * 3} y1={198 + i * 6.5} x2={-237 - i * 3} y2={199 + i * 6.5} />
        <line x1={219 + i * 3} y1={198 + i * 6.5} x2={237 + i * 3} y2={199 + i * 6.5} />
      </g>
    ))}
    <ellipse cx={0} cy={205} rx={165} ry={22} fill={NV_PALETTE.indigo} opacity={0.14} />

    {/* Crossed charcoal-indigo linen legs with thigh highlights */}
    <path
      d="M -64 106 C -140 114, -172 146, -156 176 C -138 204, -22 200, 24 178 C 78 204, 144 202, 156 172 C 166 144, 134 114, 64 106 Z"
      fill={`url(#${idPrefix}-linen-indigo)`}
      stroke={INK}
      strokeWidth={1.45}
      strokeOpacity={0.7}
      strokeLinejoin="round"
    />
    <path d="M -140 144 C -106 124, -52 132, -20 162 Q -78 166 -140 144 Z" fill="#516688" opacity={0.28} />
    <path d="M 140 142 C 106 124, 54 134, 24 162 Q 82 164 140 142 Z" fill="#516688" opacity={0.22} />
    <path d="M -92 148 Q -32 164 18 180 M 96 146 Q 36 164 -16 182" fill="none" stroke="#111728" strokeWidth={1.5} opacity={0.68} />

    <BareFoot idPrefix={idPrefix} x={-38} y={182} dir="front" scale={0.95} />
    <BareFoot idPrefix={idPrefix} x={38} y={182} dir="front" scale={0.95} />

    {/* Upper body subtle breath lift */}
    <g transform={`translate(0, ${-breath * 5})`}>
      {/* Natural bent elbows & forearms resting easily onto knees */}
      <path
        d="M -68 -44 C -94 4, -118 68, -134 138 L -116 142 C -98 84, -74 30, -52 -12 Z"
        fill={`url(#${idPrefix}-skin-lit)`}
        stroke={INK}
        strokeWidth={1.35}
        strokeOpacity={0.68}
      />
      <path d="M -96 42 Q -108 92 -122 138 L -116 140 Q -98 88 -88 46 Z" fill="#633C2B" opacity={0.22} />
      <path
        d="M 68 -44 C 94 4, 118 68, 134 138 L 116 142 C 98 84, 74 30, 52 -12 Z"
        fill={`url(#${idPrefix}-skin-lit)`}
        stroke={INK}
        strokeWidth={1.35}
        strokeOpacity={0.68}
      />
      <HandPose idPrefix={idPrefix} x={-126} y={146} pose="knee" scale={1.1} />
      <HandPose idPrefix={idPrefix} x={126} y={146} pose="knee" mirror scale={1.1} />

      {/* Ivory cotton tee torso with chest/waist cloth shading */}
      <path
        d="M -40 -66 C -68 -58, -86 -36, -94 -12 L -62 4 L -54 106 Q 0 118 54 106 L 62 4 L 94 -12 C 86 -36, 68 -58, 40 -66 Q 0 -46 -40 -66 Z"
        fill={`url(#${idPrefix}-cotton-ivory)`}
        stroke={INK}
        strokeWidth={1.45}
        strokeOpacity={0.7}
        strokeLinejoin="round"
      />
      <path d="M -52 14 L -54 104 Q -24 114 -8 110 C -18 76, -24 44, -52 14 Z" fill={`url(#${idPrefix}-cotton-shadow)`} opacity={0.45} />
      <path d="M -28 -64 Q 0 -44 28 -64" fill="none" stroke={INK} strokeWidth={1.65} strokeOpacity={0.72} />
      <path d="M -30 34 Q 0 46 32 32 M -24 76 Q 4 84 36 72" fill="none" stroke="#A68F6B" strokeWidth={1.3} opacity={0.65} />

      <path d="M -16 -96 L -14 -62 Q 0 -54 14 -62 L 16 -96 Z" fill={`url(#${idPrefix}-skin-shade)`} stroke={INK} strokeWidth={1.35} strokeOpacity={0.65} />
      <IndianHead3Q idPrefix={idPrefix} x={-3} y={-124} scale={0.72} eyeOpen={eyeOpen} gazeX={gazeX} />
    </g>

    {showTumbler && (
      <g transform="translate(186, 188)">
        <ellipse cx={2} cy={46} rx={27} ry={7.5} fill={NV_PALETTE.indigo} opacity={0.22} />
        <path d="M -20 -18 L -14 44 Q 0 50 14 44 L 20 -18 Z" fill="#C4CFD7" stroke={INK} strokeWidth={1.35} strokeOpacity={0.7} />
        <path d="M 6 -16 L 16 -16 L 11 44 L 4 45 Z" fill="#8C99A6" opacity={0.4} />
        <path d="M -11 -16 L -8 42 L -2 43 L -4 -16 Z" fill="#FBF5E8" opacity={0.78} />
        <ellipse cx={0} cy={-18} rx={20} ry={6.5} fill={NV_PALETTE.tealSoft} stroke={INK} strokeWidth={1.3} strokeOpacity={0.68} />
        <ellipse cx={0} cy={-16} rx={14} ry={3.8} fill={NV_PALETTE.ivoryLight} opacity={0.68} />
        {tumblerCircle > 0.01 && (
          <ellipse cx={0} cy={-17} rx={12 * tumblerCircle} ry={4 * tumblerCircle} fill="none" stroke={NV_PALETTE.gold} strokeWidth={2} opacity={tumblerCircle} />
        )}
      </g>
    )}
  </g>
);

/**
 * 3. Standing Side-3/4 Reaching Pose (natural shoulder transition & articulated reaching fingers).
 */
export const ProtagonistReaching: React.FC<{
  idPrefix?: string;
  x: number;
  y: number;
  scale?: number;
}> = ({ idPrefix = 'nv', x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${idPrefix}-ink-wobble)`}>
    <ellipse cx={12} cy={264} rx={72} ry={14} fill={NV_PALETTE.indigo} opacity={0.14} />

    <path d="M -22 30 L -28 238 L -2 238 L 12 36 Z" fill={`url(#${idPrefix}-linen-indigo)`} stroke={INK} strokeWidth={1.45} strokeOpacity={0.68} />
    <path d="M 2 30 L 14 242 L 46 242 L 42 30 Z" fill={`url(#${idPrefix}-linen-indigo)`} stroke={INK} strokeWidth={1.45} strokeOpacity={0.68} />
    <path d="M 16 40 L 28 238 L 36 238 L 28 40 Z" fill="#516688" opacity={0.22} />

    <BareFoot idPrefix={idPrefix} x={-16} y={240} dir="right" scale={0.85} />
    <BareFoot idPrefix={idPrefix} x={24} y={244} dir="right" scale={0.92} />

    <path d="M -34 -128 Q -44 -48 -38 26 L -20 26 Q -20 -44 -14 -120 Z" fill={`url(#${idPrefix}-skin-shade)`} stroke={INK} strokeWidth={1.35} strokeOpacity={0.65} />
    <HandPose idPrefix={idPrefix} x={-29} y={32} pose="relaxed" scale={0.95} />

    <path
      d="M -32 -152 C -50 -140, -56 -112, -54 -88 L -34 -82 L -30 34 Q 10 46 46 34 L 44 -86 L 68 -88 C 66 -116, 52 -142, 26 -152 Q 4 -144 -32 -152 Z"
      fill={`url(#${idPrefix}-cotton-ivory)`}
      stroke={INK}
      strokeWidth={1.45}
      strokeOpacity={0.7}
      strokeLinejoin="round"
    />
    <path d="M -32 -76 L -28 32 Q -6 38 -2 36 L -8 -74 Z" fill={`url(#${idPrefix}-cotton-shadow)`} opacity={0.42} />
    <path d="M -18 -64 Q 14 -50 38 -58 M -16 -12 Q 16 4 40 -4" fill="none" stroke="#A8906B" strokeWidth={1.3} opacity={0.65} />

    <path
      d="M 42 -96 Q 74 -76 106 -90 L 140 -114 L 148 -98 L 110 -70 Q 68 -52 30 -78 Z"
      fill={`url(#${idPrefix}-skin-lit)`}
      stroke={INK}
      strokeWidth={1.35}
      strokeOpacity={0.68}
      strokeLinejoin="round"
    />
    <HandPose idPrefix={idPrefix} x={148} y={-110} rotation={-18} pose="reach" scale={0.94} />

    <path d="M -12 -184 L -10 -150 Q 4 -144 16 -150 L 14 -184 Z" fill={`url(#${idPrefix}-skin-shade)`} stroke={INK} strokeWidth={1.35} strokeOpacity={0.65} />
    <IndianHead3Q idPrefix={idPrefix} x={6} y={-210} scale={0.62} rotation={3} eyeOpen={1} gazeX={2.4} />
  </g>
);

/**
 * 4. Back-Three-Quarter Standing Pose with shoulder-blade shading, subtle ear edge, & layered crown locks.
 */
export const ProtagonistBackStanding: React.FC<{
  idPrefix?: string;
  x: number;
  y: number;
  scale?: number;
  maskId?: string;
  opacity?: number;
}> = ({ idPrefix = 'nv', x, y, scale = 1, maskId, opacity = 1 }) => (
  <g
    transform={`translate(${x}, ${y}) scale(${scale})`}
    mask={maskId ? `url(#${maskId})` : undefined}
    opacity={opacity}
    filter={`url(#${idPrefix}-ink-wobble)`}
  >
    <path d="M -40 32 L -42 244 L -12 244 L -2 32 Z" fill={`url(#${idPrefix}-linen-indigo)`} stroke={INK} strokeWidth={1.45} strokeOpacity={0.68} />
    <path d="M -4 32 L 4 248 L 36 248 L 40 32 Z" fill={`url(#${idPrefix}-linen-indigo)`} stroke={INK} strokeWidth={1.45} strokeOpacity={0.68} />
    <path d="M -22 48 L -26 232 M 18 48 L 20 232" fill="none" stroke="#111728" strokeWidth={1.5} opacity={0.5} />

    <BareFoot idPrefix={idPrefix} x={-30} y={248} dir="left" scale={0.82} />
    <BareFoot idPrefix={idPrefix} x={14} y={250} dir="right" scale={0.88} />

    <path d="M -48 -110 Q -62 -36 -54 26 L -38 26 Q -42 -38 -34 -106 Z" fill={`url(#${idPrefix}-skin-shade)`} stroke={INK} strokeWidth={1.35} strokeOpacity={0.65} />
    <HandPose idPrefix={idPrefix} x={-46} y={32} mirror pose="relaxed" scale={0.88} />

    <path d="M 44 -110 Q 62 -34 56 32 L 40 32 Q 42 -38 30 -106 Z" fill={`url(#${idPrefix}-skin-lit)`} stroke={INK} strokeWidth={1.35} strokeOpacity={0.68} />
    <HandPose idPrefix={idPrefix} x={48} y={38} pose="relaxed" scale={0.92} />

    <path
      d="M -34 -152 C -62 -142, -70 -108, -68 -86 L -46 -80 L -42 34 Q 0 46 46 34 L 46 -80 L 68 -86 C 66 -110, 58 -142, 30 -152 Q 0 -144 -34 -152 Z"
      fill={`url(#${idPrefix}-cotton-ivory)`}
      stroke={INK}
      strokeWidth={1.45}
      strokeOpacity={0.7}
      strokeLinejoin="round"
    />
    {/* Subtle shoulder-blade & lower-back drape shadow */}
    <path d="M -44 -76 L -40 32 Q -10 40 8 34 C -10 -12, -22 -48, -44 -76 Z" fill={`url(#${idPrefix}-cotton-shadow)`} opacity={0.44} />
    <path d="M -28 -86 C -14 -72, 10 -68, 28 -84 C 12 -62, -12 -60, -28 -86 Z" fill={`url(#${idPrefix}-cotton-shadow)`} opacity={0.48} />
    <path d="M -26 6 Q 4 22 30 8" fill="none" stroke="#A8906B" strokeWidth={1.35} opacity={0.5} />

    {/* Neck, ear edge, & jaw turn */}
    <path d="M -18 -178 L -16 -152 Q 2 -144 20 -152 L 18 -178 Z" fill={`url(#${idPrefix}-skin-shade)`} stroke={INK} strokeWidth={1.35} strokeOpacity={0.65} />
    <path
      d="M -24 -196 C -26 -234, 24 -240, 32 -206 C 36 -192, 38 -184, 34 -174 C 28 -164, 14 -164, -16 -174 Z"
      fill={`url(#${idPrefix}-skin-lit)`}
      stroke={INK}
      strokeWidth={1.4}
      strokeOpacity={0.68}
    />
    {/* Subtle ear rim on back-3/4 angle */}
    <path d="M -16 -196 Q -25 -192 -21 -178 Q -15 -174 -12 -180" fill={`url(#${idPrefix}-skin-shade)`} stroke={INK} strokeWidth={1.15} strokeOpacity={0.65} />
    {/* Natural layered back hair crown & nape taper */}
    <path
      d="M -27 -192 C -32 -226, -12 -246, 16 -242 C 32 -238, 36 -218, 24 -206 C 14 -196, 8 -184, 2 -174 C -14 -172, -25 -178, -27 -192 Z"
      fill={`url(#${idPrefix}-hair)`}
      stroke={INK}
      strokeWidth={1.4}
      strokeOpacity={0.72}
    />
    <path d="M -14 -226 Q 4 -234 18 -222 M -20 -204 Q -4 -214 10 -202 M -10 -184 Q 0 -190 6 -180" fill="none" stroke="#6E5B52" strokeWidth={1.35} opacity={0.48} />
  </g>
);

/**
 * 5. Peaceful Side-Lying Sleeping Pose with billowing cotton folds & optional breath/hand release (Act 1-2).
 */
export const ProtagonistSleeping: React.FC<{
  idPrefix?: string;
  x: number;
  y: number;
  scale?: number;
  breath?: number;
  handRelease?: number;
  eyeOpen?: number;
}> = ({ idPrefix = 'nv', x, y, scale = 1, breath = 0, handRelease = 0, eyeOpen = 0 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${idPrefix}-ink-wobble)`}>
    {/* Soft pillow indented naturally under head */}
    <path
      d="M -278 24 C -288 -38, -152 -76, -84 -50 C -74 -22, -68 10, -64 42 C -138 82, -248 72, -278 24 Z"
      fill={`url(#${idPrefix}-cotton-ivory)`}
      stroke={INK}
      strokeWidth={1.45}
      strokeOpacity={0.68}
    />
    <path d="M -262 12 C -210 38, -138 44, -76 28 C -98 54, -220 62, -262 12 Z" fill={`url(#${idPrefix}-cotton-shadow)`} opacity={0.45} />
    <path d="M -238 24 Q -170 48 -98 34" fill="none" stroke="#A68F6B" strokeWidth={1.4} opacity={0.65} />

    {/* Draped organic cotton blanket folds lifting subtly with breath */}
    <path
      d={`M -68 ${-36 - breath * 14} C 28 ${-68 - breath * 18}, 178 ${-24 - breath * 10}, 345 26 C 378 40, 380 86, 348 114 C 172 128, -94 126, -242 114 C -256 90, -238 56, -206 42 Z`}
      fill={`url(#${idPrefix}-cotton-ivory)`}
      stroke={INK}
      strokeWidth={1.4}
      strokeOpacity={0.58}
      strokeLinejoin="round"
    />
    <path d="M -180 76 C -40 48, 110 68, 280 56 C 240 106, -40 116, -210 106 Z" fill={`url(#${idPrefix}-cotton-shadow)`} opacity={0.38} />
    <path d={`M 28 ${-12 - breath * 8} Q 114 22 198 4 M 118 ${36 - breath * 4} Q 210 72 320 46`} fill="none" stroke="#A68F6B" strokeWidth={1.5} opacity={0.6} />

    {/* Upper shoulder in ivory cotton tee */}
    <path
      d={`M -110 ${-14 - breath * 6} C -76 ${-62 - breath * 10}, 12 ${-74 - breath * 10}, 54 ${-20 - breath * 6} L 18 44 L -94 40 Z`}
      fill={`url(#${idPrefix}-cotton-ivory)`}
      stroke={INK}
      strokeWidth={1.45}
      strokeOpacity={0.68}
    />

    {/* Relaxed resting arm & hand releasing outward */}
    <g transform={`translate(${handRelease * 14}, ${handRelease * 10})`}>
      <path
        d="M -18 14 C 10 42, -16 66, -84 62 L -116 56 L -114 40 L -62 40 C -36 38, -28 24, -36 10 Z"
        fill={`url(#${idPrefix}-skin-lit)`}
        stroke={INK}
        strokeWidth={1.35}
        strokeOpacity={0.68}
      />
      <HandPose idPrefix={idPrefix} x={-124 - handRelease * 6} y={50 + handRelease * 4} rotation={-85 + handRelease * 25} mirror pose="reach" scale={0.76} />
    </g>

    <IndianHead3Q idPrefix={idPrefix} x={-136} y={-24} scale={0.76} rotation={-38} eyeOpen={eyeOpen} />
  </g>
);

/**
 * 6. Seated Quietly on Seasoned Wooden Charpai over Dhurrie (Beats 21-24).
 */
export const ProtagonistSeatedCharpai: React.FC<{
  idPrefix?: string;
  x: number;
  y: number;
  scale?: number;
  heelLiftDeg?: number;
  handShift?: number;
  headTurnDeg?: number;
  eyeOpen?: number;
}> = ({
  idPrefix = 'nv',
  x,
  y,
  scale = 1,
  heelLiftDeg = 0,
  handShift = 0,
  headTurnDeg = 0,
  eyeOpen = 0.9,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${idPrefix}-ink-wobble)`}>
    <polygon points="-228,212 195,260 288,195 -125,165" fill={`url(#${idPrefix}-dhurrie)`} stroke={INK} strokeWidth={1.4} strokeOpacity={0.65} />
    <ellipse cx={-20} cy={210} rx={170} ry={28} fill={NV_PALETTE.indigo} opacity={0.14} />

    {/* Wooden charpai frame & woven cord mesh */}
    <polygon points="-242,84 142,126 246,62 -116,34" fill="#CBB28A" stroke={INK} strokeWidth={1.65} strokeOpacity={0.75} />
    {Array.from({ length: 14 }, (_, i) => (
      <line key={`w1-${i}`} x1={-215 + i * 26} y1={86 + i * 2.8} x2={-95 + i * 25.5} y2={37 + i * 2.3} stroke="#8C6E4C" strokeWidth={1.25} opacity={0.62} />
    ))}
    {Array.from({ length: 5 }, (_, i) => (
      <line key={`w2-${i}`} x1={-218 + i * 26} y1={76 - i * 8.5} x2={156 + i * 21} y2={116 - i * 11} stroke="#8C6E4C" strokeWidth={1.1} opacity={0.44} />
    ))}
    <rect x={-236} y={84} width={14} height={116} fill="#79513D" stroke={INK} strokeWidth={1.45} strokeOpacity={0.75} />
    <rect x={132} y={124} width={14} height={116} fill="#79513D" stroke={INK} strokeWidth={1.45} strokeOpacity={0.75} />
    <rect x={234} y={62} width={12} height={106} fill="#5D3D2D" stroke={INK} strokeWidth={1.45} strokeOpacity={0.75} />

    {/* Seated legs */}
    <path d="M -60 54 L 38 66 L 26 190 L -4 188 L 4 98 L -78 90 Z" fill={`url(#${idPrefix}-linen-indigo)`} stroke={INK} strokeWidth={1.45} strokeOpacity={0.7} />
    <path d="M -16 56 L 94 72 L 82 204 L 50 202 L 56 106 L -34 94 Z" fill={`url(#${idPrefix}-linen-indigo)`} stroke={INK} strokeWidth={1.45} strokeOpacity={0.7} />
    <BareFoot idPrefix={idPrefix} x={8} y={192} dir="right" scale={0.82} />
    <g transform={`translate(64, 206) rotate(${-heelLiftDeg})`}>
      <BareFoot idPrefix={idPrefix} x={0} y={0} dir="right" scale={0.85} />
    </g>

    {/* Torso & draped shirt fold */}
    <path
      d="M -68 -96 C -90 -84, -98 -56, -96 -34 L -70 -28 L -66 58 Q -22 72 14 58 L 14 -36 L 30 -38 C 28 -64, 14 -88, -14 -96 Z"
      fill={`url(#${idPrefix}-cotton-ivory)`}
      stroke={INK}
      strokeWidth={1.45}
      strokeOpacity={0.7}
      strokeLinejoin="round"
    />
    <path d="M -64 -24 L -62 56 Q -34 66 -18 62 L -26 -16 Z" fill={`url(#${idPrefix}-cotton-shadow)`} opacity={0.4} />

    {/* Back left arm resting + front right arm shifting gently */}
    <path d="M -82 -34 Q -76 20 -24 66 L -12 58 Q -50 14 -60 -32 Z" fill={`url(#${idPrefix}-skin-lit)`} stroke={INK} strokeWidth={1.35} strokeOpacity={0.68} />
    <HandPose idPrefix={idPrefix} x={-16} y={66} pose="knee" scale={0.94} />

    <path
      d={`M 10 -40 Q ${34 + handShift * 28} ${12 - handShift * 14} ${46 + handShift * 62} ${68 - handShift * 54} L ${32 + handShift * 62} ${70 - handShift * 54} Q ${18 + handShift * 24} ${16 - handShift * 10} -2 -36 Z`}
      fill={`url(#${idPrefix}-skin-lit)`}
      stroke={INK}
      strokeWidth={1.35}
      strokeOpacity={0.68}
    />
    <HandPose
      idPrefix={idPrefix}
      x={38 + handShift * 64}
      y={72 - handShift * 56}
      rotation={-handShift * 35}
      mirror={handShift < 0.3}
      pose={handShift > 0.3 ? 'reach' : 'knee'}
      scale={0.94}
    />

    <path d="M -36 -126 L -34 -94 Q -22 -88 -10 -94 L -12 -126 Z" fill={`url(#${idPrefix}-skin-shade)`} stroke={INK} strokeWidth={1.35} strokeOpacity={0.65} />
    <IndianHead3Q idPrefix={idPrefix} x={-18} y={-152} scale={0.62} rotation={headTurnDeg} eyeOpen={eyeOpen} gazeX={1.5 + headTurnDeg * 0.12} />
  </g>
);

/**
 * 7. Dynamic Stair-Climbing Pose (Act 3-4 Rajas scenes).
 */
export const ProtagonistWalkingStairs: React.FC<{
  idPrefix?: string;
  x: number;
  y: number;
  scale?: number;
  stridePhase?: number;
}> = ({ idPrefix = 'nv', x, y, scale = 1, stridePhase = 0 }) => {
  const swing = Math.sin(stridePhase * Math.PI * 2) * 14;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${idPrefix}-ink-wobble)`}>
      <path d={`M -18 20 L ${-74 + swing} 176 L ${-48 + swing} 182 L 4 38 Z`} fill={`url(#${idPrefix}-linen-indigo)`} stroke={INK} strokeWidth={1.45} strokeOpacity={0.7} />
      <path d={`M 0 18 L ${62 - swing * 0.6} 64 L ${54 - swing * 0.6} 146 L ${26 - swing * 0.6} 146 L ${28 - swing * 0.5} 84 L -16 44 Z`} fill={`url(#${idPrefix}-linen-indigo)`} stroke={INK} strokeWidth={1.45} strokeOpacity={0.7} />
      <path d={`M 14 34 L ${50 - swing * 0.5} 66 L ${44 - swing * 0.5} 138 L ${34 - swing * 0.5} 138 L 36 74 Z`} fill="#516688" opacity={0.22} />
      <BareFoot idPrefix={idPrefix} x={-60 + swing} y={180} dir="right" scale={0.82} />
      <BareFoot idPrefix={idPrefix} x={38 - swing * 0.6} y={148} dir="right" scale={0.85} />

      <path d={`M -32 -108 Q ${-58 - swing * 0.5} -50 ${-68 - swing * 0.8} -14 L ${-52 - swing * 0.8} -10 Q ${-38 - swing * 0.4} -46 -14 -96 Z`} fill={`url(#${idPrefix}-skin-shade)`} stroke={INK} strokeWidth={1.35} strokeOpacity={0.65} />
      <HandPose idPrefix={idPrefix} x={-62 - swing * 0.8} y={-4} rotation={24 - swing * 0.6} pose="relaxed" scale={0.82} />

      <path
        d="M -28 -142 C -46 -130, -48 -104, -44 -86 L -28 -84 L -26 24 Q 2 38 30 26 L 30 -84 L 48 -84 C 46 -112, 34 -136, 16 -142 Z"
        fill={`url(#${idPrefix}-cotton-ivory)`}
        stroke={INK}
        strokeWidth={1.45}
        strokeOpacity={0.7}
      />
      <path d="M -26 -80 L -24 22 Q -2 30 6 26 L -4 -78 Z" fill={`url(#${idPrefix}-cotton-shadow)`} opacity={0.4} />

      <path d={`M 24 -102 Q 68 -86 ${112 + swing * 0.5} -118 L ${118 + swing * 0.5} -104 Q 70 -66 16 -84 Z`} fill={`url(#${idPrefix}-skin-lit)`} stroke={INK} strokeWidth={1.35} strokeOpacity={0.68} />
      <HandPose idPrefix={idPrefix} x={118 + swing * 0.5} y={-114} rotation={-22 + swing * 0.5} pose="reach" scale={0.85} />

      <path d="M -8 -168 L -6 -138 Q 6 -132 18 -138 L 16 -168 Z" fill={`url(#${idPrefix}-skin-shade)`} stroke={INK} strokeWidth={1.35} strokeOpacity={0.65} />
      <IndianHead3Q idPrefix={idPrefix} x={10} y={-186} scale={0.58} rotation={6} eyeOpen={1} gazeX={3} />
    </g>
  );
};

/**
 * 8. Sculpted Charcoal Shadow-Self Claiming Ownership Over Completed Work (Tamas beats 34-39).
 * Supports animated leaning/reaching claim arrival AFTER completed action.
 */
export const TamasShadowFigure: React.FC<{
  idPrefix?: string;
  x: number;
  y: number;
  scale?: number;
  lean?: number;
  reachDrop?: number;
  opacity?: number;
}> = ({ idPrefix = 'nv', x, y, scale = 1, lean = 0, reachDrop = 0, opacity = 1 }) => (
  <g transform={`translate(${x - lean * 24}, ${y + lean * 14}) scale(${scale}) rotate(${-lean * 7})`} opacity={opacity}>
    {/* Soft charcoal aura behind shoulder & brow */}
    <ellipse cx="4" cy="-95" rx="88" ry="135" fill="#1B1716" opacity="0.34" filter={`url(#${idPrefix}-mist-blur)`} />

    {/* Contemplative bowed shadow head & brow profile */}
    <path
      d="M -42 -198 C -46 -242, 12 -254, 24 -206 C 30 -178, 12 -152, -16 -150 C -36 -148, -42 -170, -42 -198 Z"
      fill={`url(#${idPrefix}-tamas-shadow)`}
    />
    {/* Bowed torso dissolving down into desk shadow */}
    <path
      d="M -32 -156 C -4 -148, 46 -122, 68 -72 L 94 128 L -28 134 L -48 -88 Z"
      fill={`url(#${idPrefix}-tamas-shadow)`}
    />
    {/* Primary reaching shadow arm & sculpted palm hovering/dropping onto finished ledger */}
    <path
      d={`M -26 -104 Q ${-76 - lean * 12} ${-36 + reachDrop * 24} ${-112 - lean * 14} ${24 + reachDrop * 42} C ${-122 - lean * 14} ${36 + reachDrop * 42}, ${-134 - lean * 14} ${42 + reachDrop * 42}, ${-140 - lean * 14} ${48 + reachDrop * 42} C -132 ${54 + reachDrop * 42}, -120 ${50 + reachDrop * 42}, -108 ${38 + reachDrop * 42} C -98 ${28 + reachDrop * 36}, -88 ${18 + reachDrop * 24}, -76 ${2 + reachDrop * 12} C -46 -40, -24 -68, -6 -86 Z`}
      fill="#1A1615"
      opacity={0.92}
    />
    {/* Second arm resting nearer ink/papers */}
    <path
      d={`M 18 -88 Q -16 ${-18 + reachDrop * 16} -36 ${40 + reachDrop * 28} C -44 ${52 + reachDrop * 28}, -52 ${60 + reachDrop * 28}, -56 ${66 + reachDrop * 28} C -46 ${70 + reachDrop * 28}, -34 ${60 + reachDrop * 28}, -24 ${44 + reachDrop * 22} C 4 -8, 24 -42, 42 -76 Z`}
      fill="#1E1A19"
      opacity={0.86}
    />
    {/* Subtle warm rim light along left cheek & shoulder */}
    <path
      d="M -39 -212 C -42 -184, -36 -160, -24 -152"
      fill="none"
      stroke={NV_PALETTE.sand}
      strokeWidth={1.6}
      opacity={0.28}
    />
  </g>
);

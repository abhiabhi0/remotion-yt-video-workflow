import React from 'react';
import { GUNAS_PALETTE } from './theme';

/**
 * 1. Sattva Circle: Painterly Antique Ivory/Gold luminous orb representing pure "I am" / sense of being.
 */
export const SattvaCircle: React.FC<{
  cx: number;
  cy: number;
  r: number;
  opacity?: number;
  rimOpacity?: number;
  glow?: number;
  strokeWidth?: number;
  rimColor?: string;
}> = ({ cx, cy, r, opacity = 1, rimOpacity = 0.85, glow = 0, strokeWidth = 3, rimColor = GUNAS_PALETTE.turmeric }) => {
  const uid = React.useId().replace(/:/g, '');
  const orbId = `nv-sattva-orb-${uid}`;
  const haloId = `nv-sattva-halo-${uid}`;
  return (
    <g opacity={opacity}>
      <defs>
        <radialGradient id={orbId} cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#FBF5E8" />
          <stop offset="68%" stopColor={GUNAS_PALETTE.paperLight} />
          <stop offset="100%" stopColor="#E6D3AF" />
        </radialGradient>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FAF2DE" stopOpacity="0.48" />
          <stop offset="60%" stopColor={GUNAS_PALETTE.turmericSoft} stopOpacity="0.18" />
          <stop offset="100%" stopColor={GUNAS_PALETTE.turmeric} stopOpacity="0" />
        </radialGradient>
      </defs>
      {glow > 0.01 && (
        <circle
          cx={cx}
          cy={cy}
          r={r * (1.45 + 0.2 * glow)}
          fill={`url(#${haloId})`}
          opacity={Math.min(1, 0.72 * glow + 0.25)}
        />
      )}
      <circle cx={cx} cy={cy} r={r} fill={`url(#${orbId})`} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={rimColor} strokeWidth={strokeWidth} opacity={rimOpacity} />
      <circle
        cx={cx}
        cy={cy}
        r={Math.max(4, r - 8)}
        fill="none"
        stroke={GUNAS_PALETTE.turmeric}
        strokeWidth={1.1}
        opacity={0.35 * rimOpacity}
      />
    </g>
  );
};

/**
 * 2. Rajas Stroke: Painterly Burnt Saffron + Indian Vermilion brushstroke carrying activity.
 */
export const RajasStroke: React.FC<{
  d: string;
  length?: number;
  progress?: number;
  strokeWidth?: number;
  opacity?: number;
  dashed?: boolean;
}> = ({ d, length = 1200, progress = 1, strokeWidth = 7, opacity = 1, dashed = false }) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const offset = dashed ? 0 : length * (1 - clamped);
  return (
    <g opacity={opacity}>
      {/* Soft saffron under-wash stroke */}
      <path
        d={d}
        fill="none"
        stroke={GUNAS_PALETTE.saffron}
        strokeWidth={strokeWidth * 2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '14 12' : length}
        strokeDashoffset={offset}
        opacity={0.22}
      />
      {/* Crisp Indian Vermilion primary brush path */}
      <path
        d={d}
        fill="none"
        stroke={GUNAS_PALETTE.vermilion}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '14 12' : length}
        strokeDashoffset={offset}
      />
    </g>
  );
};

/**
 * 3. Tamas Stamp: Dark charcoal square impression arriving AFTER action to claim ownership.
 */
export const TamasStamp: React.FC<{
  x: number;
  y: number;
  size: number;
  press?: number; // 0 = hovering above, 1 = pressed onto paper
  inkSpread?: number; // 0..1 ink bleed after landing
  label?: string;
  opacity?: number;
  rotation?: number;
}> = ({ x, y, size, press = 1, inkSpread = 0, label, opacity = 1, rotation = 0 }) => {
  const half = size / 2;
  const hoverOffset = (1 - press) * -36;
  const shadowBlurScale = 1 + (1 - press) * 0.25;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation})`} opacity={opacity}>
      {/* Contact shadow on paper */}
      <rect
        x={-half * shadowBlurScale + (1 - press) * 10}
        y={-half * shadowBlurScale + (1 - press) * 18}
        width={size * shadowBlurScale}
        height={size * shadowBlurScale}
        rx={4}
        fill={GUNAS_PALETTE.indigoDeep}
        opacity={0.26 * (1 - press * 0.65)}
      />
      {/* Subtle ink bleed ring once landed */}
      {inkSpread > 0.01 && (
        <rect
          x={-half - inkSpread * 7}
          y={-half - inkSpread * 7}
          width={size + inkSpread * 14}
          height={size + inkSpread * 14}
          rx={6}
          fill={GUNAS_PALETTE.charcoal}
          opacity={0.18 * inkSpread}
        />
      )}
      {/* The charcoal square mark itself */}
      <g transform={`translate(0, ${hoverOffset})`}>
        <rect
          x={-half}
          y={-half}
          width={size}
          height={size}
          rx={3}
          fill={GUNAS_PALETTE.charcoal}
          stroke={GUNAS_PALETTE.charcoalInk}
          strokeWidth={2.5}
        />
        <rect
          x={-half + 7}
          y={-half + 7}
          width={Math.max(4, size - 14)}
          height={Math.max(4, size - 14)}
          rx={1}
          fill="none"
          stroke={GUNAS_PALETTE.paper}
          strokeWidth={1.2}
          opacity={0.28}
        />
        {label && (
          <text
            x={0}
            y={5}
            textAnchor="middle"
            fill={GUNAS_PALETTE.paper}
            fontSize={Math.max(14, Math.round(size * 0.2))}
            fontFamily="Georgia, serif"
            fontStyle="italic"
          >
            {label}
          </text>
        )}
      </g>
    </g>
  );
};

/**
 * Overhead Indian ceiling fan with rotating blades and cast shadow.
 */
export const CeilingFan: React.FC<{
  cx: number;
  cy: number;
  angleDeg: number;
  scale?: number;
  bladeColor?: string;
  hubColor?: string;
  opacity?: number;
}> = ({ cx, cy, angleDeg, scale = 1, bladeColor = '#1E314D', hubColor = GUNAS_PALETTE.paperLight, opacity = 1 }) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`} opacity={opacity}>
    <g transform={`rotate(${angleDeg})`}>
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M -18 -26 L -34 -390 Q 0 -410 34 -390 L 18 -26 Z"
            fill={bladeColor}
            stroke={GUNAS_PALETTE.indigoDeep}
            strokeWidth={3}
          />
          <line x1={0} y1={-36} x2={0} y2={-382} stroke={GUNAS_PALETTE.indigoMist} strokeWidth={2} opacity={0.45} />
        </g>
      ))}
    </g>
    <circle cx={0} cy={0} r={58} fill={hubColor} stroke={GUNAS_PALETTE.indigoDeep} strokeWidth={4} />
    <circle cx={0} cy={0} r={42} fill="none" stroke={GUNAS_PALETTE.turmeric} strokeWidth={2} opacity={0.7} />
  </g>
);

/**
 * Anatomically grounded, editorial Indian human eye with asymmetric medial/lateral canthus,
 * upper lid fold, radial iris fibers, organic curved corneal gleam, and zero geometric icons.
 */
export const EditorialEye: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  openAmount: number; // 0 = closed, 1 = open
  reflectionOpacity?: number;
  reflectionSplit?: number; // 0 = single subtle gleam, 1 = fractured inner reflections
  circleOverlay?: number; // 0..1 pale Sattva circle aligned on pupil
  shadowSweepX?: number; // -1..1 fan blade shadow crossing eye
  fullFrameSkin?: boolean; // macro close-up fills skin & brow seamlessly like Style Frame 1
}> = ({
  cx,
  cy,
  scale = 1,
  openAmount,
  reflectionOpacity = 0,
  reflectionSplit = 0,
  circleOverlay = 0,
  shadowSweepX,
  fullFrameSkin = false,
}) => {
  const open = Math.max(0, Math.min(1, openAmount));
  // Real blink mechanics: upper lid travels ~82% of closure, lower lid ~18%
  const upperControlY = 18 - open * 138;
  const lowerControlY = 16 + open * 76;
  const creaseControlY = upperControlY - 26 - open * 12;
  // Natural pupil response: slightly larger in low light, tighter when fully awake
  const pupilR = 30 - open * 5;
  const uid = React.useId().replace(/:/g, '');
  const clipId = `gunas-eye-clip-${uid}`;
  const scleraGradId = `gunas-eye-sclera-${uid}`;
  const irisGradId = `gunas-eye-iris-${uid}`;
  const skinGradId = `gunas-eye-skin-${uid}`;
  const macroSkinGradId = `gunas-eye-macro-skin-${uid}`;
  const macroGlowGradId = `gunas-eye-macro-glow-${uid}`;

  // Asymmetric organic almond contours (medial inner corner left at -215, +12; lateral outer corner right at +210, -8)
  const upperLidPath = `M -215 12 C -125 ${upperControlY}, 95 ${upperControlY - 8}, 210 -8`;
  const lowerLidPath = `M -215 12 C -115 ${lowerControlY}, 105 ${lowerControlY - 6}, 210 -8`;
  const closedPath = `${upperLidPath} C 105 ${lowerControlY - 6}, -115 ${lowerControlY}, -215 12 Z`;

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={closedPath} />
        </clipPath>
        <radialGradient id={scleraGradId} cx="48%" cy="46%" r="56%">
          <stop offset="0%" stopColor="#F8F1E3" />
          <stop offset="72%" stopColor="#E6DAC3" />
          <stop offset="100%" stopColor="#C8B49B" />
        </radialGradient>
        <radialGradient id={irisGradId} cx="48%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#7C5135" />
          <stop offset="38%" stopColor="#4F2F1E" />
          <stop offset="82%" stopColor="#2A170F" />
          <stop offset="100%" stopColor="#140C08" />
        </radialGradient>
        <radialGradient id={skinGradId} cx="50%" cy="48%" r="65%">
          <stop offset="0%" stopColor="#B8825E" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#8F5E43" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#79513D" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={macroSkinGradId} cx="52%" cy="46%" r="68%">
          <stop offset="0%" stopColor="#C18D6A" />
          <stop offset="44%" stopColor="#946145" />
          <stop offset="80%" stopColor="#623C2C" />
          <stop offset="100%" stopColor="#2F1C15" />
        </radialGradient>
        <radialGradient id={macroGlowGradId} cx="72%" cy="28%" r="55%">
          <stop offset="0%" stopColor="#F5E5C8" stopOpacity="0.28" />
          <stop offset="52%" stopColor="#D6A078" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#D6A078" stopOpacity="0" />
        </radialGradient>
      </defs>

      {fullFrameSkin && (
        <>
          <rect x={-900} y={-600} width={1800} height={1200} fill={`url(#${macroSkinGradId})`} />
          <rect x={-900} y={-600} width={1800} height={1200} fill={`url(#${macroGlowGradId})`} />
          {/* Naturalistic layered Indian eyebrow */}
          <g transform="translate(0, -108)">
            <path d="M -258 18 C -150 -42, 95 -46, 268 12 C 210 -8, 12 -18, -238 28 Z" fill="#221917" opacity={0.44} />
            {Array.from({ length: 76 }, (_, i) => {
              const t = i / 75;
              const bx = -256 + t * 520;
              const arch = Math.sin(t * Math.PI);
              const by = 16 - arch * 44 + ((i * 5) % 6) - 3;
              const dx = 8 + t * 12;
              const dy = -11 + t * 14;
              return (
                <path
                  key={i}
                  d={`M ${bx} ${by} Q ${bx + dx * 0.5} ${by + dy * 0.45 - 2} ${bx + dx} ${by + dy}`}
                  fill="none"
                  stroke={i % 4 === 0 ? '#362722' : '#181312'}
                  strokeWidth={1.15 + (i % 2) * 0.45}
                  strokeLinecap="round"
                  opacity={0.72}
                />
              );
            })}
          </g>
        </>
      )}

      {/* Soft orbital skin shading around brow and under-eye */}
      <ellipse cx={-6} cy={4} rx={275} ry={142} fill={`url(#${skinGradId})`} />

      {/* Subtle brow shadow and upper lid fold */}
      <path
        d={`M -235 -18 C -125 ${creaseControlY}, 95 ${creaseControlY - 12}, 225 -22`}
        fill="none"
        stroke="#5E3C2B"
        strokeWidth={2.6}
        strokeLinecap="round"
        opacity={0.58}
      />

      {open > 0.025 && (
        <g clipPath={`url(#${clipId})`}>
          {/* Shaded sclera */}
          <rect x={-240} y={-150} width={480} height={300} fill={`url(#${scleraGradId})`} />

          {/* Medial caruncle (warm inner tear corner) */}
          <path d="M -216 12 Q -196 -2 -184 10 Q -194 24 -216 12 Z" fill="#B77562" opacity={0.78} />

          {/* Subtle upper eyelid cast shadow across sclera & iris */}
          <path
            d={`M -230 -40 L 230 -40 L 230 ${upperControlY * 0.55 + 28} C 95 ${upperControlY * 0.62 + 20}, -125 ${upperControlY * 0.62 + 22}, -230 22 Z`}
            fill="#292523"
            opacity={0.22}
          />

          {/* Detailed radial iris */}
          <g transform="translate(-4, -2)">
            <circle cx={0} cy={0} r={76} fill={`url(#${irisGradId})`} />
            {/* Radial iris fibers (32 deterministic lines) */}
            {Array.from({ length: 32 }, (_, i) => {
              const ang = (i / 32) * Math.PI * 2;
              const innerR = pupilR + 3 + (i % 3) * 3;
              const outerR = 71 - (i % 2) * 4;
              return (
                <line
                  key={i}
                  x1={Math.cos(ang) * innerR}
                  y1={Math.sin(ang) * innerR}
                  x2={Math.cos(ang) * outerR}
                  y2={Math.sin(ang) * outerR}
                  stroke={i % 4 === 0 ? '#C6A15B' : '#79513D'}
                  strokeWidth={i % 3 === 0 ? 1.5 : 0.9}
                  opacity={i % 4 === 0 ? 0.34 : 0.48}
                />
              );
            })}
            {/* Organic collarette ring */}
            <circle
              cx={0}
              cy={0}
              r={pupilR + 16}
              fill="none"
              stroke="#9D724E"
              strokeWidth={1.3}
              strokeDasharray="6 4 3 5"
              opacity={0.45}
            />
            {/* Limbal edge */}
            <circle cx={0} cy={0} r={75} fill="none" stroke="#181210" strokeWidth={3.5} opacity={0.85} />
            {/* Pupil */}
            <circle cx={0} cy={0} r={pupilR} fill="#141318" />

            {/* Natural organic curved corneal reflection (upper-left arc + pinpoint tear catchlight) */}
            <path
              d="M -46 -26 A 54 54 0 0 1 -16 -50 Q -14 -40 -26 -30 Q -38 -20 -46 -26 Z"
              fill="#F8F1E3"
              opacity={0.58 * open}
            />
            <circle cx={24} cy={18} r={4.5} fill="#F2E6CE" opacity={0.42 * open} />

            {/* Subtle curved dawn morning verandah reflection in iris — never centered over pupil */}
            {reflectionOpacity > 0.01 && (
              <g opacity={reflectionOpacity * 0.62}>
                <path
                  d={`M -62 -16 C -54 -44, -22 -58, 6 -52 L 2 -22 C -24 -26, -46 -12, -58 6 Z`}
                  fill="#FAF3E4"
                  opacity={0.45}
                />
                <path d="M -36 -50 Q -26 -32 -22 -16" fill="none" stroke="#8C6B4E" strokeWidth={1.6} opacity={0.45} />
                {reflectionSplit > 0.05 && (
                  <path
                    d="M 28 -14 Q 44 -4 52 14"
                    fill="none"
                    stroke="#A63D32"
                    strokeWidth={1.8}
                    opacity={0.75 * reflectionSplit}
                  />
                )}
              </g>
            )}

            {/* Pale Sattva awareness rim aligned on pupil */}
            {circleOverlay > 0.01 && (
              <circle
                cx={0}
                cy={0}
                r={pupilR + 9}
                fill="#F2E6CE"
                fillOpacity={0.18 * circleOverlay}
                stroke="#F2E6CE"
                strokeWidth={2.4}
                opacity={circleOverlay}
              />
            )}
          </g>

          {/* Soft sweeping ceiling fan shadow across sclera/iris */}
          {shadowSweepX !== undefined && (
            <rect
              x={shadowSweepX * 360 - 70}
              y={-155}
              width={140}
              height={310}
              transform="skewX(-18)"
              fill="#182139"
              opacity={0.42}
            />
          )}
        </g>
      )}

      {/* Upper eyelid margin & tapered eyelashes */}
      <path d={upperLidPath} fill="none" stroke="#292523" strokeWidth={open > 0.03 ? 5.2 : 4.2} strokeLinecap="round" />
      {/* Subtle lower lid margin */}
      {open > 0.04 && (
        <path d={lowerLidPath} fill="none" stroke="#493934" strokeWidth={2.8} strokeLinecap="round" opacity={0.85} />
      )}
      {/* Individual natural eyelashes seated directly on the cubic Bezier upper lid contour */}
      {Array.from({ length: 18 }, (_, i) => {
        const t = 0.1 + (i / 17) * 0.8;
        const u = 1 - t;
        const lx = u * u * u * -215 + 3 * u * u * t * -125 + 3 * u * t * t * 95 + t * t * t * 210;
        const ly = u * u * u * 12 + 3 * u * u * t * upperControlY + 3 * u * t * t * (upperControlY - 8) + t * t * t * -8;
        const arch = Math.sin(t * Math.PI);
        const len = 11 + arch * 14;
        const dir = (t - 0.3) * 1.15;
        const tipY = open > 0.15 ? ly - len * (0.6 + 0.4 * open) : ly + len * 0.45;
        return (
          <path
            key={i}
            d={`M ${lx} ${ly} Q ${lx + dir * 8} ${(ly + tipY) / 2 - 2} ${lx + dir * 16} ${tipY}`}
            fill="none"
            stroke="#1C1615"
            strokeWidth={1.35}
            strokeLinecap="round"
            opacity={0.7}
          />
        );
      })}
      {/* Soft under-eye tear trough fold */}
      <path
        d="M -165 44 Q -10 86 172 34"
        fill="none"
        stroke="#6B4736"
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.38}
      />
    </g>
  );
};

/**
 * Jointed editorial hand with wrist, palm, thumb, and four articulated fingers.
 */
export const JointedHand: React.FC<{
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
  /** 0 = fully open relaxed palm, 1 = curled/gripping/fist */
  curl?: number;
  /** Index finger reach extension [0 = neutral, 1 = pointing/tapping] */
  indexExtend?: number;
  /** Flip horizontally for left vs right hand */
  mirror?: boolean;
  tone?: 'warm' | 'shadow';
  opacity?: number;
}> = ({ x, y, rotation = 0, scale = 1, curl = 0.25, indexExtend = 0.4, mirror = false, tone = 'warm', opacity = 1 }) => {
  const uid = React.useId().replace(/:/g, '');
  const skinGradId = `nv-jhand-skin-${uid}`;
  const shadeGradId = `nv-jhand-shade-${uid}`;
  const sleeveGradId = `nv-jhand-sleeve-${uid}`;
  const ink = GUNAS_PALETTE.ink;

  // Compute finger flexion angles cleanly from curl & indexExtend
  const idxCurl = curl * (1 - indexExtend * 0.85);
  const midCurl = curl;
  const ringCurl = Math.min(1, curl * 1.08);
  const pinkyCurl = Math.min(1, curl * 1.15);

  const fingerPath = (baseX: number, baseY: number, len: number, w: number, c: number) => {
    const bend = c * 62;
    const tipX = baseX + Math.sin((bend * Math.PI) / 180) * len * 0.45;
    const tipY = baseY - len * (1 - c * 0.62);
    const ctrlX = baseX + bend * 0.32;
    const ctrlY = baseY - len * 0.55;
    return (
      <g>
        <path
          d={`M ${baseX - w / 2} ${baseY} Q ${ctrlX - w / 2} ${ctrlY} ${tipX - w * 0.38} ${tipY} A ${w * 0.38} ${w * 0.38} 0 0 1 ${tipX + w * 0.38} ${tipY} Q ${ctrlX + w / 2} ${ctrlY} ${baseX + w / 2} ${baseY} Z`}
          fill={`url(#${skinGradId})`}
          stroke={ink}
          strokeWidth={2.1}
          strokeOpacity={0.72}
          strokeLinejoin="round"
        />
        {/* Knuckle crease & fingertip pad warmth */}
        <line
          x1={baseX - w * 0.28}
          y1={baseY - len * (0.34 - c * 0.14)}
          x2={baseX + w * 0.28}
          y2={baseY - len * (0.34 - c * 0.14)}
          stroke="#684130"
          strokeWidth={1.5}
          opacity={0.45}
          strokeLinecap="round"
        />
      </g>
    );
  };

  return (
    <g transform={`translate(${x}, ${y}) scale(${mirror ? -scale : scale}, ${scale}) rotate(${rotation})`} opacity={opacity}>
      <defs>
        <linearGradient id={skinGradId} x1="15%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor={tone === 'warm' ? '#C4906F' : '#A67559'} />
          <stop offset="50%" stopColor={tone === 'warm' ? '#A67053' : '#8A5E47'} />
          <stop offset="100%" stopColor={tone === 'warm' ? '#7D4E38' : '#654030'} />
        </linearGradient>
        <linearGradient id={shadeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={tone === 'warm' ? '#946248' : '#7D5440'} />
          <stop offset="100%" stopColor="#5C3929" />
        </linearGradient>
        <linearGradient id={sleeveGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FAF4E6" />
          <stop offset="100%" stopColor="#D6C098" />
        </linearGradient>
      </defs>

      {/* Contact shadow */}
      <ellipse cx={6} cy={22} rx={86} ry={34} fill={GUNAS_PALETTE.indigoDeep} opacity={0.14} />

      {/* Forearm & wrist + khadi cotton shirt sleeve cuff */}
      <path
        d="M -42 150 L -36 42 Q 0 56 44 42 L 49 150 Z"
        fill={`url(#${shadeGradId})`}
        stroke={ink}
        strokeWidth={2.2}
        strokeOpacity={0.72}
      />
      <path
        d="M -92 1120 Q -90 340 -46 132 Q 0 144 52 132 Q 106 490 110 1120 Z"
        fill={`url(#${sleeveGradId})`}
        stroke={ink}
        strokeWidth={2}
        strokeOpacity={0.68}
      />

      <path d="M-47 151 Q0 164 54 151 M-48 158 Q0 171 55 158" stroke="#997448" strokeWidth="1.5" fill="none" opacity=".65" />
      <path d="M-39 168 Q-56 226 -32 410 L-22 232 Z M42 165 Q11 219 36 346 L49 300 Z" fill="#997448" opacity=".13" />
      {/* Fingers behind/top of palm */}
      {fingerPath(-34, -46, 118, 22, idxCurl)}
      {fingerPath(-10, -52, 128, 23, midCurl)}
      {fingerPath(15, -48, 116, 21, ringCurl)}
      {fingerPath(38, -38, 94, 19, pinkyCurl)}

      {/* Palm body */}
      <path
        d="M -46 44 Q -58 0 -46 -46 Q 0 -58 46 -38 Q 58 6 44 44 Z"
        fill={`url(#${skinGradId})`}
        stroke={ink}
        strokeWidth={2.2}
        strokeOpacity={0.74}
        strokeLinejoin="round"
      />
      {/* Thenar palm shading */}
      <path d="M -38 28 Q -18 36 12 24 Q -10 12 -32 -4 Z" fill="#7D4E38" opacity={0.2} />

      {/* Articulated thumb */}
      <g transform={`rotate(${-32 + curl * 38} -44 18)`}>
        <path
          d="M -48 22 Q -96 -6 -98 -44 Q -96 -58 -82 -56 Q -64 -38 -36 -4 Z"
          fill={`url(#${skinGradId})`}
          stroke={ink}
          strokeWidth={2.2}
          strokeOpacity={0.74}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
};

/**
 * Brushed steel Indian tumbler on sill/table with circular rim.
 */
export const SteelTumbler: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  highlightShift?: number;
  circleInsideRim?: number;
}> = ({ cx, cy, scale = 1, highlightShift = 0, circleInsideRim = 0 }) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
    <ellipse cx={14} cy={148} rx={92} ry={22} fill={GUNAS_PALETTE.indigoDeep} opacity={0.22} />
    {/* Tapered steel body */}
    <path
      d="M -78 -110 L -56 138 Q 0 156 56 138 L 78 -110 Z"
      fill="#8B99AA"
      stroke={GUNAS_PALETTE.indigoDeep}
      strokeWidth={3.5}
    />
    {/* Vertical brushed highlight */}
    <path
      d={`M ${-34 + highlightShift * 18} -100 L ${-24 + highlightShift * 14} 142 L ${-6 + highlightShift * 14} 144 L ${-12 + highlightShift * 18} -100 Z`}
      fill={GUNAS_PALETTE.paperLight}
      opacity={0.42}
    />
    {/* Upper rim ellipse */}
    <ellipse
      cx={0}
      cy={-110}
      rx={78}
      ry={24}
      fill={GUNAS_PALETTE.indigo}
      stroke={GUNAS_PALETTE.paperLight}
      strokeWidth={3.5}
    />
    {/* Water / reflection surface */}
    <ellipse cx={0} cy={-98} rx={68} ry={17} fill={GUNAS_PALETTE.indigoSoft} />
    {circleInsideRim > 0.01 && (
      <ellipse
        cx={0}
        cy={-106}
        rx={52 * circleInsideRim}
        ry={14 * circleInsideRim}
        fill={GUNAS_PALETTE.paperLight}
        fillOpacity={0.28 * circleInsideRim}
        stroke={GUNAS_PALETTE.paperLight}
        strokeWidth={3}
        opacity={circleInsideRim}
      />
    )}
  </g>
);

/**
 * Contemporary smartphone with reflective glass rectangle.
 */
export const PhoneGlass: React.FC<{
  x: number;
  y: number;
  width?: number;
  height?: number;
  rotation?: number;
  screenGlow?: number;
  children?: React.ReactNode;
}> = ({ x, y, width = 230, height = 430, rotation = 0, screenGlow = 0, children }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotation})`}>
    {/* Drop shadow on cotton sheet */}
    <rect
      x={-width / 2 + 12}
      y={-height / 2 + 18}
      width={width}
      height={height}
      rx={28}
      fill={GUNAS_PALETTE.indigoDeep}
      opacity={0.28}
    />
    {/* Chassis */}
    <rect
      x={-width / 2}
      y={-height / 2}
      width={width}
      height={height}
      rx={26}
      fill={GUNAS_PALETTE.charcoal}
      stroke={GUNAS_PALETTE.indigoDeep}
      strokeWidth={4}
    />
    {/* Glass display */}
    <rect
      x={-width / 2 + 12}
      y={-height / 2 + 16}
      width={width - 24}
      height={height - 32}
      rx={18}
      fill={screenGlow > 0.05 ? GUNAS_PALETTE.indigoSoft : GUNAS_PALETTE.indigoDeep}
    />
    {screenGlow > 0.01 && (
      <rect
        x={-width / 2 + 12}
        y={-height / 2 + 16}
        width={width - 24}
        height={height - 32}
        rx={18}
        fill={GUNAS_PALETTE.paperLight}
        opacity={0.14 * screenGlow}
      />
    )}
    {/* Diagonal glass specular reflection */}
    <polygon
      points={`${-width / 2 + 24},${-height / 2 + 24} ${width / 2 - 40},${-height / 2 + 24} ${-width / 2 + 24},${-height / 2 + 180}`}
      fill={GUNAS_PALETTE.paperLight}
      opacity={0.09}
    />
    {children}
  </g>
);

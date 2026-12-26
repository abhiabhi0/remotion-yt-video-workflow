import React from 'react';
import { GUNAS_PALETTE } from './theme';

const INK = GUNAS_PALETTE.ink;

/**
 * 1. Contemporary Indian apartment window with wrought-iron lotus grille and terrazzo sill.
 */
export const IndianGrilleWindowSVG: React.FC<{
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  darkMode?: boolean;
  shadowShiftX?: number;
  sunOpacity?: number;
}> = ({ x = 340, y = 120, w = 1240, h = 640, darkMode = false, shadowShiftX = 0, sunOpacity = 0.28 }) => {
  const skyFill = darkMode ? '#1C2944' : '#DCE4E9';
  const barStroke = darkMode ? '#101628' : '#2C2623';
  const frameFill = darkMode ? '#22314F' : '#F4EAD5';

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={frameFill} stroke={INK} strokeWidth={2.5} strokeOpacity={0.65} />
      <rect x={x + 22} y={y + 22} width={w - 44} height={h - 44} fill={skyFill} opacity={darkMode ? 0.85 : 0.72} />

      {/* Subtle distant sunlit haze inside window */}
      {!darkMode && (
        <ellipse cx={x + w * 0.65} cy={y + h * 0.35} rx={w * 0.36} ry={h * 0.32} fill="#FAF2DC" opacity={0.55} />
      )}

      {/* Vertical iron grille bars */}
      {[0.2, 0.4, 0.6, 0.8].map((frac, idx) => {
        const gx = x + 22 + (w - 44) * frac;
        return (
          <line
            key={gx}
            x1={gx}
            y1={y + 22}
            x2={gx}
            y2={y + h - 22}
            stroke={barStroke}
            strokeWidth={8}
            opacity={idx === 2 ? 0.82 : 0.76}
          />
        );
      })}
      {/* Horizontal transom rails */}
      <line
        x1={x + 22}
        y1={y + h * 0.34}
        x2={x + w - 22}
        y2={y + h * 0.34}
        stroke={barStroke}
        strokeWidth={7}
        opacity={0.78}
      />
      <line
        x1={x + 22}
        y1={y + h * 0.68}
        x2={x + w - 22}
        y2={y + h * 0.68}
        stroke={barStroke}
        strokeWidth={7}
        opacity={0.78}
      />

      {/* Lotus-petal scroll accents on top row */}
      {[0.3, 0.5, 0.7].map((frac) => {
        const cx = x + 22 + (w - 44) * frac;
        return (
          <path
            key={cx}
            d={`M ${cx} ${y + 62} Q ${cx + 28} ${y + 130} ${cx} ${y + h * 0.34} Q ${cx - 28} ${y + 130} ${cx} ${y + 62} Z`}
            fill="none"
            stroke={barStroke}
            strokeWidth={4}
            opacity={0.68}
          />
        );
      })}

      {/* Diagonal morning daylight cast across room */}
      {sunOpacity > 0.01 && (
        <g opacity={sunOpacity}>
          {[0, 1, 2].map((i) => (
            <polygon
              key={i}
              points={`${x + 160 + i * 280 + shadowShiftX * 0.15},${y + 30} ${x + 310 + i * 280 + shadowShiftX * 0.15},${y + 30} ${x + 120 + i * 280 + shadowShiftX},${y + h + 210} ${x - 30 + i * 280 + shadowShiftX},${y + h + 210}`}
              fill={darkMode ? '#D8BE93' : '#FAF1DA'}
            />
          ))}
        </g>
      )}

      {/* Terrazzo sill */}
      <rect
        x={x - 90}
        y={y + h - 18}
        width={w + 180}
        height={96}
        rx={4}
        fill={darkMode ? '#263552' : '#DFCFAF'}
        stroke={INK}
        strokeWidth={2}
        strokeOpacity={0.65}
      />
      {!darkMode &&
        Array.from({ length: 24 }, (_, i) => (
          <circle
            key={i}
            cx={x - 50 + ((i * 179) % (w + 100))}
            cy={y + h + ((i * 31) % 60)}
            r={2.4 + (i % 3)}
            fill={i % 3 === 0 ? GUNAS_PALETTE.vermilion : i % 2 === 0 ? GUNAS_PALETTE.teal : GUNAS_PALETTE.earth}
            opacity={0.36}
          />
        ))}
    </g>
  );
};

/**
 * 2. Scalloped Jharokha arch overlooking morning hills, neem branch & perched bird (Sattva scenes).
 */
export const JharokhaArchSVG: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  birdShift?: number;
  sunOpacity?: number;
}> = ({ x = 960, y = 440, scale = 1, birdShift = 0, sunOpacity = 0.42 }) => {
  const uid = React.useId().replace(/:/g, '');
  const skyId = `nv-jharokha-sky-${uid}`;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={skyId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EFE1C5" />
          <stop offset="55%" stopColor="#F9EFE0" />
          <stop offset="100%" stopColor="#E6CA98" />
        </linearGradient>
      </defs>

      {/* Outer carved sandstone cusp border */}
      <path
        d="M -255 245 L -255 -135 Q -255 -210 -175 -228 Q -128 -282 -64 -268 Q 0 -322 64 -268 Q 128 -282 175 -228 Q 255 -210 255 -135 L 255 245 Z"
        fill="#DEC9A5"
        stroke={GUNAS_PALETTE.turmeric}
        strokeWidth={2.5}
      />
      <path
        d="M -235 230 L -235 -126 Q -235 -194 -162 -212 Q -120 -260 -60 -248 Q 0 -298 60 -248 Q 120 -260 162 -212 Q 235 -194 235 -126 L 235 230 Z"
        fill={`url(#${skyId})`}
        stroke={INK}
        strokeWidth={1.4}
        strokeOpacity={0.55}
      />

      {/* Morning distant hills & greenery */}
      <path d="M -235 182 Q -95 112 45 162 Q 150 138 235 174 L 235 230 L -235 230 Z" fill="#8EA398" opacity={0.44} />
      <ellipse cx={-95} cy={145} rx={120} ry={45} fill={GUNAS_PALETTE.tealSoft} opacity={0.3} />

      {/* Neem branch & perched sunbird */}
      <path d="M 65 -140 Q 155 -172 235 -210" fill="none" stroke={GUNAS_PALETTE.earth} strokeWidth={3.2} />
      <ellipse cx={118} cy={-168} rx={16} ry={6} transform="rotate(-24 118 -168)" fill={GUNAS_PALETTE.teal} opacity={0.78} />
      <ellipse
        cx={175}
        cy={-194}
        rx={18}
        ry={7}
        transform="rotate(-14 175 -194)"
        fill={GUNAS_PALETTE.tealSoft}
        opacity={0.78}
      />
      <g transform={`translate(148, ${-212 - birdShift * 6}) rotate(${birdShift * 5})`}>
        <ellipse cx={0} cy={0} rx={14} ry={7.5} transform="rotate(-18)" fill={GUNAS_PALETTE.earth} />
        <circle cx={-12} cy={-6} r={5.2} fill={GUNAS_PALETTE.earth} />
        <path d="M -17 -6 L -24 -4 M 10 3 L 24 11" stroke={GUNAS_PALETTE.earth} strokeWidth={2.2} />
      </g>

      {/* Carved window sill & floor sunlight */}
      <rect
        x={-268}
        y={230}
        width={536}
        height={24}
        rx={3}
        fill="#D5BE97"
        stroke={INK}
        strokeWidth={1.3}
        strokeOpacity={0.45}
      />
      {sunOpacity > 0.01 && <polygon points="-235,254 235,254 320,620 -320,620" fill="#FAF2DE" opacity={sunOpacity} />}
    </g>
  );
};

/**
 * 3. Indian suburban commuter train carriage with barred steel windows & passenger silhouettes.
 */
export const SuburbanTrainSVG: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  tiltDeg?: number;
  length?: number;
}> = ({ x = 960, y = 540, scale = 1, tiltDeg = 0, length = 760 }) => {
  const winCount = Math.max(3, Math.floor(length / 138));
  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${tiltDeg}) scale(${scale})`}
      stroke={INK}
      strokeWidth={1.6}
      strokeOpacity={0.72}
    >
      <rect x={-length / 2} y={-92} width={length} height={184} rx={16} fill="#CBD6DF" />
      <rect x={-length / 2} y={32} width={length} height={18} fill={GUNAS_PALETTE.vermilion} stroke="none" />
      <rect x={-length / 2} y={50} width={length} height={8} fill={GUNAS_PALETTE.turmeric} opacity={0.62} stroke="none" />
      {Array.from({ length: winCount }, (_, i) => {
        const wx = -length / 2 + 34 + i * ((length - 68) / winCount);
        return (
          <g key={i}>
            <rect x={wx} y={-64} width={92} height={74} rx={9} fill={GUNAS_PALETTE.indigo} opacity={0.86} />
            <line x1={wx + 30} y1={-64} x2={wx + 30} y2={10} stroke="#9AA8B5" strokeWidth={1.6} />
            <line x1={wx + 62} y1={-64} x2={wx + 62} y2={10} stroke="#9AA8B5" strokeWidth={1.6} />
            {i % 2 === 0 && (
              <>
                <circle cx={wx + 46} cy={-30} r={10} fill={GUNAS_PALETTE.paperShadow} opacity={0.55} stroke="none" />
                <path
                  d={`M ${wx + 32} 10 C ${wx + 34} -14, ${wx + 58} -14, ${wx + 60} 10 Z`}
                  fill={GUNAS_PALETTE.paperShadow}
                  opacity={0.5}
                  stroke="none"
                />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};

/**
 * 4. Two expressive Indian conversational figures (optional turnAway motion for replay beats).
 */
export const ConversingPortraitsSVG: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  turnAway?: number; // 0 = facing inward, 1 = right figure turned away
  opacity?: number;
}> = ({ x = 960, y = 540, scale = 1, turnAway = 0, opacity = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
    {/* Left speaker in Indigo */}
    <path d="M -92 64 C -86 6, -60 -12, -38 -10 C -18 -8, -12 24, -10 64 Z" fill={GUNAS_PALETTE.indigo} opacity={0.92} />
    <path
      d="M -62 -38 C -64 -62, -32 -66, -28 -40 C -27 -24, -38 -12, -50 -14 C -60 -16, -62 -28, -62 -38 Z"
      fill={GUNAS_PALETTE.indigo}
    />
    <path d="M -22 18 Q -2 6 12 -4" fill="none" stroke={GUNAS_PALETTE.indigo} strokeWidth={5.5} strokeLinecap="round" />

    {/* Right speaker in Earth Brown, turning subtly away as memory replays */}
    <g transform={`translate(${turnAway * 26}, 0)`}>
      <path d="M 18 64 C 22 6, 48 -8, 68 -6 C 88 -4, 92 26, 88 64 Z" fill={GUNAS_PALETTE.earth} opacity={0.92} />
      <path
        d="M 40 -34 C 38 -58, 70 -62, 72 -36 C 73 -20, 60 -10, 48 -12 C 40 -14, 40 -24, 40 -34 Z"
        fill={GUNAS_PALETTE.earth}
      />
      <path
        d={`M ${30 + turnAway * 18} 18 L ${8 + turnAway * 22} 4`}
        stroke={GUNAS_PALETTE.earth}
        strokeWidth={5.5}
        strokeLinecap="round"
      />
    </g>

    {/* Editorial dialogue bubble */}
    <path
      d="M -42 -98 Q 4 -128 50 -98 Q 56 -74 12 -70 L -4 -56 L -8 -70 Q -46 -74 -42 -98 Z"
      fill={GUNAS_PALETTE.paperLight}
      stroke={INK}
      strokeWidth={1.6}
      strokeOpacity={0.7}
    />
    <line x1={-22} y1={-96} x2={28} y2={-96} stroke={GUNAS_PALETTE.vermilion} strokeWidth={2.5} />
    <line x1={-18} y1={-84} x2={20} y2={-84} stroke={GUNAS_PALETTE.earth} strokeWidth={1.8} opacity={0.62} />
  </g>
);

/**
 * 5. Painterly pure-SVG Ocean & Leaping Dolphins Metaphor (Act 6, Beats 57-58).
 * Replaces geometric crescent fins with organic arched anatomy and painterly Muted Teal swells.
 */
export const DolphinOceanSVG: React.FC<{
  ballX: number;
  ballY: number;
  showBall?: boolean;
  showDolphins?: boolean;
  dolphinProgress?: number;
  splashProgress?: number;
  wavePhase?: number;
}> = ({ ballX, ballY, showBall = true, showDolphins = false, dolphinProgress = 0, splashProgress = 0, wavePhase = 0 }) => {
  const uid = React.useId().replace(/:/g, '');
  const seaGradId = `nv-dolphin-sea-${uid}`;
  const deepSeaGradId = `nv-dolphin-deep-${uid}`;
  const ballId = `nv-dolphin-ball-${uid}`;

  return (
    <g>
      <defs>
        <linearGradient id={seaGradId} x1="0%" y1="0%" x2="100%" y2="30%">
          <stop offset="0%" stopColor={GUNAS_PALETTE.teal} />
          <stop offset="52%" stopColor="#264D53" />
          <stop offset="100%" stopColor={GUNAS_PALETTE.indigo} />
        </linearGradient>
        <linearGradient id={deepSeaGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={GUNAS_PALETTE.indigo} stopOpacity="0.45" />
          <stop offset="100%" stopColor={GUNAS_PALETTE.indigoDeep} stopOpacity="0.95" />
        </linearGradient>
        <radialGradient id={ballId} cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FCF6E8" />
          <stop offset="65%" stopColor={GUNAS_PALETTE.turmericSoft} />
          <stop offset="100%" stopColor={GUNAS_PALETTE.saffron} />
        </radialGradient>
      </defs>

      {/* Far horizon mist band */}
      <path d="M 0 650 Q 480 618 960 645 T 1920 635 L 1920 710 L 0 710 Z" fill={GUNAS_PALETTE.tealSoft} opacity={0.35} />

      {/* Midground ocean swell */}
      <path
        d={`M 0 676 Q ${320 + wavePhase} 635 640 676 T 1280 676 T 1920 676 L 1920 1080 L 0 1080 Z`}
        fill={`url(#${seaGradId})`}
      />

      {/* Leaping dolphins only when narration speaks the analogy */}
      {showDolphins && (
        <g opacity={Math.min(1, dolphinProgress * 6, (1 - dolphinProgress) * 6)}>
          {[
            { offset: 0, scale: 1.15, phaseOffset: 0 },
            { offset: 330, scale: 0.94, phaseOffset: 0.1 },
          ].map(({ offset, scale, phaseOffset }, idx) => {
            const dp = Math.max(0, Math.min(1, (dolphinProgress - phaseOffset) / (1 - phaseOffset)));
            const dx = 740 + offset + dp * 195;
            const dy = 758 - 4 * dp * (1 - dp) * (235 - idx * 32);
            const rot = -34 + dp * 68;
            return (
              <g key={idx} transform={`translate(${dx}, ${dy}) rotate(${rot}) scale(${scale})`}>
                {/* Sculpted curved dolphin body + dorsal fin + sleek fluke */}
                <path
                  d="M -112 18 C -72 -28, -8 -44, 48 -24 C 84 -12, 114 -4, 134 6 C 118 14, 96 14, 72 12 C 30 6, -34 10, -86 30 L -116 48 L -102 22 L -126 14 Z"
                  fill="#23374F"
                  stroke="#E8DFCD"
                  strokeWidth={1.6}
                  strokeOpacity={0.68}
                  strokeLinejoin="round"
                />
                {/* Dorsal fin */}
                <path
                  d="M 8 -27 Q -23 -69 -51 -59 Q -38 -48 -46 -23"
                  fill="#1B2A3E"
                  stroke="#E8DFCD"
                  strokeWidth={1.2}
                  strokeOpacity={0.5}
                />
                <circle cx={83} cy={-6} r={3.4} fill="#F9EDCC" />
                <path d="M 36 3 Q 40 29 0 40 L 19 4" fill="#142B40" />
                {/* Ventral morning belly sheen */}
                <path d="M -46 18 C -10 2, 42 2, 86 10 C 46 16, -8 18, -46 18 Z" fill="#8EA8A8" opacity={0.48} />
              </g>
            );
          })}
        </g>
      )}

      {/* Rolling golden-ivory ball */}
      {showBall && (
        <g>
          <circle
            cx={ballX}
            cy={ballY}
            r={34}
            fill={`url(#${ballId})`}
            stroke={INK}
            strokeWidth={1.8}
            strokeOpacity={0.65}
          />
          <ellipse
            cx={ballX - 10}
            cy={ballY - 12}
            rx={9}
            ry={5}
            transform={`rotate(-30 ${ballX - 10} ${ballY - 12})`}
            fill="#FFFFFF"
            opacity={0.6}
          />
        </g>
      )}

      {/* Foreground breaking swell layer occluding base of dolphins naturally */}
      <path
        d={`M 0 742 Q ${380 - wavePhase} 702 760 742 T 1520 742 T 1920 742 L 1920 1080 L 0 1080 Z`}
        fill={`url(#${deepSeaGradId})`}
      />

      {/* Organic sunlit water surface glints */}
      <g stroke={GUNAS_PALETTE.paperLight} strokeLinecap="round" fill="none" opacity={0.42}>
        <path d="M 240 718 Q 380 710 510 720" strokeWidth={2.2} />
        <path d="M 880 755 Q 1080 745 1260 758" strokeWidth={2.5} />
        <path d="M 1420 792 Q 1600 784 1760 794" strokeWidth={2.1} />
      </g>

      {/* Splash ripple matching cup rim in next beat */}
      {splashProgress > 0.01 && (
        <g transform="translate(1380, 680)">
          <ellipse
            rx={36 + splashProgress * 82}
            ry={12 + splashProgress * 22}
            fill="none"
            stroke={GUNAS_PALETTE.paperLight}
            strokeWidth={3.2}
            opacity={1 - splashProgress * 0.25}
          />
          {[-28, 0, 28].map((ox, i) => (
            <circle
              key={i}
              cx={ox * splashProgress}
              cy={-splashProgress * (46 - Math.abs(ox) * 0.5)}
              r={4.5}
              fill={GUNAS_PALETTE.paperLight}
              opacity={1 - splashProgress}
            />
          ))}
        </g>
      )}
    </g>
  );
};

/**
 * 6. Moody Chiaroscuro Desk & Hanging Brass Lamp (Acts 4 Tamas & 6 Sadhana Desk beats).
 */
export const ChiaroscuroDeskSVG: React.FC<{
  lampGlow?: number;
  pageCurl?: number;
}> = ({ lampGlow = 0.85, pageCurl = 0 }) => {
  const uid = React.useId().replace(/:/g, '');
  const beamId = `nv-desk-beam-${uid}`;
  const woodId = `nv-desk-wood-${uid}`;

  return (
    <g>
      <defs>
        <linearGradient id={beamId} x1="0%" y1="0%" x2="25%" y2="100%">
          <stop offset="0%" stopColor="#FAF0D8" stopOpacity={0.44 * lampGlow} />
          <stop offset="65%" stopColor={GUNAS_PALETTE.saffron} stopOpacity={0.14 * lampGlow} />
          <stop offset="100%" stopColor="#292523" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={woodId} x1="0%" y1="0%" x2="100%" y2="30%">
          <stop offset="0%" stopColor="#906447" />
          <stop offset="55%" stopColor="#724A37" />
          <stop offset="100%" stopColor="#4A2F22" />
        </linearGradient>
      </defs>

      {/* Hanging brass & iron pendant lamp placed cleanly below upper emphasis zone */}
      <line x1={1060} y1={0} x2={1060} y2={232} stroke="#171312" strokeWidth={4} />
      <path
        d="M 985 268 C 1005 228, 1115 228, 1135 268 Z"
        fill="#3B2E28"
        stroke={GUNAS_PALETTE.turmeric}
        strokeWidth={1.6}
      />
      <ellipse cx={1060} cy={270} rx={48} ry={9} fill="#F9E5BE" opacity={0.92 * lampGlow} />

      {/* Warm conical light across desk */}
      <polygon points="988,270 1132,270 1620,960 460,960" fill={`url(#${beamId})`} />

      {/* Perspective teak desk plane */}
      <polygon
        points="140,680 1780,680 1920,1080 0,1080"
        fill={`url(#${woodId})`}
        stroke={INK}
        strokeWidth={2.5}
        strokeOpacity={0.7}
      />
      <line x1={140} y1={680} x2={1780} y2={680} stroke="#A87A5C" strokeWidth={2.5} opacity={0.65} />

      {/* Open bound diary on desk left-center */}
      <g transform="translate(690, 770) rotate(-3)">
        <ellipse cx={0} cy={52} rx={165} ry={28} fill="#14100F" opacity={0.42} />
        <path
          d={`M -148 -68 L 148 -68 L 148 ${74 - pageCurl * 36} L ${148 - pageCurl * 42} 74 L -148 74 Z`}
          fill={GUNAS_PALETTE.paperLight}
          stroke={INK}
          strokeWidth={1.8}
        />
        <line x1={0} y1={-68} x2={0} y2={74} stroke={GUNAS_PALETTE.earth} strokeWidth={2.4} />
        <line x1={-122} y1={-32} x2={-22} y2={-32} stroke={INK} strokeWidth={2} opacity={0.65} />
        <line x1={-122} y1={-8} x2={-28} y2={-8} stroke={INK} strokeWidth={1.6} opacity={0.48} />
        <line x1={22} y1={-32} x2={122} y2={-32} stroke={GUNAS_PALETTE.vermilion} strokeWidth={2.2} opacity={0.72} />
        <line x1={22} y1={-8} x2={112} y2={-8} stroke={INK} strokeWidth={1.6} opacity={0.48} />
      </g>

      {/* Stacked folders & brass fountain pen on right */}
      <rect
        x={1150}
        y={735}
        width={175}
        height={115}
        rx={4}
        transform="rotate(-6 1150 735)"
        fill="#5E4032"
        stroke={INK}
        strokeWidth={1.8}
      />
      <rect
        x={1164}
        y={725}
        width={165}
        height={106}
        rx={4}
        transform="rotate(-3 1164 725)"
        fill="#79513D"
        stroke={INK}
        strokeWidth={1.5}
      />
      <line x1={985} y1={812} x2={1068} y2={764} stroke={GUNAS_PALETTE.turmeric} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/**
 * 7. Expansive Luminous Dawn River Horizon (used in contemplation & final Liberation stillness).
 */
export const RiverDawnHorizonSVG: React.FC<{
  mistOpacity?: number;
  time?: number;
}> = ({ mistOpacity = 0.55, time = 0 }) => {
  const uid = React.useId().replace(/:/g, '');
  const riverId = `nv-dawn-river-${uid}`;
  const haloId = `nv-dawn-sky-halo-${uid}`;

  return (
    <g>
      <defs>
        <radialGradient id={haloId} cx="62%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#FCF6E8" stopOpacity="0.72" />
          <stop offset="65%" stopColor="#F5E9D0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F2E6CE" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={riverId} x1="0%" y1="0%" x2="100%" y2="35%">
          <stop offset="0%" stopColor="#2E615E" stopOpacity="0.88" />
          <stop offset="40%" stopColor="#5C8983" stopOpacity="0.74" />
          <stop offset="72%" stopColor="#DFC69C" stopOpacity="0.84" />
          <stop offset="100%" stopColor="#356B68" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <rect width={1920} height={700} fill={`url(#${haloId})`} />

      {/* Hazy Aravalli-inspired distant horizon ridges */}
      <g opacity={0.48}>
        <path d="M 0 475 Q 340 390 720 445 T 1460 430 T 1920 455 L 1920 560 L 0 560 Z" fill="#C9BC9E" />
        <path d="M 0 500 Q 420 442 880 486 T 1920 474 L 1920 570 L 0 570 Z" fill="#95A599" />
      </g>

      {/* River & golden sand banks (bank gently sloping toward right shore so left sky stays clear for final typography) */}
      <path d="M 0 544 Q 520 510 1080 540 T 1920 520 L 1920 1080 L 0 1080 Z" fill={`url(#${riverId})`} />
      <path
        d="M 1920 685 Q 1440 655 1060 855 Q 840 965 540 1080 L 1920 1080 Z"
        fill={GUNAS_PALETTE.paperShadow}
        opacity={0.92}
      />
      <path d="M 0 555 Q 380 525 740 545 Q 440 605 0 622 Z" fill={GUNAS_PALETTE.paperShadow} opacity={0.72} />

      {/* Broken golden light ripples */}
      <g stroke={GUNAS_PALETTE.paperLight} strokeLinecap="round" fill="none" opacity={mistOpacity}>
        {[
          { x1: 220, x2: 460, y: 576, w: 2.2 },
          { x1: 540, x2: 880, y: 602, w: 2.5 },
          { x1: 280, x2: 520, y: 642, w: 2 },
          { x1: 680, x2: 1040, y: 678, w: 2.8 },
          { x1: 360, x2: 640, y: 735, w: 2.4 },
          { x1: 580, x2: 920, y: 790, w: 2.6 },
        ].map((r, i) => (
          <path
            key={i}
            transform={`translate(${Math.sin(time * 0.036 + i) * 29} 0)`}
            d={`M ${r.x1} ${r.y} Q ${(r.x1 + r.x2) / 2} ${r.y - 5} ${r.x2} ${r.y + 3}`}
            strokeWidth={r.w}
          />
        ))}
      </g>

      {/* Foreground swaying reeds on right bank */}
      <g>
        {Array.from({ length: 20 }, (_, i) => {
          const rx = 1520 + i * 19;
          const h = 155 + ((i * 37) % 120);
          const curve = 11 * Math.sin(time * 0.044 + i * 0.24) + (i % 2 === 0 ? -1 : 1) * (15 + ((i * 11) % 22));
          return (
            <path
              key={i}
              d={`M ${rx} 1080 Q ${rx + curve * 0.42} ${1080 - h * 0.55} ${rx + curve} ${1080 - h}`}
              fill="none"
              stroke={i % 3 === 0 ? GUNAS_PALETTE.teal : GUNAS_PALETTE.earth}
              strokeWidth={1.8 + (i % 2)}
              opacity={0.7}
            />
          );
        })}
      </g>
    </g>
  );
};

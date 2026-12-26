import React from 'react';
import { NeoVedantaDefs, NV_PALETTE, TexturedPaperGround } from './NeoVedantaDefs';
import {
  HandPose,
  ProtagonistBackStanding,
  ProtagonistPortrait,
  ProtagonistReaching,
  ProtagonistSeatedCharpai,
  ProtagonistSeatedMat,
  ProtagonistSleeping,
  ProtagonistWalkingStairs,
  TamasShadowFigure,
} from './ProtagonistSVG';

const SERIF = "'Cormorant Garamond', Georgia, 'Nirmala UI', serif";
const SANS = "'Manrope', 'Segoe UI', system-ui, sans-serif";
const INK = '#3D271E';

/**
 * Character Reference Sheet (1920x1080, 100% pure SVG).
 */
export const CharacterReferenceSheetSVG: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
    <NeoVedantaDefs idPrefix="cs" />
    <TexturedPaperGround idPrefix="cs" />

    {/* Subtle miniature rule framing */}
    <rect x="44" y="40" width="1832" height="1000" fill="none" stroke={NV_PALETTE.gold} strokeWidth="2" opacity="0.65" />
    <rect x="54" y="50" width="1812" height="980" fill="none" stroke={NV_PALETTE.charcoal} strokeWidth="1" opacity="0.22" />

    {/* Editorial sheet header & palette chips */}
    <text x="86" y="102" fill={NV_PALETTE.indigo} fontFamily={SERIF} fontSize="34" fontStyle="italic">
      Protagonist Study · Contemporary Indian Male (mid-30s)
    </text>
    <text x="88" y="132" fill={NV_PALETTE.earth} fontFamily={SANS} fontSize="14" letterSpacing="2">
      KHADI COTTON TEE · CHARCOAL-INDIGO LINEN · NATURAL HAIR &amp; BEARD · ARTICULATED HANDS &amp; FEET
    </text>

    {/* Subtle ground cast planes under full figures */}
    <ellipse cx="740" cy="872" rx="220" ry="30" fill={NV_PALETTE.sand} opacity="0.34" filter="url(#cs-soft-blur)" />
    <ellipse cx="1195" cy="912" rx="145" ry="26" fill={NV_PALETTE.sand} opacity="0.34" filter="url(#cs-soft-blur)" />
    <ellipse cx="1615" cy="912" rx="145" ry="26" fill={NV_PALETTE.sand} opacity="0.34" filter="url(#cs-soft-blur)" />

    <ProtagonistPortrait idPrefix="cs" x={305} y={370} scale={1.3} />
    <ProtagonistSeatedMat idPrefix="cs" x={740} y={645} scale={1.12} />
    <ProtagonistReaching idPrefix="cs" x={1185} y={565} scale={1.34} />
    <ProtagonistBackStanding idPrefix="cs" x={1615} y={565} scale={1.34} />

    {/* Articulated hand studies inset top-right */}
    <g transform="translate(1520, 145)">
      <rect x="-125" y="-54" width="380" height="124" rx="8" fill={NV_PALETTE.ivoryLight} opacity="0.58" stroke={NV_PALETTE.gold} strokeWidth="1.2" />
      <HandPose idPrefix="cs" x={-48} y={6} pose="reach" scale={1.32} />
      <HandPose idPrefix="cs" x={86} y={4} pose="knee" scale={1.32} />
      <HandPose idPrefix="cs" x={198} y={-8} pose="relaxed" scale={1.32} />
      <text x="65" y="54" textAnchor="middle" fill={NV_PALETTE.earth} fontFamily={SANS} fontSize="11.5" letterSpacing="2.2">
        ARTICULATED HAND VOCABULARY
      </text>
    </g>

    <g fill={NV_PALETTE.earth} fontFamily={SANS} fontSize="15" letterSpacing="3" textAnchor="middle" fontWeight="600">
      <text x="305" y="795">3/4 PORTRAIT</text>
      <text x="740" y="975">SEATED STILLNESS</text>
      <text x="1185" y="975">ARTICULATED REACH</text>
      <text x="1615" y="975">STANDING · HORIZON</text>
    </g>
  </svg>
);

/**
 * Style Frame 1 — THE AWAKENING EYE (100% pure SVG, painterly orbital skin, curved iris waking reflection).
 */
export const StyleFrame1AwakeningEyeSVG: React.FC = () => {
  const pupilR = 62;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
      <NeoVedantaDefs idPrefix="sf1" />
      <defs>
        <radialGradient id="sf1-skin-bg" cx="55%" cy="46%" r="68%">
          <stop offset="0%" stopColor="#C18D6A" />
          <stop offset="42%" stopColor="#946145" />
          <stop offset="78%" stopColor="#623C2C" />
          <stop offset="100%" stopColor="#2F1C15" />
        </radialGradient>
        {/* Soft gradient morning cheek glow (zero sharp circle rim!) */}
        <radialGradient id="sf1-morning-glow" cx="72%" cy="32%" r="55%">
          <stop offset="0%" stopColor="#F5E5C8" stopOpacity="0.28" />
          <stop offset="50%" stopColor="#D6A078" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#D6A078" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sf1-indigo-shade" cx="16%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#182139" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#182139" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#182139" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sf1-socket-depth" cx="50%" cy="50%" r="52%">
          <stop offset="0%" stopColor="#3B1E14" stopOpacity="0.38" />
          <stop offset="62%" stopColor="#522F20" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#522F20" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sf1-sclera" cx="48%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#FAF2E3" />
          <stop offset="65%" stopColor="#E6D6BC" />
          <stop offset="100%" stopColor="#B8A18A" />
        </radialGradient>
        <radialGradient id="sf1-iris" cx="48%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#7C5135" />
          <stop offset="34%" stopColor="#4F2F1E" />
          <stop offset="78%" stopColor="#2A170F" />
          <stop offset="100%" stopColor="#140C08" />
        </radialGradient>
        <clipPath id="sf1-eye-clip">
          <path d="M 380 572 C 600 322, 1180 302, 1520 532 C 1220 755, 620 765, 380 572 Z" />
        </clipPath>
        <clipPath id="sf1-iris-clip">
          <circle cx="0" cy="0" r="204" />
        </clipPath>
      </defs>

      {/* Smooth painterly orbital & cheek skin */}
      <rect width="1920" height="1080" fill="url(#sf1-skin-bg)" />
      <rect width="1920" height="1080" fill="url(#sf1-morning-glow)" />
      <rect width="1920" height="1080" fill="url(#sf1-indigo-shade)" />
      <ellipse cx="950" cy="542" rx="760" ry="330" fill="url(#sf1-socket-depth)" />

      {/* Warm brow-bone highlight & nasal bridge transition */}
      <path d="M 480 410 Q 950 280 1430 398 Q 1080 340 480 410 Z" fill="#D9A886" opacity="0.24" filter="url(#sf1-mist-blur)" />
      <path d="M 210 620 Q 340 730 430 920" fill="none" stroke="#4D2C1E" strokeWidth="18" opacity="0.22" filter="url(#sf1-mist-blur)" />

      {/* Natural Indian eyebrow with dense organic layered hair strokes */}
      <g>
        <path
          d="M 260 318 C 540 165, 1170 155, 1630 300 C 1480 250, 960 220, 310 344 Z"
          fill="#221917"
          opacity="0.54"
          filter="url(#sf1-soft-blur)"
        />
        {Array.from({ length: 124 }, (_, i) => {
          const t = i / 123;
          const bx = 262 + t * 1356;
          const arch = Math.sin(t * Math.PI);
          const by = 322 - arch * 128 + ((i * 7) % 13) - 6;
          const dx = 18 + t * 28 + ((i * 3) % 7);
          const dy = -26 + t * 34 + ((i * 5) % 8);
          return (
            <path
              key={i}
              d={`M ${bx} ${by} Q ${bx + dx * 0.52} ${by + dy * 0.45 - 5} ${bx + dx} ${by + dy}`}
              fill="none"
              stroke={i % 4 === 0 ? '#362722' : '#181312'}
              strokeWidth={1.6 + (i % 3) * 0.7}
              strokeLinecap="round"
              opacity={0.62 + (i % 3) * 0.12}
            />
          );
        })}
      </g>

      {/* Upper eyelid crease fold + gentle outer crow's feet */}
      <path
        d="M 332 496 C 600 264, 1220 248, 1565 474"
        fill="none"
        stroke="#43261A"
        strokeWidth="4.8"
        strokeLinecap="round"
        opacity="0.62"
        filter="url(#sf1-ink-wobble)"
      />
      <path d="M 1538 546 Q 1625 544 1695 524" fill="none" stroke="#533223" strokeWidth="2" opacity="0.28" />
      <path d="M 1546 566 Q 1630 584 1705 588" fill="none" stroke="#533223" strokeWidth="1.8" opacity="0.22" />

      {/* Open eye interior */}
      <g clipPath="url(#sf1-eye-clip)">
        <rect x="340" y="280" width="1240" height="520" fill="url(#sf1-sclera)" />
        {/* Fine scleral capillary whispers & soft tear-duct warmth */}
        <path d="M 460 562 Q 515 548 560 564 M 1368 518 Q 1420 532 1468 515" fill="none" stroke="#A63D32" strokeWidth="1.4" opacity="0.18" />
        <path d="M 378 572 Q 438 524 476 566 Q 438 614 378 572 Z" fill="#B56E5B" opacity="0.88" />
        <ellipse cx="428" cy="566" rx="14" ry="8" fill="#E3B39F" opacity="0.45" />
        {/* Upper eyelid cast shadow across upper cornea & sclera */}
        <path d="M 340 280 L 1580 280 L 1580 438 C 1220 358, 620 368, 340 462 Z" fill="#182139" opacity="0.26" />

        {/* Rich radial Indian iris + spherical waking-world reflection */}
        <g transform="translate(955, 528)">
          <circle cx="0" cy="0" r="204" fill="url(#sf1-iris)" />
          {Array.from({ length: 84 }, (_, i) => {
            const a = (i / 84) * Math.PI * 2;
            const r0 = pupilR + 6 + (i % 5) * 5;
            const r1 = 198 - (i % 4) * 7;
            return (
              <line
                key={i}
                x1={Math.cos(a) * r0}
                y1={Math.sin(a) * r0}
                x2={Math.cos(a) * r1}
                y2={Math.sin(a) * r1}
                stroke={i % 6 === 0 ? NV_PALETTE.gold : i % 3 === 0 ? '#A87450' : '#5E3824'}
                strokeWidth={i % 4 === 0 ? 2 : 1.1}
                opacity={i % 6 === 0 ? 0.36 : 0.44}
              />
            );
          })}
          {/* Organic inner iris collarette ring */}
          <circle cx="0" cy="0" r="114" fill="none" stroke="#C6A15B" strokeWidth="1.8" strokeDasharray="12 5 4 7" opacity="0.42" />

          {/* Reflected waking world inside iris/cornea (arched doorway, sunlit sky, waking human silhouette, city steps) */}
          <g clipPath="url(#sf1-iris-clip)" opacity="0.62">
            {/* Curved arched morning verandah reflection */}
            <path
              d="M -155 -35 C -132 -124, -46 -156, 22 -144 L 8 -46 C -52 -56, -112 -28, -148 16 Z"
              fill="#FBF4E5"
              opacity="0.72"
            />
            {/* Window muntin bars reflected across light */}
            <path d="M -88 -134 Q -62 -88 -54 -44" fill="none" stroke="#8C6B4E" strokeWidth="3.5" opacity="0.55" />
            <path d="M -132 -78 Q -58 -102 12 -96" fill="none" stroke="#8C6B4E" strokeWidth="3.2" opacity="0.55" />

            {/* Lower reflected waking horizon & sunlit doorway/stair suggestion */}
            <path d="M -145 78 Q 0 116 145 76 L 160 190 L -160 190 Z" fill="#C87532" opacity="0.32" />
            <path d="M -98 92 Q -4 114 96 88" fill="none" stroke="#F9F2E4" strokeWidth="2.4" opacity="0.58" />
            <path d="M 30 62 L 92 48 L 106 88 L 40 98 Z" fill="#F2E6CE" opacity="0.44" />
            <path d="M -95 46 L -38 56 L -48 92 L -104 82 Z" fill="#F2E6CE" opacity="0.34" />
          </g>

          <circle cx="0" cy="0" r="202" fill="none" stroke="#150C08" strokeWidth="8.5" opacity="0.9" />
          <circle cx="0" cy="0" r={pupilR} fill="#100F14" />

          {/* Secondary curved corneal highlight & tear-film rim */}
          <path
            d="M -112 -68 A 130 130 0 0 1 -34 -124 Q -28 -96 -62 -72 Q -92 -52 -112 -68 Z"
            fill="#FAF3E4"
            opacity="0.58"
          />
          <circle cx="64" cy="54" r="9" fill="#F2E6CE" opacity="0.48" />
        </g>
      </g>

      {/* Tapered curved upper & fine delicate lower eyelashes seated directly along the cubic Bezier lid rims */}
      <g filter="url(#sf1-ink-wobble)">
        <path d="M 380 572 C 600 322, 1180 302, 1520 532" fill="none" stroke={NV_PALETTE.charcoal} strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 380 572 C 620 765, 1220 755, 1520 532" fill="none" stroke="#54382D" strokeWidth="4.4" strokeLinecap="round" />
        {Array.from({ length: 34 }, (_, i) => {
          const t = 0.08 + (i / 33) * 0.85;
          const u = 1 - t;
          const x0 = u * u * u * 380 + 3 * u * u * t * 600 + 3 * u * t * t * 1180 + t * t * t * 1520;
          const y0 = u * u * u * 572 + 3 * u * u * t * 322 + 3 * u * t * t * 302 + t * t * t * 532;
          const cluster = ((i % 3) - 1) * 5;
          const sweep = (t - 0.22) * 95 + cluster;
          const len = 32 + Math.sin(t * Math.PI) * 42 + (i % 3) * 7;
          return (
            <path
              key={i}
              d={`M ${x0} ${y0} Q ${x0 + sweep * 0.25} ${y0 - len * 0.45} ${x0 + sweep} ${y0 - len}`}
              fill="none"
              stroke="#1B1615"
              strokeWidth={2.2 + (i % 2) * 0.85}
              strokeLinecap="round"
              opacity={0.78}
            />
          );
        })}
        {Array.from({ length: 20 }, (_, i) => {
          const t = 0.16 + (i / 19) * 0.68;
          const u = 1 - t;
          const x0 = u * u * u * 380 + 3 * u * u * t * 620 + 3 * u * t * t * 1220 + t * t * t * 1520;
          const y0 = u * u * u * 572 + 3 * u * u * t * 765 + 3 * u * t * t * 755 + t * t * t * 532;
          const sweep = (t - 0.3) * 38;
          return (
            <path
              key={i}
              d={`M ${x0} ${y0} Q ${x0 + sweep * 0.38} ${y0 + 12} ${x0 + sweep} ${y0 + 22 + (i % 3) * 4}`}
              fill="none"
              stroke="#3B2923"
              strokeWidth={1.45}
              strokeLinecap="round"
              opacity={0.44}
            />
          );
        })}
      </g>

      <path d="M 480 698 C 740 822, 1180 806, 1460 645" fill="none" stroke="#533223" strokeWidth="3.2" opacity="0.28" />
      <rect width="1920" height="1080" filter="url(#sf1-paper-tooth)" opacity="0.62" />
    </svg>
  );
};

/**
 * Style Frame 2 — DREAMLESS SLEEP (100% pure SVG, nocturnal Indian room dissolving cleanly into deep indigo-teal sea).
 */
export const StyleFrame2DreamlessSleepSVG: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
    <NeoVedantaDefs idPrefix="sf2" />
    <defs>
      <linearGradient id="sf2-room-dissolve" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
        <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.95" />
        <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
      <mask id="sf2-sheet-dissolve">
        <rect x="0" y="0" width="1750" height="1080" fill="url(#sf2-room-dissolve)" />
      </mask>
      <radialGradient id="sf2-teal-mist1" cx="68%" cy="44%" r="54%">
        <stop offset="0%" stopColor="#3B7873" stopOpacity="0.48" />
        <stop offset="52%" stopColor="#2A5357" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#182139" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="sf2-teal-mist2" cx="84%" cy="72%" r="48%">
        <stop offset="0%" stopColor="#0E1526" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#0E1526" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Expansive Midnight Indigo void */}
    <rect width="1920" height="1080" fill="url(#sf2-sleep-void)" />

    {/* Feathered atmospheric teal/indigo washes (smooth full-bleed radial gradients) */}
    <rect width="1920" height="1080" fill="url(#sf2-teal-mist1)" />
    <rect width="1920" height="1080" fill="url(#sf2-teal-mist2)" />

    {/* Left-side contemporary Indian bedroom plaster & window shadow */}
    <g mask="url(#sf2-sheet-dissolve)">
      <rect x="0" y="0" width="920" height="820" fill="#233252" opacity="0.45" />
      {/* Subtle wall molding line fading rightward */}
      <line x1="0" y1="685" x2="1120" y2="685" stroke="#141C30" strokeWidth="3" opacity="0.48" />

      {/* Indian iron grille window frame on upper-left & cast moonlight panes */}
      <g opacity="0.58">
        <rect x="52" y="-10" width="540" height="515" fill="#2B3E62" opacity="0.32" stroke="#131B2E" strokeWidth="10" />
        <g stroke="#11182A" strokeWidth="10">
          <line x1="185" y1="-10" x2="185" y2="505" />
          <line x1="325" y1="-10" x2="325" y2="505" />
          <line x1="465" y1="-10" x2="465" y2="505" />
          <line x1="52" y1="165" x2="592" y2="165" />
          <line x1="52" y1="335" x2="592" y2="335" />
        </g>
        {[255, 395].map((gx) => (
          <path
            key={gx}
            d={`M ${gx} 65 Q ${gx + 34} 115 ${gx} 165 Q ${gx - 34} 115 ${gx} 65 Z`}
            fill="none"
            stroke="#11182A"
            strokeWidth="4.5"
          />
        ))}
      </g>

      {/* Diagonal soft moonlight beams */}
      <polygon points="180,260 540,260 860,820 420,820" fill="#D8BE93" opacity="0.06" filter="url(#sf2-soft-blur)" />

      {/* Headboard & mattress dissolving softly rightward */}
      <path d="M 38 610 L 146 610 L 146 840 L 38 840 Z" fill="#1C2741" stroke="#101628" strokeWidth="2.5" />
      <path d="M 40 808 Q 760 792 1620 848 L 1640 1080 L 20 1080 Z" fill="#202D48" stroke="#11182A" strokeWidth="2" />

      <ProtagonistSleeping idPrefix="sf2" x={740} y={710} scale={1.7} />
    </g>

    {/* Subtle warm gold aura softly cradling the sleeper */}
    <ellipse cx="640" cy="690" rx="520" ry="180" fill={NV_PALETTE.gold} opacity="0.1" filter="url(#sf2-mist-blur)" />
    <rect width="1920" height="1080" filter="url(#sf2-paper-tooth)" opacity="0.58" />
  </svg>
);

/**
 * Style Frame 3 — THE RESTLESS MIND (100% pure SVG editorial mental storm vs physical quiet).
 */
export const StyleFrame3RestlessMindSVG: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
    <NeoVedantaDefs idPrefix="sf3" />
    <TexturedPaperGround idPrefix="sf3" />

    {/* Architectural Indian apartment left wall & terrazzo floor */}
    <rect x="0" y="0" width="600" height="745" fill="url(#sf3-plaster-wall)" opacity="0.65" />
    <rect x="0" y="745" width="1920" height="335" fill="url(#sf3-terrazzo)" opacity="0.65" />
    <line x1="600" y1="0" x2="600" y2="745" stroke={NV_PALETTE.sand} strokeWidth="2.5" opacity="0.7" />
    <line x1="0" y1="745" x2="1920" y2="745" stroke={NV_PALETTE.earth} strokeWidth="1.5" opacity="0.28" />

    {/* Sweeping vermilion & saffron gouache currents carrying the mental world */}
    <g filter="url(#sf3-gouache-wash)" opacity="0.78">
      <path d="M 520 510 C 780 240, 1140 110, 1920 120 L 1920 370 C 1220 310, 880 430, 560 560 Z" fill="url(#sf3-rajas-ribbon)" />
      <path d="M 540 580 C 860 660, 1280 830, 1920 670 L 1920 910 C 1240 970, 820 770, 520 620 Z" fill={NV_PALETTE.saffron} opacity="0.42" />
      <path d="M 760 440 C 1060 360, 1460 420, 1920 400 L 1920 580 C 1420 560, 1080 490, 740 520 Z" fill={NV_PALETTE.indigo} opacity="0.2" />
    </g>

    {/* Five finely rendered editorial mental vignettes */}
    <g filter="url(#sf3-ink-wobble)">
      {/* 1. Articulated hand & rolled cotton sleeve reaching toward glowing phone */}
      <g transform="translate(865, 290) rotate(12)">
        <ellipse cx="0" cy="0" rx="85" ry="120" fill="#FFF7E5" opacity="0.24" filter="url(#sf3-soft-blur)" />
        <rect x="-46" y="-84" width="92" height="168" rx="14" fill={NV_PALETTE.charcoal} stroke={INK} strokeWidth="1.8" />
        <rect x="-38" y="-72" width="76" height="144" rx="8" fill={NV_PALETTE.ivoryLight} />
        <rect x="-30" y="-56" width="60" height="22" rx="4" fill={NV_PALETTE.vermilion} opacity="0.82" />
        <line x1="-26" y1="-22" x2="26" y2="-22" stroke={NV_PALETTE.earth} strokeWidth="2.5" opacity="0.55" />
        <line x1="-26" y1="-8" x2="18" y2="-8" stroke={NV_PALETTE.sand} strokeWidth="2.2" />
        <line x1="-26" y1="8" x2="22" y2="8" stroke={NV_PALETTE.sand} strokeWidth="2.2" />
      </g>
      <path d="M 605 426 L 675 376 L 705 408 L 636 458 Z" fill={`url(#sf3-cotton-ivory)`} stroke={INK} strokeWidth="1.4" strokeOpacity={0.65} />
      <path d="M 678 380 Q 736 336 782 308 L 796 324 Q 748 366 700 404 Z" fill={`url(#sf3-skin-lit)`} stroke={INK} strokeWidth="1.4" strokeOpacity={0.68} />
      <HandPose idPrefix="sf3" x={796} y={310} rotation={-22} pose="reach" scale={0.94} />

      {/* 2. Nuanced editorial portraits conversing inside speech arcs */}
      <g transform="translate(1155, 275)" opacity="0.92">
        <path d="M -86 58 C -80 4, -56 -12, -36 -10 C -18 -8, -12 20, -10 58 Z" fill={NV_PALETTE.indigo} opacity="0.9" />
        <path d="M -58 -36 C -60 -58, -30 -62, -26 -38 C -25 -22, -36 -12, -48 -14 C -58 -16, -58 -26, -58 -36 Z" fill={NV_PALETTE.indigo} />
        <path d="M -20 18 Q 0 6 10 -4" fill="none" stroke={NV_PALETTE.indigo} strokeWidth="5.5" strokeLinecap="round" />

        <path d="M 18 58 C 22 4, 46 -8, 66 -6 C 84 -4, 88 22, 84 58 Z" fill={NV_PALETTE.earth} opacity="0.92" />
        <path d="M 38 -32 C 36 -54, 66 -58, 68 -34 C 69 -20, 58 -10, 46 -12 C 38 -14, 38 -22, 38 -32 Z" fill={NV_PALETTE.earth} />
        <path d="M 30 18 L 6 4" stroke={NV_PALETTE.earth} strokeWidth="5.5" strokeLinecap="round" />

        <path d="M -40 -94 Q 4 -124 48 -94 Q 54 -72 12 -68 L -4 -54 L -8 -68 Q -44 -72 -40 -94 Z" fill={NV_PALETTE.ivoryLight} stroke={INK} strokeWidth="1.5" strokeOpacity={0.7} />
        <line x1="-22" y1="-92" x2="26" y2="-92" stroke={NV_PALETTE.vermilion} strokeWidth="2.2" />
        <line x1="-18" y1="-80" x2="18" y2="-80" stroke={NV_PALETTE.earth} strokeWidth="1.8" opacity="0.6" />
      </g>

      {/* 3. Architectural stairwell with iron balusters & miniature ascending figure */}
      <g transform="translate(1330, 230)">
        <g stroke={INK} strokeWidth="1.45" strokeOpacity={0.72}>
          {[0, 1, 2, 3, 4, 5].map((s) => (
            <g key={s}>
              <polygon points={`${s * 42},${252 - s * 36} ${s * 42 + 54},${252 - s * 36} ${s * 42 + 68},${238 - s * 36} ${s * 42 + 14},${238 - s * 36}`} fill={NV_PALETTE.ivoryLight} />
              <rect x={s * 42} y={252 - s * 36} width="54" height="36" fill={NV_PALETTE.sand} />
            </g>
          ))}
          {/* Iron balusters & angled handrail */}
          {[0, 2, 4, 5].map((s) => (
            <line key={`b-${s}`} x1={s * 42 + 12} y1={246 - s * 36} x2={s * 42 + 12} y2={194 - s * 36} stroke={NV_PALETTE.charcoal} strokeWidth="2" />
          ))}
          <line x1="-8" y1="212" x2="264" y2="12" stroke={NV_PALETTE.charcoal} strokeWidth="3.5" />
        </g>
        <ProtagonistWalkingStairs idPrefix="sf3" x={150} y={96} scale={0.38} />
      </g>

      {/* 4. Indian suburban commuter train with barred windows, hanging straps, & passengers */}
      <g transform="translate(1135, 560) rotate(-3.5)" stroke={INK} strokeWidth="1.65" strokeOpacity={0.75}>
        <rect x="0" y="0" width="625" height="156" rx="14" fill="#CBD6DF" />
        <rect x="0" y="102" width="625" height="16" fill={NV_PALETTE.vermilion} stroke="none" />
        <rect x="0" y="118" width="625" height="8" fill={NV_PALETTE.gold} opacity="0.6" stroke="none" />
        {[38, 158, 278, 398, 504].map((wx, idx) => (
          <g key={wx}>
            <rect x={wx} y="22" width="88" height="64" rx="8" fill={NV_PALETTE.indigo} opacity="0.86" />
            {/* Vertical safety bars & passenger silhouette */}
            <line x1={wx + 28} y1="22" x2={wx + 28} y2="86" stroke="#9AA8B5" strokeWidth="1.6" />
            <line x1={wx + 58} y1="22" x2={wx + 58} y2="86" stroke="#9AA8B5" strokeWidth="1.6" />
            {idx % 2 === 0 && (
              <path d={`M ${wx + 32} 84 C ${wx + 34} 64, ${wx + 54} 64, ${wx + 56} 84 Z`} fill={NV_PALETTE.sand} opacity="0.52" stroke="none" />
            )}
            {idx % 2 === 0 && <circle cx={wx + 44} cy="52" r="9.5" fill={NV_PALETTE.sand} opacity="0.55" stroke="none" />}
          </g>
        ))}
      </g>

      {/* 5. Wall calendar with hand-circled date & handwritten papers */}
      <g transform="translate(1625, 305) rotate(-8)">
        <rect width="196" height="172" rx="6" fill={NV_PALETTE.ivoryLight} stroke={INK} strokeWidth="1.6" />
        <rect width="196" height="36" rx="4" fill={NV_PALETTE.vermilion} stroke="none" />
        <text x="98" y="25" textAnchor="middle" fill={NV_PALETTE.ivoryLight} fontFamily={SANS} fontSize="14" letterSpacing="3">
          TOMORROW
        </text>
        {[1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect key={`${r}-${c}`} x={18 + c * 42} y={50 + r * 32} width="32" height="22" fill="none" stroke={NV_PALETTE.sand} strokeWidth="1.4" />
          )),
        )}
        <circle cx="118" cy="125" r="14" fill="none" stroke={NV_PALETTE.vermilion} strokeWidth="2.4" />
      </g>
      <g transform="translate(1095, 742) rotate(-14)">
        <rect x="-65" y="-55" width="130" height="125" fill={NV_PALETTE.ivoryLight} stroke={INK} strokeWidth="1.5" />
        <line x1="-45" y1="-26" x2="42" y2="-26" stroke={NV_PALETTE.vermilion} strokeWidth="2.2" />
        <line x1="-45" y1="-4" x2="36" y2="-4" stroke={INK} strokeWidth="1.5" opacity="0.5" />
        <line x1="-45" y1="18" x2="40" y2="18" stroke={INK} strokeWidth="1.5" opacity="0.5" />
        <circle cx="28" cy="40" r="14" fill="none" stroke={NV_PALETTE.earth} strokeWidth="1.5" opacity="0.32" />
      </g>
    </g>

    <ProtagonistSeatedCharpai idPrefix="sf3" x={395} y={665} scale={1.36} />
    <rect width="1920" height="1080" filter="url(#sf3-paper-tooth)" opacity="0.58" />
  </svg>
);

/**
 * Style Frame 4 — THE THREE GUNAS TRIPTYCH (100% pure SVG, rich architectural Sattva/Rajas/Tamas storytelling).
 */
export const StyleFrame4ThreeGunasSVG: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
    <NeoVedantaDefs idPrefix="sf4" />
    <TexturedPaperGround idPrefix="sf4" />

    <defs>
      <clipPath id="sf4-left"><rect x="64" y="64" width="570" height="952" rx="4" /></clipPath>
      <clipPath id="sf4-mid"><rect x="675" y="64" width="570" height="952" rx="4" /></clipPath>
      <clipPath id="sf4-right"><rect x="1286" y="64" width="570" height="952" rx="4" /></clipPath>
      <radialGradient id="sf4-tamas-vig" cx="45%" cy="55%" r="65%">
        <stop offset="0%" stopColor="#6E584B" />
        <stop offset="60%" stopColor="#3B2F2B" />
        <stop offset="100%" stopColor="#1D1918" />
      </radialGradient>
      <linearGradient id="sf4-lamp-beam" x1="0%" y1="0%" x2="30%" y2="100%">
        <stop offset="0%" stopColor="#F5E5C4" stopOpacity="0.48" />
        <stop offset="65%" stopColor="#C87532" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#292523" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* LEFT PANEL — SATTVA */}
    <g clipPath="url(#sf4-left)">
      <rect x="64" y="64" width="570" height="952" fill="#EFE4CE" />
      <rect x="64" y="695" width="570" height="321" fill="url(#sf4-terrazzo)" opacity="0.62" />

      {/* Outer jharokha stone recess & sculpted sill */}
      <path
        d="M 136 625 L 136 278 Q 136 212 206 196 Q 245 148 298 160 Q 349 112 400 160 Q 453 148 492 196 Q 562 212 562 278 L 562 625 Z"
        fill="#DECAA8"
        stroke={NV_PALETTE.gold}
        strokeWidth="2.5"
      />
      <path
        d="M 152 612 L 152 285 Q 152 225 215 208 Q 250 165 300 175 Q 349 128 398 175 Q 448 165 483 208 Q 546 225 546 285 L 546 612 Z"
        fill="url(#sf4-dawn-sky)"
        stroke={INK}
        strokeWidth="1.35"
        strokeOpacity={0.55}
      />

      {/* Morning hillside foliage & arched neem branch with perched sunbird */}
      <ellipse cx="268" cy="542" rx="115" ry="52" fill={NV_PALETTE.tealSoft} opacity="0.34" filter="url(#sf4-soft-blur)" />
      <path d="M 152 570 Q 270 505 405 555 Q 485 535 546 565 L 546 612 L 152 612 Z" fill="#899F94" opacity="0.45" />
      <path d="M 402 272 Q 482 246 546 212" fill="none" stroke={NV_PALETTE.earth} strokeWidth="3.2" />
      <ellipse cx="446" cy="245" rx="14" ry="5.5" transform="rotate(-24 446 245)" fill={NV_PALETTE.teal} opacity="0.78" />
      <ellipse cx="496" cy="224" rx="16" ry="6.5" transform="rotate(-14 496 224)" fill={NV_PALETTE.tealSoft} opacity="0.78" />
      <ellipse cx="524" cy="242" rx="13" ry="5" transform="rotate(18 524 242)" fill={NV_PALETTE.teal} opacity="0.65" />
      <g transform="translate(476, 206)">
        <ellipse cx="0" cy="0" rx="13" ry="7" transform="rotate(-18)" fill={NV_PALETTE.earth} />
        <circle cx="-11" cy="-6" r="5" fill={NV_PALETTE.earth} />
        <path d="M -16 -6 L -22 -4 M 10 3 L 22 10" stroke={NV_PALETTE.earth} strokeWidth="2.2" />
      </g>

      {/* Carved window sill & soft diagonal morning light across room floor */}
      <rect x="128" y="612" width="442" height="20" rx="3" fill="#D5BE97" stroke={INK} strokeWidth="1.2" strokeOpacity={0.45} />
      <polygon points="152,632 546,632 620,990 120,990" fill="#FAF2DE" opacity="0.34" />

      <ProtagonistSeatedMat idPrefix="sf4" x={349} y={715} scale={1.06} showTumbler />
      <text x="349" y="114" textAnchor="middle" fill={NV_PALETTE.indigo} fontFamily={SERIF} fontSize="34" fontStyle="italic">
        Sattva · सत्त्व
      </text>
    </g>

    {/* CENTER PANEL — RAJAS */}
    <g clipPath="url(#sf4-mid)">
      <rect x="675" y="64" width="570" height="952" fill="#EBD5B3" />
      <g filter="url(#sf4-gouache-wash)">
        <path d="M 675 340 C 820 120, 1080 180, 1245 90 L 1245 360 C 1060 320, 820 390, 675 510 Z" fill="url(#sf4-rajas-ribbon)" opacity="0.78" />
        <path d="M 675 840 C 880 760, 1080 940, 1245 780 L 1245 1016 L 675 1016 Z" fill={NV_PALETTE.saffron} opacity="0.52" />
      </g>

      {/* Architectural stair flight with cast risers & iron handrail */}
      <g stroke={INK} strokeWidth="1.5" strokeOpacity={0.75}>
        {[
          { x: 820, y: 920 },
          { x: 905, y: 830 },
          { x: 995, y: 740 },
          { x: 1085, y: 650 },
        ].map((step, i) => (
          <g key={i}>
            <polygon points={`${step.x},${step.y} ${step.x + 115},${step.y} ${step.x + 145},${step.y - 26} ${step.x + 30},${step.y - 26}`} fill={NV_PALETTE.ivoryLight} />
            <rect x={step.x} y={step.y} width={1245 - step.x} height="96" fill={NV_PALETTE.sand} />
            <line x1={step.x + 36} y1={step.y - 12} x2={step.x + 36} y2={198 + (step.y - 12) - 294 - i * 0 + (step.y - (815 - (step.x + 36 - 815) * (330 / 420)) < 0 ? 0 : -(step.y - 12 - (815 - (step.x + 36 - 815) * (330 / 420))))} stroke={NV_PALETTE.charcoal} strokeWidth="2.4" />
          </g>
        ))}
        <line x1="815" y1="815" x2="1235" y2="485" stroke={NV_PALETTE.charcoal} strokeWidth="4.5" />
      </g>

      {/* Flying inked pages & ambition trails */}
      <g transform="translate(775, 310) rotate(-18)">
        <rect x="-42" y="-52" width="84" height="104" fill={NV_PALETTE.ivoryLight} stroke={INK} strokeWidth="1.5" />
        <line x1="-26" y1="-26" x2="26" y2="-26" stroke={NV_PALETTE.vermilion} strokeWidth="2" />
        <line x1="-26" y1="-6" x2="22" y2="-6" stroke={INK} strokeWidth="1.4" opacity="0.55" />
      </g>
      <g transform="translate(1130, 265) rotate(14)">
        <rect x="-45" y="-50" width="90" height="100" fill={NV_PALETTE.ivoryLight} stroke={INK} strokeWidth="1.5" />
        <line x1="-28" y1="-22" x2="28" y2="-22" stroke={NV_PALETTE.saffron} strokeWidth="2" />
        <line x1="-28" y1="0" x2="24" y2="0" stroke={INK} strokeWidth="1.4" opacity="0.55" />
      </g>

      <ProtagonistWalkingStairs idPrefix="sf4" x={955} y={640} scale={1.36} />
      <text x="960" y="114" textAnchor="middle" fill={NV_PALETTE.vermilion} fontFamily={SERIF} fontSize="34" fontStyle="italic">
        Rajas · रजस्
      </text>
    </g>

    {/* RIGHT PANEL — TAMAS */}
    <g clipPath="url(#sf4-right)">
      <rect x="1286" y="64" width="570" height="952" fill="url(#sf4-tamas-vig)" />
      {/* Pendant brass & iron lamp anchoring light beam */}
      <line x1="1505" y1="64" x2="1505" y2="148" stroke="#181413" strokeWidth="3" />
      <path d="M 1452 172 C 1465 144, 1545 144, 1558 172 Z" fill="#3B2E28" stroke={NV_PALETTE.gold} strokeWidth="1.4" />
      <ellipse cx="1505" cy="173" rx="34" ry="7" fill="#F9E5BE" opacity="0.88" />
      {/* Warm conical desk lamp wash */}
      <polygon points="1454,173 1556,173 1856,800 1286,800" fill="url(#sf4-lamp-beam)" />

      {/* Perspective teak desk */}
      <polygon points="1286,730 1856,660 1856,1016 1286,1016" fill="url(#sf4-wood)" stroke={NV_PALETTE.charcoal} strokeWidth="2" />
      <line x1="1286" y1="730" x2="1856" y2="660" stroke="#9B6F52" strokeWidth="2" opacity="0.65" />

      {/* Open bound diary & stacked folders */}
      <g transform="translate(1465, 745) rotate(-7)">
        <ellipse cx="0" cy="48" rx="96" ry="20" fill="#171312" opacity="0.45" />
        <rect x="-86" y="-52" width="172" height="114" rx="4" fill={NV_PALETTE.ivory} stroke={INK} strokeWidth="1.8" />
        <line x1="0" y1="-52" x2="0" y2="62" stroke={NV_PALETTE.earth} strokeWidth="2.5" />
        <line x1="-68" y1="-24" x2="-14" y2="-24" stroke={INK} strokeWidth="1.8" opacity="0.7" />
        <line x1="-68" y1="-4" x2="-16" y2="-4" stroke={INK} strokeWidth="1.5" opacity="0.55" />
        <line x1="14" y1="-24" x2="68" y2="-24" stroke={NV_PALETTE.vermilion} strokeWidth="1.8" opacity="0.7" />
        <line x1="14" y1="-4" x2="62" y2="-4" stroke={INK} strokeWidth="1.5" opacity="0.55" />
      </g>

      {/* Stacked folders & brass pen */}
      <rect x="1635" y="720" width="126" height="92" rx="4" transform="rotate(-8 1635 720)" fill="#5E4032" stroke={NV_PALETTE.charcoal} strokeWidth="1.8" />
      <rect x="1645" y="712" width="118" height="84" rx="4" transform="rotate(-5 1645 712)" fill="#79513D" stroke={NV_PALETTE.charcoal} strokeWidth="1.5" />
      <line x1="1584" y1="776" x2="1622" y2="734" stroke={NV_PALETTE.gold} strokeWidth="4" strokeLinecap="round" />

      <TamasShadowFigure idPrefix="sf4" x={1650} y={530} scale={1.45} />
      <text x="1571" y="114" textAnchor="middle" fill={NV_PALETTE.ivory} fontFamily={SERIF} fontSize="34" fontStyle="italic">
        Tamas · तमस्
      </text>
      <text x="1550" y="928" textAnchor="middle" fill={NV_PALETTE.sand} fontFamily={SERIF} fontSize="38" fontStyle="italic" opacity="0.9">
        “I did this”
      </text>
    </g>

    {/* Crisp miniature panel framing */}
    {[64, 675, 1286].map((x) => (
      <g key={x}>
        <rect x={x} y="64" width="570" height="952" rx="4" fill="none" stroke={NV_PALETTE.gold} strokeWidth="3.5" />
        <rect x={x + 8} y="72" width="554" height="936" rx="2" fill="none" stroke={NV_PALETTE.charcoal} strokeWidth="1.2" opacity="0.45" />
      </g>
    ))}
    <rect width="1920" height="1080" filter="url(#sf4-paper-tooth)" opacity="0.56" />
  </svg>
);

/**
 * Style Frame 5 — THE SILENT WITNESS (100% pure SVG, expansive ivory stillness & softly feathered memory vignettes).
 */
export const StyleFrame5SilentWitnessSVG: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
    <NeoVedantaDefs idPrefix="sf5" />
    <TexturedPaperGround idPrefix="sf5" />

    <defs>
      <mask id="sf5-vig-mask">
        <rect x="-260" y="-220" width="520" height="440" fill="url(#sf5-vignette-mask)" />
      </mask>
    </defs>

    {/* Quiet warm sandstone ground wash under the unchanging witness */}
    <ellipse cx="360" cy="885" rx="300" ry="52" fill={NV_PALETTE.sand} opacity="0.46" filter="url(#sf5-soft-blur)" />

    {/* Passing experiences band drifting gently without disturbing the viewer */}
    <g opacity="0.82">
      <path
        d="M 620 605 C 900 545, 1240 650, 1890 575 L 1890 665 C 1260 725, 920 625, 620 665 Z"
        fill={NV_PALETTE.teal}
        opacity="0.16"
        filter="url(#sf5-mist-blur)"
      />

      {/* Vignette 1: Sleeping (warm muted indigo-teal halo harmonizing with the stream) */}
      <g transform="translate(760, 610)" mask="url(#sf5-vig-mask)">
        <ellipse cx="0" cy="0" rx="190" ry="130" fill={NV_PALETTE.tealSoft} opacity="0.2" filter="url(#sf5-soft-blur)" />
        <g transform="scale(0.36)">
          <ProtagonistSleeping idPrefix="sf5" x={-20} y={40} scale={0.95} />
        </g>
      </g>

      {/* Vignette 2: Reaching for morning phone */}
      <g transform="translate(1065, 588)" mask="url(#sf5-vig-mask)">
        <ellipse cx="0" cy="0" rx="170" ry="130" fill={NV_PALETTE.saffron} opacity="0.14" filter="url(#sf5-soft-blur)" />
        <g transform="scale(0.42)">
          <ProtagonistReaching idPrefix="sf5" x={-10} y={10} scale={0.95} />
          <rect x="135" y="-120" width="36" height="64" rx="6" fill={NV_PALETTE.charcoal} />
        </g>
      </g>

      {/* Vignette 3: Seated mind at charpai */}
      <g transform="translate(1370, 602)" mask="url(#sf5-vig-mask)">
        <ellipse cx="0" cy="0" rx="175" ry="130" fill={NV_PALETTE.vermilion} opacity="0.1" filter="url(#sf5-soft-blur)" />
        <g transform="scale(0.4)">
          <ProtagonistSeatedCharpai idPrefix="sf5" x={-15} y={20} scale={0.9} />
        </g>
      </g>

      {/* Vignette 4: Restless climbing stairs */}
      <g transform="translate(1675, 588)" mask="url(#sf5-vig-mask)">
        <ellipse cx="0" cy="0" rx="170" ry="130" fill={NV_PALETTE.earth} opacity="0.12" filter="url(#sf5-soft-blur)" />
        <g transform="scale(0.42)">
          <ProtagonistWalkingStairs idPrefix="sf5" x={0} y={10} scale={0.95} />
        </g>
      </g>
    </g>

    {/* Unchanging Witness anchored calmly on left in spacious negative space */}
    <g transform="translate(360, 550) scale(1.42)">
      <ellipse cx="0" cy="264" rx="76" ry="14" fill={NV_PALETTE.indigo} opacity="0.14" />
      <ProtagonistBackStanding idPrefix="sf5" x={0} y={0} scale={1} />
    </g>

    <text
      x="1160"
      y="230"
      textAnchor="middle"
      fill={NV_PALETTE.indigo}
      fontFamily={SERIF}
      fontSize="64"
      fontStyle="italic"
      opacity="0.86"
    >
      the silent witness
    </text>
    <rect width="1920" height="1080" filter="url(#sf5-paper-tooth)" opacity="0.6" />
  </svg>
);

/**
 * Style Frame 6 — LIBERATION (100% pure SVG landscape with warm brushstroke boundary dissolution).
 */
export const StyleFrame6LiberationSVG: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
    <NeoVedantaDefs idPrefix="sf6" />
    <defs>
      {/* Vertical + lateral organic feather mask so only lower boundaries melt naturally */}
      <linearGradient id="sf6-figure-grad" x1="25%" y1="0%" x2="88%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
        <stop offset="44%" stopColor="#FFFFFF" stopOpacity="0.88" />
        <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
      </linearGradient>
      <radialGradient id="sf6-dawn-halo" cx="62%" cy="38%" r="58%">
        <stop offset="0%" stopColor="#FCF6E8" stopOpacity="0.72" />
        <stop offset="65%" stopColor="#F5E9D0" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#F5E9D0" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="sf6-mist-feather" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FAF3E4" stopOpacity="0.56" />
        <stop offset="60%" stopColor="#F2E6CE" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#F2E6CE" stopOpacity="0" />
      </radialGradient>
      <mask id="sf6-figure-dissolve">
        <rect x="-150" y="-320" width="320" height="640" fill="url(#sf6-figure-grad)" />
      </mask>
    </defs>

    {/* Warm luminous dawn sky */}
    <rect width="1920" height="1080" fill="url(#sf6-dawn-sky)" />
    <rect width="1920" height="720" fill="url(#sf6-dawn-halo)" />

    {/* Layered hazy horizon mountains */}
    <g filter="url(#sf6-soft-blur)" opacity="0.52">
      <path d="M 0 470 Q 340 385 720 442 T 1460 426 T 1920 450 L 1920 560 L 0 560 Z" fill="#C9BC9E" />
      <path d="M 0 496 Q 420 440 880 484 T 1920 472 L 1920 570 L 0 570 Z" fill="#95A599" />
    </g>

    {/* Painterly far-bank foliage & sacred banyan canopy silhouette */}
    <g filter="url(#sf6-soft-blur)" opacity="0.58">
      <path d="M 90 500 C 120 430, 290 425, 340 498 Z" fill="#6E8274" />
      <path d="M 300 505 C 330 452, 440 455, 470 505 Z" fill="#5D7466" />
      <path d="M 1500 500 C 1545 438, 1735 435, 1790 502 Z" fill="#6E8274" />
    </g>

    {/* Flowing Muted Teal river & warm sandy banks */}
    <path d="M 0 540 Q 520 508 1080 538 T 1920 518 L 1920 1080 L 0 1080 Z" fill="url(#sf6-river)" />
    <path d="M 0 680 Q 480 650 860 850 Q 1080 965 1380 1080 L 0 1080 Z" fill={NV_PALETTE.sand} opacity="0.92" />
    <path d="M 1180 555 Q 1520 525 1920 545 L 1920 622 Q 1480 605 1180 555 Z" fill={NV_PALETTE.sand} opacity="0.72" />

    {/* Varied broken dawn light glints on water (irregular organic arcs, never uniform lines) */}
    <g stroke={NV_PALETTE.ivoryLight} strokeLinecap="round" fill="none">
      {[
        { x1: 680, x2: 880, y: 575, w: 2.2, o: 0.56 },
        { x1: 1120, x2: 1460, y: 600, w: 2.6, o: 0.62 },
        { x1: 790, x2: 960, y: 632, w: 2, o: 0.45 },
        { x1: 1240, x2: 1620, y: 668, w: 3, o: 0.68 },
        { x1: 930, x2: 1180, y: 715, w: 2.4, o: 0.52 },
        { x1: 1380, x2: 1740, y: 762, w: 2.8, o: 0.58 },
        { x1: 1080, x2: 1410, y: 825, w: 3.2, o: 0.48 },
        { x1: 1280, x2: 1690, y: 905, w: 2.6, o: 0.44 },
      ].map((r, i) => (
        <path
          key={i}
          d={`M ${r.x1} ${r.y} Q ${(r.x1 + r.x2) / 2} ${r.y - 6} ${r.x2} ${r.y + 3}`}
          strokeWidth={r.w}
          opacity={r.o}
        />
      ))}
    </g>

    {/* Organic swaying riverside reeds & feathery grass plumes */}
    <g filter="url(#sf6-ink-wobble)">
      {Array.from({ length: 24 }, (_, i) => {
        const rx = 42 + i * 19;
        const h = 165 + ((i * 37) % 130);
        const curve = (i % 2 === 0 ? -1 : 1) * (16 + ((i * 11) % 24));
        const tipX = rx + curve;
        const tipY = 1080 - h;
        return (
          <g key={i}>
            <path
              d={`M ${rx} 1080 Q ${rx + curve * 0.42} ${1080 - h * 0.55} ${tipX} ${tipY}`}
              fill="none"
              stroke={i % 3 === 0 ? NV_PALETTE.teal : NV_PALETTE.earth}
              strokeWidth={1.8 + (i % 2)}
              opacity={0.72}
            />
            {i % 3 === 0 && (
              <ellipse cx={tipX} cy={tipY - 6} rx="3.5" ry="12" transform={`rotate(${curve * 0.6} ${tipX} ${tipY - 6})`} fill={NV_PALETTE.sand} opacity="0.82" />
            )}
          </g>
        );
      })}
    </g>

    {/* Protagonist standing quietly, boundaries feathered organically into mist & painted dawn light */}
    <ProtagonistBackStanding idPrefix="sf6" x={665} y={595} scale={1.38} maskId="sf6-figure-dissolve" opacity={0.92} />

    {/* Smooth gradient mist wisps seamlessly feathering lower garment boundaries */}
    <ellipse cx="730" cy="705" rx="390" ry="120" fill="url(#sf6-mist-feather)" />
    <ellipse cx="640" cy="810" rx="300" ry="85" fill="url(#sf6-mist-feather)" />

    <text
      x="1360"
      y="245"
      textAnchor="middle"
      fill={NV_PALETTE.indigo}
      fontFamily={SERIF}
      fontSize="66"
      fontStyle="italic"
      opacity="0.88"
    >
      You are simply free.
    </text>
    <rect width="1920" height="1080" filter="url(#sf6-paper-tooth)" opacity="0.58" />
  </svg>
);

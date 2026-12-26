import React from 'react';

/**
 * 9-color Neo-Vedanta psychological palette.
 */
export const NV_PALETTE = {
  indigo: '#182139',
  indigoDeep: '#0F1526',
  ivory: '#F2E6CE',
  ivoryLight: '#F9F2E4',
  saffron: '#C87532',
  vermilion: '#A63D32',
  teal: '#356B68',
  tealSoft: '#5A8D89',
  gold: '#C6A15B',
  charcoal: '#292523',
  earth: '#79513D',
  earthLight: '#A87458',
  earthMid: '#8F5F46',
  sand: '#D8BE93',
} as const;

/**
 * Shared SVG <defs> providing authentic handmade cotton-paper grain, subtle organic nib wobble,
 * soft feathering gouache washes (without hard displacement rings), multi-stop painterly skin/cloth
 * gradients, and Indian domestic architectural patterns.
 */
export const NeoVedantaDefs: React.FC<{ idPrefix?: string }> = ({ idPrefix = 'nv' }) => (
  <defs>
    {/* 1. Fine handmade cotton rag paper grain */}
    <filter id={`${idPrefix}-paper-tooth`} x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" seed="21" result="noise" />
      <feDiffuseLighting in="noise" lightingColor="#FAF2E2" surfaceScale="0.95" result="lit">
        <feDistantLight azimuth="48" elevation="66" />
      </feDiffuseLighting>
      <feColorMatrix
        in="lit"
        type="matrix"
        values="0.98 0 0 0 0.01  0 0.94 0 0 0.01  0 0 0.87 0 0.01  0 0 0 0.11 0"
      />
    </filter>

    {/* 2. Subtle fountain-pen contour wobble */}
    <filter id={`${idPrefix}-ink-wobble`} x="-4%" y="-4%" width="108%" height="108%">
      <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="2" seed="7" result="turb" />
      <feDisplacementMap in="SourceGraphic" in2="turb" scale="1.45" xChannelSelector="R" yChannelSelector="G" />
    </filter>

    {/* 3. Organic wet-edge gouache wash (feathered blur prevents sharp displacement rings) */}
    <filter id={`${idPrefix}-gouache-wash`} x="-22%" y="-22%" width="144%" height="144%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="11" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="G" result="displaced" />
      <feGaussianBlur in="displaced" stdDeviation="9" />
    </filter>

    {/* 4. Wide painterly atmospheric mist blur */}
    <filter id={`${idPrefix}-mist-blur`} x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="28" />
    </filter>

    {/* 5. Soft shadow blur for vignette frames and ground contact */}
    <filter id={`${idPrefix}-soft-blur`} x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="10" />
    </filter>

    {/* Rich multi-stop Indian skin tones */}
    <linearGradient id={`${idPrefix}-skin-lit`} x1="15%" y1="0%" x2="88%" y2="100%">
      <stop offset="0%" stopColor="#C4906F" />
      <stop offset="45%" stopColor="#A67053" />
      <stop offset="82%" stopColor="#86553E" />
      <stop offset="100%" stopColor="#6D4230" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-skin-shade`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#946248" />
      <stop offset="60%" stopColor="#724834" />
      <stop offset="100%" stopColor="#523123" />
    </linearGradient>
    <radialGradient id={`${idPrefix}-skin-warmth`} cx="45%" cy="42%" r="60%">
      <stop offset="0%" stopColor="#D19D7B" stopOpacity="0.65" />
      <stop offset="65%" stopColor="#B07959" stopOpacity="0.25" />
      <stop offset="100%" stopColor="#86553E" stopOpacity="0" />
    </radialGradient>

    {/* Natural unbleached khadi/cotton & charcoal-indigo linen */}
    <linearGradient id={`${idPrefix}-cotton-ivory`} x1="12%" y1="0%" x2="88%" y2="100%">
      <stop offset="0%" stopColor="#FBF5E8" />
      <stop offset="52%" stopColor="#EDE0C7" />
      <stop offset="85%" stopColor="#DAC49E" />
      <stop offset="100%" stopColor="#C5AC82" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-cotton-shadow`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#D6BE96" />
      <stop offset="100%" stopColor="#B3986F" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-linen-indigo`} x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stopColor="#435573" />
      <stop offset="45%" stopColor="#2A3752" />
      <stop offset="100%" stopColor="#161E33" />
    </linearGradient>

    {/* Layered dark wavy hair */}
    <linearGradient id={`${idPrefix}-hair`} x1="15%" y1="0%" x2="85%" y2="100%">
      <stop offset="0%" stopColor="#4A3E39" />
      <stop offset="45%" stopColor="#2B2422" />
      <stop offset="100%" stopColor="#151213" />
    </linearGradient>

    {/* Deep sleep nocturnal indigo-teal expanse */}
    <radialGradient id={`${idPrefix}-sleep-void`} cx="74%" cy="32%" r="76%">
      <stop offset="0%" stopColor="#3B726E" stopOpacity="0.88" />
      <stop offset="40%" stopColor="#1E2D4B" stopOpacity="0.96" />
      <stop offset="78%" stopColor="#151E35" stopOpacity="1" />
      <stop offset="100%" stopColor="#0E1424" stopOpacity="1" />
    </radialGradient>

    {/* Luminous dawn sky */}
    <linearGradient id={`${idPrefix}-dawn-sky`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#EFE1C5" />
      <stop offset="48%" stopColor="#F8EED8" />
      <stop offset="82%" stopColor="#ECD3A2" />
      <stop offset="100%" stopColor="#DDBF8F" />
    </linearGradient>

    {/* Calm river sheen */}
    <linearGradient id={`${idPrefix}-river`} x1="0%" y1="0%" x2="100%" y2="35%">
      <stop offset="0%" stopColor="#2E615E" stopOpacity="0.9" />
      <stop offset="38%" stopColor="#5C8983" stopOpacity="0.78" />
      <stop offset="68%" stopColor="#DFC69C" stopOpacity="0.86" />
      <stop offset="100%" stopColor="#356B68" stopOpacity="0.92" />
    </linearGradient>

    {/* Rajas vermilion-saffron gouache ribbon */}
    <linearGradient id={`${idPrefix}-rajas-ribbon`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#D17B36" stopOpacity="0.78" />
      <stop offset="52%" stopColor="#A63D32" stopOpacity="0.86" />
      <stop offset="100%" stopColor="#79513D" stopOpacity="0.65" />
    </linearGradient>

    {/* Tamas chiaroscuro shadow-figure gradient */}
    <linearGradient id={`${idPrefix}-tamas-shadow`} x1="20%" y1="0%" x2="10%" y2="100%">
      <stop offset="0%" stopColor="#171413" stopOpacity="0.94" />
      <stop offset="55%" stopColor="#292523" stopOpacity="0.88" />
      <stop offset="100%" stopColor="#292523" stopOpacity="0.14" />
    </linearGradient>

    {/* Soft vignette feather mask gradient */}
    <radialGradient id={`${idPrefix}-vignette-mask`} cx="50%" cy="50%" r="50%">
      <stop offset="56%" stopColor="#FFFFFF" stopOpacity="1" />
      <stop offset="84%" stopColor="#FFFFFF" stopOpacity="0.65" />
      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
    </radialGradient>

    {/* Indian woven dhurrie rug pattern */}
    <pattern id={`${idPrefix}-dhurrie`} width="36" height="18" patternUnits="userSpaceOnUse">
      <rect width="36" height="18" fill="#DFC89C" />
      <line x1="0" y1="3.5" x2="36" y2="3.5" stroke="#C87532" strokeWidth="1.4" opacity="0.42" />
      <line x1="0" y1="13" x2="36" y2="13" stroke="#356B68" strokeWidth="1.4" opacity="0.38" />
      <path d="M 0 8.5 L 9 4 L 18 8.5 L 27 4 L 36 8.5" fill="none" stroke="#79513D" strokeWidth="1" opacity="0.45" />
    </pattern>

    {/* Contemporary Indian room terrazzo floor */}
    <pattern id={`${idPrefix}-terrazzo`} width="72" height="72" patternUnits="userSpaceOnUse">
      <rect width="72" height="72" fill="#E3D2B3" />
      <circle cx="14" cy="18" r="2.2" fill="#A68C6B" opacity="0.38" />
      <polygon points="42,10 47,14 43,18 39,14" fill="#79513D" opacity="0.28" />
      <circle cx="58" cy="48" r="1.8" fill="#356B68" opacity="0.26" />
      <polygon points="20,52 26,55 22,60" fill="#B59872" opacity="0.34" />
    </pattern>

    {/* Teak wood desk surface */}
    <linearGradient id={`${idPrefix}-wood`} x1="0%" y1="0%" x2="100%" y2="35%">
      <stop offset="0%" stopColor="#8E6246" />
      <stop offset="48%" stopColor="#724A37" />
      <stop offset="100%" stopColor="#4F3224" />
    </linearGradient>

    {/* Soft warm sunlit wall plaster */}
    <linearGradient id={`${idPrefix}-plaster-wall`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#F5EAD6" />
      <stop offset="62%" stopColor="#EAE0CA" />
      <stop offset="100%" stopColor="#DAC8A8" />
    </linearGradient>
  </defs>
);

/**
 * Full-canvas textured Antique Ivory paper background with subtle cotton rag grain.
 */
export const TexturedPaperGround: React.FC<{
  idPrefix?: string;
  baseColor?: string;
}> = ({ idPrefix = 'nv', baseColor = NV_PALETTE.ivory }) => (
  <g>
    <rect width="1920" height="1080" fill={baseColor} />
    <rect width="1920" height="1080" filter={`url(#${idPrefix}-paper-tooth)`} opacity="0.88" />
  </g>
);

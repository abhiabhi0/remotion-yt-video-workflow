/**
 * Handcrafted closed SVG paths for the Indian stone shrine sculptural relief.
 * Coordinate convention: SVG Y-down (converted to Three.js Y-up at 100 SVG px = 1.0 world unit).
 */

export const SHRINE_WALL_SVG = {
  // Outer temple wall with carved pointed cusped shrine arch cutout (evenodd hole)
  wallWithArchCutout: [
    "M -460 -390 H 460 V 340 H -460 Z",
    // Inner pointed Indian shrine niche arch (cusped shoulders rising to lotus apex)
    "M -118 96 L -118 -74 C -118 -122 -90 -150 -60 -164 C -35 -176 -14 -196 0 -220 C 14 -196 35 -176 60 -164 C 90 -150 118 -122 118 -74 L 118 96 Z",
  ].join(" "),

  // Carved beveled arch frame around the niche opening (outer arch minus inner arch)
  archBevelFrame: [
    "M -146 100 L -146 -80 C -146 -138 -112 -172 -74 -188 C -42 -200 -18 -224 0 -252 C 18 -224 42 -200 74 -188 C 112 -172 146 -138 146 -80 L 146 100 L 118 100 L 118 -74 C 118 -122 90 -150 60 -164 C 35 -176 14 -196 0 -220 C -14 -196 -35 -176 -60 -164 C -90 -150 -118 -122 -118 -74 L -118 100 Z",
  ].join(" "),

  // Inner carved sill ledge under the niche
  nicheSill: "M -154 96 H 154 V 118 H -154 Z",

  // Deep recessed backplate behind Shiva
  nicheBackplate: "M -165 -260 H 165 V 125 H -165 Z",
} as const;

// Small carved star/stud points set along the shrine arch curve (SVG coords around niche)
export const ARCH_RELIEF_POINTS: ReadonlyArray<readonly [number, number, number]> = [
  [-130, 48, 2.4],
  [-131, -4, 2.5],
  [-130, -56, 2.4],
  [-120, -106, 2.7],
  [-98, -146, 2.9],
  [-64, -174, 2.5],
  [-30, -196, 2.7],
  [0, -234, 3.2],
  [30, -196, 2.7],
  [64, -174, 2.5],
  [98, -146, 2.9],
  [120, -106, 2.7],
  [130, -56, 2.4],
  [131, -4, 2.5],
  [130, 48, 2.4],
  [-195, -185, 2.2],
  [195, -185, 2.2],
  [-240, -110, 2.0],
  [240, -110, 2.0],
  [-155, -245, 2.4],
  [155, -245, 2.4],
];

// Additional sparse cosmos points framed cleanly for Shot 6 9:16 pull-back
export const EXTRA_COSMOS_POINTS: ReadonlyArray<readonly [number, number, number]> = [
  [-175, -255, 2.6],
  [-120, -275, 2.3],
  [-55, -245, 2.5],
  [35, -265, 2.4],
  [105, -270, 2.8],
  [165, -235, 2.2],
  [-180, -165, 2.4],
  [170, -170, 2.5],
  [-165, -75, 2.1],
  [160, -80, 2.2],
  [-145, 15, 2.0],
  [145, 10, 2.0],
  [-95, -195, 2.6],
  [95, -190, 2.4],
  [-18, -215, 2.1],
  [48, -145, 2.0],
];

/**
 * Lord Shiva relief carving (facing LEFT in serene, clearly readable carved profile).
 * Distinct brow, noble nose bridge, calm lips, firm chin, sweeping jata, crescent, and tripundra.
 */
export const SHIVA_RELIEF_SVG = {
  // Noble left-facing carved profile with defined brow, nose bridge, upper/lower lip, chin, neck, shoulders
  headAndShoulders:
    "M -18 -58 C -25 -47 -29 -37 -33 -28 C -36 -21 -43 -13 -48 -6 C -50 -2 -44 1 -38 3 C -40 7 -37 10 -41 12 C -38 15 -38 18 -40 20 C -36 23 -35 28 -28 31 C -21 33 -13 28 -7 21 C -5 27 -5 34 -7 40 C -30 45 -56 58 -68 86 L 70 86 C 60 56 40 42 24 38 C 21 28 25 16 30 3 C 36 -12 36 -33 25 -48 C 15 -60 -5 -64 -18 -58 Z",

  // Calm closed meditative eye contour ridge carved on Shiva's profile
  calmEyeRidge:
    "M -31 -22 C -26 -20 -20 -20 -16 -22 C -20 -18.5 -26 -18.5 -31 -22 Z",

  // Sculpted jata (matted hair crown + high coiled topknot + flowing back locks)
  jataCrown:
    "M -22 -57 C -28 -71 -20 -86 -4 -90 C 4 -104 20 -108 31 -98 C 40 -89 35 -74 26 -65 C 40 -58 48 -41 44 -20 C 41 -4 34 8 25 16 C 28 -2 27 -24 17 -39 C 7 -52 -10 -55 -22 -57 Z",

  // Elongated ear lobe resting gracefully along jaw/cheek
  ear:
    "M 5 -14 C 12 -16 17 -9 16 2 C 15 13 10 22 4 22 C 0 22 0 13 1 4 C 1 -5 1 -12 5 -14 Z",

  // Crisp crescent moon tucked cleanly into the upper-front curve of the jata
  crescentMoon:
    "M -5 -82 C -16 -78 -21 -66 -16 -55 C -11 -47 0 -43 10 -48 C 1 -49 -6 -55 -7 -64 C -8 -73 -2 -79 5 -82 C 1 -83 -2 -83 -5 -82 Z",

  // Three fine horizontal ash marks (tripundra) clearly spaced on Shiva's forehead
  vibhutiMarks: [
    "M -28 -44 Q -15 -46 -4 -44 L -4 -42.2 Q -15 -44.2 -28 -42.2 Z",
    "M -30 -38 Q -16 -40 -5 -38 L -5 -36.2 Q -16 -38.2 -30 -36.2 Z",
    "M -31 -32 Q -17 -34 -6 -32 L -6 -30.2 Q -17 -32.2 -31 -30.2 Z",
  ],
} as const;

/**
 * Near-foreground carved temple pilaster/pillar (left side).
 */
export const PILLAR_SVG = {
  base: "M -46 180 H 46 V 224 H -46 Z M -36 154 H 36 V 180 H -36 Z",
  shaft: "M -28 -175 H 28 V 154 H -28 Z",
  fluteCutout: "M -18 -155 H -8 V 134 H -18 Z M 8 -155 H 18 V 134 H 8 Z",
  capital: "M -40 -210 H 40 V -175 H -40 Z M -52 -240 H 52 V -210 H -52 Z",
} as const;

/**
 * Brass Diya (oil lamp) centered around lip at y = 0.
 * Bowl upper curvature echoes the practitioner's crossed knees.
 */
export const DIYA_SVG = {
  pedestal:
    "M -14 34 H 14 L 18 52 L 36 62 L 36 72 H -36 V 62 L -18 52 Z",

  bowlBody:
    "M -64 0 C -58 26 -30 38 0 38 C 30 38 58 26 64 0 L 52 0 C 44 16 22 22 0 22 C -22 22 -44 16 -52 0 Z",

  roundedLip: [
    "M -68 -4 C -68 -10 -42 -14 0 -14 C 42 -14 68 -10 68 -4 C 68 4 44 10 0 10 C -44 10 -68 4 -68 -4 Z",
    "M -52 -3 C -52 -6 -28 -8 0 -8 C 28 -8 52 -6 52 -3 C 52 1 28 3 0 3 C -28 3 -52 1 -52 -3 Z",
  ].join(" "),

  oilPool:
    "M -52 -3 C -52 -6 -28 -8 0 -8 C 28 -8 52 -6 52 -3 C 52 1 28 3 0 3 C -28 3 -52 1 -52 -3 Z",

  wick:
    "M -3.5 -2 C -3.5 -9 -1.8 -15 0 -17 C 1.8 -15 3.5 -9 3.5 -2 Z",

  flameOuter:
    "M 0 -50 C -9 -35 -10.5 -21 -5.5 -14 C -2 -10 2 -10 5.5 -14 C 10.5 -21 9 -35 0 -50 Z",

  flameInner:
    "M 0 -38 C -4.2 -29 -5 -20.5 -2.5 -16 C -1 -13.5 1 -13.5 2.5 -16 C 5 -20.5 4.2 -29 0 -38 Z",
} as const;

/**
 * Seated Practitioner (centered at (0, 0), spanning ~180 SVG px height).
 * Multi-plane 3/4 facial relief + overlapping shawl folds + forearms/hands on knees + overlapping crossed legs.
 */
export const PRACTITIONER_SVG = {
  // Stone plinth cushion beneath the seated practitioner
  plinth: "M -84 58 H 84 L 92 78 H -92 Z",

  // Crossed legs with natural right-under / left-over overlap so knees and shins read cleanly
  rightLegUnder:
    "M 0 32 C 18 22 44 18 58 26 C 67 35 66 51 48 58 C 26 65 -6 65 -26 60 C -14 52 -4 42 0 32 Z",
  leftLegOver:
    "M -58 26 C -44 18 -18 22 4 32 C 18 39 28 48 26 57 C 8 63 -28 63 -48 57 C -66 50 -67 35 -58 26 Z",

  // Tucked ankles / bare feet visible naturally at center-front overlap
  leftFoot:
    "M -22 46 C -24 52 -16 57 -6 57 C 0 57 3 53 1 48 C -4 44 -15 43 -22 46 Z",
  rightFoot:
    "M 22 46 C 24 52 16 57 6 57 C 0 57 -3 53 -1 48 C 4 44 15 43 22 46 Z",

  // Gentle rounded wrists emerging softly from beneath shawl into the hands resting on knees
  leftForearm:
    "M -45 8 C -49 14 -50 20 -46 25 L -33 24 C -33 17 -35 12 -39 6 Z",
  rightForearm:
    "M 45 8 C 49 14 50 20 46 25 L 33 24 C 33 17 35 12 39 6 Z",

  // Sculpted hands resting visibly over knees (palm + inward thumb + tapered finger edge)
  leftHand:
    "M -49 21 C -56 23 -58 29 -54 36 C -49 41 -38 41 -32 37 C -28 34 -27 29 -31 25 C -33 22 -37 22 -40 23 C -43 21 -46 20 -49 21 Z",
  rightHand:
    "M 49 21 C 56 23 58 29 54 36 C 49 41 38 41 32 37 C 28 34 27 29 31 25 C 33 22 37 22 40 23 C 43 21 46 20 49 21 Z",

  // Broad curved Folded Cotton Shawl — 3 sculpted overlapping bevel layers
  shawlBackLayer:
    "M -15 -34 C -32 -32 -44 -16 -50 6 C -53 18 -47 28 -36 32 L 36 32 C 47 28 53 18 50 6 C 44 -16 32 -32 15 -34 Z",

  shawlFoldRight:
    "M -22 -32 C -10 -20 8 -2 34 18 C 41 24 39 34 26 36 C 6 38 -14 36 -30 32 C -39 26 -41 12 -33 -8 C -29 -20 -25 -28 -22 -32 Z",

  shawlFoldLeft:
    "M 22 -32 C 10 -18 -8 2 -36 21 C -42 27 -34 37 -18 37 C 2 37 18 35 28 31 C 34 25 35 14 29 -2 C 26 -14 24 -25 22 -32 Z",

  shawlCollar:
    "M -18 -35 C -9 -23 9 -23 18 -35 C 14 -39 8 -40 0 -39 C -8 -40 -14 -39 -18 -35 Z",

  // --- Sculpted Multi-Plane 3/4 Profile Head & Neck ---
  // Base head/jaw/neck silhouette (warm mid-shadow plane)
  neckAndHead:
    "M -9 -33 L -9 -44 C -15 -47 -19 -56 -19 -65 C -19 -78 -10 -86 2 -86 C 12 -86 19 -78 20 -68 C 21 -63 24 -58 26 -54 C 26 -51 22 -49 20 -48 C 21 -45 19 -42 20 -40 C 19 -37 15 -34 10 -34 C 7 -34 5 -34 4 -35 L 5 -31 Z",

  // Cheekbone & upper-face lit plane extending smoothly to nose bridge (no harsh patch seam)
  cheekPlane:
    "M -11 -72 C -3 -80 9 -79 16 -71 C 18 -64 21 -58 24 -54 C 24 -51 20 -49 17 -48 C 12 -45 4 -42 -3 -44 C -10 -47 -13 -55 -13 -64 C -13 -67 -12 -70 -11 -72 Z",

  // Distinct sculpted jawline & chin bevel plane
  jawPlane:
    "M -8 -44 C -2 -41 6 -40 17 -41 C 18 -37 13 -34 7 -34 C 0 -34 -6 -38 -8 -44 Z",

  // Hair cap + contemplative topknot/bun in 3/4 profile
  hairAndBun:
    "M -21 -62 C -23 -75 -14 -88 0 -89 C 12 -90 21 -83 21 -73 C 14 -77 4 -76 -3 -71 C -9 -65 -11 -55 -13 -45 C -18 -48 -21 -55 -21 -62 Z M -23 -85 C -23 -92 -16 -97 -9 -95 C -3 -93 -2 -86 -7 -81 C -14 -78 -22 -80 -23 -85 Z",

  // Subtle slender orbital crease & arched eyebrow
  orbitalCrease:
    "M 3.2 -64.4 C 6.6 -65.9 11.4 -65.6 14.4 -63.6 C 11.4 -64.9 6.6 -65.1 3.2 -64.4 Z",
  browRidge:
    "M 2.2 -67.6 C 6.4 -69.5 11.6 -69.0 15.2 -66.3 C 11.8 -67.3 6.6 -67.7 2.2 -67.6 Z",

  // Larger, clearer Eye Assembly centered around (9.0, -60.2) in SVG
  // Almond sclera (~11.2 SVG px wide)
  eyeSclera:
    "M 3.4 -60.2 C 6.2 -63.6 11.8 -63.6 14.6 -60.2 C 11.8 -57.1 6.2 -57.1 3.4 -60.2 Z",

  // Deep dark iris (r = 2.6 px -> centered at (9.0, -60.2))
  eyeIris:
    "M 6.4 -60.2 A 2.6 2.6 0 1 0 11.6 -60.2 A 2.6 2.6 0 1 0 6.4 -60.2 Z",

  // Pupil disc (r = 1.25 px -> centered at (9.1, -60.2))
  eyePupil:
    "M 7.85 -60.2 A 1.25 1.25 0 1 0 10.35 -60.2 A 1.25 1.25 0 1 0 7.85 -60.2 Z",

  // Amber flame reflection positioned visibly INSIDE the pupil!
  eyeFlameReflection:
    "M 9.35 -61.25 C 8.6 -60.4 8.6 -59.6 9.05 -59.25 C 9.3 -59.05 9.5 -59.05 9.7 -59.25 C 10.1 -59.6 10.0 -60.4 9.35 -61.25 Z",

  // Closed Eyelid cover anchored at upper hinge (9.0, -63.6) scaling cleanly down to cover sclera
  eyelidLocalCover:
    "M -5.9 0 C -3.4 -0.7 3.4 -0.7 5.9 0 L 5.9 6.6 C 2.9 7.3 -2.9 7.3 -5.9 6.6 Z",

  // Serene curved closed lash crease following the lower almond curve
  closedLashLine:
    "M 3.6 -59.8 C 6.6 -57.8 11.4 -57.8 14.4 -59.8 C 11.4 -57.0 6.6 -57.0 3.6 -59.8 Z",

  /**
   * Single closed perimeter path tracing the outer edge of head, hair bun, neck,
   * shoulders, hands on knees, and crossed legs/feet for TubeGeometry whole-body rim.
   */
  wholeBodyContourRing:
    "M 0 -91.5 C 13.5 -91.5 22.5 -82 23.5 -68 C 26.8 -62 28.5 -55 26.5 -49.5 C 23.8 -42.5 20.5 -38 17.5 -35 C 33.5 -31 46 -13 52 10 C 57 18 60 27 59 35 C 66 42 66 54 48.5 61.5 C 21.5 67.5 -21.5 67.5 -48.5 61.5 C -66 54 -66 42 -59 35 C -60 27 -57 18 -52 10 C -46 -13 -33.5 -31 -17.5 -35 C -19.5 -41.5 -21.5 -52 -21.5 -63 C -24.5 -78 -24.5 -95.5 -9.5 -97.5 C -4.5 -97.5 -2 -94.5 0 -91.5 Z",
} as const;

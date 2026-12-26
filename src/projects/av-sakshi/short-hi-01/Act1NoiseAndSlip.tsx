import React from "react";
import { AbsoluteFill } from "remotion";
import {
  BOX_FACES,
  H,
  W,
  boxVertices,
  easeInOutCubic,
  easeInOutQuart,
  easeOutBack,
  easeOutCubic,
  easeOutExpo,
  hash1,
  hash2,
  lerp,
  pointsToSvg,
  prog,
  project3D,
  rotateVec3,
  waveNoise,
  type Camera3D,
  type Proj2,
} from "./math";
import { hexRgba, mixOklab, PALETTE } from "./palette";

interface Act1Props {
  readonly t: number;
  readonly energy: number;
  readonly fontFamily: string;
}

interface ThoughtSlab {
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly rot: number;
  readonly tone: "paper" | "ink" | "vermilion";
  readonly delay: number;
}

const THOUGHT_SLABS: readonly ThoughtSlab[] = [
  { label: "कल क्या होगा?", x: 245, y: 315, w: 340, h: 92, rot: -4.2, tone: "ink", delay: 0.0 },
  { label: "लोग क्या सोचेंगे?", x: 740, y: 350, w: 380, h: 88, rot: 3.1, tone: "paper", delay: 0.04 },
  { label: "मैं काफी नहीं", x: 230, y: 465, w: 320, h: 82, rot: 2.3, tone: "vermilion", delay: 0.08 },
  { label: "गलती मेरी है?", x: 755, y: 495, w: 330, h: 84, rot: -2.8, tone: "ink", delay: 0.12 },
  { label: "अगर हार गए?", x: 185, y: 625, w: 290, h: 78, rot: -5.5, tone: "paper", delay: 0.16 },
  { label: "जल्दी करो!", x: 830, y: 645, w: 270, h: 78, rot: 4.8, tone: "vermilion", delay: 0.2 },
  { label: "यह क्यों हुआ?", x: 205, y: 885, w: 310, h: 82, rot: 3.7, tone: "paper", delay: 0.1 },
  { label: "फिर वही डर", x: 805, y: 880, w: 300, h: 82, rot: -3.5, tone: "ink", delay: 0.14 },
  { label: "सब खत्म?", x: 245, y: 1020, w: 270, h: 76, rot: -2.4, tone: "vermilion", delay: 0.18 },
  { label: "अब क्या करूँ?", x: 730, y: 1030, w: 340, h: 80, rot: 2.7, tone: "paper", delay: 0.22 },
  { label: "मुझे रुकना होगा", x: 475, y: 215, w: 360, h: 72, rot: -1.1, tone: "paper", delay: 0.06 },
  { label: "दिमाग चुप नहीं", x: 490, y: 1138, w: 375, h: 72, rot: 1.4, tone: "ink", delay: 0.24 },
];

interface MonolithDef {
  readonly x: number;
  readonly z: number;
  readonly w: number;
  readonly h: number;
  readonly d: number;
  readonly label: string;
  readonly slipDir: number;
}

const MONOLITHS: readonly MonolithDef[] = [
  { x: -245, z: 540, w: 120, h: 420, d: 110, label: "भय", slipDir: -1 },
  { x: -95, z: 620, w: 130, h: 520, d: 120, label: "तुलना", slipDir: -0.7 },
  { x: 55, z: 480, w: 150, h: 610, d: 135, label: "अहं", slipDir: 0.4 },
  { x: 225, z: 590, w: 125, h: 465, d: 115, label: "चिंता", slipDir: 1.0 },
  { x: 0, z: 760, w: 165, h: 690, d: 150, label: "शोर", slipDir: -0.25 },
];

/** Draw a crisp 3D architectural monolith with painter-sorted faces & ink edges */
const renderMonolith = (
  m: MonolithDef,
  idx: number,
  slipT: number,
  cam: Camera3D,
  fontFamily: string,
  crackGlow: number,
) => {
  const localDelay = idx * 0.07;
  const fall = easeInOutCubic(Math.max(0, Math.min(1, (slipT - localDelay) / 0.85)));
  const shiftY = fall * (180 + idx * 45);
  const shiftX = m.slipDir * fall * 95;
  const tiltZ = m.slipDir * fall * 0.34;
  const tiltX = (idx % 2 === 0 ? 1 : -1) * fall * 0.16;

  // Base sits on y=240 floor before falling
  const centerY = 240 - m.h * 0.5 + shiftY;
  const verts = boxVertices(m.w, m.h, m.d).map((v) => {
    const r = rotateVec3(v, tiltX, m.slipDir * fall * 0.18, tiltZ);
    return { x: r.x + m.x + shiftX, y: r.y + centerY, z: r.z + m.z };
  });

  const projected = verts.map((v) => project3D(v, cam));
  if (projected.some((p) => p === null)) return null;
  const pts = projected as Proj2[];

  const faces = BOX_FACES.map((face, fIdx) => {
    const fPts = face.indices.map((i) => pts[i]);
    const avgZ = fPts.reduce((acc, p) => acc + p.z, 0) / 4;
    // Backface check in screen space
    const ax = fPts[1].x - fPts[0].x;
    const ay = fPts[1].y - fPts[0].y;
    const bx = fPts[2].x - fPts[0].x;
    const by = fPts[2].y - fPts[0].y;
    const cross = ax * by - ay * bx;
    return { face, fPts, avgZ, fIdx, cross };
  })
    .filter((f) => f.cross > 0)
    .sort((a, b) => b.avgZ - a.avgZ);

  const labelCenter = project3D(
    { x: m.x + shiftX, y: centerY - m.h * 0.16, z: m.z - m.d * 0.52 },
    cam,
  );

  return (
    <g key={`mono-${idx}`}>
      {faces.map(({ face, fPts, fIdx }) => {
        const baseColor =
          face.shade > 0.9
            ? mixOklab("#2F2A26", "#4E433B", 0.45)
            : face.shade > 0.65
              ? "#24201D"
              : face.shade > 0.5
                ? "#191614"
                : "#110F0E";
        const fill =
          fIdx === 0 && crackGlow > 0
            ? mixOklab(baseColor, PALETTE.vermilionDark, crackGlow * 0.36)
            : baseColor;
        return (
          <polygon
            key={fIdx}
            points={pointsToSvg(fPts)}
            fill={fill}
            stroke={mixOklab("#655A50", PALETTE.vermilionBright, crackGlow * 0.58)}
            strokeWidth={fIdx === 0 ? 1.9 : 1.15}
          />
        );
      })}
      {/* Etched vermilion energy fissure on front face */}
      {(() => {
        const fTop = project3D(
          { x: m.x + shiftX, y: centerY - m.h * 0.42, z: m.z - m.d * 0.51 },
          cam,
        );
        const fMid = project3D(
          {
            x: m.x + shiftX + m.slipDir * 18,
            y: centerY,
            z: m.z - m.d * 0.51,
          },
          cam,
        );
        const fBot = project3D(
          { x: m.x + shiftX - m.slipDir * 12, y: centerY + m.h * 0.45, z: m.z - m.d * 0.51 },
          cam,
        );
        if (!fTop || !fMid || !fBot) return null;
        return (
          <polyline
            points={`${fTop.x},${fTop.y} ${fMid.x},${fMid.y} ${fBot.x},${fBot.y}`}
            fill="none"
            stroke={PALETTE.vermilionBright}
            strokeWidth={2.2}
            strokeOpacity={0.3 + crackGlow * 0.65}
          />
        );
      })()}
      {labelCenter && (
        <text
          x={labelCenter.x}
          y={labelCenter.y}
          fill={mixOklab(PALETTE.mineralDust, PALETTE.creamLight, 0.55)}
          fontFamily={fontFamily}
          fontSize={Math.max(18, Math.round(30 * labelCenter.s))}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="central"
          transform={`rotate(${(tiltZ * 57.3).toFixed(1)} ${labelCenter.x.toFixed(1)} ${labelCenter.y.toFixed(1)})`}
          opacity={0.9}
        >
          {m.label}
        </text>
      )}
    </g>
  );
};

export const Act1NoiseAndSlip: React.FC<Act1Props> = ({
  t,
  energy,
  fontFamily,
}) => {
  // Exact WhisperX-verified beats
  // 0.00 - 2.25: Fighting thoughts ("विचारों के साथ लड़ना")
  // 2.25 - 2.65: Release ("छोड़ दिया") — abrupt freeze!
  // 2.65 - 5.55: Optical pullback into obsidian void ("साक्षी बनकर उन्हें देखना शुरू किया")
  // 5.55 - 9.65: Monoliths & slipping ground ("उसी दिन उनके पैरों के नीचे की ज़मीन खिसकने लगी")
  // 9.65 - 15.60: Attention siphon turbine ("विचारों को ऊर्जा तुम्हारी प्रतिक्रिया से मिलती है। तुम्हारा ध्यान ही उनका भोजन है।")

  const fightIntensity = 1 - easeOutCubic(prog(t, 2.05, 2.55));
  const stopFlash = Math.sin(prog(t, 2.15, 2.55) * Math.PI);
  const pullback = easeInOutQuart(prog(t, 2.85, 5.15));
  const wallFadeOut = 1 - easeInOutCubic(prog(t, 5.15, 5.95));

  const monolithEnter = easeOutCubic(prog(t, 5.1, 6.2));
  const slipProgress = prog(t, 6.8, 9.5);
  const faultFlash = easeOutExpo(prog(t, 7.35, 7.75)) * (1 - prog(t, 8.9, 9.6));
  const monolithToTurbine = easeInOutCubic(prog(t, 9.25, 10.45));

  const siphonEnter = easeOutCubic(prog(t, 9.55, 10.6));
  const reactPulse = prog(t, 11.4, 12.6);
  const foodBoost = easeOutCubic(prog(t, 13.1, 14.8));
  const cutHover = easeOutCubic(prog(t, 14.85, 15.45));

  // Base background shifts smoothly in Oklab: Bone Paper -> Obsidian
  const bg = mixOklab(PALETTE.bonePaper, PALETTE.obsidian, pullback);

  // Subtle deterministic shake strictly during fighting & ground slip
  const fightShakeAmp = (3.5 + energy * 5.0) * fightIntensity;
  const slipShakeAmp = Math.sin(prog(t, 7.2, 9.2) * Math.PI) * 9.0;
  const totalShake = fightShakeAmp + slipShakeAmp;
  const camDx = totalShake > 0.1 ? waveNoise(t, 1.3) * totalShake : 0;
  const camDy = totalShake > 0.1 ? waveNoise(t, 4.7) * totalShake : 0;

  // Center of visual stage sits cleanly above caption safe zone
  const eyeCenterX = 505; // aligned to caption axis (70 + 870/2 = 505px)
  // Step OUTSIDE & BELOW the shrinking wall during pullback, then anchor the siphon!
  const eyeCenterY =
    siphonEnter > 0.01
      ? lerp(1035, 1020, siphonEnter)
      : lerp(700, 1035, pullback);

  // Phase 1B 3D camera for monoliths + slipping grid floor
  // Lifted cy so entire fractured floor clears the Y=1290 caption zone cleanly
  const monoCam: Camera3D = {
    x: lerp(0, 18, slipProgress) + camDx * 0.4,
    y: lerp(-95, -135, slipProgress) + camDy * 0.4,
    z: lerp(-150, -240, slipProgress),
    fov: 760,
    cx: 505,
    cy: lerp(735, 690, slipProgress),
    pitch: lerp(-0.07, 0.07, slipProgress),
    roll: -0.05 * easeInOutCubic(slipProgress),
  };

  // Paper wall 3D-like pullback transform
  const wallScale = lerp(1.0, 0.34, pullback);
  const wallTiltX = lerp(0, 14, pullback);
  const wallTiltY = lerp(0, -10, pullback);
  const wallShiftY = lerp(0, -165, pullback);

  // Tension pincers distance (fight -> release snap)
  const pincerSpread =
    lerp(138, 178, Math.sin(t * 14) * 0.5 + 0.5) * fightIntensity +
    lerp(290, 265, easeOutCubic(prog(t, 2.2, 2.9))) * (1 - fightIntensity);

  // Attention fuel fill (0 -> 1 across 10s–14.8s)
  const fuelLevel =
    prog(t, 9.9, 12.6) * 0.52 + prog(t, 12.6, 14.8) * 0.48;

  // Conduit curve from Witness Eye (505, 1020) up to Reactor (505, 515)
  const conduitTopY = 515;
  const conduitBotY = 985;
  const conduitSway = Math.sin(t * 2.1) * 26 * (1 - cutHover * 0.6);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural blueprint surface gradient (never flat) */}
      <AbsoluteFill
        style={{
          background:
            pullback < 0.5
              ? `radial-gradient(ellipse 80% 60% at 47% 40%, rgba(255,250,240,0.65) 0%, rgba(222,213,195,0.28) 65%, rgba(20,18,16,0.08) 100%)`
              : `radial-gradient(ellipse 85% 65% at 47% 42%, rgba(214,63,38,${(0.11 + 0.08 * foodBoost).toFixed(3)}) 0%, rgba(12,11,10,0) 68%)`,
        }}
      />

      {/* ================================================================
          STAGE 1A: THE GLASS FEED TRAP (0.0 -> 5.9s)
          Shrinks away in perspective to expose the obsidian void behind it
          ================================================================ */}
      {wallFadeOut > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            perspective: "1400px",
            opacity: wallFadeOut,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: `${eyeCenterX}px 690px`,
              transform: `translate(${camDx.toFixed(1)}px, ${(camDy + wallShiftY).toFixed(1)}px) scale(${wallScale.toFixed(4)}) rotateX(${wallTiltX.toFixed(2)}deg) rotateY(${wallTiltY.toFixed(2)}deg)`,
              backgroundColor: PALETTE.bonePaper,
              border:
                pullback > 0.02
                  ? `${Math.round(lerp(0, 12, pullback))}px solid ${PALETTE.ink}`
                  : "none",
              boxShadow:
                pullback > 0.02
                  ? `0 50px 140px rgba(0,0,0,0.85), 0 0 0 2px ${hexRgba(PALETTE.gold, pullback * 0.55)}`
                  : "none",
              overflow: "hidden",
            }}
          >
            {/* Brutalist Swiss Architectural Grid */}
            <svg
              width={W}
              height={H}
              style={{ position: "absolute", inset: 0, opacity: 0.22 }}
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={`gx-${i}`}
                  x1={i * 96}
                  y1={0}
                  x2={i * 96}
                  y2={H}
                  stroke={PALETTE.ink}
                  strokeWidth={i % 3 === 0 ? 1.6 : 0.7}
                />
              ))}
              {Array.from({ length: 20 }).map((_, i) => (
                <line
                  key={`gy-${i}`}
                  x1={0}
                  y1={i * 96}
                  x2={W}
                  y2={i * 96}
                  stroke={PALETTE.ink}
                  strokeWidth={i % 3 === 0 ? 1.6 : 0.7}
                />
              ))}
            </svg>

            {/* Hairline crack radiating instantly on Frame 0 (pattern interrupt!) */}
            <svg
              width={W}
              height={H}
              style={{ position: "absolute", inset: 0, opacity: 0.85 }}
            >
              <g
                stroke={PALETTE.ink}
                strokeWidth={2.4}
                fill="none"
                strokeLinecap="round"
              >
                <path d="M505 700 L410 535 L345 470 L280 280" opacity={0.42} />
                <path d="M505 700 L615 550 L740 435 L910 295" opacity={0.38} />
                <path d="M505 700 L380 820 L210 925 L75 1120" opacity={0.36} />
                <path d="M505 700 L635 835 L770 980 L940 1160" opacity={0.34} />
              </g>
              {/* Vermilion flash cross on "लड़ना" peak */}
              <g stroke={PALETTE.vermilion} strokeWidth={4} fill="none" opacity={fightIntensity * 0.7}>
                <line x1={505 - pincerSpread} y1={700} x2={505 - 92} y2={700} />
                <line x1={505 + 92} y1={700} x2={505 + pincerSpread} y2={700} />
                <line x1={505} y1={700 - pincerSpread} x2={505} y2={700 - 92} />
                <line x1={505} y1={700 + 92} x2={505} y2={700 + pincerSpread} />
              </g>
              {/* Release ripple ring on "छोड़ दिया" */}
              {t >= 2.05 && (
                <circle
                  cx={505}
                  cy={700}
                  r={110 + easeOutCubic(prog(t, 2.05, 3.3)) * 520}
                  fill="none"
                  stroke={PALETTE.ink}
                  strokeWidth={Math.max(0.5, 4 * (1 - prog(t, 2.05, 3.3)))}
                  opacity={1 - prog(t, 2.05, 3.3)}
                />
              )}
            </svg>

            {/* Kinetic Brutalist Thought Slabs */}
            {THOUGHT_SLABS.map((slab, idx) => {
              const enter = easeOutBack(prog(t, slab.delay, slab.delay + 0.24), 1.25);
              // Jitter aggressively while fighting, FREEZE dead on "छोड़ दिया"!
              const jx =
                waveNoise(t * (1.2 + hash1(idx) * 0.8), idx + 2) *
                (7 + 5 * energy) *
                fightIntensity;
              const jy =
                waveNoise(t * (1.4 + hash2(idx) * 0.7), idx + 9) *
                (5 + 4 * energy) *
                fightIntensity;
              const jrot =
                waveNoise(t * 1.1, idx + 15) * 2.1 * fightIntensity;
              // Drift slightly outward when released
              const drift = easeOutCubic(prog(t, 2.15, 3.6)) * 26;
              const dirX = slab.x < 505 ? -1 : 1;
              const dirY = slab.y < 700 ? -1 : 1;

              const bgTone =
                slab.tone === "ink"
                  ? PALETTE.ink
                  : slab.tone === "vermilion"
                    ? PALETTE.vermilion
                    : PALETTE.creamLight;
              const fgTone =
                slab.tone === "paper" ? PALETTE.ink : PALETTE.creamLight;
              const borderTone =
                slab.tone === "ink" ? PALETTE.ink : PALETTE.ink;

              return (
                <div
                  key={`slab-${idx}`}
                  style={{
                    position: "absolute",
                    left: slab.x - slab.w * 0.5,
                    top: slab.y - slab.h * 0.5,
                    width: slab.w,
                    height: slab.h,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: bgTone,
                    color: fgTone,
                    fontFamily,
                    fontWeight: 700,
                    fontSize: 34,
                    letterSpacing: "0.01em",
                    border: `3px solid ${borderTone}`,
                    boxShadow:
                      slab.tone === "vermilion"
                        ? "8px 8px 0px #141210"
                        : "7px 7px 0px rgba(20,18,16,0.92)",
                    transform: `translate(${(jx + dirX * drift).toFixed(1)}px, ${(jy + dirY * drift * 0.6).toFixed(1)}px) rotate(${(slab.rot + jrot).toFixed(2)}deg) scale(${(0.84 + 0.16 * enter).toFixed(3)})`,
                    opacity: Math.min(1, enter * 1.15),
                    whiteSpace: "nowrap",
                  }}
                >
                  {slab.label}
                </div>
              );
            })}

            {/* Center Tension Pincers (the literal act of fighting thoughts) */}
            <svg
              width={W}
              height={H}
              style={{ position: "absolute", inset: 0 }}
            >
              {[0, 90, 180, 270].map((deg) => (
                <g
                  key={`pincer-${deg}`}
                  transform={`translate(505 700) rotate(${deg})`}
                >
                  <polygon
                    points={`${pincerSpread},0 ${pincerSpread + 56},-28 ${pincerSpread + 42},0 ${pincerSpread + 56},28`}
                    fill={fightIntensity > 0.2 ? PALETTE.vermilion : PALETTE.ink}
                    stroke={PALETTE.ink}
                    strokeWidth={2.5}
                  />
                </g>
              ))}
              {/* Clean white impact blink on release moment */}
              {stopFlash > 0.05 && (
                <rect
                  x={0}
                  y={0}
                  width={W}
                  height={H}
                  fill={PALETTE.creamLight}
                  opacity={stopFlash * 0.42}
                />
              )}
            </svg>

            {/* Minimal corner stamp inside the paper world */}
            <div
              style={{
                position: "absolute",
                left: 64,
                top: 162,
                fontFamily,
                fontWeight: 700,
                fontSize: 24,
                color: PALETTE.vermilion,
                letterSpacing: "0.08em",
                opacity: 0.9,
              }}
            >
              मन का शोर · ०१
            </div>
          </div>
        </div>
      )}

      {/* Sight-lines projecting from outer Witness Eye onto shrinking noise wall */}
      {pullback > 0.08 && wallFadeOut > 0.05 && (
        <svg
          width={W}
          height={H}
          style={{
            position: "absolute",
            inset: 0,
            opacity: Math.min(pullback, wallFadeOut) * 0.68,
            pointerEvents: "none",
          }}
        >
          <g stroke={PALETTE.gold} strokeWidth={1.6} strokeDasharray="6 8">
            <line x1={eyeCenterX} y1={eyeCenterY - 76} x2={318} y2={285} />
            <line x1={eyeCenterX} y1={eyeCenterY - 76} x2={688} y2={265} />
            <line x1={eyeCenterX} y1={eyeCenterY - 76} x2={290} y2={910} />
            <line x1={eyeCenterX} y1={eyeCenterY - 76} x2={720} y2={910} />
          </g>
        </svg>
      )}

      {/* ================================================================
          STAGE 1B: THE SLIPPING FLOOR & 3D MONOLITHS (5.1 -> 10.4s)
          ================================================================ */}
      {monolithEnter > 0.01 && monolithToTurbine < 0.99 && (
        <svg
          width={W}
          height={H}
          style={{
            position: "absolute",
            inset: 0,
            opacity: monolithEnter * (1 - monolithToTurbine),
            pointerEvents: "none",
          }}
        >
          {/* Ambient radial heat behind monoliths */}
          <defs>
            <radialGradient id="act1b-heat" cx="48%" cy="38%" r="48%">
              <stop offset="0%" stopColor={PALETTE.vermilion} stopOpacity={0.22 + faultFlash * 0.35} />
              <stop offset="100%" stopColor={PALETTE.obsidian} stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#act1b-heat)" />

          {/* Perspective fractured floor grid (24 sliding tiles!) */}
          {(() => {
            const tiles: React.ReactNode[] = [];
            for (let row = 0; row < 5; row++) {
              for (let col = -3; col <= 2; col++) {
                const idx = row * 10 + (col + 4);
                const x0 = col * 155;
                const x1 = x0 + 148;
                const z0 = 260 + row * 145;
                const z1 = z0 + 138;
                const localSlip = easeInOutCubic(
                  Math.max(0, Math.min(1, (slipProgress - (row * 0.05 + hash1(idx) * 0.12)) / 0.72)),
                );
                const dropY = localSlip * (160 + hash2(idx) * 320);
                const tiltSide = col < 0 ? -1 : 1;
                const driftX = tiltSide * localSlip * (30 + Math.abs(col) * 28);
                const corners = [
                  { x: x0 + driftX, y: 240 + dropY, z: z0 },
                  { x: x1 + driftX, y: 240 + dropY + tiltSide * localSlip * 28, z: z0 },
                  { x: x1 + driftX, y: 240 + dropY + tiltSide * localSlip * 38, z: z1 },
                  { x: x0 + driftX, y: 240 + dropY + 12 * localSlip, z: z1 },
                ].map((c) => project3D(c, monoCam));

                if (corners.some((c) => c === null)) continue;
                const cp = corners as Proj2[];
                const isFaultEdge = col === -1 || col === 0;
                tiles.push(
                  <polygon
                    key={`tile-${row}-${col}`}
                    points={pointsToSvg(cp)}
                    fill={
                      isFaultEdge && slipProgress > 0.1
                        ? mixOklab("#1A1715", PALETTE.vermilionDark, faultFlash * 0.55)
                        : "#151210"
                    }
                    stroke={
                      isFaultEdge && slipProgress > 0.1
                        ? mixOklab("#3E3630", PALETTE.vermilionBright, 0.35 + faultFlash * 0.5)
                        : "#36302B"
                    }
                    strokeWidth={isFaultEdge ? 1.8 : 1.0}
                    opacity={Math.max(0.18, 1 - localSlip * 0.58)}
                  />,
                );
              }
            }
            return tiles;
          })()}

          {/* Jagged vermilion seismic crack across the floor plane */}
          {slipProgress > 0.05 && (
            <polyline
              points="120,1015 310,985 450,1030 505,945 585,1010 735,965 920,1035"
              fill="none"
              stroke={PALETTE.vermilionBright}
              strokeWidth={3 + faultFlash * 5}
              opacity={Math.min(1, slipProgress * 2.2) * (0.45 + faultFlash * 0.55)}
            />
          )}

          {/* Render 3D Thought Monoliths back-to-front */}
          {[...MONOLITHS]
            .map((m, i) => ({ m, i }))
            .sort((a, b) => b.m.z - a.m.z)
            .map(({ m, i }) =>
              renderMonolith(m, i, slipProgress, monoCam, fontFamily, faultFlash),
            )}
        </svg>
      )}

      {/* ================================================================
          STAGE 1C: THE ATTENTION SIPHON TURBINE (9.55 -> 15.6s)
          "विचारों को ऊर्जा तुम्हारी प्रतिक्रिया से मिलती है।
           तुम्हारा ध्यान ही उनका भोजन है।"
          ================================================================ */}
      {siphonEnter > 0.01 && (
        <svg
          width={W}
          height={H}
          style={{
            position: "absolute",
            inset: 0,
            opacity: siphonEnter,
            pointerEvents: "none",
          }}
        >
          <defs>
            <linearGradient id="conduit-gold" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor={PALETTE.goldBright} />
              <stop offset="65%" stopColor={PALETTE.gold} />
              <stop offset="100%" stopColor={PALETTE.vermilionBright} />
            </linearGradient>
            <radialGradient id="reactor-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={PALETTE.vermilionBright} stopOpacity={0.75 + 0.25 * foodBoost} />
              <stop offset="55%" stopColor={PALETTE.vermilionDark} stopOpacity={0.35 + 0.2 * reactPulse} />
              <stop offset="100%" stopColor={PALETTE.obsidian} stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* Subtle architectural elevation frame lines */}
          <g stroke={hexRgba(PALETTE.gold, 0.16)} strokeWidth={1}>
            <line x1={84} y1={210} x2={84} y2={1120} />
            <line x1={926} y1={210} x2={926} y2={1120} />
            <line x1={84} y1={515} x2={926} y2={515} strokeDasharray="4 10" />
          </g>

          {/* Diegetic Fuel Meter bar on the left vertical rail */}
          <g>
            <rect
              x={108}
              y={355}
              width={14}
              height={320}
              fill="rgba(255,248,234,0.06)"
              stroke={hexRgba(PALETTE.gold, 0.45)}
              strokeWidth={1.2}
            />
            <rect
              x={110}
              y={355 + 320 * (1 - fuelLevel)}
              width={10}
              height={320 * fuelLevel}
              fill={mixOklab(PALETTE.gold, PALETTE.vermilionBright, fuelLevel)}
            />
            <text
              x={115}
              y={334}
              fill={PALETTE.creamLight}
              fontFamily={fontFamily}
              fontSize={22}
              fontWeight={600}
              textAnchor="middle"
              opacity={0.78}
            >
              ऊर्जा
            </text>
          </g>

          {/* Conduit curve starts strictly below the eye rim (y=985) and enters beneath reactor rim (y=660) */}
          {(() => {
            const pathD = `M ${eyeCenterX} ${conduitBotY} C ${eyeCenterX - conduitSway} 835, ${eyeCenterX + conduitSway} 740, ${eyeCenterX} ${conduitTopY + 118}`;
            return (
              <g>
                {/* Wide soft aura */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="url(#conduit-gold)"
                  strokeWidth={22 + foodBoost * 16 + energy * 10}
                  strokeOpacity={0.22 + 0.12 * reactPulse}
                  strokeLinecap="round"
                />
                {/* Crisp ink sheath */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={PALETTE.obsidianLift}
                  strokeWidth={13}
                  strokeLinecap="round"
                />
                {/* Live flowing golden wire */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="url(#conduit-gold)"
                  strokeWidth={5 + foodBoost * 4}
                  strokeLinecap="round"
                />
                {/* Traveling attention-food beads surging UPWARD */}
                {Array.from({ length: 7 }).map((_, i) => {
                  const speed = 0.65 + foodBoost * 0.45;
                  const u = (t * speed + i / 7) % 1;
                  // Cubic Bezier sampling from bottom to top
                  const inv = 1 - u;
                  const x0 = eyeCenterX;
                  const y0 = conduitBotY;
                  const x1 = eyeCenterX - conduitSway;
                  const y1 = 820;
                  const x2 = eyeCenterX + conduitSway;
                  const y2 = 680;
                  const x3 = eyeCenterX;
                  const y3 = conduitTopY + 125;
                  const px =
                    inv * inv * inv * x0 +
                    3 * inv * inv * u * x1 +
                    3 * inv * u * u * x2 +
                    u * u * u * x3;
                  const py =
                    inv * inv * inv * y0 +
                    3 * inv * inv * u * y1 +
                    3 * inv * u * u * y2 +
                    u * u * u * y3;
                  return (
                    <circle
                      key={`bead-${i}`}
                      cx={px}
                      cy={py}
                      r={5 + u * 6 + foodBoost * 3}
                      fill={mixOklab(PALETTE.goldBright, PALETTE.vermilionBright, u)}
                      opacity={0.92}
                    />
                  );
                })}
                {/* Label floating right along conduit */}
                <g transform={`translate(${eyeCenterX + 128} 755)`}>
                  <line x1={-110} y1={0} x2={-16} y2={0} stroke={PALETTE.gold} strokeWidth={1.5} />
                  <text
                    x={0}
                    y={0}
                    fill={PALETTE.goldBright}
                    fontFamily={fontFamily}
                    fontSize={32}
                    fontWeight={700}
                    dominantBaseline="central"
                  >
                    ध्यान = भोजन
                  </text>
                </g>
              </g>
            );
          })()}

          {/* Upper Parasite Thought-Empire Reactor */}
          {(() => {
            const reactorScale =
              (0.75 + 0.25 * siphonEnter) *
              (1 + 0.14 * foodBoost + 0.08 * Math.sin(t * 7.5) * reactPulse + 0.05 * energy);
            return (
              <g transform={`translate(${eyeCenterX} ${conduitTopY}) scale(${reactorScale.toFixed(4)})`}>
                <circle r={260} fill="url(#reactor-core)" />
                {/* Outer gear/crown ticks rotating steadily */}
                <g transform={`rotate(${(t * (28 + 38 * foodBoost)).toFixed(2)})`}>
                  {Array.from({ length: 24 }).map((_, i) => {
                    const ang = (i * 15 * Math.PI) / 180;
                    const r0 = 192;
                    const r1 = i % 3 === 0 ? 228 : 210;
                    return (
                      <line
                        key={`tick-${i}`}
                        x1={Math.cos(ang) * r0}
                        y1={Math.sin(ang) * r0}
                        x2={Math.cos(ang) * r1}
                        y2={Math.sin(ang) * r1}
                        stroke={i % 3 === 0 ? PALETTE.vermilionBright : PALETTE.mineralDust}
                        strokeWidth={i % 3 === 0 ? 3.5 : 1.5}
                      />
                    );
                  })}
                  <circle
                    r={186}
                    fill="none"
                    stroke={PALETTE.mineralDust}
                    strokeWidth={2}
                    strokeDasharray="18 10"
                  />
                </g>

                {/* Counter-rotating reaction ring */}
                <g transform={`rotate(${(-t * (42 + 44 * reactPulse)).toFixed(2)})`}>
                  <circle
                    r={148}
                    fill="none"
                    stroke={PALETTE.vermilion}
                    strokeWidth={5}
                    strokeDasharray="72 28 24 28"
                  />
                </g>

                {/* Core obsidian disk stamped with विचार */}
                <circle
                  r={112}
                  fill={PALETTE.obsidianLift}
                  stroke={PALETTE.vermilionBright}
                  strokeWidth={3.5}
                />
                <text
                  x={0}
                  y={-6}
                  fill={PALETTE.creamLight}
                  fontFamily={fontFamily}
                  fontSize={44}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  विचार
                </text>
                <text
                  x={0}
                  y={42}
                  fill={PALETTE.vermilionBright}
                  fontFamily={fontFamily}
                  fontSize={24}
                  fontWeight={600}
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  साम्राज्य
                </text>
              </g>
            );
          })()}

          {/* Pre-cut horizontal laser line priming the viewer before Act 2 SNAPS it */}
          {cutHover > 0.02 && (
            <g opacity={cutHover}>
              <line
                x1={lerp(eyeCenterX, 120, cutHover)}
                y1={792}
                x2={lerp(eyeCenterX, 890, cutHover)}
                y2={792}
                stroke={PALETTE.creamLight}
                strokeWidth={2.4}
                strokeDasharray="14 8"
              />
              <circle cx={eyeCenterX} cy={792} r={8 * cutHover} fill={PALETTE.creamLight} />
            </g>
          )}
        </svg>
      )}

      {/* ================================================================
          PERSISTENT HERO ANCHOR: THE WITNESS EYE (साक्षी)
          Stays grounded across Acts 1A & 1C, steps cleanly out during 1B monoliths!
          ================================================================ */}
      <svg
        width={W}
        height={H}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity:
            t >= 5.15 && t < 9.75
              ? Math.max(
                  1 - prog(t, 5.15, 5.55),
                  prog(t, 9.25, 9.75),
                )
              : 1,
        }}
      >
        <g
          transform={`translate(${eyeCenterX} ${eyeCenterY}) scale(${lerp(1, 0.86, siphonEnter).toFixed(3)})`}
        >
          {/* Outer aperture ring */}
          <circle
            r={78}
            fill={pullback < 0.5 ? PALETTE.bonePaper : PALETTE.obsidian}
            stroke={mixOklab(PALETTE.ink, PALETTE.gold, pullback)}
            strokeWidth={5}
          />
          {/* Subtle rotating iris calibration ticks */}
          <g transform={`rotate(${(t * 12).toFixed(1)})`}>
            <circle
              r={62}
              fill="none"
              stroke={mixOklab(PALETTE.ink, PALETTE.goldBright, pullback)}
              strokeWidth={1.6}
              strokeDasharray="4 10"
              opacity={0.75}
            />
          </g>
          {/* Almond eye contour */}
          <path
            d="M-56 0 Q0 -44 56 0 Q0 44 -56 0 Z"
            fill="none"
            stroke={mixOklab(PALETTE.ink, PALETTE.creamLight, pullback)}
            strokeWidth={3.5}
          />
          {/* Steady Witness pupil (never jitters!) */}
          <circle
            r={17 + energy * 2.5}
            fill={mixOklab(PALETTE.ink, PALETTE.goldBright, pullback)}
          />
          <circle
            r={6}
            fill={pullback < 0.5 ? PALETTE.bonePaper : PALETTE.obsidian}
          />
          {/* Tiny label beneath in Siphon mode */}
          {siphonEnter > 0.2 && (
            <text
              x={0}
              y={114}
              fill={PALETTE.goldBright}
              fontFamily={fontFamily}
              fontSize={28}
              fontWeight={700}
              textAnchor="middle"
              opacity={siphonEnter}
            >
              साक्षी
            </text>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

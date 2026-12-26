import React from 'react';
import { Easing } from 'remotion';
import { CeilingFan, JointedHand, PhoneGlass, SattvaCircle } from '../ApartmentProps';
import { NeoVedantaDefs } from '../NeoVedantaDefs';
import { ConversingPortraitsSVG, IndianGrilleWindowSVG } from '../NeoVedantaScenesSVG';
import { PaperStage } from '../PaperStage';
import { ProtagonistSleeping } from '../ProtagonistSVG';
import { GUNAS_FONTS, GUNAS_PALETTE, ramp, seeded } from '../theme';

export const Act1Opening: React.FC<{
  beatId: number;
  localFrame: number;
  durFrames: number;
}> = ({ beatId, localFrame, durFrames }) => {
  const p = durFrames > 1 ? localFrame / (durFrames - 1) : 1;

  // Hold the same room from the opening question through "wake up".
  if (beatId <= 3) {
    const idPrefix = 'act1-bedroom';
    const waking = beatId === 3;
    const dawn = waking ? ramp(localFrame, 0, 74, 0, 1, Easing.inOut(Easing.sin)) : 0;
    const sleep = beatId === 1 ? 0 : waking ? 1 - ramp(localFrame, 0, 40) : ramp(localFrame, 0, 34);
    const breath = beatId === 2 ? Math.sin(p * Math.PI) : Math.sin(p * Math.PI) * 0.45;
    const bladeFade = beatId === 1 ? 0.34 : waking ? 0 : ramp(localFrame, 0, 26, 0.34, 0);
    const fanAngle = beatId === 1 ? -28 + localFrame * 4.4 : 205.2 + localFrame * 4.4;
    // "wake" starts at 8.728s, frame 66 of the third beat.
    const eyeOpen = waking ? ramp(localFrame, 64, 76, 0, 1, Easing.out(Easing.quad)) : 0;
    const push = waking ? ramp(localFrame, 0, durFrames, 0, 1, Easing.inOut(Easing.sin)) : 0;

    return (
      <>
        <PaperStage
          indigoWash={0.96 - 0.8 * dawn}
          morningGlow={0.12 + 0.52 * dawn}
          glowX={520}
          glowY={380}
          tealWash={0.45 * (1 - dawn)}
          idPrefix={idPrefix}
        />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <g
            transform={`translate(${510 + push * 290} ${670 - push * 100}) scale(${1 + 0.72 * push}) translate(-510 -670)`}
          >
            <IndianGrilleWindowSVG x={52} y={-10} w={540} h={515} darkMode shadowShiftX={30} sunOpacity={0.12} />
            {waking && (
              <g opacity={dawn}>
                <IndianGrilleWindowSVG x={52} y={-10} w={540} h={515} shadowShiftX={30 + 80 * dawn} sunOpacity={0.5} />
              </g>
            )}
            <path d="M 38 610 L 146 610 L 146 840 L 38 840 Z" fill="#1C2741" stroke="#101628" strokeWidth={2.5} />
            <path
              d="M 40 808 Q 760 792 1620 848 L 1640 1080 L 20 1080 Z"
              fill="#202D48"
              stroke="#11182A"
              strokeWidth={2}
            />
            <ProtagonistSleeping idPrefix={idPrefix} x={740} y={710} scale={1.7} breath={breath} eyeOpen={eyeOpen} />
            {waking && (
              <g opacity={0.15 * dawn} transform={`translate(${dawn * 140} 0) skewX(22)`} fill="#FFE9B3">
                {[0, 1, 2, 3].map((i) => (
                  <rect key={i} x={-140 + 148 * i} y={505} width={84} height={575} />
                ))}
              </g>
            )}
          </g>
          {bladeFade > 0 && <CeilingFan cx={960} cy={360} angleDeg={fanAngle} scale={1.22} opacity={bladeFade} />}
          {sleep > 0 && (
            <g opacity={sleep}>
              <SattvaCircle
                cx={1260}
                cy={465 - breath * 12}
                r={52 + 44 * sleep}
                rimColor={GUNAS_PALETTE.paperLight}
                rimOpacity={0.72}
                glow={0.42 + breath * 0.28}
              />
            </g>
          )}
        </svg>
      </>
    );
  }

  // Beat 4 moves directly from waking to the phone.
  if (beatId === 4) {
    const rack = ramp(localFrame, 0, 34, 0, 1, Easing.out(Easing.cubic));
    const frac = ramp(localFrame, 38, 96, 0, 1, Easing.out(Easing.cubic));

    const shards = [
      { dx: -1.15, dy: -0.68, rot: -14, color: GUNAS_PALETTE.vermilion, label: 'REPLY' },
      { dx: 1.15, dy: -0.58, rot: 12, color: GUNAS_PALETTE.saffron, label: 'NEWS' },
      { dx: -1.2, dy: 0.44, rot: -10, color: GUNAS_PALETTE.teal, label: 'TASKS' },
      { dx: 1.05, dy: 0.56, rot: 16, color: GUNAS_PALETTE.vermilion, label: 'ALERTS' },
    ];

    return (
      <>
        <PaperStage indigoWash={0.16} morningGlow={0.5} glowX={1380} glowY={340} idPrefix="act1-b4" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g transform={`translate(960, 560) scale(${0.78 + rack * 0.24}) translate(-960, -560)`}>
            <PhoneGlass x={960} y={560} width={275} height={505} screenGlow={0.58 + frac * 0.34}>
              {shards.map((s, i) => {
                const dist = frac * (195 + (i % 2) * 52);
                return (
                  <g
                    key={s.label}
                    transform={`translate(${s.dx * dist}, ${s.dy * dist}) rotate(${s.rot * frac})`}
                    opacity={ramp(frac, 0.05, 0.45)}
                  >
                    <rect
                      x={-84}
                      y={-34}
                      width={168}
                      height={68}
                      rx={8}
                      fill={GUNAS_PALETTE.paperLight}
                      stroke={s.color}
                      strokeWidth={2.5}
                    />
                    <text
                      x={-64}
                      y={-8}
                      fill={s.color}
                      fontFamily={GUNAS_FONTS.sans}
                      fontSize={12}
                      fontWeight={700}
                      letterSpacing={2}
                    >
                      {s.label}
                    </text>
                    <line
                      x1={-64}
                      y1={12}
                      x2={54}
                      y2={12}
                      stroke={GUNAS_PALETTE.indigo}
                      strokeWidth={3}
                      strokeLinecap="round"
                      opacity={0.7}
                    />
                  </g>
                );
              })}
            </PhoneGlass>
          </g>
        </svg>
      </>
    );
  }

  // Beat 5 (00:13.42, 3.68s): Thumb reaches; reflected second face turns away inside glass; yesterday's sentence unravels
  if (beatId === 5) {
    const thumbReach = ramp(localFrame, 0, 32, 0, 1, Easing.out(Easing.cubic));
    const faceTurn = ramp(localFrame, 38, 66, 0, 1, Easing.inOut(Easing.cubic));
    const unravel = ramp(localFrame, 64, durFrames - 6, 1, 0, Easing.inOut(Easing.cubic));

    return (
      <>
        <PaperStage indigoWash={0.18} morningGlow={0.48} idPrefix="act1-b5" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Editorial saffron-vermilion wash sweeping outward behind memory */}
          <path
            d="M 800 540 C 1100 380, 1460 400, 1880 340 L 1880 540 C 1480 580, 1120 560, 800 580 Z"
            fill={GUNAS_PALETTE.saffron}
            opacity={0.18}
          />

          <PhoneGlass x={680} y={560} width={310} height={560} screenGlow={0.68}>
            <g transform="scale(0.66) translate(-960, -560)" opacity={ramp(localFrame, 26, 44)}>
              <ConversingPortraitsSVG x={960} y={540} scale={1.15} turnAway={faceTurn} />
            </g>
          </PhoneGlass>

          {/* Articulated protagonist hand & khadi sleeve reaching */}
          <JointedHand
            x={1080 - thumbReach * 165}
            y={710 - thumbReach * 65}
            rotation={-28}
            scale={1.45}
            curl={0.38}
            indexExtend={0.85}
          />

          {/* Yesterday's argument jagged vermilion brushstroke unravelling in reverse */}
          <g transform="translate(1060, 420)">
            <path
              d="M 0 0 Q 32 -42 68 -36 T 132 32 T 204 -46 T 274 34 T 350 -28 T 430 18 L 520 0"
              fill="none"
              stroke={GUNAS_PALETTE.vermilion}
              strokeWidth={5.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={760}
              strokeDashoffset={760 * (1 - unravel)}
              opacity={0.88}
            />
          </g>
        </svg>
      </>
    );
  }

  // Beat 6 (00:17.10, 2.28s): Tomorrow's calendar squares multiply over soft morning cotton bedding folds
  if (beatId === 6) {
    const count = Math.floor(ramp(localFrame, 0, durFrames - 10, 1, 16, Easing.out(Easing.cubic)));
    const cells = Array.from({ length: 15 }, (_, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const jitterX = (seeded(i * 3 + 1) - 0.5) * 14;
      const jitterY = (seeded(i * 3 + 2) - 0.5) * 12;
      const rot = (seeded(i * 3 + 3) - 0.5) * 4.5;
      return {
        x: 350 + col * 270 + jitterX,
        y: 235 + row * 212 + jitterY,
        rot,
        visible: i < count,
      };
    });

    return (
      <>
        <PaperStage indigoWash={0.12} morningGlow={0.4} idPrefix="act1-b6" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Organic morning cotton sheet folds */}
          <path
            d="M 0 380 Q 640 330 1280 390 T 1920 360"
            fill="none"
            stroke={GUNAS_PALETTE.paperLine}
            strokeWidth={4.5}
            opacity={0.65}
          />
          <path
            d="M 0 710 Q 720 760 1440 695 T 1920 730"
            fill="none"
            stroke={GUNAS_PALETTE.paperLine}
            strokeWidth={4.5}
            opacity={0.65}
          />

          {cells.map(
            (c, idx) =>
              c.visible && (
                <g key={idx} transform={`translate(${c.x}, ${c.y}) rotate(${c.rot})`}>
                  <rect
                    x={0}
                    y={0}
                    width={210}
                    height={165}
                    rx={6}
                    fill={GUNAS_PALETTE.paperLight}
                    stroke={GUNAS_PALETTE.ink}
                    strokeWidth={2.2}
                    strokeOpacity={0.72}
                  />
                  <rect x={0} y={0} width={210} height={36} rx={4} fill={GUNAS_PALETTE.vermilion} opacity={0.86} />
                  <line x1={26} y1={74} x2={160} y2={74} stroke={GUNAS_PALETTE.paperShadow} strokeWidth={3} />
                  <line x1={26} y1={108} x2={132} y2={108} stroke={GUNAS_PALETTE.paperShadow} strokeWidth={3} />
                  {idx % 3 === 1 && (
                    <circle cx={158} cy={120} r={16} fill="none" stroke={GUNAS_PALETTE.vermilion} strokeWidth={2.5} />
                  )}
                </g>
              ),
          )}
        </svg>
      </>
    );
  }

  // Beat 7 (00:19.38, 2.58s, "just sit there and be"): Hand pauses a finger-width from glass; noise dims around steady breath
  const breath = Math.sin(p * Math.PI * 1.4) * 5;
  const recede = ramp(localFrame, 0, 30, 0.38, 0.04);

  return (
    <>
      <PaperStage indigoWash={0.14} morningGlow={0.34} idPrefix="act1-b7" />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <g opacity={recede}>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={220 + i * 210}
              y={320}
              width={160}
              height={120}
              rx={6}
              fill="none"
              stroke={GUNAS_PALETTE.paperLine}
              strokeWidth={2}
            />
          ))}
        </g>

        <PhoneGlass x={960} y={540} width={340} height={600} screenGlow={0.24} />

        <JointedHand x={1394 + breath} y={650} rotation={-54} scale={1.55} curl={0.32} indexExtend={1} />
      </svg>
    </>
  );
};

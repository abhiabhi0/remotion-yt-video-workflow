import React from 'react';
import { Easing } from 'remotion';
import { JointedHand, PhoneGlass, RajasStroke, SattvaCircle, TamasStamp } from '../ApartmentProps';
import { NeoVedantaDefs } from '../NeoVedantaDefs';
import { IndianGrilleWindowSVG, RiverDawnHorizonSVG } from '../NeoVedantaScenesSVG';
import { PaperStage } from '../PaperStage';
import { ProtagonistBackStanding } from '../ProtagonistSVG';
import { GUNAS_FONTS, GUNAS_PALETTE, ramp } from '../theme';

export const Act7Detachment: React.FC<{
  beatId: number;
  localFrame: number;
  durFrames: number;
}> = ({ beatId, localFrame, durFrames }) => {
  // Beat 67 (04:43.56, 3.96s): Match back to phone glass; reflections drift softly while glass remains completely still
  if (beatId === 67) {
    const drift = ramp(localFrame, 0, durFrames, -120, 140, Easing.linear);
    return (
      <>
        <PaperStage indigoWash={0.18} morningGlow={0.44} idPrefix="act7-b67" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <PhoneGlass x={960} y={550} width={310} height={560} screenGlow={0.28}>
            <rect
              x={-110}
              y={-80 + drift * 0.6}
              width={220}
              height={54}
              rx={10}
              fill={GUNAS_PALETTE.paperLight}
              opacity={0.18}
            />
            <circle cx={drift * 0.4} cy={60} r={46} fill={GUNAS_PALETTE.turmericSoft} opacity={0.18} />
          </PhoneGlass>
        </svg>
      </>
    );
  }

  // Beat 68 (04:47.52, 1.94s): Articulated finger begins scroll; desire shimmer bands reflect on phone glass
  if (beatId === 68) {
    const scroll = ramp(localFrame, 0, durFrames, 0, 1, Easing.out(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.16} morningGlow={0.42} idPrefix="act7-b68" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <PhoneGlass x={960} y={550} width={310} height={560} screenGlow={0.44}>
            <rect
              x={-90}
              y={-120 - scroll * 90}
              width={180}
              height={64}
              rx={12}
              fill={GUNAS_PALETTE.turmeric}
              opacity={0.45}
            />
            <rect
              x={-90}
              y={-20 - scroll * 90}
              width={180}
              height={64}
              rx={12}
              fill={GUNAS_PALETTE.vermilion}
              opacity={0.55}
            />
            <rect
              x={-90}
              y={80 - scroll * 90}
              width={180}
              height={64}
              rx={12}
              fill={GUNAS_PALETTE.tealSoft}
              opacity={0.42}
            />
          </PhoneGlass>
          <JointedHand x={1150} y={710 - scroll * 75} rotation={-32} scale={1.3} curl={0.38} indexExtend={0.8} />
        </svg>
      </>
    );
  }

  // Beat 69 (04:49.46, 6.58s, "more"): Sweet, social reaction, brass key, and practice tally morphing into social count
  if (beatId === 69) {
    const idx = localFrame < 43 ? 0 : localFrame < 81 ? 1 : localFrame < 128 ? 2 : 3;
    const morph = idx === 3 ? ramp(localFrame, 128, 165, 0, 1, Easing.out(Easing.cubic)) : 0;

    return (
      <>
        <PaperStage indigoWash={0.16} morningGlow={0.44} idPrefix="act7-b69" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <PhoneGlass x={960} y={560} width={330} height={580} screenGlow={0.58}>
            {idx === 0 && (
              <g>
                {/* Festive golden besan/boondi laddu */}
                <circle cx={0} cy={-25} r={62} fill={GUNAS_PALETTE.saffron} />
                <circle cx={-16} cy={-42} r={18} fill={GUNAS_PALETTE.turmericSoft} opacity={0.65} />
                <circle cx={14} cy={-16} r={9} fill={GUNAS_PALETTE.turmeric} />
                <text
                  x={0}
                  y={96}
                  textAnchor="middle"
                  fill={GUNAS_PALETTE.paperLight}
                  fontFamily={GUNAS_FONTS.sans}
                  fontSize={21}
                  letterSpacing={2.5}
                >
                  PLEASURE
                </text>
              </g>
            )}
            {idx === 1 && (
              <g>
                <rect x={-105} y={-68} width={210} height={92} rx={22} fill={GUNAS_PALETTE.vermilion} />
                <circle cx={-54} cy={-22} r={18} fill={GUNAS_PALETTE.paperLight} />
                <text
                  x={24}
                  y={-12}
                  textAnchor="middle"
                  fill={GUNAS_PALETTE.paperLight}
                  fontFamily={GUNAS_FONTS.sans}
                  fontSize={32}
                  fontWeight={600}
                >
                  +108
                </text>
                <text
                  x={0}
                  y={96}
                  textAnchor="middle"
                  fill={GUNAS_PALETTE.paperLight}
                  fontFamily={GUNAS_FONTS.sans}
                  fontSize={21}
                  letterSpacing={2.5}
                >
                  VALIDATION
                </text>
              </g>
            )}
            {idx === 2 && (
              <g>
                <circle cx={-48} cy={-22} r={34} fill="none" stroke={GUNAS_PALETTE.turmeric} strokeWidth={12} />
                <line
                  x1={-14}
                  y1={-22}
                  x2={84}
                  y2={-22}
                  stroke={GUNAS_PALETTE.turmeric}
                  strokeWidth={12}
                  strokeLinecap="round"
                />
                <line x1={48} y1={-22} x2={48} y2={8} stroke={GUNAS_PALETTE.turmeric} strokeWidth={10} />
                <line x1={76} y1={-22} x2={76} y2={14} stroke={GUNAS_PALETTE.turmeric} strokeWidth={10} />
                <text
                  x={0}
                  y={96}
                  textAnchor="middle"
                  fill={GUNAS_PALETTE.paperLight}
                  fontFamily={GUNAS_FONTS.sans}
                  fontSize={21}
                  letterSpacing={2.5}
                >
                  SECURITY
                </text>
              </g>
            )}
            {idx === 3 && (
              <g>
                <rect
                  x={-105}
                  y={-68}
                  width={210}
                  height={92}
                  rx={22 * morph + 6 * (1 - morph)}
                  fill={GUNAS_PALETTE.vermilion}
                  fillOpacity={0.35 + morph * 0.65}
                  stroke={GUNAS_PALETTE.turmeric}
                  strokeWidth={3 * (1 - morph)}
                />
                <circle cx={-54} cy={-22} r={18} fill={GUNAS_PALETTE.paperLight} opacity={morph} />
                <text
                  x={24}
                  y={-12}
                  textAnchor="middle"
                  fill={GUNAS_PALETTE.paperLight}
                  fontFamily={GUNAS_FONTS.sans}
                  fontSize={32}
                  fontWeight={600}
                >
                  +108
                </text>
                <text
                  x={0}
                  y={96}
                  textAnchor="middle"
                  fill={GUNAS_PALETTE.paperLight}
                  fontFamily={GUNAS_FONTS.sans}
                  fontSize={19}
                  letterSpacing={1.8}
                >
                  SPIRITUAL PROGRESS
                </text>
              </g>
            )}
          </PhoneGlass>
        </svg>
      </>
    );
  }

  // Beat 70 (04:56.04, 6.02s): Pull back revealing all four cravings inside the same 3-guna mechanism
  if (beatId === 70) {
    const pull = ramp(localFrame, 0, durFrames - 2, 1.15, 0.89, Easing.out(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.03} morningGlow={0.34} idPrefix="act7-b70" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g transform={`translate(960, 540) scale(${pull}) translate(-960, -540)`}>
            <rect
              x={260}
              y={240}
              width={1400}
              height={600}
              rx={16}
              fill={GUNAS_PALETTE.paperLight}
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={3}
            />
            <SattvaCircle cx={440} cy={540} r={80} rimColor={GUNAS_PALETTE.indigo} />
            <RajasStroke d="M 520 540 Q 860 390 1200 540" length={760} progress={1} strokeWidth={8} />
            {[
              { x: 640, c: GUNAS_PALETTE.saffron, lbl: 'PLEASURE' },
              { x: 820, c: GUNAS_PALETTE.vermilion, lbl: 'VALIDATION' },
              { x: 1000, c: GUNAS_PALETTE.turmeric, lbl: 'SECURITY' },
              { x: 1180, c: GUNAS_PALETTE.vermilion, lbl: 'PROGRESS' },
            ].map((it) => (
              <g key={it.lbl}>
                <circle cx={it.x} cy={540} r={34} fill={it.c} />
                <text
                  x={it.x}
                  y={625}
                  textAnchor="middle"
                  fill={GUNAS_PALETTE.earth}
                  fontFamily={GUNAS_FONTS.sans}
                  fontSize={25}
                  fontWeight={600}
                >
                  {it.lbl}
                </text>
              </g>
            ))}
            <TamasStamp x={1420} y={540} size={130} press={1} />
          </g>
        </svg>
      </>
    );
  }

  // Beat 71 (05:02.06, 2.82s, "these three qualities"): Layer recedes smaller while morning room stays luminous and steady
  if (beatId === 71) {
    const shrink = ramp(localFrame, 0, durFrames - 8, 0.89, 0.32, Easing.out(Easing.cubic));
    const tx = ramp(localFrame, 0, durFrames - 8, 960, 1460, Easing.out(Easing.cubic));
    const ty = ramp(localFrame, 0, durFrames - 8, 540, 690, Easing.out(Easing.cubic));

    return (
      <>
        <PaperStage indigoWash={0.03} morningGlow={0.64} glowX={760} glowY={340} idPrefix="act7-b71" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <IndianGrilleWindowSVG x={220} y={262} w={740} h={540} sunOpacity={0.34} />

          <g transform={`translate(${tx}, ${ty}) scale(${shrink}) translate(-960, -540)`}>
            <rect
              x={260}
              y={240}
              width={1400}
              height={600}
              rx={16}
              fill={GUNAS_PALETTE.paperLight}
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={3}
            />
            <SattvaCircle cx={440} cy={540} r={80} rimColor={GUNAS_PALETTE.indigo} />
            <RajasStroke d="M 520 540 Q 860 390 1200 540" length={760} progress={1} strokeWidth={8} />
            <TamasStamp x={1420} y={540} size={130} press={1} />
          </g>
        </svg>
      </>
    );
  }

  // Beat 72 (05:04.88, 2.58s): Warm sunlight & window reflection passes effortlessly across relaxed open palm
  if (beatId === 72) {
    const sweep = ramp(localFrame, 0, durFrames, -260, 260, Easing.linear);
    return (
      <>
        <PaperStage indigoWash={0.02} morningGlow={0.5} idPrefix="act7-b72" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <JointedHand x={960} y={590} rotation={8} scale={1.6} curl={0.08} />
          <ellipse cx={960 + sweep} cy={540} rx={110} ry={54} fill="#FAF2DE" opacity={0.36} />
        </svg>
      </>
    );
  }

  // Beat 73 (05:07.46, 2.86s, "detachment"): Grip opens gently on its own; red stroke falls slack
  if (beatId === 73) {
    const open = ramp(localFrame, 8, 52, 0.72, 0.08, Easing.out(Easing.cubic));
    const sag = ramp(localFrame, 12, durFrames - 8, 0, 145, Easing.out(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.02} morningGlow={0.46} idPrefix="act7-b73" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <JointedHand x={560} y={580} rotation={24} scale={1.35} curl={open} />
          <path
            d={`M ${602 + sag * 0.8} ${506 + sag * 1.4} Q 1120 ${540 + sag * 2.3} 1540 520`}
            fill="none"
            stroke={GUNAS_PALETTE.vermilion}
            strokeWidth={8}
            strokeLinecap="round"
            opacity={0.78}
          />
        </svg>
      </>
    );
  }

  // Beat 74 (05:10.32, 2.86s): Gunas diagram floats harmlessly out through the Indian apartment window light
  if (beatId === 74) {
    const float = ramp(localFrame, 0, durFrames - 6, 0, 1, Easing.inOut(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.03} morningGlow={0.64} glowX={1160} glowY={360} idPrefix="act7-b74" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <IndianGrilleWindowSVG x={380} y={140} w={1160} h={600} sunOpacity={0.32} />

          <g
            transform={`translate(${960 + float * 240}, ${540 - float * 340}) scale(${0.45 - float * 0.2})`}
            opacity={1 - float}
          >
            <SattvaCircle cx={-160} cy={0} r={68} rimColor={GUNAS_PALETTE.indigo} />
            <RajasStroke d="M -80 0 Q 20 -65 110 0" length={260} progress={1} strokeWidth={8} />
            <TamasStamp x={210} y={0} size={96} press={1} />
          </g>
        </svg>
      </>
    );
  }

  // Beat 75 (05:13.18, 3.16s, "not the gunas"): Repeat opening approach to bedside phone — screen lights, hand stays peaceful
  if (beatId === 75) {
    const glow = ramp(localFrame, 10, 56, 0.18, 0.78, Easing.out(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.08} morningGlow={0.5} glowX={1380} glowY={320} idPrefix="act7-b75" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <PhoneGlass x={1180} y={560} width={290} height={520} screenGlow={glow} />
          <JointedHand x={1510} y={705} rotation={-18} scale={1.45} curl={0.14} indexExtend={0.2} />
        </svg>
      </>
    );
  }

  // Beat 76 (05:16.34, 2.50s, "the restless search ends"): Reflections settle; same peaceful framing held steady
  if (beatId === 76) {
    const settle = ramp(localFrame, 0, durFrames - 12, 1, 0, Easing.out(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.06} morningGlow={0.52} glowX={1380} glowY={320} idPrefix="act7-b76" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <PhoneGlass x={1180} y={560} width={290} height={520} screenGlow={0.19 + 0.59 * settle}>
            <rect
              x={-90}
              y={-60 + settle * 80}
              width={180}
              height={46}
              rx={8}
              fill={GUNAS_PALETTE.paperLight}
              opacity={0.18 * settle}
            />
          </PhoneGlass>
          <JointedHand
            x={1510 + 42 * (1 - settle)}
            y={705 + 26 * (1 - settle)}
            rotation={-9 - 9 * settle}
            scale={1.45}
            curl={0.04 + 0.1 * settle}
            indexExtend={0.2}
          />
        </svg>
      </>
    );
  }

  // 77–79 share the same 144-frame take. Keep the bank still while
  // the water and the flock continue past each spoken line.
  const t = localFrame + (beatId - 77) * 46;
  const dawn = ramp(t, 0, 143, 0, 1, Easing.inOut(Easing.sin));
  const idPrefix = 'morning-river';
  return (
    <>
      <PaperStage morningGlow={0.36 + 0.36 * dawn} tealWash={0.24} glowX={1180} glowY={380} idPrefix={idPrefix} />
      <svg
        width="1920"
        height="1080"
        style={{
          position: 'absolute',
          inset: 0,
          transformOrigin: '1280px 620px',
          transform: `scale(${1 + (0.16 * (143 - t)) / 143})`,
        }}
      >
        <NeoVedantaDefs idPrefix={idPrefix} />
        <circle cx={1140} cy={410 - 54 * dawn} r={98} fill="#F1AC5C" />
        <RiverDawnHorizonSVG mistOpacity={0.58} time={t} />
        {/* Far ghats, broken light on the river and a solitary skiff. */}
        <g fill="#345451" opacity={0.7}>
          <path d="M0 502 H75 V475 H104 V449 H171 V474 H204 V424 H227 Q260 368 293 424 H316 V466 H382 V482 H421 V501 H470 V520 H530 V538 H0Z" />
          <path d="M257 410 V363 H263 V410 M263 365 L306 373 L263 381" />
        </g>
        {Array.from({ length: 26 }, (_, i) => {
          const y = 550 + i * 7.8;
          const x = 1140 - 1.05 * i * i * 0.42 + Math.sin(i * 71 + t * 0.04) * (15 + i * 2);
          return (
            <path
              key={i}
              d={`M${x} ${y} h${18 + ((i * 23) % 140)}`}
              stroke="#FFDEA4"
              strokeLinecap="round"
              strokeWidth={2 + (i % 4)}
              opacity={0.47 + 0.24 * Math.sin(t * 0.09 + i)}
            />
          );
        })}
        <g transform={`translate(${580 + t * 0.65} ${665 + 3 * Math.sin(t * 0.07)}) rotate(${Math.sin(t * 0.05)})`}>
          <path d="M-119 -22 Q-34 7 94 -14 L61 10 H-79Z" fill="#243C3B" />
          <path d="M-53 -5 Q-49 -68 39 -34 L50 -4Z" fill="#A86038" stroke="#48372A" strokeWidth={4} />
          <path d="M-120 21 H76 M-82 32 H39" stroke="#EFE0BA" strokeWidth={3} opacity=".66" />
        </g>
        {[0, 1, 2].map((i) => {
          const wing = 12 * Math.sin(i + t * 0.14);
          return (
            <path
              key={i}
              transform={`translate(${1440 + i * 72 - t * 1.9} ${165 + i * 33 - t * 0.29})`}
              d={`M-24 ${wing} Q-12 -7 0 2 Q12 -7 24 ${wing}`}
              stroke="#433626"
              strokeWidth={3.4}
              fill="none"
            />
          );
        })}
        <path d="M1390 861 L1805 972 Q1710 997 1350 861" fill="#74533D" opacity={0.26} />
        <ProtagonistBackStanding idPrefix={idPrefix} x={1360} y={620} scale={1.16} />
        {/* Let the shoreline dissolve into paper underneath the final words. */}
        <rect
          width={1920}
          height={1080}
          fill={GUNAS_PALETTE.paper}
          opacity={ramp(t, 129, 143, 0, 0.93, Easing.inOut(Easing.sin))}
        />
      </svg>
    </>
  );
};

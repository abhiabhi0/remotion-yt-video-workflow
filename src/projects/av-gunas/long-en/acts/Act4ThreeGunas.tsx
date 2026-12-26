import React from 'react';
import { Easing } from 'remotion';
import { EditorialEye, JointedHand, PhoneGlass, RajasStroke, SattvaCircle, TamasStamp } from '../ApartmentProps';
import { NeoVedantaDefs } from '../NeoVedantaDefs';
import {
  ChiaroscuroDeskSVG,
  ConversingPortraitsSVG,
  IndianGrilleWindowSVG,
  JharokhaArchSVG,
  SuburbanTrainSVG,
} from '../NeoVedantaScenesSVG';
import { PaperStage } from '../PaperStage';
import { ProtagonistPortrait, ProtagonistSeatedMat, ProtagonistWalkingStairs, TamasShadowFigure } from '../ProtagonistSVG';
import { GUNAS_FONTS, GUNAS_PALETTE, ramp } from '../theme';

export const Act4ThreeGunas: React.FC<{
  beatId: number;
  localFrame: number;
  durFrames: number;
}> = ({ beatId, localFrame, durFrames }) => {
  // Beat 25 (01:43.56, 6.28s, "three gunas"): Separate sheet into three Antique-Gold miniature panels (Sattva, Rajas, Tamas)
  if (beatId === 25) {
    const p1 = ramp(localFrame, 16, 48, 0, 1);
    const p2 = ramp(localFrame, 60, 108, 0, 1, Easing.out(Easing.cubic));
    const p3 = ramp(localFrame, 118, 168, 0, 1, Easing.out(Easing.cubic));
    const idPrefix = 'act4-b25';

    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.34} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />

          {/* Panel 1 — Sattva miniature */}
          <g opacity={p1}>
            <rect
              x={140}
              y={240}
              width={500}
              height={680}
              rx={6}
              fill="#EFE4CE"
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={2.8}
            />
            <JharokhaArchSVG x={390} y={480} scale={0.58} sunOpacity={0.3} />
            <ProtagonistSeatedMat idPrefix={idPrefix} x={390} y={710} scale={0.78} showTumbler />
            <SattvaCircle cx={390} cy={355} r={54} rimColor={GUNAS_PALETTE.turmeric} glow={0.38} />
          </g>

          {/* Panel 2 — Rajas miniature */}
          <g opacity={p2}>
            <rect
              x={710}
              y={240}
              width={500}
              height={680}
              rx={6}
              fill="#EAD4B2"
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={2.8}
            />
            <RajasStroke
              d="M 760 440 C 880 310, 1020 380, 1160 295"
              length={600}
              progress={p2}
              strokeWidth={10}
              opacity={0.72}
            />
            <ProtagonistWalkingStairs idPrefix={idPrefix} x={960} y={670} scale={1.08} stridePhase={p2 * 0.45} />
          </g>

          {/* Panel 3 — Tamas miniature */}
          <g opacity={p3}>
            <rect
              x={1280}
              y={240}
              width={500}
              height={680}
              rx={6}
              fill="#63504B"
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={2.8}
            />
            <polygon
              points="1280,715 1780,665 1780,920 1280,920"
              fill="#724A37"
              stroke={GUNAS_PALETTE.ink}
              strokeWidth={1.8}
            />
            <TamasShadowFigure idPrefix={idPrefix} x={1565} y={565} scale={1.12} lean={p3 * 0.55} />
            <TamasStamp x={1445} y={770} size={108} press={ramp(localFrame, 134, 168)} />
          </g>
        </svg>
      </>
    );
  }

  // Beat 26 (01:49.84, 3.24s, "sattva, rajas, and tamas"): Full-height Triptych naming each quality cleanly in serif + Devanagari
  if (beatId === 26) {
    const l1 = ramp(localFrame, 0, 7, 0, 1);
    const l2 = ramp(localFrame, 18, 26, 0, 1);
    const l3 = ramp(localFrame, 57, 65, 0, 1);
    const idPrefix = 'act4-b26';

    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.34} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />

          {/* Left: Sattva */}
          <rect
            x={140}
            y={220}
            width={500}
            height={740}
            rx={6}
            fill="#EFE4CE"
            stroke={GUNAS_PALETTE.turmeric}
            strokeWidth={2.8}
          />
          <JharokhaArchSVG x={390} y={485} scale={0.56} sunOpacity={0.32} />
          <ProtagonistSeatedMat idPrefix={idPrefix} x={390} y={735} scale={0.78} showTumbler />
          <SattvaCircle cx={390} cy={355} r={48} rimColor={GUNAS_PALETTE.turmeric} glow={l1 * 0.55} />
          <text
            x={390}
            y={167}
            textAnchor="middle"
            opacity={l1}
            fill={GUNAS_PALETTE.indigo}
            fontFamily={GUNAS_FONTS.serifItalic}
            fontSize={52}
            fontWeight={600}
          >
            sattva ·{' '}
            <tspan fontFamily={GUNAS_FONTS.devanagari} fontStyle="normal">
              सत्त्व
            </tspan>
          </text>

          {/* Center: Rajas */}
          <rect
            x={710}
            y={220}
            width={500}
            height={740}
            rx={6}
            fill="#EAD4B2"
            stroke={GUNAS_PALETTE.turmeric}
            strokeWidth={2.8}
          />
          <RajasStroke
            d="M 760 440 C 880 310, 1020 380, 1160 295"
            length={600}
            progress={1}
            strokeWidth={11}
            opacity={0.78}
          />
          <ProtagonistWalkingStairs idPrefix={idPrefix} x={960} y={695} scale={1.08} stridePhase={0.45 + localFrame / 95} />
          <text
            x={960}
            y={167}
            textAnchor="middle"
            opacity={l2}
            fill={GUNAS_PALETTE.vermilion}
            fontFamily={GUNAS_FONTS.serifItalic}
            fontSize={52}
            fontWeight={600}
          >
            rajas ·{' '}
            <tspan fontFamily={GUNAS_FONTS.devanagari} fontStyle="normal">
              रजस्
            </tspan>
          </text>

          {/* Right: Tamas */}
          <rect
            x={1280}
            y={220}
            width={500}
            height={740}
            rx={6}
            fill="#63504B"
            stroke={GUNAS_PALETTE.turmeric}
            strokeWidth={2.8}
          />
          <polygon
            points="1280,715 1780,665 1780,960 1280,960"
            fill="#724A37"
            stroke={GUNAS_PALETTE.ink}
            strokeWidth={1.8}
          />
          <TamasShadowFigure idPrefix={idPrefix} x={1565} y={585} scale={1.1} lean={0.55 + 0.25 * l3} />
          <TamasStamp x={1445} y={785} size={104} press={1} inkSpread={0.45} />
          <text
            x={1530}
            y={167}
            textAnchor="middle"
            opacity={l3}
            fill={GUNAS_PALETTE.charcoal}
            fontFamily={GUNAS_FONTS.serifItalic}
            fontSize={52}
            fontWeight={600}
          >
            tamas ·{' '}
            <tspan fontFamily={GUNAS_FONTS.devanagari} fontStyle="normal">
              तमस्
            </tspan>
          </text>
        </svg>
      </>
    );
  }

  // Beat 27 (01:53.08, 2.58s, "sattvaguna"): Move close to Sattva jharokha & clear reflection aligning eye + circle
  if (beatId === 27) {
    const zoom = ramp(localFrame, 0, 38, 0.74, 1, Easing.out(Easing.cubic));
    const align = ramp(localFrame, 28, durFrames - 8, 0, 1);
    const idPrefix = 'act4-b27';

    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.44} glowX={960} glowY={480} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <g transform={`translate(960, 540) scale(${zoom}) translate(-960, -540)`}>
            <JharokhaArchSVG x={960} y={568} scale={1.02} birdShift={align * 0.35} sunOpacity={0.34} />
            <SattvaCircle cx={960} cy={540} r={195} rimColor={GUNAS_PALETTE.turmeric} strokeWidth={3.5} glow={align * 0.4} />
            <g opacity={0.83 * align}>
              <EditorialEye cx={960} cy={540} scale={1.08} openAmount={1} circleOverlay={align} />
            </g>
          </g>
        </svg>
      </>
    );
  }

  // Beat 28 (01:55.66, 4.90s, "I am"): Luminous Sattva stillness beside protagonist on dhurrie mat
  if (beatId === 28) {
    const bright = ramp(localFrame, 12, 62, 0, 1, Easing.inOut(Easing.sin));
    const steady = ramp(localFrame, 62, 110, 1, 0.58);
    const glow = Math.min(bright, steady);
    const idPrefix = 'act4-b28';

    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.42 + glow * 0.25} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <JharokhaArchSVG x={1340} y={475} scale={1.22} sunOpacity={0.28} />
          <g opacity={1}>
            <ProtagonistSeatedMat idPrefix={idPrefix} x={1340} y={740} scale={1.2} breath={glow * 0.35} />
          </g>
          <SattvaCircle
            cx={580}
            cy={520}
            r={205}
            rimColor={GUNAS_PALETTE.turmeric}
            strokeWidth={4 + glow * 4.5}
            glow={0.4 + glow * 0.5}
          />
        </svg>
      </>
    );
  }

  // Beat 29 (02:00.56, 5.78s): Circle slips sideways; burnt-saffron & vermilion brush thread reveals the outward path
  if (beatId === 29) {
    const slipX = ramp(localFrame, 14, 90, 580, 440, Easing.inOut(Easing.cubic));
    const threadProg = ramp(localFrame, 70, durFrames - 6, 0, 1, Easing.out(Easing.cubic));

    return (
      <>
        <PaperStage indigoWash={0.03} morningGlow={0.34} idPrefix="act4-b29" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <SattvaCircle cx={slipX} cy={540} r={142} rimColor={GUNAS_PALETTE.indigo} strokeWidth={3.5} />
          <RajasStroke
            d={`M ${slipX + 142} 540 C 780 540, 880 370, 1120 430 S 1440 690, 1780 480`}
            length={1480}
            progress={threadProg}
            strokeWidth={9}
          />
        </svg>
      </>
    );
  }

  // Beat 30 (02:06.34, 4.92s, "rajoguna"): Vermilion impulse spins around & pulls consciousness off center
  if (beatId === 30) {
    const orbit = ramp(localFrame, 0, durFrames, 0, Math.PI * 2.5, Easing.in(Easing.cubic));
    const pullX = ramp(localFrame, 28, durFrames - 8, 960, 1490, Easing.in(Easing.cubic));
    const pullY = ramp(localFrame, 28, durFrames - 8, 540, 420, Easing.inOut(Easing.sin));

    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.34} idPrefix="act4-b30" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <RajasStroke d={`M 260 640 Q 720 460 ${pullX} ${pullY}`} length={1400} progress={1} strokeWidth={8} />
          <SattvaCircle cx={pullX} cy={pullY} r={108} rimColor={GUNAS_PALETTE.indigo} strokeWidth={3.5} />
          <circle
            cx={pullX + Math.cos(orbit) * 138}
            cy={pullY + Math.sin(orbit) * 138}
            r={15}
            fill={GUNAS_PALETTE.vermilion}
          />
          <circle
            cx={pullX}
            cy={pullY}
            r={138}
            fill="none"
            stroke={GUNAS_PALETTE.vermilion}
            strokeWidth={5}
            strokeDasharray="240 640"
            transform={`rotate(${(orbit * 180) / Math.PI}, ${pullX}, ${pullY})`}
          />
        </svg>
      </>
    );
  }

  // Beat 31 (02:11.26, 2.86s): Match curved thread to Indian suburban commuter train & rail track
  if (beatId === 31) {
    const ride = ramp(localFrame, 0, durFrames - 6, 0, 1, Easing.inOut(Easing.cubic));
    const bx = 260 + ride * 1400;
    const by = 640 - Math.sin(ride * Math.PI) * 170;

    return (
      <>
        <PaperStage indigoWash={0.06} morningGlow={0.32} idPrefix="act4-b31" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g opacity={0.82}>
            <SuburbanTrainSVG x={1480 - ride * 780} y={390} scale={0.95} tiltDeg={-3} length={920} />
          </g>
          {[320, 540, 760].map((gy) => (
            <line key={gy} x1={160} y1={gy} x2={1760} y2={gy} stroke={GUNAS_PALETTE.paperLine} strokeWidth={1.5} />
          ))}
          <RajasStroke d="M 260 640 Q 960 300 1660 640" length={1600} progress={1} strokeWidth={10} />
          {[0.15, 0.38, 0.62, 0.85].map((t, i) => {
            const sx = 260 + t * 1400;
            const sy = 640 - Math.sin(t * Math.PI) * 170;
            return (
              <circle
                key={i}
                cx={sx}
                cy={sy}
                r={9}
                fill={GUNAS_PALETTE.paperLight}
                stroke={GUNAS_PALETTE.indigo}
                strokeWidth={2.5}
              />
            );
          })}
          <SattvaCircle cx={bx} cy={by} r={34} rimColor={GUNAS_PALETTE.vermilion} strokeWidth={4.5} />
        </svg>
      </>
    );
  }

  // Beat 32 (02:14.12, 5.96s): Four connected human actions woven onto one continuous vermilion stroke
  if (beatId === 32) {
    const strokeProg = ramp(localFrame, 0, durFrames - 8, 0, 1, Easing.linear);
    const phase = localFrame < 65 ? 0 : localFrame < 98 ? 1 : localFrame < 140 ? 2 : 3;
    const idPrefix = 'act4-b32';

    return (
      <>
        <PaperStage indigoWash={0.03} morningGlow={0.28} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <RajasStroke
            d="M 160 720 L 340 720 L 340 600 L 520 600 L 520 480 L 720 480 C 820 340, 920 660, 1020 480 L 1280 480 Q 1380 420 1480 540 L 1740 540"
            length={2200}
            progress={strokeProg}
            strokeWidth={9}
          />
          {phase === 0 && (
            <g transform="translate(460, 560)">
              <text
                x={0}
                y={-360}
                opacity={ramp(localFrame, 30, 37)}
                textAnchor="middle"
                fill={GUNAS_PALETTE.indigo}
                fontFamily={GUNAS_FONTS.sans}
                fontSize={36}
                letterSpacing={1.6}
              >
                AMBITIONS
              </text>
              <ProtagonistWalkingStairs
                idPrefix={idPrefix}
                x={0}
                y={-40}
                scale={1.12}
                stridePhase={(localFrame % 24) / 24}
              />
            </g>
          )}
          {phase === 1 && (
            <g transform="translate(920, 480)">
              <text
                x={0}
                y={-210}
                textAnchor="middle"
                fill={GUNAS_PALETTE.indigo}
                fontFamily={GUNAS_FONTS.sans}
                fontSize={36}
                letterSpacing={1.6}
              >
                CONVERSATIONS
              </text>
              <ConversingPortraitsSVG x={0} y={-20} scale={1.45} turnAway={ramp(localFrame, 65, 98, 0, 0.5)} />
            </g>
          )}
          {phase === 2 && (
            <g transform="translate(1240, 480)">
              <text
                x={0}
                y={-215}
                textAnchor="middle"
                fill={GUNAS_PALETTE.indigo}
                fontFamily={GUNAS_FONTS.sans}
                fontSize={36}
                letterSpacing={1.6}
              >
                PROJECTS
              </text>
              <rect
                x={-180}
                y={-130}
                width={ramp(localFrame, 98, 128, 90, 360)}
                height={220}
                rx={6}
                fill={GUNAS_PALETTE.paperLight}
                stroke={GUNAS_PALETTE.ink}
                strokeWidth={2.4}
              />
              <line x1={-150} y1={-50} x2={40} y2={-50} stroke={GUNAS_PALETTE.vermilion} strokeWidth={3} />
              <line x1={-150} y1={5} x2={15} y2={5} stroke={GUNAS_PALETTE.paperLine} strokeWidth={2.5} />
            </g>
          )}
          {phase === 3 && (
            <g transform="translate(1480, 540)">
              <text
                x={0}
                y={-260}
                textAnchor="middle"
                fill={GUNAS_PALETTE.indigo}
                fontFamily={GUNAS_FONTS.sans}
                fontSize={36}
                letterSpacing={1.6}
              >
                ENDLESS ACTIVITIES
              </text>
              <rect
                x={-160}
                y={-180}
                width={220}
                height={280}
                rx={6}
                fill={GUNAS_PALETTE.paperLight}
                stroke={GUNAS_PALETTE.ink}
                strokeWidth={2.4}
              />
              {[0, 1, 2].map((r) => (
                <path
                  key={r}
                  d={`M -125 ${-110 + r * 70} l 12 12 l 24 -24`}
                  fill="none"
                  stroke={GUNAS_PALETTE.vermilion}
                  strokeWidth={5}
                />
              ))}
              <JointedHand
                x={150}
                y={70 - (localFrame - 134) * 1.4}
                rotation={-38}
                scale={0.95}
                curl={0.4}
                indexExtend={0.9}
              />
            </g>
          )}
        </svg>
      </>
    );
  }

  // Beat 33 (02:20.08, 5.06s, "raw stillness"): Tiny calm seated protagonist holds silent center while red loops swirl outside
  if (beatId === 33) {
    const loopProg = ramp(localFrame, 0, durFrames, 0.25, 1);
    const idPrefix = 'act4-b33';
    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.3} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <circle
            cx={960}
            cy={560}
            r={148}
            fill={GUNAS_PALETTE.paperLight}
            stroke={GUNAS_PALETTE.turmeric}
            strokeWidth={2}
            strokeDasharray="6 6"
          />
          <RajasStroke
            d="M 240 760 C 180 220, 1680 180, 1680 560 C 1680 920, 340 940, 320 520 C 300 240, 1500 260, 1520 560 C 1540 810, 520 820, 500 540"
            length={4600}
            progress={loopProg}
            strokeWidth={10}
          />
          <ProtagonistSeatedMat idPrefix={idPrefix} x={960} y={556} scale={0.46} />
        </svg>
      </>
    );
  }

  // Beat 34 (02:25.14, 5.74s, "tamoguna"): Chiaroscuro teak desk + shadow-self hovering above completed work
  if (beatId === 34) {
    const hover = Math.sin(localFrame * 0.08) * 6;
    const idPrefix = 'act4-b34';
    return (
      <>
        <PaperStage charcoalWash={0.92} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <ChiaroscuroDeskSVG lampGlow={0.92} />
          <path
            d="M 590 770 Q 760 735 925 765"
            fill="none"
            stroke={GUNAS_PALETTE.vermilion}
            strokeWidth={5.5}
            opacity={0.82}
          />
          <TamasShadowFigure idPrefix={idPrefix} x={1235} y={515 + hover * 0.6} scale={1.45} lean={0.18} />
          <TamasStamp x={1020} y={620 + hover} size={175} press={0} />
        </svg>
      </>
    );
  }

  // Beat 35 (02:30.88, 2.56s): Action MUST complete BEFORE ownership appears
  if (beatId === 35) {
    const redDone = ramp(localFrame, 0, 44, 0, 1, Easing.out(Easing.cubic));
    const blockMove = ramp(localFrame, 46, durFrames - 2, 0, 0.55, Easing.in(Easing.cubic));
    const idPrefix = 'act4-b35';

    return (
      <>
        <PaperStage charcoalWash={0.9} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <ChiaroscuroDeskSVG lampGlow={0.9} />
          <RajasStroke d="M 480 610 C 640 480, 820 710, 1040 595" length={760} progress={redDone} strokeWidth={9} />
          {localFrame >= 44 && (
            <>
              <TamasShadowFigure
                idPrefix={idPrefix}
                x={1310}
                y={535}
                scale={1.4}
                lean={blockMove * 0.7}
                reachDrop={blockMove}
                opacity={ramp(localFrame, 44, 62)}
              />
              <TamasStamp x={1060} y={430 + blockMove * 180} size={165} press={blockMove * 0.45} />
            </>
          )}
        </svg>
      </>
    );
  }

  // Beat 36 (02:33.44, 4.52s, "claims ownership"): Shadow-self lands stamp onto completed work; ink spreads
  if (beatId === 36) {
    const land = ramp(localFrame, 0, 59, 0, 1, Easing.inOut(Easing.cubic));
    const bleed = ramp(localFrame, 59, durFrames - 10, 0, 1, Easing.out(Easing.cubic));
    const idPrefix = 'act4-b36';

    return (
      <>
        <PaperStage charcoalWash={0.92} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <ChiaroscuroDeskSVG lampGlow={0.86} />
          <RajasStroke d="M 480 610 C 640 480, 820 710, 1040 595" length={760} progress={1} strokeWidth={9} />
          <TamasShadowFigure
            idPrefix={idPrefix}
            x={1310}
            y={535}
            scale={1.42}
            lean={0.385 + land * 0.515}
            reachDrop={0.55 + 0.45 * land}
          />
          <TamasStamp x={1060} y={529 + 71 * land} size={165 + 10 * land} press={0.2475 + 0.7525 * land} inkSpread={bleed} />
        </svg>
      </>
    );
  }

  // Beat 37 (02:37.96, 2.38s, "I did this"): Claim lifts cleanly to reveal permanent stamp & shadow claim
  if (beatId === 37) {
    const lift = ramp(localFrame, 6, 42, 0, 1, Easing.out(Easing.cubic));
    const idPrefix = 'act4-b37';
    return (
      <>
        <PaperStage charcoalWash={0.92} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <ChiaroscuroDeskSVG lampGlow={0.86} />
          <RajasStroke d="M 480 610 C 640 480, 820 710, 1040 595" length={760} progress={1} strokeWidth={9} />
          <TamasShadowFigure idPrefix={idPrefix} x={1325} y={535} scale={1.4} lean={0.85} opacity={0.88} />
          <rect
            x={972}
            y={512}
            width={176}
            height={176}
            rx={4}
            fill={GUNAS_PALETTE.charcoal}
            stroke={GUNAS_PALETTE.turmeric}
            strokeWidth={1.6}
            opacity={0.94}
          />
          <g transform={`translate(1060, ${600 - lift * 240})`} opacity={1 - lift}>
            <rect
              x={-88}
              y={-88}
              width={176}
              height={176}
              rx={4}
              fill={GUNAS_PALETTE.charcoalInk}
              stroke={GUNAS_PALETTE.paperLight}
              strokeWidth={2}
            />
          </g>
          <text
            x={1060}
            y={635}
            fontSize={114}
            fontFamily={GUNAS_FONTS.serif}
            textAnchor="middle"
            fill="#F2E6CE"
            opacity={ramp(localFrame, 38, 45)}
          >
            I
          </text>
        </svg>
      </>
    );
  }

  // Beat 38 (02:40.34, 4.42s): Four quick human vignettes (thinking, working, succeeding, failing) claimed sequentially
  if (beatId === 38) {
    const q = localFrame < 45 ? 0 : localFrame < 71 ? 1 : localFrame < 108 ? 2 : 3;
    const subF = localFrame - [24, 45, 71, 108][q];
    const stampIn = ramp(subF, 10, 22, 0, 1, Easing.out(Easing.cubic));
    const labels = ['THINKING', 'WORKING', 'SUCCEEDING', 'FAILING'];

    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.28} idPrefix="act4-b38" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <text
            x={960}
            y={307}
            opacity={ramp(subF, -1, 5)}
            textAnchor="middle"
            fill={GUNAS_PALETTE.indigo}
            fontFamily={GUNAS_FONTS.serif}
            fontSize={60}
            letterSpacing={1}
            fontWeight={600}
          >
            {labels[q]}
          </text>
          {q === 0 && (
            <path d="M 460 560 Q 640 420 820 560 T 1140 520" fill="none" stroke={GUNAS_PALETTE.vermilion} strokeWidth={7} />
          )}
          {q === 1 && (
            <g stroke={GUNAS_PALETTE.vermilion} strokeWidth={6} fill="none">
              <rect x={540} y={425} width={350} height={225} rx={6} fill={GUNAS_PALETTE.paperLight} />
              <line x1={585} y1={495} x2={845} y2={495} />
              <line x1={585} y1={555} x2={815} y2={555} />
            </g>
          )}
          {q === 2 && (
            <path
              d="M 520 650 L 720 540 L 840 580 L 1060 390"
              fill="none"
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={10}
              strokeLinecap="round"
            />
          )}
          {q === 3 && (
            <g fill="none" stroke={GUNAS_PALETTE.vermilion} strokeWidth={6}>
              <rect x={540} y={550} width={90} height={90} transform="rotate(-18 585 595)" fill={GUNAS_PALETTE.paperLight} />
              <rect x={680} y={580} width={90} height={90} transform="rotate(24 725 625)" fill={GUNAS_PALETTE.paperLight} />
              <path d="M 520 455 L 820 635" strokeDasharray="10 10" />
            </g>
          )}
          <TamasStamp x={1210} y={550} size={170} opacity={ramp(subF, 4, 11)} press={stampIn} inkSpread={stampIn * 0.6} />
        </svg>
      </>
    );
  }

  // Beat 39 (02:44.76, 3.58s, "I am the doer"): Marks align cleanly into unified identity sentence
  if (beatId === 39) {
    const merge = ramp(localFrame, 22, 57);
    const items = ['THINKING', 'WORKING', 'SUCCEEDING', 'FAILING'];
    return (
      <>
        <PaperStage indigoWash={0.03} morningGlow={0.28} idPrefix="act4-b39" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix="identity" />
          <g opacity={merge}>
            <ProtagonistPortrait idPrefix="identity" x={960} y={544} scale={2.55} />
          </g>
          {items.map((label, i) => {
            const x = 960 + (i - 1.5) * 380 * (1 - merge);
            return (
              <g key={label} opacity={1 - merge}>
                <text
                  x={x}
                  y={405}
                  textAnchor="middle"
                  fill={GUNAS_PALETTE.earth}
                  fontFamily={GUNAS_FONTS.sans}
                  fontSize={34}
                >
                  {label}
                </text>
                <TamasStamp x={x} y={575} size={130} press={1} />
              </g>
            );
          })}
          <g opacity={merge}>
            <TamasStamp x={960} y={895} size={114} press={ramp(localFrame, 52, 66)} />
          </g>
        </svg>
      </>
    );
  }

  // Beat 40 (02:48.34, 2.41s): Stamped page corner curls gently, hinting it is only paper & ink
  if (beatId === 40) {
    const curl = ramp(localFrame, 12, durFrames - 4, 0, 1, Easing.out(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.02} morningGlow={0.32} idPrefix="act4-b40" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <path
            d={`M 260 190 L 1660 190 L 1660 ${890 - curl * 125} L ${1660 - curl * 145} 890 L 260 890 Z`}
            fill={GUNAS_PALETTE.paperLight}
            stroke={GUNAS_PALETTE.ink}
            strokeWidth={2.5}
          />
          <NeoVedantaDefs idPrefix="pause" />
          <ProtagonistPortrait idPrefix="pause" x={960} y={492} scale={1.58} />
          <TamasStamp x={960} y={706} size={74} press={1} opacity={1 - curl} />
          {curl > 0.02 && (
            <polygon
              points={`1660,${890 - curl * 125} ${1660 - curl * 145},890 ${1660 - curl * 120},${890 - curl * 105}`}
              fill={GUNAS_PALETTE.paperShadow}
              stroke={GUNAS_PALETTE.ink}
              strokeWidth={2}
            />
          )}
        </svg>
      </>
    );
  }

  // Beat 41 (02:50.75, 4.77s): Revisit opening eye opening — reveal Sattva awareness behind waking reflection
  if (beatId === 41) {
    const open = ramp(localFrame, 8, 52, 0, 1, Easing.out(Easing.cubic));
    const circle = ramp(localFrame, 48, 92, 0, 1, Easing.out(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.22} morningGlow={0.48} glowX={1440} glowY={300} idPrefix="act4-b41" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <EditorialEye
            cx={960}
            cy={520}
            scale={1.78}
            openAmount={open}
            reflectionOpacity={0.82}
            circleOverlay={circle}
            fullFrameSkin
          />
        </svg>
      </>
    );
  }

  // Beat 42 (02:55.52, 2.32s): Vermilion Rajas line traces articulated reach to phone in waking bedroom
  if (beatId === 42) {
    const reach = ramp(localFrame, 0, durFrames - 6, 0, 1, Easing.out(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.14} morningGlow={0.46} idPrefix="act4-b42" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <IndianGrilleWindowSVG x={1180} y={110} w={540} h={420} sunOpacity={0.24} />
          <PhoneGlass x={680} y={560} width={290} height={520} screenGlow={0.54} />
          <SattvaCircle cx={680} cy={430} r={46} rimColor={GUNAS_PALETTE.turmeric} strokeWidth={3} />
          <JointedHand
            x={1120 - reach * 170}
            y={660 - reach * 60}
            rotation={-30}
            scale={1.4}
            curl={0.35}
            indexExtend={0.9}
          />
          <RajasStroke d="M 1220 710 Q 1010 535 805 438" length={520} progress={reach} strokeWidth={9} />
        </svg>
      </>
    );
  }

  // Beat 43 (02:57.84, 2.32s): Tap finishes & Tamas shadow claim signs action — all three visible in the real morning room
  const stamp = ramp(localFrame, 19, 42, 0, 1, Easing.out(Easing.cubic));
  return (
    <>
      <PaperStage indigoWash={0.12} morningGlow={0.48} idPrefix="act4-b43" />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <IndianGrilleWindowSVG x={1180} y={110} w={540} h={420} sunOpacity={0.26} />
        <PhoneGlass x={680} y={560} width={290} height={520} screenGlow={0.78} />
        <SattvaCircle cx={680} cy={430} r={46} rimColor={GUNAS_PALETTE.turmeric} strokeWidth={3} />
        <JointedHand
          x={950 + stamp * 148}
          y={600 + stamp * 96}
          rotation={-30 + stamp * 10}
          scale={1.4}
          curl={0.35}
          indexExtend={0.9}
        />
        <RajasStroke d="M 1220 710 Q 1010 535 805 438" length={520} progress={1} strokeWidth={9} />
        <TamasStamp x={680} y={673} size={124} opacity={ramp(localFrame, 16, 25)} press={stamp} inkSpread={stamp * 0.5} />
      </svg>
    </>
  );
};

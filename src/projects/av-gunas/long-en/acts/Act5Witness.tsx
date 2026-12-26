import React from 'react';
import { Easing } from 'remotion';
import { RajasStroke, SattvaCircle, TamasStamp } from '../ApartmentProps';
import { NeoVedantaDefs } from '../NeoVedantaDefs';
import { RiverDawnHorizonSVG } from '../NeoVedantaScenesSVG';
import { PaperStage } from '../PaperStage';
import {
  ProtagonistBackStanding,
  ProtagonistReaching,
  ProtagonistSeatedCharpai,
  ProtagonistSleeping,
  ProtagonistWalkingStairs,
} from '../ProtagonistSVG';
import { GUNAS_FONTS, GUNAS_PALETTE, ramp } from '../theme';

export const Act5Witness: React.FC<{
  beatId: number;
  localFrame: number;
  durFrames: number;
}> = ({ beatId, localFrame, durFrames }) => {
  // Beat 44 (03:00.16, 5.48s, "automatic interplay"): Chain completes inside framed plate, then wide margin appears
  if (beatId === 44) {
    const cOp = ramp(localFrame, 0, 24);
    const rProg = ramp(localFrame, 32, 82, 0, 1, Easing.out(Easing.cubic));
    const tPress = ramp(localFrame, 84, 114, 0, 1, Easing.out(Easing.cubic));
    const zoomOut = ramp(localFrame, 118, durFrames - 6, 1, 0.72, Easing.inOut(Easing.cubic));

    return (
      <>
        <PaperStage indigoWash={0.01} morningGlow={0.28} idPrefix="act5-b44" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g transform={`translate(960, 540) scale(${zoomOut}) translate(-960, -540)`}>
            <rect
              x={280}
              y={240}
              width={1360}
              height={600}
              rx={8}
              fill={GUNAS_PALETTE.paperLight}
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={2.5}
            />
            <SattvaCircle cx={520} cy={540} r={92} opacity={cOp} rimColor={GUNAS_PALETTE.indigo} strokeWidth={3.5} />
            <RajasStroke d="M 612 540 C 760 400, 920 680, 1140 540" length={700} progress={rProg} strokeWidth={9} />
            {localFrame >= 82 && (
              <TamasStamp x={1260} y={540} size={145} press={tPress} inkSpread={ramp(localFrame, 110, 140)} />
            )}
          </g>
        </svg>
      </>
    );
  }

  // Beat 45 (03:05.64, 3.48s): Three neighboring gouache paper plates repeat the cycle without any outside hand
  if (beatId === 45) {
    const framesX = [440, 960, 1480];
    return (
      <>
        <PaperStage indigoWash={0.01} morningGlow={0.26} idPrefix="act5-b45" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {framesX.map((fx, i) => {
            const phase = localFrame - i * 20;
            const rProg = ramp(phase, 10, 48, 0, 1);
            const tOp = ramp(phase, 48, 62, 0, 1);
            return (
              <g key={fx} transform={`translate(${fx}, 540)`}>
                <rect
                  x={-210}
                  y={-230}
                  width={420}
                  height={460}
                  rx={8}
                  fill={GUNAS_PALETTE.paperLight}
                  stroke={GUNAS_PALETTE.turmeric}
                  strokeWidth={2.4}
                />
                <SattvaCircle cx={-105} cy={0} r={42} rimColor={GUNAS_PALETTE.indigo} strokeWidth={3} />
                <RajasStroke d="M -63 0 Q 10 -80 80 0" length={220} progress={rProg} strokeWidth={6} />
                {tOp > 0.01 && <TamasStamp x={115} y={0} size={68} press={tOp} opacity={tOp} />}
              </g>
            );
          })}
        </svg>
      </>
    );
  }

  // Beat 46 (03:09.12, 1.84s, "not your doings"): Charcoal claim lifts cleanly like wet ink off paper
  if (beatId === 46) {
    const lift = ramp(localFrame, 8, durFrames - 4, 0, 1, Easing.out(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.01} morningGlow={0.28} idPrefix="act5-b46" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <rect
            x={360}
            y={320}
            width={1200}
            height={520}
            rx={6}
            fill={GUNAS_PALETTE.paperLight}
            stroke={GUNAS_PALETTE.turmeric}
            strokeWidth={2.4}
          />
          <SattvaCircle cx={580} cy={580} r={80} rimColor={GUNAS_PALETTE.indigo} />
          <RajasStroke d="M 660 580 Q 840 460 1040 580" length={480} progress={1} strokeWidth={8} />
          <g transform={`translate(0, ${-lift * 195}) rotate(${-lift * 8}, 1180, 580)`} opacity={1 - lift * 0.2}>
            <TamasStamp x={1180} y={580} size={150} press={0} />
          </g>
        </svg>
      </>
    );
  }

  // Beat 47 (03:10.96, 3.32s, "completely apart"): Retreat into spacious viewer's room beside protagonist
  if (beatId === 47) {
    const retreat = ramp(localFrame, 0, durFrames - 10, 1, 0.44, Easing.out(Easing.cubic));
    const tx = ramp(localFrame, 0, durFrames - 10, 960, 1280, Easing.out(Easing.cubic));
    const ty = ramp(localFrame, 0, durFrames - 10, 540, 650, Easing.out(Easing.cubic));
    const figOp = ramp(localFrame, 28, durFrames - 8, 0, 1);
    const idPrefix = 'act5-b47';

    return (
      <>
        <PaperStage indigoWash={0} morningGlow={0.28} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <g opacity={figOp}>
            <ellipse cx={360} cy={870} rx={260} ry={46} fill={GUNAS_PALETTE.paperShadow} opacity={0.42} />
            <ProtagonistBackStanding idPrefix={idPrefix} x={360} y={565} scale={1.36} />
          </g>
          <g transform={`translate(${tx}, ${ty}) scale(${retreat}) translate(-960, -540)`}>
            <rect
              x={280}
              y={240}
              width={1360}
              height={600}
              rx={8}
              fill={GUNAS_PALETTE.paperLight}
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={3}
            />
            <SattvaCircle cx={520} cy={540} r={92} rimColor={GUNAS_PALETTE.indigo} strokeWidth={3.5} />
            <RajasStroke d="M 612 540 C 760 400, 920 680, 1140 540" length={700} progress={1} strokeWidth={9} />
            <TamasStamp x={1260} y={540} size={145} press={1} />
          </g>
        </svg>
      </>
    );
  }

  // Beat 48 (03:14.28, 3.62s): Show that even the calm circle rides the same moving layer observed by protagonist
  if (beatId === 48) {
    const drift = Math.sin(localFrame * 0.04) * 32;
    const idPrefix = 'act5-b48';
    return (
      <>
        <PaperStage indigoWash={0} morningGlow={0.26} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <ellipse cx={360} cy={870} rx={250} ry={44} fill={GUNAS_PALETTE.paperShadow} opacity={0.42} />
          <ProtagonistBackStanding idPrefix={idPrefix} x={360} y={565} scale={1.36} />
          <g transform={`translate(${340 + drift}, 40) scale(0.72)`}>
            <rect
              x={320}
              y={260}
              width={1280}
              height={560}
              rx={8}
              fill={GUNAS_PALETTE.paperLight}
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={3}
            />
            <SattvaCircle cx={580} cy={540} r={118} rimColor={GUNAS_PALETTE.indigo} strokeWidth={4} />
            <RajasStroke d="M 700 540 Q 880 420 1040 540" length={450} progress={1} strokeWidth={8} />
            <TamasStamp x={1220} y={540} size={135} press={1} />
          </g>
        </svg>
      </>
    );
  }

  // Beat 49 (03:17.90, 2.38s, "sattvaguna"): Thin boundary gathers all three marks cleanly together
  if (beatId === 49) {
    const gather = ramp(localFrame, 12, durFrames - 6, 0, 1, Easing.inOut(Easing.cubic));
    const circleX = 480 + gather * 200;
    const boxLeft = 740 - gather * 260;

    return (
      <>
        <PaperStage indigoWash={0} morningGlow={0.24} idPrefix="act5-b49" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <rect
            x={boxLeft}
            y={340}
            width={1420 - boxLeft}
            height={400}
            rx={18}
            fill={GUNAS_PALETTE.paperLight}
            fillOpacity={0.72}
            stroke={GUNAS_PALETTE.turmeric}
            strokeWidth={2.8}
            strokeDasharray="10 8"
          />
          <SattvaCircle cx={circleX} cy={540} r={86} rimColor={GUNAS_PALETTE.indigo} strokeWidth={3.5} />
          <RajasStroke d="M 880 540 Q 980 450 1080 540" length={280} progress={1} strokeWidth={8} />
          <TamasStamp x={1260} y={540} size={115} press={1} />
        </svg>
      </>
    );
  }

  // Beat 50 (03:20.28, 2.70s): Circle drifting quietly through spacious paper field
  if (beatId === 50) {
    const cx = ramp(localFrame, 0, durFrames, 540, 1340, Easing.inOut(Easing.sin));
    return (
      <>
        <PaperStage indigoWash={0} morningGlow={0.28} idPrefix="act5-b50" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix="experience" />
          <ProtagonistBackStanding idPrefix="experience" x={322} y={619} scale={1.62} />
          <path d="M445 500 Q1090 286 1640 542 Q1120 796 445 566" fill="#F9F2E4" opacity={0.72} />
          <path d="M445 500 Q1090 286 1640 542" stroke="#876647" strokeWidth={2.4} fill="none" />
          <SattvaCircle cx={cx} cy={540} r={96} rimColor={GUNAS_PALETTE.turmeric} strokeWidth={3.5} />
        </svg>
      </>
    );
  }

  // Beat 51 (03:22.98, 6.62s, "I-am-ness"): Labeled moving layer glides clear past fixed frame border
  if (beatId === 51) {
    const slideX = ramp(localFrame, 28, durFrames - 4, 0, 1550, Easing.inOut(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0} morningGlow={0.26} idPrefix="act5-b51" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g opacity={ramp(localFrame, 58, 168)}>
            <RiverDawnHorizonSVG time={localFrame - 198} mistOpacity={0.52} />
            <path d="M0 780 Q452 717 860 1080 H0Z" fill="#93714D" />
          </g>

          <g transform={`translate(${slideX}, 0)`}>
            <rect
              x={420}
              y={330}
              width={860}
              height={420}
              rx={14}
              fill={GUNAS_PALETTE.paperLight}
              fillOpacity={0.86}
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={2.6}
            />
            <SattvaCircle cx={610} cy={540} r={82} rimColor={GUNAS_PALETTE.indigo} strokeWidth={3.5} />
            <RajasStroke d="M 730 540 Q 830 450 930 540" length={280} progress={1} strokeWidth={8} />
            <TamasStamp x={1100} y={540} size={112} press={1} />
            <text
              x={850}
              y={699}
              textAnchor="middle"
              fill={GUNAS_PALETTE.earth}
              fontFamily={GUNAS_FONTS.serif}
              fontSize={48}
            >
              what is experienced
            </text>
          </g>
        </svg>
      </>
    );
  }

  // Beat 52 (03:29.60, 4.98s, "the silent witness"): Style Frame 5 — Vast luminous ivory stillness;
  // protagonist quietly observes passing vignettes & marks drift across untouched paper ground
  const glide = ramp(localFrame, 0, durFrames - 12, 0, 210, Easing.inOut(Easing.sin));
  const idPrefix = 'act5-b52';

  return (
    <>
      <PaperStage indigoWash={0} morningGlow={0.32} tealWash={0.18} glowX={960} glowY={540} idPrefix={idPrefix} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <NeoVedantaDefs idPrefix={idPrefix} />
        <defs>
          <mask id={`${idPrefix}-vig-mask`}>
            <rect x="-185" y="-128" width="370" height="256" fill={`url(#${idPrefix}-vignette-mask)`} />
          </mask>
        </defs>

        <g opacity={1}>
          <RiverDawnHorizonSVG mistOpacity={0.4 + glide / 625} time={localFrame} />
        </g>
        <path d="M0 780 Q452 717 860 1080 H0Z" fill="#93714D" />
        <ellipse cx={360} cy={885} rx={300} ry={52} fill={GUNAS_PALETTE.paperShadow} opacity={0.46} />

        {/* Feathered passing life vignettes drifting softly across the right expanse */}
        <g transform={`translate(${glide * 0.36 - 54}, ${-180 + glide * 0.11})`} opacity={0.98}>
          <g transform="translate(760, 610)" mask={`url(#${idPrefix}-vig-mask)`}>
            <ellipse cx={0} cy={0} rx={190} ry={130} fill={GUNAS_PALETTE.tealSoft} opacity={0.2} />
            <g transform="scale(0.36)">
              <ProtagonistSleeping idPrefix={idPrefix} x={-20} y={40} scale={0.95} />
            </g>
          </g>

          <g transform="translate(1065, 588)" mask={`url(#${idPrefix}-vig-mask)`}>
            <ellipse cx={0} cy={0} rx={170} ry={130} fill={GUNAS_PALETTE.saffron} opacity={0.14} />
            <g transform="scale(0.42)">
              <ProtagonistReaching idPrefix={idPrefix} x={-10} y={10} scale={0.95} />
            </g>
          </g>

          <g transform="translate(1370, 602)" mask={`url(#${idPrefix}-vig-mask)`}>
            <ellipse cx={0} cy={0} rx={175} ry={130} fill={GUNAS_PALETTE.vermilion} opacity={0.1} />
            <g transform="scale(0.4)">
              <ProtagonistSeatedCharpai idPrefix={idPrefix} x={-15} y={20} scale={0.9} />
            </g>
          </g>

          <g transform="translate(1675, 588)" mask={`url(#${idPrefix}-vig-mask)`}>
            <ellipse cx={0} cy={0} rx={170} ry={130} fill={GUNAS_PALETTE.earth} opacity={0.12} />
            <g transform="scale(0.42)">
              <ProtagonistWalkingStairs idPrefix={idPrefix} x={0} y={10} scale={0.95} />
            </g>
          </g>
        </g>

        {/* Passing three-gunas miniature gliding smoothly past without leaving a trace */}
        <g transform={`translate(${700 + glide * 3.8}, 720) scale(0.72)`} opacity={0.72}>
          <SattvaCircle cx={-120} cy={0} r={62} rimColor={GUNAS_PALETTE.indigo} strokeWidth={3.5} />
          <RajasStroke d="M -40 0 Q 30 -60 100 0" length={220} progress={1} strokeWidth={8} />
          <TamasStamp x={190} y={0} size={86} press={1} />
        </g>

        {/* Grounded Witness protagonist in expansive unobstructed left negative space */}
        <ProtagonistBackStanding idPrefix={idPrefix} x={360} y={590} scale={1.42} />
      </svg>
    </>
  );
};

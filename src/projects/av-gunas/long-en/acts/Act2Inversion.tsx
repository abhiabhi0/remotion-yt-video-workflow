import React from 'react';
import { Easing } from 'remotion';
import { EditorialEye, JointedHand, SattvaCircle, SteelTumbler } from '../ApartmentProps';
import { NeoVedantaDefs } from '../NeoVedantaDefs';
import { IndianGrilleWindowSVG } from '../NeoVedantaScenesSVG';
import { PaperStage } from '../PaperStage';
import { ProtagonistSeatedMat, ProtagonistSleeping } from '../ProtagonistSVG';
import { GUNAS_FONTS, GUNAS_PALETTE, ramp } from '../theme';

export const Act2Inversion: React.FC<{
  beatId: number;
  localFrame: number;
  durFrames: number;
}> = ({ beatId, localFrame, durFrames }) => {
  // Beat 8 (00:21.96, 4.46s, "The Ultimate Medicine"): Match phone rectangle to typeset Neo-Vedanta edition page
  if (beatId === 8) {
    const morphW = ramp(localFrame, 0, 18, 340, 560, Easing.out(Easing.cubic));
    const morphH = ramp(localFrame, 0, 18, 600, 660, Easing.out(Easing.cubic));
    const sunBandY = ramp(localFrame, 10, 118, -240, 340, Easing.inOut(Easing.sin));
    const titleOp = ramp(localFrame, 12, 34, 0, 1);
    const authorOp = ramp(localFrame, 66, 82, 0, 1);

    return (
      <>
        <PaperStage indigoWash={0.1} morningGlow={0.58} glowX={960} glowY={560} idPrefix="act2-b8" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g transform="translate(960, 595)">
            <rect
              x={-morphW / 2 + 14}
              y={-morphH / 2 + 18}
              width={morphW}
              height={morphH}
              rx={6}
              fill={GUNAS_PALETTE.indigoDeep}
              opacity={0.18}
            />
            <rect
              x={-morphW / 2}
              y={-morphH / 2}
              width={morphW}
              height={morphH}
              rx={4}
              fill={GUNAS_PALETTE.paperLight}
              stroke={GUNAS_PALETTE.ink}
              strokeWidth={2.5}
              strokeOpacity={0.78}
            />
            {/* Delicate antique-gold Indian edition border */}
            <rect
              x={-morphW / 2 + 20}
              y={-morphH / 2 + 20}
              width={morphW - 40}
              height={morphH - 40}
              fill="none"
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={1.8}
              opacity={0.78}
            />

            <defs>
              <clipPath id="gunas-title-page-clip">
                <rect x={-morphW / 2} y={-morphH / 2} width={morphW} height={morphH} rx={4} />
              </clipPath>
            </defs>
            <g clipPath="url(#gunas-title-page-clip)">
              <rect
                x={-420}
                y={sunBandY - 120}
                width={840}
                height={240}
                transform="rotate(-12)"
                fill={GUNAS_PALETTE.turmericSoft}
                opacity={0.34}
              />
            </g>

            <g opacity={titleOp}>
              <text
                x={0}
                y={-158}
                textAnchor="middle"
                fill={GUNAS_PALETTE.earth}
                fontFamily={GUNAS_FONTS.sans}
                fontSize={26}
                letterSpacing={3}
              >
                TALKS ON NONDUALITY
              </text>
              <circle cx={0} cy={-86} r={24} fill="none" stroke={GUNAS_PALETTE.turmeric} strokeWidth={2.2} />
              <circle cx={0} cy={-86} r={5.5} fill={GUNAS_PALETTE.vermilion} />
              <line x1={-68} y1={-32} x2={68} y2={-32} stroke={GUNAS_PALETTE.vermilion} strokeWidth={2} opacity={0.8} />
            </g>

            <g opacity={authorOp}>
              <text
                x={0}
                y={46}
                textAnchor="middle"
                fill={GUNAS_PALETTE.indigo}
                fontFamily={GUNAS_FONTS.serif}
                fontSize={46}
                fontWeight={600}
              >
                Sri Nisargadatta Maharaj
              </text>
              <text
                x={0}
                y={170}
                textAnchor="middle"
                fill={GUNAS_PALETTE.charcoal}
                fontFamily={GUNAS_FONTS.sans}
                fontSize={21}
                letterSpacing={1.8}
              >
                EDITED BY ROBERT POWELL
              </text>
              <text
                x={0}
                y={204}
                textAnchor="middle"
                fill={GUNAS_PALETTE.earth}
                fontFamily={GUNAS_FONTS.sans}
                fontSize={20}
                letterSpacing={2.2}
              >
                MOTILAL BANARSIDASS
              </text>
            </g>
          </g>
        </svg>
      </>
    );
  }

  // Beat 9 (00:26.42, 11.08s): Two shots: page tilts revealing illustrated apartment drawing;
  // then rotate three nested frames on consciousness, effort, enlightenment -> resolve upside down
  if (beatId === 9) {
    const shotA = localFrame < 152;
    if (shotA) {
      const flip = ramp(localFrame, 12, 92, 0, Math.PI, Easing.inOut(Easing.cubic));
      const scaleY = Math.cos(flip);
      const showUnderside = flip > Math.PI / 2;
      const idPrefix = 'act2-b9a';

      return (
        <>
          <PaperStage indigoWash={0.08} morningGlow={0.48} idPrefix={idPrefix} />
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <NeoVedantaDefs idPrefix={idPrefix} />
            <g transform={`translate(960, 540) scale(1, ${Math.max(0.06, Math.abs(scaleY))})`}>
              <rect
                x={-350}
                y={-360}
                width={700}
                height={720}
                rx={6}
                fill={showUnderside ? GUNAS_PALETTE.paper : GUNAS_PALETTE.paperLight}
                stroke={GUNAS_PALETTE.ink}
                strokeWidth={2.8}
              />
              <rect
                x={-332}
                y={-342}
                width={664}
                height={684}
                fill="none"
                stroke={GUNAS_PALETTE.turmeric}
                strokeWidth={1.6}
                opacity={0.75}
              />

              {!showUnderside ? (
                <text
                  x={0}
                  y={8}
                  textAnchor="middle"
                  fill={GUNAS_PALETTE.indigo}
                  fontFamily={GUNAS_FONTS.serifItalic}
                  fontSize={46}
                >
                  The Ultimate Medicine
                </text>
              ) : (
                <g transform="scale(0.51) translate(-890, -540)">
                  <IndianGrilleWindowSVG x={770} y={140} w={640} h={420} sunOpacity={0.34} />
                  <ProtagonistSeatedMat idPrefix={idPrefix} x={680} y={690} scale={1.08} showTumbler />
                </g>
              )}
            </g>
          </svg>
        </>
      );
    }

    // Give each word a turn in the same room. Only the picture inverts.
    const words = ['consciousness', 'effort', 'enlightenment'];
    const onset = [191, 228, 257];
    const turn = ramp(localFrame, 278, 324, 0, 180, Easing.inOut(Easing.sin));
    const idPrefix = 'act2-b9b';
    return (
      <>
        <PaperStage morningGlow={0.42} idPrefix={idPrefix} />
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <g
            transform={`translate(960 464) rotate(${turn}) scale(${1.04 - 0.17 * Math.sin((turn * Math.PI) / 180)}) translate(-960 -540)`}
          >
            <IndianGrilleWindowSVG x={575} y={265} w={770} h={375} sunOpacity={0.4} shadowShiftX={localFrame - 152} />
            <ProtagonistSeatedMat idPrefix={idPrefix} x={960} y={620} scale={0.85} showTumbler />
          </g>
          {words.map((word, i) => {
            const reveal = ramp(localFrame, onset[i] - 2, onset[i] + 7);
            return (
              <text
                key={word}
                x={420 + i * 540}
                y={856 - 16 * reveal}
                textAnchor="middle"
                opacity={reveal}
                fill={GUNAS_PALETTE.indigo}
                fontFamily={GUNAS_FONTS.serif}
                fontWeight={600}
                fontSize={68}
              >
                {word}
              </text>
            );
          })}
        </svg>
      </>
    );
  }

  // Beat 10 (00:37.50, 5.88s): Follow page edge into window frame; morning shadow glides across terrazzo sill
  if (beatId === 10) {
    const shadowX = ramp(localFrame, 0, durFrames, 80, 420, Easing.linear);
    const idPrefix = 'act2-b10';
    return (
      <>
        <PaperStage indigoWash={0.08} morningGlow={0.64} glowX={1560} glowY={240} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <IndianGrilleWindowSVG x={340} y={110} w={1240} h={660} shadowShiftX={shadowX} sunOpacity={0.36} />
          <SteelTumbler cx={1360} cy={692} scale={0.55} highlightShift={shadowX * 0.002} />
        </svg>
      </>
    );
  }

  // Beat 11 (00:43.38, 4.74s): Same lens & apartment framing split by gold seam comparing WAKING vs DEEP SLEEP
  if (beatId === 11) {
    const seamX = ramp(localFrame, 8, durFrames - 12, 1640, 960, Easing.inOut(Easing.cubic));
    const idPrefix = 'act2-b11';
    return (
      <>
        <PaperStage indigoWash={0.1} morningGlow={0.44} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <defs>
            <clipPath id="gunas-waking-clip">
              <rect x={0} y={0} width={seamX} height={1080} />
            </clipPath>
            <clipPath id="gunas-sleeping-clip">
              <rect x={seamX} y={0} width={1920 - seamX} height={1080} />
            </clipPath>
          </defs>

          {/* Left side: Sunlit waking Indian apartment */}
          <g clipPath="url(#gunas-waking-clip)">
            <rect width={1920} height={1080} fill={GUNAS_PALETTE.paper} />
            <IndianGrilleWindowSVG x={220} y={110} w={1480} h={580} sunOpacity={0.3} />
            <ProtagonistSeatedMat idPrefix={idPrefix} x={610} y={700} scale={0.94} showTumbler />
            <text
              x={560}
              y={96}
              textAnchor="middle"
              fill={GUNAS_PALETTE.indigo}
              fontFamily={GUNAS_FONTS.sans}
              fontSize={38}
              letterSpacing={1.5}
              fontWeight={600}
            >
              WAKING
            </text>
          </g>

          {/* Right side: Deep sleep indigo quiet */}
          <g clipPath="url(#gunas-sleeping-clip)">
            <rect width={1920} height={1080} fill={`url(#${idPrefix}-sleep-void)`} />
            <IndianGrilleWindowSVG x={220} y={110} w={1480} h={580} darkMode sunOpacity={0.14} />
            <ProtagonistSleeping idPrefix={idPrefix} x={1280} y={760} scale={1.15} breath={0.35} />
            <text
              x={(seamX + 1920) / 2}
              y={90}
              opacity={ramp(localFrame, 40, 67)}
              textAnchor="middle"
              fill={GUNAS_PALETTE.paperLight}
              fontFamily={GUNAS_FONTS.sans}
              fontSize={38}
              letterSpacing={1.5}
              fontWeight={600}
            >
              DEEP SLEEP
            </text>
          </g>

          {/* Warm antique gold comparison seam */}
          <line x1={seamX} y1={95} x2={seamX} y2={920} stroke={GUNAS_PALETTE.turmeric} strokeWidth={3.5} />
          <circle cx={seamX} cy={540} r={12} fill={GUNAS_PALETTE.turmeric} />
        </svg>
      </>
    );
  }

  // Beat 12 (00:48.12, 3.40s, "you know that you exist"): Reflection in tumbler water forms luminous circle inside rim
  if (beatId === 12) {
    const circleForm = ramp(localFrame, 34, durFrames - 8, 0, 1, Easing.out(Easing.cubic));
    const hl = ramp(localFrame, 0, durFrames, -0.5, 0.7);
    const idPrefix = 'act2-b12';

    return (
      <>
        <PaperStage indigoWash={0.1} morningGlow={0.58} glowX={1380} glowY={340} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          {/* Terrazzo sill */}
          <rect
            x={0}
            y={740}
            width={1920}
            height={340}
            fill={`url(#${idPrefix}-terrazzo)`}
            stroke={GUNAS_PALETTE.ink}
            strokeWidth={2.5}
            strokeOpacity={0.6}
          />
          <SteelTumbler cx={960} cy={610} scale={1.75} highlightShift={hl} circleInsideRim={circleForm} />
        </svg>
      </>
    );
  }

  // Beat 13 (00:51.52, 4.46s, "I am"): Move inside tumbler rim; gentle vibration contracts to calm center
  if (beatId === 13) {
    const zoom = ramp(localFrame, 0, 48, 0.56, 1, Easing.out(Easing.cubic));
    const vib = ramp(localFrame, 20, 96, 1, 0, Easing.out(Easing.cubic));
    const ripple = Math.sin(localFrame * 0.42) * 14 * vib;
    return (
      <>
        <PaperStage indigoWash={0.1} morningGlow={0.44} tealWash={0.28} idPrefix="act2-b13" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g transform={`translate(960, 540) scale(${zoom}) translate(-960, -540)`}>
            {vib > 0.02 &&
              [1, 2, 3].map((k) => (
                <circle
                  key={k}
                  cx={960}
                  cy={540}
                  r={225 + k * 42 + ripple * (k % 2 === 0 ? 1 : -1)}
                  fill="none"
                  stroke={GUNAS_PALETTE.tealSoft}
                  strokeWidth={2.2}
                  opacity={0.34 * vib}
                />
              ))}
            <SattvaCircle
              cx={960}
              cy={540}
              r={215}
              rimColor={GUNAS_PALETTE.turmeric}
              glow={0.55 * (1 - vib)}
              strokeWidth={4}
            />
          </g>
        </svg>
      </>
    );
  }

  // One continuous descent into sleep. Carry the last "I am" on the disc.
  if (beatId === 14 || beatId === 15) {
    const f = localFrame + (beatId === 15 ? 99 : 0);
    const dusk = ramp(f, 14, 87);
    const emerge = ramp(f, 50, 135);
    const idPrefix = 'sleep-return';
    return (
      <>
        <PaperStage indigoWash={0.1 + 0.76 * dusk} morningGlow={0.35 - 0.22 * dusk} tealWash={0.3} idPrefix={idPrefix} />
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <g opacity={emerge}>
            <IndianGrilleWindowSVG x={1200} y={254} w={510} h={390} darkMode sunOpacity={0.13} shadowShiftX={f * 0.48} />
            <path d="M0 825 Q840 760 1920 825 V1080 H0Z" fill="#172338" />
            <ProtagonistSleeping
              idPrefix={idPrefix}
              x={770}
              y={820 - 90 * emerge}
              scale={1.55}
              breath={0.5 + 0.42 * Math.sin(f * 0.047)}
            />
          </g>
          <SattvaCircle cx={960} cy={540} r={215 - 132 * dusk} opacity={1 - dusk} rimColor={GUNAS_PALETTE.turmeric} />
          <g opacity={ramp(f, 13, 28) * (1 - ramp(f, 55, 95))}>
            <EditorialEye cx={960} cy={540} scale={1.55} openAmount={1 - ramp(f, 28, 61)} />
          </g>
        </svg>
      </>
    );
  }

  // Beat 16 (01:01.66, 4.90s): Return to sleeper. Hand softly releases grip on cotton fold as personal identity drops away
  if (beatId === 16) {
    const release = ramp(localFrame, 12, durFrames - 18, 0, 1, Easing.inOut(Easing.cubic));
    const curl = 0.88 - release * 0.74;
    const foldRelax = 1 - release * 0.75;
    const idPrefix = 'act2-b16';

    return (
      <>
        <PaperStage indigoWash={0.82} morningGlow={0.14} tealWash={0.35} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <path
            d={`M 160 660 Q 620 ${660 - 75 * foldRelax} 960 ${640 - 40 * foldRelax} T 1760 670 L 1760 1080 L 160 1080 Z`}
            fill={GUNAS_PALETTE.paperShadow}
            stroke={GUNAS_PALETTE.indigoDeep}
            strokeWidth={2.5}
            opacity={0.76}
          />
          <JointedHand
            x={960 + release * 24}
            y={575 + release * 22}
            rotation={-12 + release * 10}
            scale={1.55}
            curl={curl}
            indexExtend={0.25}
            tone="shadow"
          />
        </svg>
      </>
    );
  }

  // Beat 17 (01:06.56, 5.32s, "total peace"): Travel across relaxing fingers into quiet wider midnight-indigo dawn room
  const pan = ramp(localFrame, 0, durFrames - 20, 0, 1, Easing.inOut(Easing.cubic));
  const idPrefix = 'act2-b17';
  return (
    <>
      <PaperStage
        indigoWash={0.82 - pan * 0.14}
        morningGlow={0.3}
        glowX={1480}
        glowY={300}
        tealWash={0.38}
        idPrefix={idPrefix}
      />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <NeoVedantaDefs idPrefix={idPrefix} />
        <g opacity={1 - pan}>
          <JointedHand
            x={880 - pan * 420}
            y={640}
            rotation={0}
            scale={1.35 - pan * 0.45}
            curl={0.1}
            indexExtend={0.1}
            tone="shadow"
          />
        </g>

        <g opacity={ramp(pan, 0.25, 0.9)}>
          <IndianGrilleWindowSVG x={1200} y={254} w={540} h={420} darkMode sunOpacity={0.18} />
          <ProtagonistSleeping idPrefix={idPrefix} x={680} y={760} scale={1.25} breath={0.5} handRelease={0.9} />
        </g>
      </svg>
    </>
  );
};

import React from 'react';
import { Easing } from 'remotion';
import { JointedHand, PhoneGlass, RajasStroke, SattvaCircle } from '../ApartmentProps';
import { NeoVedantaDefs } from '../NeoVedantaDefs';
import { ConversingPortraitsSVG, IndianGrilleWindowSVG, SuburbanTrainSVG } from '../NeoVedantaScenesSVG';
import { PaperStage } from '../PaperStage';
import { ProtagonistPortrait, ProtagonistSeatedCharpai, ProtagonistWalkingStairs } from '../ProtagonistSVG';
import { GUNAS_PALETTE, ramp } from '../theme';

export const Act3Misery: React.FC<{
  beatId: number;
  localFrame: number;
  durFrames: number;
}> = ({ beatId, localFrame, durFrames }) => {
  // Beat 18 (01:11.88, 3.02s, "the radical part"): Sharp top-down cut. Luminous orb framed in tight editorial crop
  if (beatId === 18) {
    const settle = ramp(localFrame, 0, 12, 1.06, 1, Easing.out(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.28} idPrefix="act3-b18" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g transform={`translate(960, 540) scale(${settle}) translate(-960, -540)`}>
            <SattvaCircle cx={960} cy={540} r={148} rimColor={GUNAS_PALETTE.indigo} strokeWidth={3.5} glow={0.32} />
            <rect
              x={740}
              y={320}
              width={440}
              height={440}
              fill="none"
              stroke={GUNAS_PALETTE.charcoal}
              strokeWidth={6}
            />
            <rect
              x={752}
              y={332}
              width={416}
              height={416}
              fill="none"
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={1.6}
              opacity={0.75}
            />
            {[
              [710, 320, 730, 320, 740, 290, 740, 310],
              [1190, 320, 1210, 320, 1180, 290, 1180, 310],
              [710, 760, 730, 760, 740, 770, 740, 790],
              [1190, 760, 1210, 760, 1180, 770, 1180, 790],
            ].map(([x1, y1, x2, y2, x3, y3, x4, y4], i) => (
              <g key={i} stroke={GUNAS_PALETTE.charcoal} strokeWidth={2.8}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} />
                <line x1={x3} y1={y3} x2={x4} y2={y4} />
              </g>
            ))}
          </g>
        </svg>
      </>
    );
  }

  // Beat 19 (01:14.90, 7.54s, "a subtle form of misery"): Edge presses inward; ripple keeps returning to center origin
  if (beatId === 19) {
    const squeeze = ramp(localFrame, 75, 165, 0, 58, Easing.inOut(Easing.cubic));
    const boxSize = 440 - squeeze * 2;
    const cycle = (1 - Math.cos((localFrame * Math.PI) / 52)) / 2;
    const rippleR = cycle < 0.5 ? 24 + cycle * 2 * 124 : 148 - (cycle - 0.5) * 2 * 124;

    return (
      <>
        <PaperStage indigoWash={0.05 + (squeeze / 58) * 0.08} morningGlow={0.22} idPrefix="act3-b19" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix="pressure" />
          <IndianGrilleWindowSVG x={285} y={240} w={1350} h={650} shadowShiftX={squeeze * 3} sunOpacity={0.25} />
          <ProtagonistPortrait idPrefix="pressure" x={960} y={550} scale={2.46 + squeeze * 0.006} />
          {/* Foreground shutters narrow the space around his face on "misery". */}
          {[1, -1].map((side) => (
            <g key={side} transform={`translate(960 0) scale(${side} 1)`}>
              <path d={`M${boxSize - 90} 238 H970 V1080 H${boxSize - 90}Z`} fill="#192438" opacity={0.78} />
              <path d={`M${boxSize - 90} 238 V1080`} stroke="#C6A15B" strokeWidth={5} />
            </g>
          ))}
          <g opacity={ramp(localFrame, 185, 225)}>
            <rect width="1920" height="1080" fill={GUNAS_PALETTE.paper} />
            <SattvaCircle cx={960} cy={540} r={128} rimColor={GUNAS_PALETTE.indigo} strokeWidth={3.5} />
            <circle
              cx={960}
              cy={540}
              r={rippleR * 0.78}
              fill="none"
              stroke={GUNAS_PALETTE.vermilion}
              strokeWidth={3}
              opacity={1 - ramp(localFrame, 210, 225)}
            />
            <rect
              x={960 - boxSize / 2}
              y={540 - boxSize / 2}
              width={boxSize}
              height={boxSize}
              fill="none"
              stroke={GUNAS_PALETTE.charcoal}
              strokeWidth={6}
            />
          </g>
        </svg>
      </>
    );
  }

  // Beat 20 (01:22.44, 4.30s, "cannot tolerate itself"): Crop widens; circle cannot rest and sketches a vermilion path
  if (beatId === 20) {
    const pull = ramp(localFrame, 0, 42, 0, 1, Easing.out(Easing.cubic));
    const boxSize = 324 + pull * 1900;
    const wobbleX = Math.sin(localFrame * 0.25) * 8 * ramp(localFrame, 28, 60);
    const pathProg = ramp(localFrame, 46, durFrames - 8, 0, 0.72, Easing.out(Easing.cubic));

    return (
      <>
        <PaperStage indigoWash={0.03} morningGlow={0.28} idPrefix="act3-b20" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <SattvaCircle cx={960 + wobbleX} cy={540} r={128} rimColor={GUNAS_PALETTE.indigo} strokeWidth={3.5} />
          <RajasStroke
            d={`M ${1088 + wobbleX} 540 C 1220 420, 1340 660, 1510 490 S 1730 580, 1840 460`}
            length={960}
            progress={pathProg}
            strokeWidth={7}
          />
          {pull < 0.98 && (
            <rect
              x={960 - boxSize / 2}
              y={540 - boxSize / 2}
              width={boxSize}
              height={boxSize}
              fill="none"
              stroke={GUNAS_PALETTE.charcoal}
              strokeWidth={6}
              opacity={1 - pull}
            />
          )}
        </svg>
      </>
    );
  }

  // Beat 21 (01:26.74, 3.88s): Cut to seated protagonist on charpai; heel lifts, hand shifts, gaze turns to bedside phone
  if (beatId === 21) {
    const heelLift = ramp(localFrame, 8, 42, 0, 1, Easing.out(Easing.cubic));
    const handShift = ramp(localFrame, 34, 72, 0, 1, Easing.inOut(Easing.cubic));
    const headTurn = ramp(localFrame, 64, 108, 0, 11, Easing.inOut(Easing.cubic));
    const idPrefix = 'act3-b21';

    return (
      <>
        <PaperStage indigoWash={0.1} morningGlow={0.5} glowX={1480} glowY={320} idPrefix={idPrefix} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <NeoVedantaDefs idPrefix={idPrefix} />
          <rect x={0} y={0} width={760} height={745} fill={`url(#${idPrefix}-plaster-wall)`} opacity={0.62} />
          <rect x={0} y={745} width={1920} height={335} fill={`url(#${idPrefix}-terrazzo)`} opacity={0.68} />
          <line x1={760} y1={0} x2={760} y2={745} stroke={GUNAS_PALETTE.paperShadow} strokeWidth={2.5} opacity={0.7} />

          <ProtagonistSeatedCharpai
            idPrefix={idPrefix}
            x={640}
            y={640}
            scale={1.36}
            heelLiftDeg={heelLift * 18}
            handShift={handShift}
            headTurnDeg={headTurn}
          />

          {/* Teak bedside stool & phone resting on wooden dock */}
          <polygon
            points="1110,670 1445,670 1465,710 1090,710"
            fill="#8C6245"
            stroke={GUNAS_PALETTE.ink}
            strokeWidth={2}
          />
          <rect x={1125} y={710} width={16} height={190} fill="#6F4A34" stroke={GUNAS_PALETTE.ink} strokeWidth={1.8} />
          <rect x={1415} y={710} width={16} height={190} fill="#5C3D2B" stroke={GUNAS_PALETTE.ink} strokeWidth={1.8} />
          <polygon
            points="1225,670 1305,670 1295,654 1235,654"
            fill="#5D3D2D"
            stroke={GUNAS_PALETTE.ink}
            strokeWidth={1.5}
          />
          <PhoneGlass x={1265} y={625} width={74} height={124} rotation={12} screenGlow={0.48 + handShift * 0.4} />
        </svg>
      </>
    );
  }

  // Beat 22 (01:30.62, 3.42s): Tighter view on articulated fingertips hesitating just above glowing glass
  if (beatId === 22) {
    const down = ramp(localFrame, 8, 52, 0, 1, Easing.out(Easing.cubic));
    const micro = localFrame > 52 ? Math.sin((localFrame - 52) * 0.65) * 2.5 : 0;

    return (
      <>
        <PaperStage indigoWash={0.16} morningGlow={0.44} idPrefix="act3-b22" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <PhoneGlass x={820} y={630} width={440} height={280} rotation={-12} screenGlow={0.68} />
          <JointedHand
            x={1290 - down * 88}
            y={618 + down * 100 + micro}
            rotation={-44}
            scale={1.85}
            curl={0.46}
            indexExtend={1}
          />
        </svg>
      </>
    );
  }

  // Beat 23 (01:34.04, 5.58s, "endlessly preoccupied"): Tap sparks rich editorial world of messages, stairs/papers & Indian train
  if (beatId === 23) {
    if (localFrame < 26) {
      const tap = ramp(localFrame, 0, 14, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <PaperStage indigoWash={0.14} morningGlow={0.4} idPrefix="act3-b23a" />
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <PhoneGlass x={820} y={630} width={440} height={280} rotation={-12} screenGlow={1} />
            <circle
              cx={965}
              cy={570}
              r={16 + tap * 95}
              fill="none"
              stroke={GUNAS_PALETTE.vermilion}
              strokeWidth={5}
              opacity={1 - tap}
            />
            <JointedHand x={1200} y={718 + 12 * tap} rotation={-44} scale={1.85} curl={0.48} indexExtend={1} />
          </svg>
        </>
      );
    }
    if (localFrame < 74) {
      const f = localFrame - 26;
      const slide = ramp(f, 0, 32, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <PaperStage indigoWash={0.06} morningGlow={0.38} idPrefix="act3-b23b" />
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            {/* Sweeping vermilion current connecting conversing figures & messages */}
            <RajasStroke
              d="M 120 620 C 560 360, 1180 680, 1820 340"
              length={2200}
              progress={slide}
              strokeWidth={12}
              opacity={0.42}
            />
            <ConversingPortraitsSVG x={580} y={520} scale={1.55} turnAway={slide * 0.45} opacity={slide} />
            <ConversingPortraitsSVG x={1340} y={460} scale={1.32} opacity={ramp(f, 12, 34)} />
          </svg>
        </>
      );
    }
    if (localFrame < 120) {
      const f = localFrame - 74;
      const idPrefix = 'act3-b23c';
      return (
        <>
          <PaperStage indigoWash={0.04} morningGlow={0.4} idPrefix={idPrefix} />
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <NeoVedantaDefs idPrefix={idPrefix} />
            {/* Work papers & ascending protagonist on perspective stairs */}
            {[0, 1, 2, 3].map((i) => {
              const slide = ramp(f, i * 5, i * 5 + 18, 220, 0);
              return (
                <g
                  key={i}
                  transform={`translate(${260 + i * 240 - slide}, ${250 + (i % 2) * 140}) rotate(${-8 + i * 5})`}
                >
                  <rect
                    width={360}
                    height={440}
                    rx={6}
                    fill={GUNAS_PALETTE.paperLight}
                    stroke={GUNAS_PALETTE.ink}
                    strokeWidth={2.2}
                  />
                  <line x1={38} y1={72} x2={290} y2={72} stroke={GUNAS_PALETTE.vermilion} strokeWidth={3} />
                  {[0, 1, 2, 3].map((l) => (
                    <line
                      key={l}
                      x1={38}
                      y1={130 + l * 58}
                      x2={300}
                      y2={130 + l * 58}
                      stroke={GUNAS_PALETTE.paperLine}
                      strokeWidth={2.5}
                    />
                  ))}
                </g>
              );
            })}
            <ProtagonistWalkingStairs idPrefix={idPrefix} x={1440} y={590} scale={1.15} stridePhase={(f % 24) / 24} />
          </svg>
        </>
      );
    }
    const f = localFrame - 120;
    const shift = f * 18;
    return (
      <>
        <PaperStage indigoWash={0.18} morningGlow={0.42} idPrefix="act3-b23d" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <SuburbanTrainSVG x={960 - (shift % 600)} y={540} scale={1.65} length={1650} />
        </svg>
      </>
    );
  }

  // Beat 24 (01:39.62, 3.94s): Pull back revealing the restless world painted as one moving editorial sheet on a tabletop
  const pull = ramp(localFrame, 0, durFrames - 18, 0, 1, Easing.out(Easing.cubic));
  const sc = 1.48 - pull * 0.84;
  const sheetShift = Math.sin(localFrame * 0.04) * 18;
  const idPrefix = 'act3-b24';

  return (
    <>
      <PaperStage indigoWash={0.08} morningGlow={0.38} idPrefix={idPrefix} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <NeoVedantaDefs idPrefix={idPrefix} />
        <rect
          x={140}
          y={110}
          width={1640}
          height={860}
          rx={12}
          fill="#DECAAF"
          stroke={GUNAS_PALETTE.ink}
          strokeWidth={2.5}
          opacity={pull}
        />
        <g transform={`translate(${960 + sheetShift}, 540) scale(${sc}) translate(-960, -540)`}>
          <rect
            x={340}
            y={180}
            width={1240}
            height={720}
            rx={6}
            fill={GUNAS_PALETTE.paperLight}
            stroke={GUNAS_PALETTE.ink}
            strokeWidth={2.8}
          />
          <g transform="translate(0 65)">
            <ConversingPortraitsSVG x={620} y={405} scale={0.95} />
            <SuburbanTrainSVG x={1250} y={430} scale={0.56} length={780} />
            {/* Lined saffron-vermilion stream linking them */}
            <RajasStroke d="M 420 620 C 740 520, 1140 720, 1500 580" length={1400} progress={1} strokeWidth={8} />
          </g>
        </g>
      </svg>
    </>
  );
};

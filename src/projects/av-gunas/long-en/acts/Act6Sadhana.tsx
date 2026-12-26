import React from 'react';
import { Easing } from 'remotion';
import { JointedHand, RajasStroke, SattvaCircle, SteelTumbler, TamasStamp } from '../ApartmentProps';
import { DolphinOceanSVG, IndianGrilleWindowSVG, SuburbanTrainSVG } from '../NeoVedantaScenesSVG';
import { PaperStage } from '../PaperStage';
import { GUNAS_FONTS, GUNAS_PALETTE, ramp } from '../theme';

export const Act6Sadhana: React.FC<{
  beatId: number;
  localFrame: number;
  durFrames: number;
}> = ({ beatId, localFrame, durFrames }) => {
  // Beat 53 (03:34.58, 5.46s): Two steel tumblers in sunlit room, one sliding politely toward an empty chair
  if (beatId === 53) {
    const slide = ramp(localFrame, 18, 108, 0, 1, Easing.inOut(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.08} morningGlow={0.54} glowX={1420} glowY={320} idPrefix="act6-b53" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <IndianGrilleWindowSVG x={220} y={80} w={760} h={520} sunOpacity={0.28} />

          {/* Empty carved wooden chair on right */}
          <g transform="translate(1360, 420)" stroke={GUNAS_PALETTE.ink} strokeWidth={3} fill="none">
            <rect x={0} y={0} width={210} height={260} rx={6} fill="#C8B18B" fillOpacity={0.42} />
            <line x1={32} y1={28} x2={32} y2={260} strokeWidth={2.5} opacity={0.45} />
            <line x1={178} y1={28} x2={178} y2={260} strokeWidth={2.5} opacity={0.45} />
            <line x1={0} y1={260} x2={0} y2={480} strokeWidth={5} />
            <line x1={210} y1={260} x2={210} y2={480} strokeWidth={5} />
            <rect x={-20} y={260} width={250} height={24} rx={3} fill="#A88962" />
          </g>

          {/* Low teak table */}
          <rect
            x={420}
            y={660}
            width={860}
            height={40}
            rx={6}
            fill="#94684B"
            stroke={GUNAS_PALETTE.ink}
            strokeWidth={2.8}
          />
          <line x1={500} y1={700} x2={500} y2={890} stroke={GUNAS_PALETTE.ink} strokeWidth={7} />
          <line x1={1200} y1={700} x2={1200} y2={890} stroke={GUNAS_PALETTE.ink} strokeWidth={7} />

          {/* Two steel tumblers */}
          <SteelTumbler cx={640} cy={595} scale={0.46} />
          <SteelTumbler cx={880 + slide * 250} cy={595} scale={0.46} />
        </svg>
      </>
    );
  }

  // Beat 54 (03:40.04, 3.24s, "some discipline"): Hand gently straightens looping vermilion thread beside practice notebook
  if (beatId === 54) {
    const pull = ramp(localFrame, 12, durFrames - 6, 0, 1, Easing.inOut(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.32} idPrefix="act6-b54" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Hand-stitched cloth-bound notebook */}
          <rect
            x={260}
            y={260}
            width={440}
            height={560}
            rx={8}
            fill={GUNAS_PALETTE.paperLight}
            stroke={GUNAS_PALETTE.ink}
            strokeWidth={3}
          />
          <rect x={260} y={260} width={38} height={560} rx={4} fill={GUNAS_PALETTE.indigo} opacity={0.85} />
          {[0, 1, 2, 3, 4, 5].map((l) => (
            <line
              key={l}
              x1={325}
              y1={350 + l * 70}
              x2={660}
              y2={350 + l * 70}
              stroke={GUNAS_PALETTE.paperLine}
              strokeWidth={2.2}
            />
          ))}

          <path
            d={`M 740 540 C ${880 + pull * 40} ${340 + pull * 140}, ${1020 - pull * 40} ${740 - pull * 140}, ${1180 + pull * 180} 540`}
            fill="none"
            stroke={GUNAS_PALETTE.vermilion}
            strokeWidth={8}
            strokeLinecap="round"
          />
          <JointedHand x={1220 + pull * 160} y={590} rotation={-76} scale={1.15} curl={0.72} />
        </svg>
      </>
    );
  }

  // Beat 55 (03:43.28, 4.42s, "sadhana"): Gentle guideline from notebook calms the wandering vermilion thread
  if (beatId === 55) {
    const guideExt = ramp(localFrame, 6, 52, 0, 1, Easing.out(Easing.cubic));
    const calm = ramp(localFrame, 34, durFrames - 10, 0, 1, Easing.inOut(Easing.cubic));
    const amp = 140 * (1 - calm);
    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.3} idPrefix="act6-b55" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <rect
            x={260}
            y={260}
            width={440}
            height={560}
            rx={8}
            fill={GUNAS_PALETTE.paperLight}
            stroke={GUNAS_PALETTE.ink}
            strokeWidth={3}
          />
          <rect x={260} y={260} width={38} height={560} rx={4} fill={GUNAS_PALETTE.indigo} opacity={0.85} />
          <line
            x1={315}
            y1={540}
            x2={315 + guideExt * 1355}
            y2={540}
            stroke={GUNAS_PALETTE.teal}
            strokeWidth={3.2}
            strokeDasharray="10 6"
          />
          <path
            d={`M 700 540 C 900 ${540 - amp}, 1150 ${540 + amp}, 1620 540`}
            fill="none"
            stroke={GUNAS_PALETTE.vermilion}
            strokeWidth={8}
            strokeLinecap="round"
          />
        </svg>
      </>
    );
  }

  // Beat 56 (03:47.70, 4.18s): Guide lifts off; red stroke veers & circle rolls off toward edge
  if (beatId === 56) {
    const lift = ramp(localFrame, 0, 32, 0, 1, Easing.out(Easing.cubic));
    const veer = ramp(localFrame, 24, durFrames - 4, 0, 1, Easing.inOut(Easing.cubic));
    const rollX = 620 + veer * 1020;
    const rollY = 540 + veer * veer * 185;

    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.28} idPrefix="act6-b56" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <line
            x1={310}
            y1={540 - lift * 420}
            x2={1670}
            y2={540 - lift * 420}
            stroke={GUNAS_PALETTE.teal}
            strokeWidth={3.2}
            opacity={1 - lift}
          />
          <RajasStroke
            d={`M 320 540 C 660 ${540 - veer * 260}, 1020 ${540 + veer * 290}, 1660 ${540 - veer * 140}`}
            length={1800}
            progress={1}
            strokeWidth={8}
          />
          <SattvaCircle cx={rollX} cy={rollY} r={74} rimColor={GUNAS_PALETTE.turmeric} strokeWidth={3.5} />
        </svg>
      </>
    );
  }

  // One clock across the ocean cut. The nose of the first dolphin meets
  // the ball at f=91 of beat 58, on the actual spoken word "dolphins".
  if (beatId === 57 || beatId === 58) {
    const t = beatId === 57 ? localFrame - durFrames : localFrame;
    const arc = (u: number) => 4 * u * (1 - u);
    const phase = (t + 101) / 96;
    const u = Math.min(1, Math.max(0, (t - 91) / 30));
    const bx = t < 91 ? 270 + (t + 101) * 3.75 : 990 + 390 * u;
    const by = t < 91 ? 641 - 272 * arc(phase % 1) - 146 * ramp(t, 60, 91) : 495 + 170 * u - 252 * arc(u);
    const swell = (t + 101) * 0.72;
    const pullback = 1 + (0.28 * (128 - t)) / 229;
    const impact = ramp(t, -5, 27, 0, 1, Easing.out(Easing.quad));
    return (
      <>
        <PaperStage morningGlow={0.56} tealWash={0.33} idPrefix="tide" />
        <svg
          width="1920"
          height="1080"
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: '360px 510px',
            transform: `scale(${pullback})`,
          }}
        >
          <circle cx={1500} cy={305} r={150} fill="#EDBA76" opacity={0.68} />
          <path
            d="M0 525 Q205 412 475 539 T970 502 Q1295 365 1560 478 T1920 451 V675 H0Z"
            fill="#889e96"
            opacity=".47"
          />
          <path d="M0 580 Q325 510 670 581 T1310 558 T1920 576 V700 H0Z" fill="#4E7776" opacity=".62" />
          <DolphinOceanSVG
            ballX={bx}
            ballY={by}
            showBall={t < 121}
            showDolphins={t >= 65}
            dolphinProgress={ramp(t, 65, 117, 0, 1, Easing.linear)}
            splashProgress={ramp(t, 119, 129)}
            wavePhase={swell}
          />
          {t >= -5 && t < 27 && (
            <g transform="translate(630 676)" opacity={1 - impact} stroke="#F9F0D9" fill="none" strokeWidth={4}>
              <ellipse rx={24 + 155 * impact} ry={8 + 16 * impact} />
              <ellipse rx={16 + 80 * impact} ry={4 + 10 * impact} />
              {[-1, 1].map((side) => (
                <path
                  key={side}
                  d={`M${side * 75 * impact} ${-62 * arc(impact)} l${side * 14} -9`}
                  strokeLinecap="round"
                />
              ))}
            </g>
          )}
          {Array.from({ length: 20 }, (_, i) => (
            <path
              key={`sun-${i}`}
              stroke="#FFC980"
              opacity={0.35 + 0.21 * Math.sin(i * 9 + t * 0.07)}
              strokeWidth={3 + (i % 6)}
              strokeLinecap="round"
              d={`M${1475 - i * 5 + Math.sin(t * 0.05 + i * 3) * (30 + i * 4)} ${690 + i * 16} h${30 + i * 4}`}
            />
          ))}
          {Array.from({ length: 27 }, (_, i) => {
            const x = ((i * 181) % 1910) + Math.sin(i + t * 0.04) * 26;
            const y = 768 + ((i * 79) % 308);
            return (
              <path
                key={i}
                d={`M${x} ${y} q60 -9 122 0`}
                stroke="#A9CEC1"
                opacity={0.18 + 0.12 * Math.sin(t * 0.09 + i)}
                strokeWidth={3 + (i % 4)}
                fill="none"
              />
            );
          })}
        </svg>
      </>
    );
  }

  // Beat 59 (03:59.54, 4.72s): Guide restores gently beside steel tumbler; stroke steadies while moving
  if (beatId === 59) {
    const drop = ramp(localFrame, 0, 32, -240, 0, Easing.out(Easing.cubic));
    const phase = localFrame * 0.09;
    const pts = Array.from({ length: 18 }, (_, i) => {
      const x = 440 + i * 66;
      const y = 540 + Math.sin(i * 0.65 - phase) * 24;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.34} idPrefix="act6-b59" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <SteelTumbler cx={340} cy={620} scale={0.62} />
          <g transform={`translate(0, ${drop})`}>
            <line
              x1={440}
              y1={540}
              x2={1660}
              y2={540}
              stroke={GUNAS_PALETTE.teal}
              strokeWidth={3}
              strokeDasharray="8 6"
            />
          </g>
          <path d={pts} fill="none" stroke={GUNAS_PALETTE.vermilion} strokeWidth={8} strokeLinecap="round" />
        </svg>
      </>
    );
  }

  // Beat 60 (04:04.26, 6.20s, "your attention"): Steady movement along path as out-of-focus suburban traffic drifts past
  if (beatId === 60) {
    const drift = localFrame * 7.2;
    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.32} idPrefix="act6-b60" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g opacity={0.18}>
            <SuburbanTrainSVG x={1400 - (drift % 1800)} y={300} scale={0.65} length={820} />
            <SuburbanTrainSVG x={400 - ((drift * 0.7) % 1800)} y={780} scale={0.58} length={720} />
          </g>
          <line x1={120} y1={540} x2={1800} y2={540} stroke={GUNAS_PALETTE.vermilion} strokeWidth={9} />
          <SattvaCircle cx={960} cy={540} r={54} rimColor={GUNAS_PALETTE.turmeric} glow={0.58} />
        </svg>
      </>
    );
  }

  // Beat 61 (04:10.46, 8.50s): Folded exercise sheet passes from hand to hand, opens on teak desk, then lifts clear
  if (beatId === 61) {
    const pass = ramp(localFrame, 32, 93, 0, 1, Easing.inOut(Easing.cubic));
    const unfold = ramp(localFrame, 80, 155, 0.3, 1, Easing.out(Easing.cubic));
    const lift = ramp(localFrame, 175, durFrames - 6, 0, 1, Easing.inOut(Easing.cubic));
    const pageX = 620 + pass * 340;
    const pageY = 520 - lift * 640;

    return (
      <>
        <PaperStage indigoWash={0.06} morningGlow={0.38} idPrefix="act6-b61" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <rect
            x={160}
            y={200}
            width={1600}
            height={700}
            rx={10}
            fill="#B89772"
            stroke={GUNAS_PALETTE.ink}
            strokeWidth={2.5}
          />
          {localFrame < 100 && (
            <JointedHand
              x={440 + pass * 160}
              y={600}
              rotation={62}
              scale={1.1}
              curl={0.45}
              opacity={1 - ramp(localFrame, 68, 98)}
            />
          )}
          <g transform={`translate(${pageX}, ${pageY}) scale(${unfold}, 1)`}>
            <rect
              x={-220}
              y={-260}
              width={440}
              height={520}
              rx={6}
              fill={GUNAS_PALETTE.paperLight}
              stroke={GUNAS_PALETTE.ink}
              strokeWidth={2.8}
            />
            <text
              x={0}
              y={-175}
              textAnchor="middle"
              fill={GUNAS_PALETTE.indigo}
              fontFamily={GUNAS_FONTS.sans}
              fontSize={32}
              letterSpacing={2.5}
            >
              PRACTICES
            </text>
            {[0, 1, 2, 3, 4].map((l) => (
              <line
                key={l}
                x1={-165}
                y1={-105 + l * 65}
                x2={165}
                y2={-105 + l * 65}
                stroke={GUNAS_PALETTE.paperLine}
                strokeWidth={3}
              />
            ))}
          </g>
          <JointedHand x={1180} y={620 - lift * 520} rotation={-54} scale={1.15} curl={0.4} />
        </svg>
      </>
    );
  }

  // Beat 62 (04:18.96, 4.86s): Clear teak desk stays in frame; familiar opening patch of morning window light returns
  if (beatId === 62) {
    const lightIn = ramp(localFrame, 10, durFrames - 20, 0, 1, Easing.out(Easing.cubic));
    return (
      <>
        <PaperStage
          indigoWash={0.04}
          morningGlow={0.46 + lightIn * 0.36}
          glowX={1080}
          glowY={480}
          idPrefix="act6-b62"
        />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <rect
            x={160}
            y={200}
            width={1600}
            height={700}
            rx={10}
            fill="#B89772"
            stroke={GUNAS_PALETTE.ink}
            strokeWidth={2.5}
          />
          <ellipse cx={1340} cy={642} rx={116} ry={36} fill="none" stroke="#71442A" strokeWidth={6} opacity={0.25} />
          <SteelTumbler cx={1380} cy={536} scale={1.1} highlightShift={lightIn} />
          <polygon
            points={`${520 + 95 * lightIn},200 1320,200 1120,900 ${320 + 95 * lightIn},900`}
            fill="#FAF2DC"
            opacity={0.45 * lightIn}
          />
          <line x1={740} y1={200} x2={540} y2={900} stroke="#A3835E" strokeWidth={18} opacity={0.35 * lightIn} />
        </svg>
      </>
    );
  }

  // Beat 63 (04:23.82, 6.30s, "prior to discipline"): Ruled page peels cleanly off untouched open ivory ground
  if (beatId === 63) {
    const peel = ramp(localFrame, 18, durFrames - 28, 0, 1, Easing.inOut(Easing.cubic));
    return (
      <>
        <PaperStage indigoWash={0} morningGlow={0.32} idPrefix="act6-b63" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g opacity={peel}>
            <IndianGrilleWindowSVG x={270} y={305} w={1380} h={580} shadowShiftX={peel * 110} sunOpacity={0.29} />
            <SteelTumbler cx={720} cy={825} scale={0.86} highlightShift={peel} />
          </g>
          <g transform={`translate(${peel * 1650}, ${-peel * 280}) rotate(${peel * 8})`} opacity={1 - peel * 0.35}>
            <rect
              x={180}
              y={268}
              width={1560}
              height={652}
              fill={GUNAS_PALETTE.paperLight}
              fillOpacity={0.88}
              stroke={GUNAS_PALETTE.turmeric}
              strokeWidth={2.4}
            />
            {Array.from({ length: 9 }, (_, i) => (
              <line
                key={i}
                x1={220}
                y1={325 + i * 65}
                x2={1700}
                y2={325 + i * 65}
                stroke={GUNAS_PALETTE.indigoMist}
                strokeWidth={1.8}
                opacity={0.46}
              />
            ))}
          </g>
        </svg>
      </>
    );
  }

  // Beat 64 (04:30.12, 5.58s): Closed fist tries holding red thread; pulling tightens knot around all 3 gunas
  if (beatId === 64) {
    const pull = ramp(localFrame, 12, durFrames - 10, 0, 1, Easing.inOut(Easing.cubic));
    const tighten = 1 - pull * 0.52;

    return (
      <>
        <PaperStage indigoWash={0.04} morningGlow={0.26} idPrefix="act6-b64" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g transform={`translate(1140, 540) scale(${tighten}) translate(-1140, -540)`}>
            <SattvaCircle cx={1010} cy={540} r={66} rimColor={GUNAS_PALETTE.indigo} />
            <TamasStamp x={1260} y={540} size={108} press={1} />
            <ellipse
              cx={1135}
              cy={540}
              rx={210}
              ry={120}
              fill="none"
              stroke={GUNAS_PALETTE.vermilion}
              strokeWidth={9}
            />
            <ellipse
              cx={1135}
              cy={540}
              rx={170}
              ry={95}
              fill="none"
              stroke={GUNAS_PALETTE.vermilionDark}
              strokeWidth={7}
            />
          </g>
          <line
            x1={1140 - 215 * tighten}
            y1={540}
            x2={520 - pull * 130}
            y2={540}
            stroke={GUNAS_PALETTE.vermilion}
            strokeWidth={9}
          />
          <JointedHand x={490 - pull * 130} y={565} rotation={88} scale={1.25} curl={0.96} />
        </svg>
      </>
    );
  }

  // Beat 65 (04:35.70, 3.60s, "absolute clarity"): Hand opens gently; camera move reveals translucent gunas acetate floating above untouched paper
  if (beatId === 65) {
    const open = ramp(localFrame, 0, 34, 0.96, 0.12, Easing.out(Easing.cubic));
    const parallax = ramp(localFrame, 30, durFrames - 6, 0, 1, Easing.inOut(Easing.cubic));

    return (
      <>
        <PaperStage indigoWash={0.01} morningGlow={0.32} idPrefix="act6-b65" />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <polygon
            points="180,690 1740,690 1840,920 80,920"
            fill={GUNAS_PALETTE.paperLight}
            stroke={GUNAS_PALETTE.turmeric}
            strokeWidth={2.5}
          />
          <g transform={`translate(${parallax * 140}, ${-parallax * 165})`}>
            <polygon
              points="380,430 1560,430 1630,610 310,610"
              fill={GUNAS_PALETTE.paperLight}
              fillOpacity={0.36}
              stroke={GUNAS_PALETTE.teal}
              strokeWidth={2.2}
              strokeDasharray="8 6"
            />
            <SattvaCircle cx={740} cy={520} r={54} rimColor={GUNAS_PALETTE.indigo} />
            <RajasStroke d="M 810 520 Q 930 450 1050 520" length={320} progress={1} strokeWidth={8} />
            <TamasStamp x={1190} y={520} size={92} press={1} />
          </g>
          <JointedHand x={380} y={620} rotation={24} scale={1.1} curl={open} />
        </svg>
      </>
    );
  }

  // Beat 66 (04:39.30, 4.26s, "never part of their play"): Elevated transparent layer slides completely off untouched paper
  const slideOff = ramp(localFrame, 6, 86, 0, 1620, Easing.inOut(Easing.cubic));
  return (
    <>
      <PaperStage indigoWash={0} morningGlow={0.34} idPrefix="act6-b66" />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <polygon
          points="180,690 1740,690 1840,920 80,920"
          fill={GUNAS_PALETTE.paperLight}
          stroke={GUNAS_PALETTE.turmeric}
          strokeWidth={2.5}
        />
        <g transform={`translate(${140 + slideOff}, -165)`}>
          <polygon
            points="380,430 1560,430 1630,610 310,610"
            fill={GUNAS_PALETTE.paperLight}
            fillOpacity={0.36}
            stroke={GUNAS_PALETTE.teal}
            strokeWidth={2.2}
          />
          <SattvaCircle cx={740} cy={520} r={54} rimColor={GUNAS_PALETTE.indigo} />
          <RajasStroke d="M 810 520 Q 930 450 1050 520" length={320} progress={1} strokeWidth={8} />
          <TamasStamp x={1190} y={520} size={92} press={1} />
        </g>
      </svg>
    </>
  );
};

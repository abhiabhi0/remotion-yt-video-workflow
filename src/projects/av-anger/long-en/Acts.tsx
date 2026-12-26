import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from 'remotion';
import {
  ArchivalPortraitCard,
  EditorialLabel,
  ImpulseGapOverlay,
  IvoryPaperGround,
  LoopRingsOverlay,
  ShadowSweepOverlay,
  TriadCornerCue,
  TriadIcon,
  UnderlinedWord,
} from './editorial';
import { ChatOverlay, CinemaVignette, GradedVideo } from './primitives';
import { ANGER_FONTS, ANGER_PALETTE, EASE_ARRIVE, FULL_CUES, msToFrames } from './theme';
import { KenBurnsImage, ShotTransition } from './transitions';

const s = (from: number, end: number) => ({
  from,
  dur: Math.max(1, end - from),
});

/** S06 quote card: "It is absurd to say that." */
const Q10Card: React.FC<{ underlineAt: number }> = ({ underlineAt }) => {
  const frame = useCurrentFrame();
  const answer = FULL_CUES.s0601Quote - FULL_CUES.s0503Margin;
  const enter = interpolate(frame, [answer, answer + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });
  return (
    <IvoryPaperGround>
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          padding: '0 180px',
          gap: 28,
        }}
      >
        <div
          style={{
            fontFamily: ANGER_FONTS.sans,
            fontSize: 36,
            fontWeight: 500,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            color: '#6A5B47',
          }}
        >
          Sri Aurobindo · Elements of Yoga · I.7
        </div>
        <div
          style={{
            fontFamily: ANGER_FONTS.serif,
            fontSize: 102,
            fontWeight: 600,
            lineHeight: 1.08,
            color: '#1C1916',
            opacity: enter,
            transform: `translateY(${(1 - enter) * 14}px)`,
          }}
        >
          “It is{' '}
          <UnderlinedWord startAt={underlineAt} darkInk dur={18}>
            absurd
          </UnderlinedWord>{' '}
          to say that.”
        </div>
      </AbsoluteFill>
    </IvoryPaperGround>
  );
};

/**
 * S15 quote card: Q26 question -> Q27 progressive clauses with exact word-synced underlines
 * and quiet Triad ink mini-markers developing beside the header as each clause arrives.
 */
const Q26Q27Card: React.FC<{
  q27At: number;
  aspireAt: number;
  rejectAt: number;
  callAt: number;
}> = ({ q27At, aspireAt, rejectAt, callAt }) => {
  const frame = useCurrentFrame();
  const showQ27 = frame >= q27At;
  const pQ26 = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });
  const pQ27 = interpolate(frame, [q27At, q27At + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });
  const pClause2 = interpolate(frame, [rejectAt - 5, rejectAt + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });
  const pClause3 = interpolate(frame, [callAt - 5, callAt + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });

  return (
    <IvoryPaperGround>
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          padding: '0 172px',
          gap: 30,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: 1520,
          }}
        >
          <div
            style={{
              fontFamily: ANGER_FONTS.sans,
              fontSize: 36,
              fontWeight: 500,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: '#6A5B47',
            }}
          >
            Sri Aurobindo · Elements of Yoga · I.10
          </div>
          {showQ27 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div style={{ opacity: frame >= aspireAt - 4 ? 0.9 : 0.16 }}>
                <TriadIcon index={1} size={48} startAt={aspireAt} />
              </div>
              <div style={{ opacity: frame >= rejectAt - 4 ? 0.9 : 0.16 }}>
                <TriadIcon index={2} size={48} startAt={rejectAt} />
              </div>
              <div style={{ opacity: frame >= callAt - 4 ? 0.9 : 0.16 }}>
                <TriadIcon index={3} size={48} startAt={callAt} />
              </div>
            </div>
          ) : null}
        </div>

        {!showQ27 ? (
          <div
            style={{
              fontFamily: ANGER_FONTS.serif,
              fontSize: 78,
              fontWeight: 600,
              lineHeight: 1.16,
              color: '#1C1916',
              maxWidth: 1530,
              opacity: pQ26,
              transform: `translateY(${(1 - pQ26) * 14}px)`,
            }}
          >
            “Who is able to reject the lower nature fully?
          </div>
        ) : (
          <div
            style={{
              fontFamily: ANGER_FONTS.serif,
              fontSize: 72,
              fontWeight: 600,
              lineHeight: 1.28,
              color: '#1C1916',
              maxWidth: 1520,
              opacity: pQ27,
              transform: `translateY(${(1 - pQ27) * 12}px)`,
            }}
          >
            All one can do is to{' '}
            <UnderlinedWord startAt={aspireAt} darkInk dur={18}>
              aspire
            </UnderlinedWord>
            <span style={{ opacity: pClause2 }}>
              {' '}
              and{' '}
              <UnderlinedWord startAt={rejectAt} darkInk dur={18}>
                reject
              </UnderlinedWord>{' '}
              the lower impulses
            </span>
            <span style={{ opacity: pClause3 }}>
              {' '}
              and{' '}
              <UnderlinedWord startAt={callAt} darkInk dur={20}>
                call in
              </UnderlinedWord>{' '}
              the Divine to do the rest.”
            </span>
          </div>
        )}
      </AbsoluteFill>
    </IvoryPaperGround>
  );
};

/** S16 minimalist Triad overview on ivory paper — zero bullets, zero boxes. */
const TriadOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const labelP = interpolate(frame, [FULL_CUES.w345Three - FULL_CUES.s1601Triad, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });
  return (
    <IvoryPaperGround>
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          gap: 132,
          flexDirection: 'row',
        }}
      >
        {[
          { idx: 1 as const, label: 'Aspire', start: 0 },
          { idx: 2 as const, label: 'Reject', start: 12 },
          { idx: 3 as const, label: 'Ask for help', start: 24 },
        ].map((item) => (
          <div
            key={item.idx}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 28,
            }}
          >
            <TriadIcon index={item.idx} size={148} startAt={item.start} />
            <div
              style={{
                fontFamily: ANGER_FONTS.serif,
                fontSize: 56,
                fontWeight: 600,
                color: '#2A2520',
                opacity: labelP,
                letterSpacing: '0.01em',
              }}
            >
              {item.label}
            </div>
          </div>
        ))}
      </AbsoluteFill>
    </IvoryPaperGround>
  );
};

/** S24.03 Philosophical climax: Q42 over bespoke non-human dawn doorway & brass diya (REP-11). */
const UnionClimax: React.FC<{ durationInFrames: number; underlineAt: number }> = ({
  durationInFrames,
  underlineAt,
}) => {
  const frame = useCurrentFrame();
  const reveal = FULL_CUES.s2403Union - FULL_CUES.s2402Folio;
  const enter = interpolate(frame, [reveal, reveal + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ARRIVE,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: ANGER_PALETTE.charcoal }}>
      <KenBurnsImage
        src="av-anger/long-en/assets/images/rep/rep-11-union-doorway-diya.jpg"
        grade="grace"
        durationInFrames={durationInFrames}
        startScale={1.085}
        endScale={1.025}
        startX={-0.4}
        endX={0.6}
        focalPoint={{ x: 62, y: 54 }}
      />
      {/* Deep teal shadow scrim on left third so Q42 sits cleanly without blocking doorway or diya */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(90deg, rgba(12,20,22,0.88) 0%, rgba(12,20,22,0.68) 40%, rgba(12,20,22,0.08) 68%, rgba(12,20,22,0) 100%)',
          pointerEvents: 'none',
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'flex-start',
          paddingLeft: 120,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            maxWidth: 740,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          <div
            style={{
              fontFamily: ANGER_FONTS.sans,
              fontSize: 32,
              fontWeight: 500,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: ANGER_PALETTE.gold,
            }}
          >
            Sri Aurobindo · Elements of Yoga · I.12
          </div>
          <div
            style={{
              opacity: enter,
              fontFamily: ANGER_FONTS.serif,
              fontSize: 78,
              fontWeight: 600,
              lineHeight: 1.16,
              color: ANGER_PALETTE.ivory,
              textShadow: '0 2px 26px rgba(0,0,0,0.42)',
            }}
          >
            “To be in{' '}
            <UnderlinedWord startAt={underlineAt} darkInk={false} dur={24}>
              full union
            </UnderlinedWord>{' '}
            with the Divine is the final aim.”
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Transition lengths (ms -> frames @ 30 fps) — every seam individually directed
const T_S0702B_FOCUS = msToFrames(350); // 10f focus settle -> warm desk lamp
const T_S0801A_DISS = msToFrames(500); // 15f dissolve lamp -> book pages
const T_S0801B_LUM = msToFrames(750); // 22f golden dawn luminance -> mountain sunrise
const T_S0802A_DISS = msToFrames(550); // 16f dissolve horizon -> window reflection
const T_S0802B_FOCUS = msToFrames(650); // 20f focus settle -> offerings
const T_S0901_LUM = msToFrames(700); // 21f luminance dawn -> sunrise walk
const T_S1001A_DISS = msToFrames(650); // 20f dissolve -> steady diya
const T_S1001B_DISS = msToFrames(600); // 18f dissolve -> water reflection
const T_S1001C_LUM = msToFrames(500); // 15f reflection to the room
const T_S1201_DISS = msToFrames(550); // 16f dissolve -> draft flame
const T_S1202_DISS = msToFrames(350); // 10f dissolve -> resolve pages
const T_S1401_FOCUS = msToFrames(300); // 9f focus drop -> tired stillness
const T_S1901_DISS = msToFrames(250); // 8f quick dissolve -> restless
const T_S2002_DISS = msToFrames(400); // 12f dissolve -> ember coals beneath restraint
const T_S2101_LUM = msToFrames(750); // 22f luminance -> folded palms
const T_S2102A_DISS = msToFrames(600); // 18f dissolve -> votive bells
const T_S2102B_FOCUS = msToFrames(600); // 18f focus settle -> offerings
const T_S2201_LUM = msToFrames(950); // 28f brass lamp -> Divine Grace
const T_S2202A_DISS = msToFrames(550); // 16f dissolve -> fluttering book
const T_S2202B_LUM = msToFrames(500); // 15f book to puja
const T_S2203_DISS = msToFrames(650); // 20f dissolve -> aarti
const T_S2301A_DISS = msToFrames(600); // 18f dissolve -> morning cup
const T_S2303_DISS = msToFrames(700); // 21f dissolve -> settling water
const T_S2401_FOCUS = msToFrames(600); // 18f focus -> horizon doorway anticipation
const T_S2402_DISS = msToFrames(450); // 14f fade to I.12 doorway

const T_S2601_DISS = msToFrames(750); // 22f dissolve -> greater journey sky
const T_S2703_LUM = msToFrames(450); // 14f luminance breakthrough -> steady diya memory
const T_S2704_DISS = msToFrames(350); // 10f dissolve -> pause before action
const T_S2902_DISS = msToFrames(350); // 10f dissolve -> composer clears
const T_S3001_DISS = msToFrames(450); // 14f dissolve -> phone reaction
const T_S3101_LUM = msToFrames(400); // 12f from lowered gaze into dark soil

// =====================================================================
// ACT 2 · S05–S06 · Sri Aurobindo's Unexpected Answer (trimmed 33.482–51.038s)
// =====================================================================
export const Act2Answer: React.FC = () => {
  const s5_1 = s(FULL_CUES.s0501Folio, FULL_CUES.s0502Threshold);
  const s5_2 = s(FULL_CUES.s0502Threshold, FULL_CUES.s0503Margin);
  const s5_3 = s(FULL_CUES.s0503Margin, FULL_CUES.s0701Wick);
  return (
    <>
      <Sequence
        from={s5_1.from}
        durationInFrames={s5_1.dur}
        premountFor={30}
        name="S05.01 Sri Aurobindo (FOLIO)"
      >
        <ShotTransition mode="hard">
          <ArchivalPortraitCard
            src="av-anger/long-en/assets/images/rep/rep-06-sri-aurobindo.jpg"
            citation="book"
            durationInFrames={s5_1.dur}
            labelAt={FULL_CUES.w69Elements - s5_1.from}
            kb={{ startScale: 1.08, endScale: 1.02, focalPoint: { x: 46, y: 26 } }}
          />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s5_2.from}
        durationInFrames={s5_2.dur}
        premountFor={30}
        name="S05.02 Doorway (THRESHOLD)"
      >
        <ShotTransition mode="hard">
          <KenBurnsImage
            src="av-anger/long-en/assets/images/s3b/s05-doorway-threshold.jpg"
            grade="peaceDeep"
            durationInFrames={s5_2.dur}
            startScale={1.03}
            endScale={1.11}
            startY={0.8}
            endY={-0.5}
            focalPoint={{ x: 46, y: 52 }}
          />
          <EditorialLabel copy="threshold" align="left" scrim="left" fontSize={72} appearAt={10} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s5_3.from}
        durationInFrames={s5_3.dur}
        premountFor={30}
        name="S05–06 Written answer"
      >
        <ShotTransition mode="hard">
          <Q10Card underlineAt={FULL_CUES.w97Absurd - s5_3.from} />
        </ShotTransition>
      </Sequence>
    </>
  );
};

// =====================================================================
// ACT 3 · S07–S11 · Readiness & Inner Aspiration (trimmed 51.038–122.562s)
// =====================================================================
export const Act3Aspiration: React.FC = () => {
  const s7_1 = s(FULL_CUES.s0701Wick, FULL_CUES.s0702Unease);
  const s7_2a = s(FULL_CUES.s0702Unease, FULL_CUES.s0702bQuestion);
  const s7_2b = s(FULL_CUES.s0702bQuestion, FULL_CUES.s0801Book);
  const s8_1a = s(FULL_CUES.s0801Book, FULL_CUES.s0801bHorizon);
  const s8_1b = s(FULL_CUES.s0801bHorizon, FULL_CUES.s0802Reflect);
  const s8_2a = s(FULL_CUES.s0802Reflect, FULL_CUES.s0802bMist);
  const s8_2b = s(FULL_CUES.s0802bMist, FULL_CUES.s0901Enter);
  const s9_1 = s(FULL_CUES.s0901Enter, FULL_CUES.s1001Flame);
  const s10_1a = s(FULL_CUES.s1001Flame, FULL_CUES.s1001bReflect);
  const s10_1b = s(FULL_CUES.s1001bReflect, FULL_CUES.s1001cLonging);
  const s10_1c = s(FULL_CUES.s1001cLonging, FULL_CUES.s1101Cite);
  const s11_1 = s(FULL_CUES.s1101Cite, FULL_CUES.w222Happy);
  const s11_h = s(FULL_CUES.w222Happy, FULL_CUES.w223Angry);
  const s11_a = s(FULL_CUES.w223Angry, FULL_CUES.w225Sorrowful);

  const s11_f = s(FULL_CUES.w225Sorrowful, FULL_CUES.s1201Lean);

  return (
    <>
      {/* Hard tonal match cut from dark final period straight to dark carbon wick tip */}
      <Sequence
        from={s7_1.from}
        durationInFrames={s7_1.dur}
        premountFor={30}
        name="S07.01 Macro Wick"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/s3b/s07-wick-light.mp4"
          grade="flame"
          trimBeforeSec={1.0}
          durationInFrames={s7_1.dur}
        />
        <CinemaVignette strength={0.34} />
      </Sequence>

      {/* Split S07.02: keeps s19-tense-awake well under 6.5s (zero pink glow after 9.8s!) */}
      <Sequence
        from={s7_2a.from}
        durationInFrames={s7_2a.dur + T_S0702B_FOCUS}
        premountFor={30}
        name="S07.02a Unease"
      >
        <ShotTransition mode="hard">
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s19-tense-awake.mp4"
            grade="regret"
            trimBeforeSec={0.5}
            durationInFrames={s7_2a.dur + T_S0702B_FOCUS}
            tintColor="rgba(23,56,58,0.22)"
          />
          <CinemaVignette strength={0.5} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s7_2b.from}
        durationInFrames={s7_2b.dur + T_S0801A_DISS}
        premountFor={30}
        name="S07.02b Quiet Lamp"
      >
        <ShotTransition mode="focus" durationFrames={T_S0702B_FOCUS}>
          <KenBurnsImage
            src="av-anger/long-en/assets/images/s4c/s4c-desk-lamp.jpg"
            grade="peaceDeep"
            durationInFrames={s7_2b.dur + T_S0801A_DISS}
            startScale={1.05}
            endScale={1.13}
            startX={-1.5}
            endX={0.8}
            focalPoint={{ x: 58, y: 48 }}
          />
          <CinemaVignette strength={0.38} />
        </ShotTransition>
      </Sequence>

      {/* Split S08.01: turning book pages -> expansive mountain sunrise */}
      <Sequence
        from={s8_1a.from}
        durationInFrames={s8_1a.dur + T_S0801B_LUM}
        premountFor={30}
        name="S08.01a Open Pages (I.1–6)"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S0801A_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s08-book-pages.mp4"
            grade="peaceDeep"
            trimBeforeSec={2.5}
            durationInFrames={s8_1a.dur + T_S0801B_LUM}
          />
          <CinemaVignette strength={0.4} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s8_1b.from}
        durationInFrames={s8_1b.dur + T_S0802A_DISS}
        premountFor={30}
        name="S08.01b Beyond Foreseeing"
      >
        <ShotTransition mode="luminance" durationFrames={T_S0801B_LUM}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s4c/s4c-mountain-dawn.mp4"
            grade="grace"
            trimBeforeSec={0.5}
            durationInFrames={s8_1b.dur + T_S0802A_DISS}
          />
          <CinemaVignette strength={0.3} />
        </ShotTransition>
      </Sequence>

      {/* Orig 01:25 fix: eliminated 15.87s duplicate sunrise walk with distinct semantic beats! */}
      <Sequence
        from={s8_2a.from}
        durationInFrames={s8_2a.dur + T_S0802B_FOCUS}
        premountFor={30}
        name="S08.02a Own Reflection"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S0802A_DISS}>
          <KenBurnsImage
            src="av-anger/long-en/assets/images/s4c/s4c-window-reflection.jpg"
            grade="regret"
            durationInFrames={s8_2a.dur + T_S0802B_FOCUS}
            startScale={1.08}
            endScale={1.13}
            startX={-1.8}
            endX={1.4}
            focalPoint={{ x: 48, y: 42 }}
          />
          <CinemaVignette strength={0.46} tint="14, 22, 24" />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s8_2b.from}
        durationInFrames={s8_2b.dur + T_S0901_LUM}
        premountFor={30}
        name="S08.02b Barely Begun (Mist)"
      >
        <ShotTransition mode="focus" durationFrames={T_S0802B_FOCUS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s4c/s4c-mist-forest.mp4"
            grade="peaceDeep"
            trimBeforeSec={4.0}
            durationInFrames={s8_2b.dur + T_S0901_LUM}
          />
          <CinemaVignette strength={0.34} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s9_1.from}
        durationInFrames={s9_1.dur + T_S1001A_DISS}
        premountFor={30}
        name="S09.01 Practice Develops"
      >
        <ShotTransition mode="luminance" durationFrames={T_S0901_LUM}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s08-step-sunrise.mp4"
            grade="grace"
            trimBeforeSec={8.0}
            durationInFrames={s9_1.dur + T_S1001A_DISS}
          />
          <CinemaVignette strength={0.3} />
        </ShotTransition>
      </Sequence>

      {/* Orig 01:43 fix: split 15.47s static diya hold into 3 poetic semantic beats! */}
      <Sequence
        from={s10_1a.from}
        durationInFrames={s10_1a.dur + T_S1001B_DISS}
        premountFor={30}
        name="S10.01a Aspiration Flame"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S1001A_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/rep/rep-07-diya-flame.mp4"
            grade="flame"
            trimBeforeSec={48.0}
            durationInFrames={s10_1a.dur + T_S1001B_DISS}
          />
          <EditorialLabel
            copy="aspiration"
            align="right"
            fontSize={80}
            appearAt={FULL_CUES.w186Aspiration - s10_1a.from}
            scrim="right"
          />
          <CinemaVignette strength={0.28} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s10_1b.from}
        durationInFrames={s10_1b.dur + T_S1001C_LUM}
        premountFor={30}
        name="S10.01b Dawn Reflection"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S1001B_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s4c/s4c-water-reflection.mp4"
            grade="grace"
            trimBeforeSec={6.0}
            durationInFrames={s10_1b.dur + T_S1001C_LUM}
          />
          <CinemaVignette strength={0.28} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s10_1c.from}
        durationInFrames={s10_1c.dur}
        premountFor={30}
        name="S10.01c Deeper Reality"
      >
        <ShotTransition mode="luminance" durationFrames={T_S1001C_LUM}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s04-doubt-window.mp4"
            grade="peaceDeep"
            trimBeforeSec={0.2}
            durationInFrames={s10_1c.dur}
          />
          <CinemaVignette strength={0.28} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s11_1.from}
        durationInFrames={s11_1.dur}
        premountFor={30}
        name="S11.01 Sri Aurobindo Writing (I.2)"
      >
        <ShotTransition mode="hard">
          <ArchivalPortraitCard
            src="av-anger/long-en/assets/images/s3b/s11-sri-aurobindo-write.jpg"
            citation="recognition"
            durationInFrames={s11_1.dur}
            kb={{
              startScale: 1.02,
              endScale: 1.09,
              startX: -1.0,
              endX: 0.9,
              focalPoint: { x: 52, y: 32 },
            }}
          />
        </ShotTransition>
      </Sequence>

      {/* Brief crisp emotional triptych (motivated HARD cuts): happy -> angry -> sorrowful */}
      <Sequence from={s11_h.from} durationInFrames={s11_h.dur} premountFor={30} name="S11.03 Happy">
        <GradedVideo
          src="av-anger/long-en/assets/videos/s3b/s23-morning-cup.mp4"
          grade="peaceWarm"
          trimBeforeSec={2.0}
          durationInFrames={s11_h.dur}
        />
      </Sequence>
      <Sequence from={s11_a.from} durationInFrames={s11_a.dur} premountFor={30} name="S11.04 Angry">
        <KenBurnsImage
          src="av-anger/long-en/assets/images/rep/rep-04-anger-fist.jpg"
          grade="anger"
          durationInFrames={s11_a.dur}
          startScale={1.08}
          endScale={1.14}
          focalPoint={{ x: 50, y: 42 }}
        />
      </Sequence>
      <Sequence
        from={s11_f.from}
        durationInFrames={s11_f.dur + T_S1201_DISS}
        premountFor={30}
        name="S11.05–06 Recognition"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/s3b/s11-rain-window.mp4"
          grade="regret"
          playbackRate={0.88}
          durationInFrames={s11_f.dur + T_S1201_DISS}
        />
        <EditorialLabel
          copy="feeling"
          align="center"
          fontSize={86}
          appearAt={FULL_CUES.w234YouFeelIt - s11_f.from}
        />
        <CinemaVignette strength={0.3} />
      </Sequence>
    </>
  );
};

// =====================================================================
// ACT 4 · S12–S14 · Repeated Struggle & Limit (trimmed 122.562–156.758s)
// =====================================================================
export const Act4Cycle: React.FC = () => {
  const s12_1 = s(FULL_CUES.s1201Lean, FULL_CUES.s1202Resolve);
  const s12_2 = s(FULL_CUES.s1202Resolve, FULL_CUES.s1203Ring);
  const s12_3 = s(FULL_CUES.s1203Ring, FULL_CUES.s1301Tap);
  const s13_1 = s(FULL_CUES.s1301Tap, FULL_CUES.s1302Fall);
  const s13_2 = s(FULL_CUES.s1302Fall, FULL_CUES.s1303Vow);
  const s13_3 = s(FULL_CUES.s1303Vow, FULL_CUES.s1304Ring2);
  const s13_4 = s(FULL_CUES.s1304Ring2, FULL_CUES.s1305Repeat);
  const s13_5 = s(FULL_CUES.s1305Repeat, FULL_CUES.s1401Tired);
  const s14_1 = s(FULL_CUES.s1401Tired, FULL_CUES.s1501Return);

  return (
    <>
      <Sequence
        from={s12_1.from}
        durationInFrames={s12_1.dur + T_S1202_DISS}
        premountFor={30}
        name="S12.01 Draft Flame (LEAN)"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S1201_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/rep/rep-07-diya-flame.mp4"
            grade="flame"
            trimBeforeSec={9.0}
            durationInFrames={s12_1.dur + T_S1202_DISS}
          />
          <CinemaVignette strength={0.34} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s12_2.from}
        durationInFrames={s12_2.dur}
        premountFor={30}
        name="S12.02 Resolve"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S1202_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s08-book-pages.mp4"
            grade="peaceDeep"
            trimBeforeSec={9.5}
            durationInFrames={s12_2.dur}
          />
          <CinemaVignette strength={0.44} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s12_3.from}
        durationInFrames={s12_3.dur}
        premountFor={30}
        name="S12.03 Single Loop Ring"
      >
        <ShotTransition mode="hard">
          <KenBurnsImage
            src="av-anger/long-en/assets/images/s3b/s12-dark-wood.jpg"
            grade="wood"
            durationInFrames={s12_3.dur}
            startScale={1.08}
            endScale={1.08}
            startX={0}
            endX={0}
            focalPoint={{ x: 50, y: 50 }}
          />
          <LoopRingsOverlay startAt={10} />
        </ShotTransition>
      </Sequence>

      {/* Faster rhythmic callback (crisp HARD cuts): anger -> regret -> vow -> double ring -> repeat! */}
      <Sequence
        from={s13_1.from}
        durationInFrames={s13_1.dur}
        premountFor={30}
        name="S13.01 Tap Again"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/rep/rep-09-refuse-phone.mp4"
          grade="conflict"
          trimBeforeSec={3.0}
          durationInFrames={s13_1.dur}
        />
        <ChatOverlay mode="reply" sendAt={FULL_CUES.w263Angry - s13_1.from} />
      </Sequence>

      <Sequence
        from={s13_2.from}
        durationInFrames={s13_2.dur}
        premountFor={30}
        name="S13.02 Regret Again"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/rep/rep-05-regret.mp4"
          grade="regret"
          trimBeforeSec={8.0}
          durationInFrames={s13_2.dur}
          scaleRange={[1.05, 1.08]}
        />
      </Sequence>

      <Sequence from={s13_3.from} durationInFrames={s13_3.dur} premountFor={30} name="S13.03 Vow">
        <KenBurnsImage
          src="av-anger/long-en/assets/images/s3b/s18-phone-flatlay.jpg"
          grade="regret"
          durationInFrames={s13_3.dur}
          startScale={1.14}
          endScale={1.06}
          startX={1.2}
          endX={-0.6}
          focalPoint={{ x: 32, y: 38 }}
        />
        <CinemaVignette strength={0.52} />
      </Sequence>

      <Sequence
        from={s13_4.from}
        durationInFrames={s13_4.dur}
        premountFor={30}
        name="S13.04 Double Loop Ring"
      >
        <KenBurnsImage
          src="av-anger/long-en/assets/images/s3b/s12-dark-wood.jpg"
          grade="wood"
          durationInFrames={s13_4.dur}
          startScale={1.08}
          endScale={1.08}
          focalPoint={{ x: 50, y: 50 }}
        />
        <LoopRingsOverlay doubleRing secondRingAt={14} />
      </Sequence>

      <Sequence
        from={s13_5.from}
        durationInFrames={s13_5.dur + T_S1401_FOCUS}
          premountFor={75}
        name="S13.05 Repeat Mistake"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/rep/rep-09-refuse-phone.mp4"
          grade="conflict"
          trimBeforeSec={6.0}
            studioPoster="av-anger/long-en/assets/images/astra/phone-180.jpg"
          durationInFrames={s13_5.dur + T_S1401_FOCUS}
        />
        <ChatOverlay mode="reply" sendAt={FULL_CUES.w289Same - s13_5.from} />
      </Sequence>

      <Sequence
        from={s14_1.from}
        durationInFrames={s14_1.dur}
        premountFor={30}
        name="S14.01 Exhaustion (TIRED)"
      >
        <ShotTransition mode="focus" durationFrames={T_S1401_FOCUS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/rep/rep-08-struggle.mp4"
            grade="regret"
            trimBeforeSec={0.4}
            durationInFrames={s14_1.dur}
            tintColor="rgba(18,22,26,0.04)"
          />
          <CinemaVignette strength={0.54} />
        </ShotTransition>
      </Sequence>
    </>
  );
};

// =====================================================================
// ACT 5 · S15–S21 · Written Reply & Three Aspects (trimmed 156.758–219.975s)
// =====================================================================
export const Act5ThreeAspects: React.FC = () => {
  const s15_1 = s(FULL_CUES.s1501Return, FULL_CUES.s1502Q26);
  const s15_q = s(FULL_CUES.s1502Q26, FULL_CUES.s1601Triad);
  const s16_1 = s(FULL_CUES.s1601Triad, FULL_CUES.s1701Shelter);
  const s17_1 = s(FULL_CUES.s1701Shelter, FULL_CUES.s1801Reject);
  const s18_1 = s(FULL_CUES.s1801Reject, FULL_CUES.s1901Tense);
  const s19_1 = s(FULL_CUES.s1901Tense, FULL_CUES.s1902Hover);
  const s19_2 = s(FULL_CUES.s1902Hover, FULL_CUES.s2002Ember);
  const s20_2 = s(FULL_CUES.s2002Ember, FULL_CUES.s2101Ask);
  const s21_1 = s(FULL_CUES.s2101Ask, FULL_CUES.s2102Limit);
  const s21_2a = s(FULL_CUES.s2102Limit, FULL_CUES.s2102bWillpower);
  const s21_2b = s(FULL_CUES.s2102bWillpower, FULL_CUES.s2201Grace);

  return (
    <>
      <Sequence
        from={s15_1.from}
        durationInFrames={s15_1.dur}
        premountFor={30}
        name="S15.01 Sri Aurobindo (I.10)"
      >
        <ShotTransition mode="hard">
          <ArchivalPortraitCard
            src="av-anger/long-en/assets/images/s3b/s11-sri-aurobindo-write.jpg"
            citation="effort"
            durationInFrames={s15_1.dur}
            kb={{
              startScale: 1.1,
              endScale: 1.03,
              startX: 0.8,
              endX: -0.8,
              focalPoint: { x: 56, y: 36 },
            }}
          />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s15_q.from}
        durationInFrames={s15_q.dur}
        premountFor={30}
        name="S15.02–03 Q26 & Q27 Clauses"
      >
        <ShotTransition mode="hard">
          <Q26Q27Card
            q27At={FULL_CUES.s1503Q27 - s15_q.from}
            aspireAt={FULL_CUES.w328Aspire - s15_q.from}
            rejectAt={FULL_CUES.w330Reject - s15_q.from}
            callAt={FULL_CUES.w335Call - s15_q.from}
          />
        </ShotTransition>
      </Sequence>

      {/* Hard cut on continuous ivory paper */}
      <Sequence
        from={s16_1.from}
        durationInFrames={s16_1.dur}
        premountFor={30}
        name="S16.01 Three Aspects (TRIAD)"
      >
        <TriadOverview />
      </Sequence>

      {/* Aspect 1: Keep aspiration alive */}
      <Sequence
        from={s17_1.from}
        durationInFrames={s17_1.dur}
        premountFor={30}
        name="S17.01 Aspect 1: Aspiration"
      >
        <ShotTransition mode="hard">
          <GradedVideo
            src="av-anger/long-en/assets/videos/rep/rep-07-diya-flame.mp4"
            grade="flame"
            trimBeforeSec={24}
            durationInFrames={s17_1.dur}
          />
          <TriadCornerCue index={1} appearAt={FULL_CUES.w357Aspiration - s17_1.from} />
          <CinemaVignette strength={0.34} />
        </ShotTransition>
      </Sequence>

      {/* Aspect 2: Hard contrast cut from warm flame to cool slate flat-lay */}
      <Sequence
        from={s18_1.from}
        durationInFrames={s18_1.dur + T_S1901_DISS}
        premountFor={30}
        name="S18.01 Aspect 2: Reject Impulse"
      >
        <KenBurnsImage
          src="av-anger/long-en/assets/images/s3b/s18-phone-flatlay.jpg"
          grade="conflict"
          durationInFrames={s18_1.dur + T_S1901_DISS}
          startScale={1.03}
          endScale={1.06}
          focalPoint={{ x: 46, y: 48 }}
        />
        <ImpulseGapOverlay startAt={FULL_CUES.w368Reject - s18_1.from} />
        <TriadCornerCue index={2} appearAt={FULL_CUES.w368Reject - s18_1.from} />
      </Sequence>

      <Sequence
        from={s19_1.from}
        durationInFrames={s19_1.dur}
        premountFor={30}
        name="S19.01 Urge (Restless)"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S1901_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s19-tense-awake.mp4"
            grade="conflict"
            trimBeforeSec={9.5}
            durationInFrames={s19_1.dur}
          />
          <CinemaVignette strength={0.5} />
        </ShotTransition>
      </Sequence>

      {/* The reply stays visible across the sentence boundary, then vanishes without delivery. */}
      <Sequence
        from={s19_2.from}
        durationInFrames={s19_2.dur + T_S2002_DISS}
        premountFor={30}
        name="S19–20 Unsent reply"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/rep/rep-09-refuse-phone.mp4"
          grade="conflict"
          trimBeforeSec={2}
          durationInFrames={s19_2.dur + T_S2002_DISS}
        />
        <ChatOverlay mode="reply" clearAt={FULL_CUES.w399Refuse - s19_2.from} />
      </Sequence>

      <Sequence
        from={s20_2.from}
        durationInFrames={s20_2.dur + T_S2101_LUM}
        premountFor={30}
        name="S20.02 Still Burning (EMBER)"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S2002_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s20-ember-coals.mp4"
            grade="ember"
            trimBeforeSec={1.0}
            durationInFrames={s20_2.dur + T_S2101_LUM}
            scaleRange={[1.07, 1.1]}
          />
          <CinemaVignette strength={0.36} />
        </ShotTransition>
      </Sequence>

      {/* Aspect 3: Call upon the Divine for help */}
      <Sequence
        from={s21_1.from}
        durationInFrames={s21_1.dur + T_S2102A_DISS}
        premountFor={30}
        name="S21.01 Asking for help"
      >
        <ShotTransition mode="luminance" durationFrames={T_S2101_LUM}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/devotion/joined-palms.mp4"
            grade="peaceDeep"
            durationInFrames={s21_1.dur + T_S2102A_DISS}
          />
          <TriadCornerCue index={3} appearAt={FULL_CUES.w418CallHelp - s21_1.from} />
          <CinemaVignette strength={0.32} />
        </ShotTransition>
      </Sequence>

      {/* Split S21.02: Votive bells lead to the stillness of an altar */}
      <Sequence
        from={s21_2a.from}
        durationInFrames={s21_2a.dur + T_S2102B_FOCUS}
        premountFor={30}
        name="S21.02a Votive bells"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S2102A_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/devotion/votive-bells.mp4"
            grade="peaceWarm"
            durationInFrames={s21_2a.dur + T_S2102B_FOCUS}
          />
          <CinemaVignette strength={0.32} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s21_2b.from}
        durationInFrames={s21_2b.dur + T_S2201_LUM}
        premountFor={30}
        name="S21.02b Offerings at the altar"
      >
        <ShotTransition mode="focus" durationFrames={T_S2102B_FOCUS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/devotion/ganesha-offerings.mp4"
            grade="peaceDeep"
            durationInFrames={s21_2b.dur + T_S2201_LUM}
          />
          <CinemaVignette strength={0.34} />
        </ShotTransition>
      </Sequence>
    </>
  );
};

// =====================================================================
// ACT 6 · S22–S26 · Divine Grace, Union & Integral Yoga (trimmed 219.975–288.021s)
// =====================================================================
export const Act6GraceAndUnion: React.FC = () => {
  const s22_1 = s(FULL_CUES.s2201Grace, FULL_CUES.s2202Edge);
  const s22_2a = s(FULL_CUES.s2202Edge, FULL_CUES.s2202bStrength);
  const s22_2b = s(FULL_CUES.s2202bStrength, FULL_CUES.s2203Receive);
  const s22_3a = s(FULL_CUES.s2203Receive, FULL_CUES.s2203bGrace);
  const s22_3b = s(FULL_CUES.s2203bGrace, FULL_CUES.s2301Calm);
  const s23_1a = s(FULL_CUES.s2301Calm, FULL_CUES.s2301bPeaceful);
  const s23_1b = s(FULL_CUES.s2301bPeaceful, FULL_CUES.s2303Water);
  const s23_2 = s(FULL_CUES.s2303Water, FULL_CUES.s2401Frame);
  const s24_1 = s(FULL_CUES.s2401Frame, FULL_CUES.s2402Folio);
  const s24_2 = s(FULL_CUES.s2402Folio, FULL_CUES.s2501Open);
  const s25_1 = s(FULL_CUES.s2501Open, FULL_CUES.s2502Think);
  const s25_2 = s(FULL_CUES.s2502Think, FULL_CUES.s2503Soft);
  const s25_3 = s(FULL_CUES.s2503Soft, FULL_CUES.s2504Want);
  const s25_4 = s(FULL_CUES.s2504Want, FULL_CUES.s2505Weight);
  const s25_5 = s(FULL_CUES.s2505Weight, FULL_CUES.s2601Sky);
  const s26_1 = s(FULL_CUES.s2601Sky, FULL_CUES.s2701Replay);

  return (
    <>
      <Sequence
        from={s22_1.from}
        durationInFrames={s22_1.dur + T_S2202A_DISS}
        premountFor={30}
        name="S22.01 Divine Grace"
      >
        <ShotTransition mode="luminance" durationFrames={T_S2201_LUM}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/devotion/brass-wick.mp4"
            grade="grace"
            durationInFrames={s22_1.dur + T_S2202A_DISS}
          />
          <EditorialLabel
            copy="grace"
            align="right"
            fontSize={72}
            scrim="right"
            appearAt={FULL_CUES.w441Divine - s22_1.from}
          />
        </ShotTransition>
      </Sequence>

      {/* Split S22.02: fluttering pages -> hands tending a flame */}
      <Sequence
        from={s22_2a.from}
        durationInFrames={s22_2a.dur + T_S2202B_LUM}
        premountFor={30}
        name="S22.02a Faith & Grace (I.11)"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S2202A_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s22-book-breeze.mp4"
            grade="grace"
            trimBeforeSec={1.0}
            durationInFrames={s22_2a.dur + T_S2202B_LUM}
          />
          <CinemaVignette strength={0.32} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s22_2b.from}
        durationInFrames={s22_2b.dur + T_S2203_DISS}
        premountFor={30}
        name="S22.02b Tending the light"
      >
        <ShotTransition mode="luminance" durationFrames={T_S2202B_LUM}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/devotion/chhath.mp4"
            grade="peaceWarm"
            durationInFrames={s22_2b.dur + T_S2203_DISS}
          />
          <CinemaVignette strength={0.28} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s22_3a.from}
        durationInFrames={s22_3a.dur + T_S2203_DISS}
        premountFor={30}
        name="S22.03a Faith • evening aarti"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S2203_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/devotion/aarti.mp4"
            grade="peaceWarm"
            durationInFrames={s22_3a.dur + T_S2203_DISS}
          />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s22_3b.from}
        durationInFrames={s22_3b.dur + T_S2301A_DISS}
        premountFor={30}
        name="S22.03b Grace • rows of lamps"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S2203_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/devotion/lamps.mp4"
            grade="peaceWarm"
            durationInFrames={s22_3b.dur + T_S2301A_DISS}
          />
        </ShotTransition>
      </Sequence>

      {/* Split S23.01: calm morning cup -> return to the opening pour */}
      <Sequence
        from={s23_1a.from}
        durationInFrames={s23_1a.dur}
        premountFor={30}
        name="S23.01a Imagine Calm"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S2301A_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s23-morning-cup.mp4"
            grade="peaceWarm"
            trimBeforeSec={1.0}
            durationInFrames={s23_1a.dur}
          />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s23_1b.from}
        durationInFrames={s23_1b.dur + T_S2303_DISS}
        premountFor={30}
        name="S23.01b Peaceful & Compassionate"
      >
        <ShotTransition mode="hard">
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s01-kind-pour.mp4"
            grade="peaceDeep"
            trimBeforeSec={5.6}
            durationInFrames={s23_1b.dur + T_S2303_DISS}
          />
          <CinemaVignette strength={0.26} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s23_2.from}
        durationInFrames={s23_2.dur + T_S2401_FOCUS}
        premountFor={30}
        name="S23.03 Settling Water"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S2303_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s23-still-water.mp4"
            grade="grace"
            trimBeforeSec={4.0}
            durationInFrames={s23_2.dur + T_S2401_FOCUS}
          />
          <CinemaVignette strength={0.24} />
        </ShotTransition>
      </Sequence>

      {/* Anticipation before climax: reversed pull-out widening the doorway */}
      <Sequence
        from={s24_1.from}
        durationInFrames={s24_1.dur + T_S2402_DISS}
        premountFor={30}
        name="S24.01 Horizon Frame"
      >
        <ShotTransition mode="focus" durationFrames={T_S2401_FOCUS}>
          <KenBurnsImage
            src="av-anger/long-en/assets/images/s3b/s05-doorway-threshold.jpg"
            grade="grace"
            durationInFrames={s24_1.dur + T_S2402_DISS}
            startScale={1.14}
            endScale={1.04}
            startY={-0.6}
            endY={0.6}
            focalPoint={{ x: 46, y: 52 }}
          />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s24_2.from}
        durationInFrames={s24_2.dur}
        premountFor={30}
        name="S24.02–03 Full union"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S2402_DISS}>
          <UnionClimax
            durationInFrames={s24_2.dur}
            underlineAt={FULL_CUES.w516Union - s24_2.from}
          />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s25_1.from}
        durationInFrames={s25_1.dur}
        premountFor={30}
        name="S25.01 Integral Yoga"
      >
        <ShotTransition mode="hard">
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s26-wide-sky.mp4"
            grade="grace"
            trimBeforeSec={2.0}
            durationInFrames={s25_1.dur}
          />
          <EditorialLabel
            copy="integral"
            align="left"
            fontSize={76}
            scrim="left"
            appearAt={FULL_CUES.w527Integral - s25_1.from}
          />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s25_2.from}
        durationInFrames={s25_2.dur}
        premountFor={30}
        name="S25.02 Thoughts"
      >
        <ShotTransition mode="hard">
          <GradedVideo
            src="av-anger/long-en/assets/videos/rep/rep-02-reading.mp4"
            grade="grace"
            trimBeforeSec={2.0}
            durationInFrames={s25_2.dur}
          />
        </ShotTransition>
      </Sequence>
      <Sequence
        from={s25_3.from}
        durationInFrames={s25_3.dur}
        premountFor={30}
        name="S25.03 Emotions"
      >
        <ShotTransition mode="hard">
          <KenBurnsImage
            src="av-anger/long-en/assets/images/s4c/s4c-window-reflection.jpg"
            grade="grace"
            durationInFrames={s25_3.dur}
            startScale={1.08}
            endScale={1.08}
            startX={1.4}
            endX={-1.4}
            focalPoint={{ x: 46, y: 48 }}
          />
        </ShotTransition>
      </Sequence>
      <Sequence
        from={s25_4.from}
        durationInFrames={s25_4.dur}
        premountFor={30}
        name="S25.04 Desires"
      >
        <ShotTransition mode="hard">
          <GradedVideo
            src="av-anger/long-en/assets/videos/rep/rep-09-refuse-phone.mp4"
            grade="peaceDeep"
            trimBeforeSec={1.0}
            durationInFrames={s25_4.dur}
          />
        </ShotTransition>
      </Sequence>
      <Sequence
        from={s25_5.from}
        durationInFrames={s25_5.dur + T_S2601_DISS}
        premountFor={30}
        name="S25.05 Physical Consciousness"
      >
        <ShotTransition mode="hard">
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s25-bare-foot.mp4"
            grade="grace"
            trimBeforeSec={2.0}
            durationInFrames={s25_5.dur + T_S2601_DISS}
          />
          <EditorialLabel copy="body" align="left" bottom={152} fontSize={64} scrim="bottom" />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s26_1.from}
        durationInFrames={s26_1.dur}
        premountFor={30}
        name="S26.01 Greater Journey"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S2601_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s26-wide-sky.mp4"
            grade="grace"
            trimBeforeSec={16.0}
            durationInFrames={s26_1.dur}
          />
          <CinemaVignette strength={0.28} />
        </ShotTransition>
      </Sequence>
    </>
  );
};

// =====================================================================
// ACT 7 · S27–S31 · Return, Choice, Listening & Close (trimmed 288.021–333.152s)
// =====================================================================
export const Act7ReturnAndClose: React.FC = () => {
  const s27_1 = s(FULL_CUES.s2701Replay, FULL_CUES.s2702Flinch);
  const s27_2 = s(FULL_CUES.s2702Flinch, FULL_CUES.s2703Survive);
  const s27_3 = s(FULL_CUES.s2703Survive, FULL_CUES.s2704Hold);
  const s27_4 = s(FULL_CUES.s2704Hold, FULL_CUES.s2801Fork);
  const s28_1 = s(FULL_CUES.s2801Fork, FULL_CUES.s2901Shelter);
  const s29_1 = s(FULL_CUES.s2901Shelter, FULL_CUES.s2902Refuse);
  const s29_2 = s(FULL_CUES.s2902Refuse, FULL_CUES.s2903Ask);
  const s29_3 = s(FULL_CUES.s2903Ask, FULL_CUES.s3001Call);
  const s30_1 = s(FULL_CUES.s3001Call, FULL_CUES.s3101End);
  const s31_1 = s(FULL_CUES.s3101End, FULL_CUES.end);

  return (
    <>
      {/* Deliberate scale-jump HARD cut from vast golden sky straight back to dark phone */}
      <Sequence
        from={s27_1.from}
        durationInFrames={s27_1.dur}
        premountFor={30}
        name="S27.01 Replay Message"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/rep/rep-03-phone-tension.mp4"
          grade="conflict"
          trimBeforeSec={10.5}
          durationInFrames={s27_1.dur}
        />
        <ChatOverlay mode="incoming" incomingAt={6} />
      </Sequence>

      {/* Reversed Ken Burns pull-out (1.15 -> 1.08) echoes awareness stepping back from anger */}
      <Sequence
        from={s27_2.from}
        durationInFrames={s27_2.dur + T_S2703_LUM}
        premountFor={30}
        name="S27.02 Flinch Replay"
      >
        <KenBurnsImage
          src="av-anger/long-en/assets/images/rep/rep-04-anger-fist.jpg"
          grade="anger"
          durationInFrames={s27_2.dur + T_S2703_LUM}
          startScale={1.15}
          endScale={1.08}
          focalPoint={{ x: 48, y: 40 }}
        />
      </Sequence>

      <Sequence
        from={s27_3.from}
        durationInFrames={s27_3.dur + T_S2704_DISS}
        premountFor={30}
        name="S27.03 Flame Memory"
      >
        <ShotTransition mode="luminance" durationFrames={T_S2703_LUM}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/rep/rep-07-diya-flame.mp4"
            grade="flame"
            trimBeforeSec={55.0}
            durationInFrames={s27_3.dur + T_S2704_DISS}
          />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s27_4.from}
        durationInFrames={s27_4.dur}
        premountFor={30}
        name="S27.04 Pause Before Action"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S2704_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/rep/rep-09-refuse-phone.mp4"
            grade="conflict"
            trimBeforeSec={4.0}
            durationInFrames={s27_4.dur}
          />
          <ChatOverlay mode="reply" />
        </ShotTransition>
      </Sequence>

      {/* The Fork — suspended decision */}
      <Sequence
        from={s28_1.from}
        durationInFrames={s28_1.dur}
        premountFor={30}
        name="S28.01–03 The Fork"
      >
        <ShotTransition mode="hard">
          <KenBurnsImage
            src="av-anger/long-en/assets/images/s3b/s18-phone-flatlay.jpg"
            grade="conflict"
            durationInFrames={s28_1.dur}
            startScale={1.05}
            endScale={1.11}
            focalPoint={{ x: 34, y: 42 }}
          />
          <Sequence from={FULL_CUES.s2803Shade - s28_1.from}>
            <ShadowSweepOverlay durationInFrames={FULL_CUES.s2901Shelter - FULL_CUES.s2803Shade} />
          </Sequence>
          <ChatOverlay mode="reply" />
        </ShotTransition>
      </Sequence>

      {/* Decisive HARD cut on "Or" breaking suspense straight to aspiration flame */}
      <Sequence
        from={s29_1.from}
        durationInFrames={s29_1.dur + T_S2902_DISS}
        premountFor={30}
        name="S29.01 Aspire Callback"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/rep/rep-07-diya-flame.mp4"
          grade="flame"
          trimBeforeSec={27}
          durationInFrames={s29_1.dur + T_S2902_DISS}
        />
      </Sequence>

      <Sequence
        from={s29_2.from}
        durationInFrames={s29_2.dur}
        premountFor={30}
        name="S29.02 Composer Clears (No Send)"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S2902_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/rep/rep-09-refuse-phone.mp4"
            grade="peaceDeep"
            trimBeforeSec={8.0}
            durationInFrames={s29_2.dur}
          />
          <ChatOverlay mode="reply" clearAt={FULL_CUES.w623Act - s29_2.from} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s29_3.from}
        durationInFrames={s29_3.dur + T_S3001_DISS}
        premountFor={30}
        name="S29.03 Asking again"
      >
        <ShotTransition mode="hard">
          <GradedVideo
            src="av-anger/long-en/assets/videos/devotion/petals.mp4"
            grade="peaceWarm"
            durationInFrames={s29_3.dur + T_S3001_DISS}
          />
        </ShotTransition>
      </Sequence>

      {/* Let the same reaction develop through s3002Listen without a cut or reply graphic. */}
      <Sequence
        from={s30_1.from}
        durationInFrames={s30_1.dur + T_S3101_LUM}
        premountFor={30}
        name="S30.01–02 Catching a reaction"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S3001_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/devotion/second-thought.mp4"
            grade="peaceWarm"
            durationInFrames={s30_1.dur + T_S3101_LUM}
          />
          <CinemaVignette strength={0.25} />
        </ShotTransition>
      </Sequence>

      {/* The shoot is still unfolding through the final pause in the voice. */}
      <Sequence
        from={s31_1.from}
        durationInFrames={s31_1.dur}
        premountFor={30}
        name="S31.01 Still growing"
      >
        <ShotTransition mode="luminance" durationFrames={T_S3101_LUM}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/devotion/unfolding.mp4"
            grade="peaceWarm"
            durationInFrames={s31_1.dur}
          />
        </ShotTransition>
      </Sequence>
    </>
  );
};

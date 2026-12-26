import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { ChatOverlay, CinemaVignette, GradedVideo, OpeningQuestion } from './primitives';
import { ANGER_PALETTE, OPENING_CUES, msToFrames } from './theme';
import { KenBurnsImage, ShotTransition } from './transitions';

const shot = (from: number, end: number) => ({
  from,
  dur: Math.max(1, end - from),
});

/** Crimson-edged restraint flash on anger beat ("seconds,"), strictly non-strobe. */
const TensionEdge: React.FC<{ peakFrame: number; durationInFrames: number }> = ({
  peakFrame,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, peakFrame, durationInFrames], [0.04, 0.17, 0.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 50%, rgba(140,48,40,0) 42%, rgba(140,48,40,${opacity}) 100%)`,
        pointerEvents: 'none',
      }}
    />
  );
};

// Transition lengths (ms -> frames @ 30 fps), tuned individually per seam
const T_S0102_DISS = msToFrames(300); // 9f: calm meditation -> open book
const T_S0103_DISS = msToFrames(400); // 12f: open book -> morning pour
const T_S0401_FOCUS = msToFrames(300); // 9f: empty chair -> stalled pages
const T_S0402_LUM = msToFrames(550); // 16f: stalled pages -> steady flame clue
const T_S0403_DISS = msToFrames(600); // 18f: steady flame -> central doubt silhouette

export const OpeningSequence: React.FC = () => {
  const s1_1 = shot(OPENING_CUES.s01Start, OPENING_CUES.s0102Read);
  const s1_2 = shot(OPENING_CUES.s0102Read, OPENING_CUES.s0103Kind);
  const s1_3 = shot(OPENING_CUES.s0103Kind, OPENING_CUES.s0201Ping);

  const s2_1 = shot(OPENING_CUES.s0201Ping, OPENING_CUES.s0202Flinch);
  const s2_2 = shot(OPENING_CUES.s0202Flinch, OPENING_CUES.s0203Tap);
  const s2_3 = shot(OPENING_CUES.s0203Tap, OPENING_CUES.s0301Fall);

  const s3_1 = shot(OPENING_CUES.s0301Fall, OPENING_CUES.s0302Glass);
  const s3_2 = shot(OPENING_CUES.s0302Glass, OPENING_CUES.s0401Stall);

  const s4_1 = shot(OPENING_CUES.s0401Stall, OPENING_CUES.s0402Survive);
  const s4_2 = shot(OPENING_CUES.s0402Survive, OPENING_CUES.s0403Doubt);
  const s4_3 = shot(OPENING_CUES.s0403Doubt, OPENING_CUES.s04End);

  return (
    <AbsoluteFill style={{ backgroundColor: ANGER_PALETTE.charcoal }}>
      {/* ---------------- S01 · PEACE ---------------- */}
      <Sequence
        from={s1_1.from}
        durationInFrames={s1_1.dur + T_S0102_DISS}
        premountFor={30}
        name="S01.01 Meditation (SIT)"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/astra/rep-01-meditation-30.mp4"
          grade="peaceWarm"
          durationInFrames={s1_1.dur + T_S0102_DISS}
        />
        <CinemaVignette strength={0.21} tint="28, 32, 30" />
      </Sequence>

      <Sequence
        from={s1_2.from}
        durationInFrames={s1_2.dur + T_S0103_DISS}
        premountFor={30}
        name="S01.02 Reading (READ)"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S0102_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/astra/rep-02-reading-30.mp4"
            grade="peaceDeep"
            durationInFrames={s1_2.dur + T_S0103_DISS}
          />
          <CinemaVignette strength={0.23} />
        </ShotTransition>
      </Sequence>

      {/* Let the falling stream move against the still rim. */}
      <Sequence
        from={s1_3.from}
        durationInFrames={s1_3.dur}
        premountFor={30}
        name="S01.03 Morning Pour (KIND)"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S0103_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s01-kind-pour.mp4"
            grade="peaceDeep"
            trimBeforeSec={1.0}
            durationInFrames={s1_3.dur}
            objectPosition="50% 58%"
          />
          <CinemaVignette strength={0.23} />
        </ShotTransition>
      </Sequence>

      {/* ---------------- S02 · EMOTIONAL INTERRUPTION & ANGER (Motivated HARD cuts) ---------------- */}
      <Sequence
        from={s2_1.from}
        durationInFrames={s2_1.dur}
        premountFor={30}
        name="S02.01 Incoming Hurt (PING)"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/rep/rep-03-phone-tension.mp4"
          grade="conflict"
          trimBeforeSec={10.5}
          durationInFrames={s2_1.dur}
          tintColor="rgba(23, 56, 58, 0.18)"
        />
        <CinemaVignette strength={0.52} tint="12, 20, 22" />
        <ChatOverlay mode="incoming" incomingAt={OPENING_CUES.w18Someone - s2_1.from} />
      </Sequence>

      {/* One uninterrupted push toward the knuckles. */}
      <Sequence
        from={s2_2.from}
        durationInFrames={s2_2.dur}
        premountFor={30}
        name="S02.02 Clenched Fist (FLINCH)"
      >
        <KenBurnsImage
          src="av-anger/long-en/assets/images/rep/rep-04-anger-fist.jpg"
          grade="anger"
          durationInFrames={s2_2.dur}
          startScale={1.04}
          endScale={1.125}
          startY={1.0}
          endY={-0.6}
          focalPoint={{ x: 48, y: 40 }}
          emphasisFrame={OPENING_CUES.w26Seconds - s2_2.from}
          emphasisProgress={0.28}
        />
        <TensionEdge peakFrame={OPENING_CUES.w26Seconds - s2_2.from} durationInFrames={s2_2.dur} />
      </Sequence>

      <Sequence
        from={s2_3.from}
        durationInFrames={s2_3.dur}
        premountFor={30}
        name="S02.03 Retort Sent (TAP)"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/rep/rep-09-refuse-phone.mp4"
          grade="conflict"
          trimBeforeSec={0.8}
          durationInFrames={s2_3.dur}
          tintColor="rgba(18, 22, 24, 0.24)"
        />
        <CinemaVignette strength={0.54} />
        <ChatOverlay mode="reply" sendAt={OPENING_CUES.w30Temper - s2_3.from} />
      </Sequence>

      {/* ---------------- S03 · REGRET (Hard cut following downward eyeline — zero face double-exposure!) ---------------- */}
      <Sequence
        from={s3_1.from}
        durationInFrames={s3_1.dur}
        premountFor={30}
        name="S03.01 Quiet Regret (FALL)"
      >
        <GradedVideo
          src="av-anger/long-en/assets/videos/rep/rep-05-regret.mp4"
          grade="regret"
          trimBeforeSec={4.5}
          durationInFrames={s3_1.dur}
          tintColor="rgba(23, 56, 58, 0.22)"
        />
        <CinemaVignette strength={0.48} tint="14, 24, 26" />
      </Sequence>

      {/* Ease back from the empty place. */}
      <Sequence
        from={s3_2.from}
        durationInFrames={s3_2.dur + T_S0401_FOCUS}
        premountFor={30}
        name="S03.02 Empty Table (GLASS)"
      >
        <KenBurnsImage
          src="av-anger/long-en/assets/images/s3b/s03-empty-chair.jpg"
          grade="regret"
          durationInFrames={s3_2.dur + T_S0401_FOCUS}
          startScale={1.105}
          endScale={1.04}
          startX={-1.2}
          endX={1.1}
          startY={-0.8}
          endY={0.6}
          focalPoint={{ x: 47, y: 46 }}
          tintColor="rgba(23, 56, 58, 0.16)"
        />
        <CinemaVignette strength={0.24} tint="14, 24, 26" />
      </Sequence>

      {/* ---------------- S04 · SELF-DOUBT & EARLY ANSWER CLUE ---------------- */}
      <Sequence
        from={s4_1.from}
        durationInFrames={s4_1.dur + T_S0402_LUM}
        premountFor={30}
        name="S04.01 Stalled Pages (STALL)"
      >
        <ShotTransition mode="focus" durationFrames={T_S0401_FOCUS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s08-book-pages.mp4"
            grade="regret"
            trimBeforeSec={1.0}
            durationInFrames={s4_1.dur + T_S0402_LUM}
            tintColor="rgba(23, 56, 58, 0.18)"
          />
          <CinemaVignette strength={0.5} />
        </ShotTransition>
      </Sequence>

      {/* Early visual answer clue: warm luminance bridge reveals steady flame surviving anger */}
      <Sequence
        from={s4_2.from}
        durationInFrames={s4_2.dur + T_S0403_DISS}
        premountFor={30}
        name="S04.02 Steady Flame Clue (SURVIVE)"
      >
        <ShotTransition mode="luminance" durationFrames={T_S0402_LUM}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/rep/rep-07-diya-flame.mp4"
            grade="flame"
            trimBeforeSec={52.0}
            durationInFrames={s4_2.dur + T_S0403_DISS}
            scaleRange={[1.0, 1.035]}
          />
          <CinemaVignette strength={0.32} />
        </ShotTransition>
      </Sequence>

      <Sequence
        from={s4_3.from}
        durationInFrames={s4_3.dur}
        premountFor={30}
        name="S04.03 Central Question (DOUBT)"
      >
        <ShotTransition mode="dissolve" durationFrames={T_S0403_DISS}>
          <GradedVideo
            src="av-anger/long-en/assets/videos/s3b/s04-doubt-window.mp4"
            grade="doubt"
            trimBeforeSec={5.0}
            durationInFrames={s4_3.dur}
            objectPosition="28% center"
            tintColor="rgba(23, 56, 58, 0.18)"
          />
          <OpeningQuestion
            line1At={OPENING_CUES.w55Can - s4_3.from}
            line2At={OPENING_CUES.w60Spiritual - s4_3.from}
            underlineAt={OPENING_CUES.w65Angry - s4_3.from}
            durationInFrames={s4_3.dur}
          />
        </ShotTransition>
      </Sequence>
    </AbsoluteFill>
  );
};

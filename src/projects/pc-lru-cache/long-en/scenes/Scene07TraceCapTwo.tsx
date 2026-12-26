import React from 'react';
import { CAPACITY_TWO_TRACE } from '../traceEngine';
import { KEY_COLORS, LRU_COLORS, LRU_FONTS } from '../theme';
import type { ChapterTiming } from '../timelineTypes';
import { settleIn } from '../syncUtils';
import { WhiteboardStage } from '../components/WhiteboardStage';

interface Props {
  chapter: ChapterTiming;
  absFrame: number;
}

function cueFrame(chapter: ChapterTiming, id: string, fallbackOffset: number): number {
  const found = chapter.cues.find((c) => c.id === id);
  return found ? found.startFrame : chapter.startFrame + fallbackOffset;
}

export const Scene07TraceCapTwo: React.FC<Props> = ({ chapter, absFrame }) => {
  const fInit = cueFrame(chapter, 'c7_init', 0);
  const fPut1 = cueFrame(chapter, 'c7_put1', 187);
  const fPut2 = cueFrame(chapter, 'c7_put2', 271);
  const fGet1 = cueFrame(chapter, 'c7_get1', 484);
  const fPut3 = cueFrame(chapter, 'c7_put3', 683);
  const fGet23 = cueFrame(chapter, 'c7_get2_3', 865);
  const fPut1Upd = cueFrame(chapter, 'c7_put1_upd', 1061);
  const fPut4 = cueFrame(chapter, 'c7_put4', 1336);

  const fGet3 = fGet23 + Math.round((fPut1Upd - fGet23) * 0.48);

  // Map spoken cue frames to step indices in CAPACITY_TWO_TRACE (0..7)
  let activeStepIdx = -1;
  if (absFrame >= fPut4) activeStepIdx = 7;
  else if (absFrame >= fPut1Upd) activeStepIdx = 6;
  else if (absFrame >= fGet3) activeStepIdx = 5;
  else if (absFrame >= fGet23) activeStepIdx = 4;
  else if (absFrame >= fPut3) activeStepIdx = 3;
  else if (absFrame >= fGet1) activeStepIdx = 2;
  else if (absFrame >= fPut2) activeStepIdx = 1;
  else if (absFrame >= fPut1) activeStepIdx = 0;

  const currentStep = activeStepIdx >= 0 ? CAPACITY_TWO_TRACE[activeStepIdx] : null;
  const visibleSteps = CAPACITY_TWO_TRACE.slice(0, 8);
  const showStdoutCard = absFrame >= fPut4 + 95;

  return (
    <WhiteboardStage
      absFrame={absFrame}
      chapterNumber={7}
      chapterTitle="Side-by-Side Trace (Capacity = 2)"
      mode="TRACE · CAP = 2"
      subtitle="Identical inputs, identical MRU → LRU states"
    >
      <div style={{ display: 'flex', gap: 24, height: '100%', paddingTop: 6 }}>
        {/* Left: Compact Call History (earlier completed calls recede visually!) */}
        <div
          style={{
            width: 386,
            backgroundColor: LRU_COLORS.surface,
            border: `2px solid ${LRU_COLORS.borderBright}`,
            borderRadius: 16,
            padding: '16px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            opacity: settleIn(absFrame, fInit, 14),
          }}
        >
          <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 22, fontWeight: 800, color: LRU_COLORS.cyan, marginBottom: 4 }}>
            c := NewLRUCache(2)
          </div>
          {visibleSteps.map((s, idx) => {
            const done = idx < activeStepIdx;
            const active = idx === activeStepIdx;
            const upcoming = idx > activeStepIdx;
            const badgeColor =
              s.opKind === 'put-evict' || s.opKind === 'get-miss'
                ? LRU_COLORS.coral
                : s.opKind === 'get-hit'
                  ? LRU_COLORS.check
                  : LRU_COLORS.cyan;
            return (
              <div
                key={s.stepIndex}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: active ? '12px 14px' : '9px 12px',
                  borderRadius: 10,
                  backgroundColor: active ? LRU_COLORS.amberDim : LRU_COLORS.surfaceElevated,
                  border: `2px solid ${active ? LRU_COLORS.amber : done ? LRU_COLORS.border : LRU_COLORS.border}`,
                  opacity: done ? 0.36 : upcoming ? 0.62 : 1,
                  fontFamily: LRU_FONTS.mono,
                }}
              >
                <span style={{ fontSize: active ? 23 : 19, fontWeight: active ? 800 : 600, color: LRU_COLORS.offWhite }}>
                  {s.stepIndex}. {s.opLabel}
                </span>
                <span style={{ fontSize: active ? 21 : 17, fontWeight: 800, color: badgeColor }}>
                  {s.returnValue !== undefined
                    ? `→ ${s.returnValue}`
                    : s.evictedKey !== undefined
                      ? `evict ${s.evictedKey}`
                      : `[${s.mruOrder.join(',')}]`}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right: Emphasized Current Call, Return Value & Recency Order */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Active Result Banner */}
          <div
            style={{
              backgroundColor: LRU_COLORS.surface,
              border: `3px solid ${
                currentStep?.opKind === 'get-miss' || currentStep?.opKind === 'put-evict'
                  ? LRU_COLORS.coral
                  : currentStep?.opKind === 'get-hit'
                    ? LRU_COLORS.check
                    : LRU_COLORS.cyan
              }`,
              borderRadius: 18,
              padding: '20px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 18,
              fontFamily: LRU_FONTS.mono,
            }}
          >
            <span style={{ fontSize: 40, fontWeight: 800, color: LRU_COLORS.offWhite }}>
              {currentStep ? currentStep.opLabel : 'NewLRUCache(2)'}
            </span>
            {currentStep && (currentStep.returnValue !== undefined || currentStep.evictedKey !== undefined) ? (
              <span
                style={{
                  fontSize: 31,
                  fontWeight: 800,
                  color: currentStep.opKind === 'get-hit' ? LRU_COLORS.check : LRU_COLORS.coral,
                  backgroundColor: currentStep.opKind === 'get-hit' ? LRU_COLORS.checkDim : LRU_COLORS.coralDim,
                  border: `2px solid ${currentStep.opKind === 'get-hit' ? LRU_COLORS.check : LRU_COLORS.coral}`,
                  borderRadius: 10,
                  padding: '6px 18px',
                }}
              >
                {currentStep.returnValue !== undefined
                  ? `returns ${currentStep.returnValue}`
                  : `evicts ${currentStep.evictedKey}`}
              </span>
            ) : null}
            <span style={{ fontSize: 33, fontWeight: 800, color: LRU_COLORS.cyan }}>
              {currentStep ? `MRU → LRU: [${currentStep.mruOrder.join(', ')}]` : 'Empty · cap = 2'}
            </span>
          </div>

          {/* Two Equivalent Implementations */}
          <div style={{ display: 'flex', gap: 22, flex: 1 }}>
            {/* Map + Counter State */}
            <div
              style={{
                flex: 1,
                backgroundColor: LRU_COLORS.surface,
                border: `2px solid ${LRU_COLORS.amber}`,
                borderRadius: 16,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: LRU_FONTS.mono }}>
                <span style={{ fontSize: 28, fontWeight: 800, color: LRU_COLORS.amber }}>
                  1. Map + Counter
                </span>
                <span style={{ fontSize: 27, fontWeight: 800, color: LRU_COLORS.cyan }}>
                  cnt = {currentStep?.counter ?? 0}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 10 }}>
                {(currentStep?.mruOrder ?? []).map((k, i) => (
                  <div
                    key={k}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '20px 22px',
                      borderRadius: 14,
                      backgroundColor: LRU_COLORS.surfaceElevated,
                      border: `2.5px solid ${KEY_COLORS[String(k)] ?? LRU_COLORS.cyan}`,
                      fontFamily: LRU_FONTS.mono,
                    }}
                  >
                    <span style={{ fontSize: 33, fontWeight: 800, color: KEY_COLORS[String(k)] ?? LRU_COLORS.cyan }}>
                      k:{k} {i === 0 ? '(MRU)' : '(LRU)'}
                    </span>
                    <span style={{ fontSize: 29, fontWeight: 700, color: LRU_COLORS.offWhite }}>
                      val:{currentStep?.values[k]} · lu:{currentStep?.lastUsed[k]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map + DLL State */}
            <div
              style={{
                flex: 1,
                backgroundColor: LRU_COLORS.surface,
                border: `2px solid ${LRU_COLORS.check}`,
                borderRadius: 16,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: LRU_FONTS.mono }}>
                <span style={{ fontSize: 28, fontWeight: 800, color: LRU_COLORS.check }}>
                  2. Map + DLL
                </span>
                <span style={{ fontSize: 26, fontWeight: 800, color: LRU_COLORS.check }}>O(1) ✓</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 28 }}>
                {(currentStep?.mruOrder ?? []).map((k, idx, arr) => (
                  <React.Fragment key={k}>
                    <div
                      style={{
                        flex: 1,
                        padding: '28px 16px',
                        borderRadius: 16,
                        backgroundColor: LRU_COLORS.surfaceElevated,
                        border: `2.5px solid ${KEY_COLORS[String(k)] ?? LRU_COLORS.cyan}`,
                        textAlign: 'center',
                        fontFamily: LRU_FONTS.mono,
                      }}
                    >
                      <div style={{ fontSize: 25, color: idx === 0 ? LRU_COLORS.cyan : LRU_COLORS.coral, fontWeight: 800 }}>
                        {idx === 0 ? 'head (MRU)' : 'tail (LRU)'}
                      </div>
                      <div style={{ fontSize: 44, fontWeight: 800, color: KEY_COLORS[String(k)] ?? LRU_COLORS.cyan, margin: '8px 0' }}>
                        {k} : {currentStep?.values[k]}
                      </div>
                    </div>
                    {idx < arr.length - 1 && (
                      <span style={{ fontFamily: LRU_FONTS.mono, fontSize: 38, fontWeight: 800, color: LRU_COLORS.cyan }}>⇄</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Compact verified stdout verification card (if time permits at end) */}
          {showStdoutCard && (
            <div
              style={{
                backgroundColor: LRU_COLORS.bgInk,
                border: `2px solid ${LRU_COLORS.check}`,
                borderRadius: 14,
                padding: '16px 26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: LRU_FONTS.mono,
              }}
            >
              <span style={{ fontSize: 28, fontWeight: 800, color: LRU_COLORS.check }}>
                ✓ go run stdout: 10, -1, 30
              </span>
              <span style={{ fontSize: 26, fontWeight: 700, color: LRU_COLORS.muted }}>
                extra: -1, 100, 40
              </span>
            </div>
          )}
        </div>
      </div>
    </WhiteboardStage>
  );
};

import React from 'react';
import { PSEUDO_MAP_GET, PSEUDO_MAP_INIT, PSEUDO_MAP_PUT } from '../codeMasters';
import { LRU_COLORS, LRU_FONTS } from '../theme';
import type { ChapterTiming } from '../timelineTypes';
import { ramp, settleIn } from '../syncUtils';
import { CodePanel } from '../components/CodePanel';
import { MapTableDiagram, type MapTableRow } from '../components/MapTableDiagram';
import { WhiteboardStage } from '../components/WhiteboardStage';

interface Props {
  chapter: ChapterTiming;
  absFrame: number;
}

function cueFrame(chapter: ChapterTiming, id: string, fallbackOffset: number): number {
  const found = chapter.cues.find((c) => c.id === id);
  return found ? found.startFrame : chapter.startFrame + fallbackOffset;
}

export const Scene02MapCounter: React.FC<Props> = ({ chapter, absFrame }) => {
  const fIntro = cueFrame(chapter, 'c2_intro', 0);
  const fLastUsed = cueFrame(chapter, 'c2_lastused', 240);
  const fExAbc = cueFrame(chapter, 'c2_ex_abc', 700);
  const fExGetA = cueFrame(chapter, 'c2_ex_geta', 1100);
  const fExPutD = cueFrame(chapter, 'c2_ex_putd', 1420);
  const fPseudoIntro = cueFrame(chapter, 'c2_pseudo_intro', 1900);
  const fPseudoGet = cueFrame(chapter, 'c2_pseudo_get', 2020);
  const fPseudoPut1 = cueFrame(chapter, 'c2_pseudo_put1', 2400);
  const fPseudoPut2 = cueFrame(chapter, 'c2_pseudo_put2', 2780);
  const fComplexity = cueFrame(chapter, 'c2_complexity', 3300);
  const fMillion = cueFrame(chapter, 'c2_million', 3850);
  const fGap = cueFrame(chapter, 'c2_gap', 4300);

  const isPseudo = absFrame >= fPseudoIntro && absFrame < fComplexity;
  const isComplexity = absFrame >= fComplexity;

  // Build unordered rows for table demonstration
  // Notice: rows are in fixed unordered bucket slots [C, A, B] — NEVER sorted by lastUsed!
  let rows: MapTableRow[] = [];
  let counter = 0;
  let counterChanged = false;
  let scanVars:
    | { found: boolean; minLastUsed: number | string; lruKey: string; comparingText?: string }
    | undefined;

  if (absFrame < fExGetA) {
    const tA = absFrame >= fExAbc + 80;
    const tB = absFrame >= fExAbc + 180;
    const tC = absFrame >= fExAbc + 280;
    counter = tC ? 3 : tB ? 2 : tA ? 1 : 0;
    if (tC) rows.push({ keyLabel: 'C', valueLabel: 'vC', lastUsed: 3, state: 'inserted' });
    if (tA) rows.push({ keyLabel: 'A', valueLabel: 'vA', lastUsed: 1 });
    if (tB) rows.push({ keyLabel: 'B', valueLabel: 'vB', lastUsed: 2 });
  } else if (absFrame < fExPutD) {
    counter = 4;
    counterChanged = true;
    rows = [
      { keyLabel: 'C', valueLabel: 'vC', lastUsed: 3 },
      { keyLabel: 'A', valueLabel: 'vA', lastUsed: 4, state: 'hit' },
      { keyLabel: 'B', valueLabel: 'vB', lastUsed: 2 },
    ];
  } else {
    const scanDur = Math.max(120, fPseudoIntro - fExPutD);
    const p = ramp(absFrame, fExPutD, fExPutD + scanDur);
    if (p < 0.25) {
      counter = 4;
      rows = [
        { keyLabel: 'C', valueLabel: 'vC', lastUsed: 3, state: 'scanning' },
        { keyLabel: 'A', valueLabel: 'vA', lastUsed: 4 },
        { keyLabel: 'B', valueLabel: 'vB', lastUsed: 2 },
      ];
      scanVars = {
        found: true,
        minLastUsed: 3,
        lruKey: 'C',
        comparingText: 'Scan row 1: C.lastUsed = 3 → min = 3',
      };
    } else if (p < 0.5) {
      counter = 4;
      rows = [
        { keyLabel: 'C', valueLabel: 'vC', lastUsed: 3, state: 'min' },
        { keyLabel: 'A', valueLabel: 'vA', lastUsed: 4, state: 'scanning' },
        { keyLabel: 'B', valueLabel: 'vB', lastUsed: 2 },
      ];
      scanVars = {
        found: true,
        minLastUsed: 3,
        lruKey: 'C',
        comparingText: 'Scan row 2: A.lastUsed = 4 < 3? false',
      };
    } else if (p < 0.78) {
      counter = 4;
      rows = [
        { keyLabel: 'C', valueLabel: 'vC', lastUsed: 3 },
        { keyLabel: 'A', valueLabel: 'vA', lastUsed: 4 },
        { keyLabel: 'B', valueLabel: 'vB', lastUsed: 2, state: 'evict' },
      ];
      scanVars = {
        found: true,
        minLastUsed: 2,
        lruKey: 'B',
        comparingText: 'Scan row 3: B.lastUsed = 2 < 3 → min = B (evict!)',
      };
    } else {
      counter = 5;
      counterChanged = true;
      rows = [
        { keyLabel: 'C', valueLabel: 'vC', lastUsed: 3 },
        { keyLabel: 'A', valueLabel: 'vA', lastUsed: 4 },
        { keyLabel: 'D', valueLabel: 'vD', lastUsed: 5, state: 'inserted' },
      ];
      scanVars = {
        found: true,
        minLastUsed: 2,
        lruKey: 'B (deleted)',
        comparingText: 'Deleted B • Inserted D with lastUsed = 5 ✓',
      };
    }
  }

  // Pseudocode active line tracking
  const pseudoBlock =
    absFrame < fPseudoGet
      ? PSEUDO_MAP_INIT
      : absFrame < fPseudoPut1
        ? PSEUDO_MAP_GET
        : PSEUDO_MAP_PUT;

  let pseudoActiveLines: number[] = [];
  let pseudoVisibleRange: readonly [number, number] | undefined;
  let pseudoTone: 'amber' | 'cyan' | 'coral' | 'check' = 'amber';
  let pseudoStateSummary = 'cache = {}, counter = 0';
  let pseudoCostBadge = 'INIT · O(1)';
  if (absFrame >= fPseudoIntro && absFrame < fPseudoGet) {
    pseudoVisibleRange = [1, 3];
    pseudoActiveLines = [2, 3];
    pseudoTone = 'cyan';
    pseudoStateSummary = 'cache = empty map, counter = 0';
    pseudoCostBadge = 'INIT · O(1)';
  } else if (absFrame >= fPseudoGet && absFrame < fPseudoPut1) {
    pseudoVisibleRange = [4, 8];
    const p = ramp(absFrame, fPseudoGet, fPseudoPut1);
    if (p < 0.35) {
      pseudoActiveLines = [5];
      pseudoTone = 'coral';
      pseudoStateSummary = 'Key absent → return -1 (state unchanged)';
      pseudoCostBadge = 'GET MISS · O(1)';
    } else if (p < 0.7) {
      pseudoActiveLines = [6, 7];
      pseudoTone = 'amber';
      pseudoStateSummary = 'Hit → counter = 4, cache[A].lastUsed ← 4';
      pseudoCostBadge = 'GET HIT · O(1)';
    } else {
      pseudoActiveLines = [8];
      pseudoTone = 'check';
      pseudoStateSummary = 'Return cache[A].value = vA ✓';
      pseudoCostBadge = 'GET HIT · O(1)';
    }
  } else if (absFrame >= fPseudoPut1 && absFrame < fPseudoPut2) {
    const p = ramp(absFrame, fPseudoPut1, fPseudoPut2);
    if (p < 0.3) {
      pseudoVisibleRange = [9, 10];
      pseudoActiveLines = [10];
      pseudoTone = 'amber';
      pseudoStateSummary = 'Guard: capacity ≤ 0 → return early';
      pseudoCostBadge = 'GUARD · O(1)';
    } else {
      pseudoVisibleRange = [11, 14];
      pseudoActiveLines = [11, 12, 13, 14];
      pseudoTone = 'cyan';
      pseudoStateSummary = 'Existing key → counter++, cache[key] ← (value, counter)';
      pseudoCostBadge = 'PUT UPDATE · O(1)';
    }
  } else if (absFrame >= fPseudoPut2 && absFrame < fComplexity) {
    pseudoVisibleRange = [15, 19];
    const p = ramp(absFrame, fPseudoPut2, fComplexity);
    if (p < 0.35) {
      pseudoActiveLines = [15, 16];
      pseudoTone = 'coral';
      pseudoStateSummary = 'Full → scan every key for min lastUsed → victim B';
      pseudoCostBadge = 'SCAN · O(N)';
    } else if (p < 0.65) {
      pseudoActiveLines = [17];
      pseudoTone = 'coral';
      pseudoStateSummary = 'DELETE cache[B] → frees 1 slot in map';
      pseudoCostBadge = 'DELETE · O(1)';
    } else {
      pseudoActiveLines = [18, 19];
      pseudoTone = 'check';
      pseudoStateSummary = 'counter = 5 → cache[D] ← (vD, 5) ✓';
      pseudoCostBadge = 'INSERT · O(1)';
    }
  }

  return (
    <WhiteboardStage
      absFrame={absFrame}
      chapterNumber={2}
      chapterTitle="Hashmap + Logical Counter"
      mode={isPseudo ? 'PSEUDOCODE' : 'CONCEPT'}
      subtitle="Correct behavior, O(N) eviction scan"
    >
      {/* Pre-example & Table Walkthrough (60/40 or focused diagram) */}
      {!isPseudo && !isComplexity && (
        <div
          style={{
            display: 'flex',
            gap: 36,
            alignItems: 'center',
            height: '100%',
          }}
        >
          {/* Left narrative panel */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div
              style={{
                backgroundColor: LRU_COLORS.surface,
                border: `2px solid ${LRU_COLORS.cyan}`,
                borderRadius: 18,
                padding: 28,
                opacity: settleIn(absFrame, fIntro, 14),
              }}
            >
              <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 31, fontWeight: 800, color: LRU_COLORS.cyan }}>
                Hashmap Lookup: O(1) avg
              </div>
              <div style={{ fontFamily: LRU_FONTS.body, fontSize: 27, color: LRU_COLORS.bodyInk, marginTop: 10 }}>
                Fast key access — but stores no recency order.
              </div>
            </div>

            <div
              style={{
                backgroundColor: LRU_COLORS.surface,
                border: `2px solid ${LRU_COLORS.amber}`,
                borderRadius: 18,
                padding: 28,
                opacity: settleIn(absFrame, fLastUsed, 16),
              }}
            >
              <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 31, fontWeight: 800, color: LRU_COLORS.amber }}>
                Logical Counter (lastUsed)
              </div>
              <div style={{ fontFamily: LRU_FONTS.body, fontSize: 27, color: LRU_COLORS.bodyInk, marginTop: 10 }}>
                Increment on every hit or insert:
              </div>
              <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 25, fontWeight: 700, color: LRU_COLORS.offWhite, marginTop: 14, display: 'flex', gap: 22 }}>
                <span style={{ color: LRU_COLORS.check }}>Higher = Recent</span>
                <span style={{ color: LRU_COLORS.coral }}>Lower = Older</span>
              </div>
            </div>
          </div>

          {/* Right Unordered Table */}
          <div style={{ opacity: settleIn(absFrame, fExAbc, 16) }}>
            <MapTableDiagram
              title="cache (unordered map)"
              counter={counter}
              counterChanged={counterChanged}
              rows={rows}
              scanVars={scanVars}
              width={810}
            />
          </div>
        </div>
      )}

      {/* Pseudocode 1 (Stacked full-width branch + live changed state strip) */}
      {isPseudo && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, paddingTop: 12 }}>
          <CodePanel
            block={pseudoBlock}
            activeLines={pseudoActiveLines}
            activeTone={pseudoTone}
            visibleRange={pseudoVisibleRange}
            width={1752}
            fontSize={44}
          />

          <div
            style={{
              width: 1752,
              backgroundColor: LRU_COLORS.surface,
              border: `2px solid ${LRU_COLORS.borderBright}`,
              borderRadius: 16,
              padding: '22px 30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <span style={{ fontFamily: LRU_FONTS.mono, fontSize: 28, fontWeight: 800, color: pseudoTone === 'coral' ? LRU_COLORS.coral : pseudoTone === 'check' ? LRU_COLORS.check : LRU_COLORS.amber }}>
              {pseudoCostBadge}
            </span>
            <span style={{ fontFamily: LRU_FONTS.mono, fontSize: 30, fontWeight: 700, color: LRU_COLORS.offWhite }}>
              {pseudoStateSummary}
            </span>
          </div>
        </div>
      )}

      {/* Complexity Bottleneck & 1,000,000 entries expansion */}
      {isComplexity && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 32,
            paddingTop: 18,
            opacity: settleIn(absFrame, fComplexity, 16),
          }}
        >
          <div style={{ display: 'flex', gap: 32 }}>
            {[
              { op: 'Get(key)', cost: 'O(1) avg', tone: LRU_COLORS.check, note: 'Direct map lookup + counter++' },
              { op: 'Put (update / space)', cost: 'O(1) avg', tone: LRU_COLORS.check, note: 'Direct map write' },
              { op: 'Put (cache full)', cost: 'O(N) linear', tone: LRU_COLORS.coral, note: 'Scans every entry for min lastUsed' },
            ].map((c) => (
              <div
                key={c.op}
                style={{
                  flex: 1,
                  backgroundColor: LRU_COLORS.surface,
                  border: `2.5px solid ${c.tone}`,
                  borderRadius: 18,
                  padding: 28,
                }}
              >
                <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 29, fontWeight: 800, color: LRU_COLORS.offWhite }}>
                  {c.op}
                </div>
                <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 48, fontWeight: 800, color: c.tone, margin: '10px 0' }}>
                  {c.cost}
                </div>
                <div style={{ fontFamily: LRU_FONTS.body, fontSize: 26, color: LRU_COLORS.muted }}>
                  {c.note}
                </div>
              </div>
            ))}
          </div>

          {/* 1,000,000 entries scan work expansion (count of work, no invented timings) */}
          <div
            style={{
              backgroundColor: LRU_COLORS.coralDim,
              border: `2.5px solid ${LRU_COLORS.coral}`,
              borderRadius: 20,
              padding: '28px 36px',
              opacity: settleIn(absFrame, fMillion, 18),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 38, fontWeight: 800, color: LRU_COLORS.coral }}>
                N = 1,000,000 cached entries
              </div>
              <div style={{ fontFamily: LRU_FONTS.body, fontSize: 28, color: LRU_COLORS.offWhite, marginTop: 8 }}>
                Each eviction inspects up to 1,000,000 entries.
              </div>
            </div>
            <div style={{ textAlign: 'right', fontFamily: LRU_FONTS.mono, fontWeight: 700 }}>
              <div style={{ fontSize: 26, color: LRU_COLORS.cyan }}>Hashmap knows: WHERE key is</div>
              <div
                style={{
                  fontSize: 26,
                  color: LRU_COLORS.coral,
                  marginTop: 8,
                  opacity: settleIn(absFrame, fGap, 14),
                }}
              >
                Hashmap misses: WHICH key is LRU
              </div>
            </div>
          </div>
        </div>
      )}
    </WhiteboardStage>
  );
};

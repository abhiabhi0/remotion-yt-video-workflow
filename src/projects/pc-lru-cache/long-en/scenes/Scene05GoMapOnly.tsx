import React from 'react';
import {
  GO_MAP_CTOR,
  GO_MAP_GET,
  GO_MAP_PUT_EVICT,
  GO_MAP_PUT_HEAD,
  GO_MAP_TYPES,
} from '../codeMasters';
import { LRU_COLORS, LRU_FONTS } from '../theme';
import type { ChapterTiming } from '../timelineTypes';
import { ramp, settleIn } from '../syncUtils';
import { CodePanel, type HighlightTone } from '../components/CodePanel';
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

export const Scene05GoMapOnly: React.FC<Props> = ({ chapter, absFrame }) => {
  const fStructs = cueFrame(chapter, 'c5_structs', 230);
  const fCtor = cueFrame(chapter, 'c5_ctor', 878);
  const fGetCheck = cueFrame(chapter, 'c5_get_check', 1022);
  const fGetCopy = cueFrame(chapter, 'c5_get_copy', 1314);
  const fPutGuard = cueFrame(chapter, 'c5_put_guard', 1774);
  const fPutScan = cueFrame(chapter, 'c5_put_scan', 2278);
  const fPutInsert = cueFrame(chapter, 'c5_put_insert', 2592);

  // Word-exact cues for the deletion -> counter++ -> map assignment sequence (12:50 = frame 23104)
  // Word timings in word-cues.json:
  //   23000 "Once the iteration is complete," -> 23055 "we delete that key."
  //   23104 "Finally, we" -> 23134 "increment the counter" -> 23170 "insert the new entry."
  const fDeleteExec = fPutInsert + 55; // 23055
  const fFinally = fPutInsert + 104; // 23104
  const fIncrement = fPutInsert + 134; // 23134
  const fAssign = fPutInsert + 170; // 23170

  // Determine active Go block, branch range, and changed state (full-width stacked layout uses bottom frame space)
  let block = GO_MAP_TYPES;
  let activeLines: number[] = [];
  let activeTone: HighlightTone = 'cyan';
  let visibleRange: readonly [number, number] | undefined;
  let branchTag: { lineNumber: number; text: string; tone: HighlightTone } | undefined;
  let memoryNote: string | undefined;

  let counter = 3;
  let counterChanged = false;
  let rows: MapTableRow[] = [
    { keyLabel: 'C', valueLabel: '30', lastUsed: 3 },
    { keyLabel: 'A', valueLabel: '10', lastUsed: 1 },
    { keyLabel: 'B', valueLabel: '20', lastUsed: 2 },
  ];
  let localEntryCopy:
    | { keyLabel: string; valueLabel: string; lastUsed: number; writtenBack: boolean }
    | undefined;
  let scanVars:
    | { found: boolean; minLastUsed: number | string; lruKey: string; comparingText?: string }
    | undefined;

  if (absFrame < fCtor) {
    block = GO_MAP_TYPES;
    const p = ramp(absFrame, fStructs, fCtor);
    if (p < 0.45) {
      visibleRange = [5, 8];
      activeLines = [5, 6, 7, 8];
      activeTone = 'cyan';
      memoryNote = 'Entry stores { Value: int, LastUsed: uint64 } directly by value (no pointer)';
    } else {
      visibleRange = [10, 14];
      activeLines = [10, 11, 12, 13, 14];
      activeTone = 'amber';
      memoryNote = 'LRUCache stores capacity, monotonic uint64 counter, and map[int]Entry';
    }
  } else if (absFrame < fGetCheck) {
    block = GO_MAP_CTOR;
    visibleRange = [16, 21];
    activeLines = [16, 17, 18, 19, 20, 21];
    activeTone = 'check';
    memoryNote = 'NewLRUCache(capacity) initializes empty map[int]Entry and counter = 0';
  } else if (absFrame < fPutGuard) {
    block = GO_MAP_GET;
    if (absFrame < fGetCopy) {
      visibleRange = [24, 27];
      const p = ramp(absFrame, fGetCheck, fGetCopy);
      if (p < 0.5) {
        activeLines = [24];
        activeTone = 'cyan';
        branchTag = { lineNumber: 24, text: 'exists = true ✓', tone: 'check' };
      } else {
        activeLines = [25, 26];
        activeTone = 'coral';
        branchTag = { lineNumber: 25, text: '!exists → -1 (miss)', tone: 'coral' };
      }
    } else {
      // Value semantics demonstration: show active branch [28..32] + full-width localEntryCopy + map row A
      visibleRange = [28, 32];
      const p = ramp(absFrame, fGetCopy, fPutGuard);
      if (p < 0.35) {
        activeLines = [28, 29];
        activeTone = 'amber';
        branchTag = { lineNumber: 29, text: 'local copy = 4', tone: 'amber' };
        counter = 4;
        counterChanged = true;
        localEntryCopy = { keyLabel: 'A', valueLabel: '10', lastUsed: 4, writtenBack: false };
      } else if (p < 0.76) {
        activeLines = [30];
        activeTone = 'check';
        branchTag = { lineNumber: 30, text: 'map[A] ← entry ✓', tone: 'check' };
        counter = 4;
        counterChanged = true;
        rows = [
          { keyLabel: 'C', valueLabel: '30', lastUsed: 3 },
          { keyLabel: 'A', valueLabel: '10', lastUsed: 4, state: 'hit' },
          { keyLabel: 'B', valueLabel: '20', lastUsed: 2 },
        ];
        localEntryCopy = { keyLabel: 'A', valueLabel: '10', lastUsed: 4, writtenBack: true };
      } else {
        activeLines = [31];
        activeTone = 'check';
        counter = 4;
        rows = [
          { keyLabel: 'C', valueLabel: '30', lastUsed: 3 },
          { keyLabel: 'A', valueLabel: '10', lastUsed: 4, state: 'hit' },
          { keyLabel: 'B', valueLabel: '20', lastUsed: 2 },
        ];
        localEntryCopy = { keyLabel: 'A', valueLabel: '10', lastUsed: 4, writtenBack: true };
        branchTag = { lineNumber: 31, text: 'returns 10 ✓', tone: 'check' };
      }
    }
  } else if (absFrame < fPutScan) {
    block = GO_MAP_PUT_HEAD;
    const p = ramp(absFrame, fPutGuard, fPutScan);
    if (p < 0.32) {
      visibleRange = [35, 37];
      activeLines = [35, 36];
      activeTone = 'coral';
      branchTag = { lineNumber: 35, text: 'capacity=3 > 0', tone: 'check' };
      memoryNote = 'Guard: capacity ≤ 0 ignores Put and returns immediately';
    } else {
      visibleRange = [38, 43];
      activeLines = [38, 39, 40, 41, 42, 43];
      activeTone = 'cyan';
      branchTag = { lineNumber: 42, text: 'A updated ✓', tone: 'check' };
      counter = 5;
      counterChanged = true;
      rows = [
        { keyLabel: 'C', valueLabel: '30', lastUsed: 3 },
        { keyLabel: 'A', valueLabel: '99', lastUsed: 5, state: 'hit' },
        { keyLabel: 'B', valueLabel: '20', lastUsed: 2 },
      ];
      localEntryCopy = { keyLabel: 'A', valueLabel: '99', lastUsed: 5, writtenBack: true };
    }
  } else {
    block = GO_MAP_PUT_EVICT;
    counter = 4;
    if (absFrame < fPutInsert) {
      const p = ramp(absFrame, fPutScan, fPutInsert);
      if (p < 0.25) {
        visibleRange = [45, 48];
        activeLines = [46, 47, 48];
        activeTone = 'amber';
        scanVars = { found: false, minLastUsed: '0', lruKey: '—', comparingText: 'Init scan state' };
      } else if (p < 0.52) {
        visibleRange = [49, 55];
        activeLines = [49, 50, 51, 52, 53];
        activeTone = 'amber';
        rows = [
          { keyLabel: 'C', valueLabel: '30', lastUsed: 3, state: 'min' },
          { keyLabel: 'A', valueLabel: '10', lastUsed: 4 },
          { keyLabel: 'B', valueLabel: '20', lastUsed: 2 },
        ];
        scanVars = {
          found: true,
          minLastUsed: 3,
          lruKey: 'C',
          comparingText: '!found → first candidate C (3)',
        };
      } else if (p < 0.76) {
        visibleRange = [49, 55];
        activeLines = [50];
        activeTone = 'amber';
        rows = [
          { keyLabel: 'C', valueLabel: '30', lastUsed: 3, state: 'min' },
          { keyLabel: 'A', valueLabel: '10', lastUsed: 4, state: 'scanning' },
          { keyLabel: 'B', valueLabel: '20', lastUsed: 2 },
        ];
        scanVars = {
          found: true,
          minLastUsed: 3,
          lruKey: 'C',
          comparingText: '4 < 3 false → keep C',
        };
      } else {
        visibleRange = [49, 55];
        activeLines = [50, 51, 52, 53];
        activeTone = 'coral';
        rows = [
          { keyLabel: 'C', valueLabel: '30', lastUsed: 3 },
          { keyLabel: 'A', valueLabel: '10', lastUsed: 4 },
          { keyLabel: 'B', valueLabel: '20', lastUsed: 2, state: 'evict' },
        ];
        scanVars = {
          found: true,
          minLastUsed: 2,
          lruKey: 'B',
          comparingText: '2 < 3 true → lruKey = B!',
        };
      }
    } else {
      // Exact cue sequence from frame 23000 ("Once the iteration is complete...") through 23478
      if (absFrame < fFinally) {
        visibleRange = [55, 57];
        activeLines = [56];
        activeTone = 'coral';
        const deletedYet = absFrame >= fDeleteExec;
        rows = deletedYet
          ? [
              { keyLabel: 'C', valueLabel: '30', lastUsed: 3 },
              { keyLabel: 'A', valueLabel: '10', lastUsed: 4 },
            ]
          : [
              { keyLabel: 'C', valueLabel: '30', lastUsed: 3 },
              { keyLabel: 'A', valueLabel: '10', lastUsed: 4 },
              { keyLabel: 'B', valueLabel: '20', lastUsed: 2, state: 'evict' },
            ];
        if (deletedYet) {
          branchTag = { lineNumber: 56, text: 'deleted B ✓', tone: 'coral' };
        }
        scanVars = {
          found: true,
          minLastUsed: 2,
          lruKey: deletedYet ? 'B (deleted)' : 'B',
          comparingText: deletedYet ? 'delete(l.cache, B) executed ✓' : 'delete(l.cache, B)',
        };
      } else {
        // From frame 23104 ("Finally, we increment the counter and insert the new entry"):
        // Deletion highlight ends BEFORE 23104.
        visibleRange = [55, 60];
        if (absFrame < fIncrement) {
          activeLines = [];
          counter = 4;
          counterChanged = false;
          rows = [
            { keyLabel: 'C', valueLabel: '30', lastUsed: 3 },
            { keyLabel: 'A', valueLabel: '10', lastUsed: 4 },
          ];
          scanVars = {
            found: true,
            minLastUsed: 2,
            lruKey: 'B (deleted)',
            comparingText: 'B deleted • ready for next step',
          };
        } else if (absFrame < fAssign) {
          activeLines = [58];
          activeTone = 'amber';
          branchTag = { lineNumber: 58, text: 'l.counter = 5', tone: 'amber' };
          counter = 5;
          counterChanged = true;
          rows = [
            { keyLabel: 'C', valueLabel: '30', lastUsed: 3 },
            { keyLabel: 'A', valueLabel: '10', lastUsed: 4 },
          ];
          scanVars = {
            found: true,
            minLastUsed: 2,
            lruKey: 'B (deleted)',
            comparingText: 'l.counter++ → 5 (B deleted)',
          };
        } else {
          activeLines = [59];
          activeTone = 'check';
          branchTag = { lineNumber: 59, text: 'D inserted ✓', tone: 'check' };
          counter = 5;
          counterChanged = true;
          rows = [
            { keyLabel: 'C', valueLabel: '30', lastUsed: 3 },
            { keyLabel: 'A', valueLabel: '10', lastUsed: 4 },
            { keyLabel: 'D', valueLabel: '40', lastUsed: 5, state: 'inserted' },
          ];
          scanVars = {
            found: true,
            minLastUsed: 2,
            lruKey: 'B (deleted)',
            comparingText: 'D{Value: 40, LastUsed: 5} inserted ✓',
          };
        }
      }
    }
  }

  return (
    <WhiteboardStage
      absFrame={absFrame}
      chapterNumber={5}
      chapterTitle="Go: Map + Logical Counter"
      mode="GO · MAP + COUNTER"
      subtitle="Value semantics & O(N) range scan"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          alignItems: 'center',
          paddingTop: 6,
          opacity: settleIn(absFrame, chapter.startFrame, 14),
        }}
      >
        <CodePanel
          block={block}
          activeLines={activeLines}
          activeTone={activeTone}
          visibleRange={visibleRange}
          branchTag={branchTag}
          width={1752}
          fontSize={visibleRange && visibleRange[1] - visibleRange[0] >= 6 ? 37 : 42}
          headerNote="no uint64 wraparound assumed"
        />

        {memoryNote ? (
          <div
            style={{
              width: 1752,
              backgroundColor: LRU_COLORS.surface,
              border: `2px solid ${LRU_COLORS.borderBright}`,
              borderRadius: 16,
              padding: '24px 32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <span style={{ fontFamily: LRU_FONTS.mono, fontSize: 28, fontWeight: 800, color: LRU_COLORS.cyan }}>
              MEMORY LAYOUT
            </span>
            <span style={{ fontFamily: LRU_FONTS.body, fontSize: 29, fontWeight: 600, color: LRU_COLORS.offWhite }}>
              {memoryNote}
            </span>
          </div>
        ) : (
          <MapTableDiagram
            title="cache : map[int]Entry"
            counter={counter}
            counterChanged={counterChanged}
            rows={rows}
            localEntryCopy={localEntryCopy}
            scanVars={scanVars}
            width={1752}
            horizontalLayout
          />
        )}
      </div>
    </WhiteboardStage>
  );
};

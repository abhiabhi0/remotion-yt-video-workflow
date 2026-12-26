import React from 'react';
import { LRU_COLORS, LRU_FONTS } from '../theme';
import type { ChapterTiming } from '../timelineTypes';
import { ramp, settleIn } from '../syncUtils';
import { DoublyLinkedListDiagram } from '../components/DoublyLinkedListDiagram';
import { WhiteboardStage } from '../components/WhiteboardStage';

interface Props {
  chapter: ChapterTiming;
  absFrame: number;
}

function cueFrame(chapter: ChapterTiming, id: string, fallbackOffset: number): number {
  const found = chapter.cues.find((c) => c.id === id);
  return found ? found.startFrame : chapter.startFrame + fallbackOffset;
}

export const Scene03WhyDllAndMap: React.FC<Props> = ({ chapter, absFrame }) => {
  const fWhatIf = cueFrame(chapter, 'c3_whatif', 0);
  const fArray = cueFrame(chapter, 'c3_array', 420);
  const fSll = cueFrame(chapter, 'c3_sll', 650);
  const fDll = cueFrame(chapter, 'c3_dll', 900);
  const fHeadTail = cueFrame(chapter, 'c3_head_tail', 1200);
  const fMissingLookup = cueFrame(chapter, 'c3_missing_lookup', 1420);
  const fMapSolves = cueFrame(chapter, 'c3_map_solves', 1650);
  const fCombine = cueFrame(chapter, 'c3_combine', 1950);

  const stage =
    absFrame < fArray
      ? 'whatif'
      : absFrame < fDll
        ? 'array-vs-sll'
        : absFrame < fMapSolves
          ? 'dll-and-search-gap'
          : 'map-plus-dll';

  const shiftP = ramp(absFrame, fArray + 25, fArray + 120);

  return (
    <WhiteboardStage
      absFrame={absFrame}
      chapterNumber={3}
      chapterTitle="Deriving Doubly Linked List + Hashmap"
      mode="CONCEPT"
      subtitle="Eliminating the O(N) scan"
    >
      {/* 1. Carry selected minimum B into permanent tail marker */}
      {stage === 'whatif' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            paddingTop: 28,
            opacity: settleIn(absFrame, fWhatIf, 16),
          }}
        >
          <div style={{ fontFamily: LRU_FONTS.heading, fontSize: 44, fontWeight: 800, color: LRU_COLORS.offWhite }}>
            What if we always knew where the LRU element was?
          </div>
          <DoublyLinkedListDiagram
            width={1680}
            height={460}
            nodeWidth={188}
            nodeHeight={110}
            nullKeyword="NULL"
            nodes={[
              { id: 'A', keyLabel: 'A', valueLabel: 'vA', x: 430, y: 190, state: 'lookup' },
              { id: 'C', keyLabel: 'C', valueLabel: 'vC', x: 840, y: 190 },
              { id: 'B', keyLabel: 'B', valueLabel: 'vB', x: 1250, y: 190, state: 'evict' },
            ]}
            links={[
              { fromId: 'A', toId: 'C', kind: 'next' },
              { fromId: 'C', toId: 'A', kind: 'prev' },
              { fromId: 'C', toId: 'B', kind: 'next' },
              { fromId: 'B', toId: 'C', kind: 'prev' },
            ]}
            headTargetId="A"
            tailTargetId="B"
            annotation={{
              text: 'Selected minimum B becomes a permanent tail marker → O(1) eviction!',
              tone: 'coral',
            }}
          />
        </div>
      )}

      {/* 2. Array shifting O(N) vs Singly Linked List missing Prev */}
      {stage === 'array-vs-sll' && (
        <div style={{ display: 'flex', gap: 36, paddingTop: 24, height: '100%' }}>
          {/* Array card */}
          <div
            style={{
              flex: 1,
              backgroundColor: LRU_COLORS.surface,
              border: `2.5px solid ${LRU_COLORS.coral}`,
              borderRadius: 20,
              padding: 32,
              opacity: settleIn(absFrame, fArray, 16),
            }}
          >
            <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 34, fontWeight: 800, color: LRU_COLORS.coral }}>
              Array: O(N) shifts
            </div>
            <div style={{ fontFamily: LRU_FONTS.body, fontSize: 26, color: LRU_COLORS.bodyInk, marginTop: 10 }}>
              Moving to index 0 shifts every earlier element right:
            </div>
            <div style={{ display: 'flex', gap: 18, marginTop: 46, justifyContent: 'center' }}>
              {['C', 'B', 'A'].map((k, idx) => (
                <div
                  key={k}
                  style={{
                    width: 124,
                    height: 104,
                    borderRadius: 14,
                    backgroundColor: LRU_COLORS.surfaceElevated,
                    border: `2.5px solid ${k === 'A' ? LRU_COLORS.cyan : LRU_COLORS.coral}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: LRU_FONTS.mono,
                    fontSize: 40,
                    fontWeight: 800,
                    color: k === 'A' ? LRU_COLORS.cyan : LRU_COLORS.offWhite,
                    transform:
                      k === 'A'
                        ? `translate(${-shiftP * 265}px, ${-Math.sin(shiftP * Math.PI) * 60}px)`
                        : `translateX(${shiftP * 142}px)`,
                  }}
                >
                  {k}
                  <span style={{ fontSize: 20, color: LRU_COLORS.muted, marginLeft: 8 }}>[{idx}]</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 42, fontFamily: LRU_FONTS.mono, fontSize: 25, fontWeight: 700, color: LRU_COLORS.coral, textAlign: 'center' }}>
              Shift cost grows with N → O(N) ×
            </div>
          </div>

          {/* Singly Linked List card */}
          <div
            style={{
              flex: 1,
              backgroundColor: LRU_COLORS.surface,
              border: `2.5px solid ${LRU_COLORS.amber}`,
              borderRadius: 20,
              padding: 32,
              opacity: settleIn(absFrame, fSll, 16),
            }}
          >
            <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 34, fontWeight: 800, color: LRU_COLORS.amber }}>
              Singly List: No Prev
            </div>
            <div style={{ fontFamily: LRU_FONTS.body, fontSize: 26, color: LRU_COLORS.bodyInk, marginTop: 10 }}>
              Detaching B needs A.next, but B has no link back to A:
            </div>
            <svg width={760} height={220} viewBox="0 0 760 220" style={{ marginTop: 20 }}>
              <defs>
                <marker id="sll-arr" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto">
                  <path d="M 1 2 L 10 6 L 1 10 z" fill={LRU_COLORS.cyan} />
                </marker>
              </defs>
              {['C', 'B', 'A'].map((k, idx) => {
                const x = 130 + idx * 240;
                return (
                  <g key={k}>
                    <rect
                      x={x - 74}
                      y={56}
                      width={148}
                      height={90}
                      rx={14}
                      fill={LRU_COLORS.surfaceElevated}
                      stroke={k === 'B' ? LRU_COLORS.amber : LRU_COLORS.borderBright}
                      strokeWidth={2.5}
                    />
                    <text x={x} y={114} textAnchor="middle" fill={LRU_COLORS.offWhite} fontFamily={LRU_FONTS.mono} fontSize={40} fontWeight={800}>
                      {k}
                    </text>
                  </g>
                );
              })}
              <line x1={204} y1={101} x2={290} y2={101} stroke={LRU_COLORS.cyan} strokeWidth={3.5} markerEnd="url(#sll-arr)" />
              <line x1={444} y1={101} x2={530} y2={101} stroke={LRU_COLORS.cyan} strokeWidth={3.5} markerEnd="url(#sll-arr)" />
              <text x={250} y={184} textAnchor="middle" fill={LRU_COLORS.coral} fontFamily={LRU_FONTS.mono} fontSize={24} fontWeight={800}>
                ← Prev? missing (O(N) scan)
              </text>
            </svg>
          </div>
        </div>
      )}

      {/* 3. Doubly Linked List + why list alone still searches */}
      {stage === 'dll-and-search-gap' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            paddingTop: 12,
            opacity: settleIn(absFrame, fDll, 16),
          }}
        >
          <DoublyLinkedListDiagram
            width={1700}
            height={490}
            nodeWidth={206}
            nodeHeight={112}
            nullKeyword="NULL"
            nodes={[
              { id: 'C', keyLabel: 'C', valueLabel: 'vC', x: 430, y: 195, state: 'confirmed' },
              { id: 'B', keyLabel: 'B', valueLabel: 'vB', x: 840, y: 195, state: 'active' },
              { id: 'A', keyLabel: 'A', valueLabel: 'vA', x: 1250, y: 195 },
            ]}
            links={[
              { fromId: 'C', toId: 'B', kind: 'next', highlight: 'new' },
              { fromId: 'B', toId: 'C', kind: 'prev', highlight: 'new' },
              { fromId: 'B', toId: 'A', kind: 'next' },
              { fromId: 'A', toId: 'B', kind: 'prev' },
            ]}
            headTargetId="C"
            tailTargetId="A"
            showHeadBadge={absFrame >= fHeadTail + 40}
            showTailBadge={absFrame >= fHeadTail + 68}
            orderLeftLabel={absFrame >= fHeadTail ? '◀ MRU (head)' : '◀ Most Recent'}
            orderRightLabel={absFrame >= fHeadTail ? 'LRU (tail) ▶' : 'Least Recent ▶'}
            annotation={{
              text:
                absFrame >= fMissingLookup
                  ? 'Gap: Given key only, how do we find node B in O(1)?'
                  : 'Doubly Linked List: Prev + Next links rewire in O(1)',
              tone: absFrame >= fMissingLookup ? 'coral' : 'check',
            }}
          />

          {absFrame >= fMissingLookup && (
            <div
              style={{
                backgroundColor: LRU_COLORS.coralDim,
                border: `2px solid ${LRU_COLORS.coral}`,
                borderRadius: 14,
                padding: '16px 32px',
                fontFamily: LRU_FONTS.mono,
                fontSize: 28,
                fontWeight: 700,
                color: LRU_COLORS.coral,
              }}
            >
              List alone: O(1) detach, but O(N) to find a key!
            </div>
          )}
        </div>
      )}

      {/* 4. Introduce key -> *Node map exactly when narration solves lookup */}
      {stage === 'map-plus-dll' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            paddingTop: 8,
            opacity: settleIn(absFrame, fMapSolves, 16),
          }}
        >
          <DoublyLinkedListDiagram
            width={1680}
            height={610}
            nodeWidth={188}
            nodeHeight={110}
            nullKeyword="NULL"
            mapTitle="cache : map[key] → *Node (direct pointer)"
            mapBuckets={[
              { keyLabel: 'A', targetNodeId: 'A', highlight: 'lookup' },
              { keyLabel: 'B', targetNodeId: 'B', highlight: 'normal' },
              { keyLabel: 'C', targetNodeId: 'C', highlight: 'insert' },
            ]}
            nodes={[
              { id: 'C', keyLabel: 'C', valueLabel: 'vC', x: 430, y: 360, state: 'confirmed' },
              { id: 'B', keyLabel: 'B', valueLabel: 'vB', x: 840, y: 360 },
              { id: 'A', keyLabel: 'A', valueLabel: 'vA', x: 1250, y: 360, state: 'lookup' },
            ]}
            links={[
              { fromId: 'C', toId: 'B', kind: 'next' },
              { fromId: 'B', toId: 'C', kind: 'prev' },
              { fromId: 'B', toId: 'A', kind: 'next' },
              { fromId: 'A', toId: 'B', kind: 'prev' },
            ]}
            headTargetId="C"
            tailTargetId="A"
            annotation={{
              text:
                absFrame >= fCombine
                  ? 'Hashmap (where it is) + Doubly Linked List (recency order) = O(1) ✓'
                  : 'Key maps directly to a pointer to its node — zero list search!',
              tone: absFrame >= fCombine ? 'check' : 'cyan',
            }}
          />
        </div>
      )}
    </WhiteboardStage>
  );
};

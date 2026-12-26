import React from 'react';
import { GO_MUTEX_FIX } from '../codeMasters';
import { LRU_COLORS, LRU_FONTS } from '../theme';
import type { ChapterTiming } from '../timelineTypes';
import { ramp, settleIn } from '../syncUtils';
import { CodePanel } from '../components/CodePanel';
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

export const Scene09ConcurrencyAndRecap: React.FC<Props> = ({ chapter, absFrame }) => {
  const fRace = cueFrame(chapter, 'c9_race', 0);
  const fMutex = cueFrame(chapter, 'c9_mutex', 541);
  const fInterview = cueFrame(chapter, 'c9_interview', 1327);
  const fInsight = cueFrame(chapter, 'c9_insight', 2197);

  const stage =
    absFrame < fMutex
      ? 'race'
      : absFrame < fInterview
        ? 'mutex'
        : absFrame < fInsight
          ? 'interview'
          : 'closing';

  const racePulse = Math.sin(ramp(absFrame, fRace, fMutex) * Math.PI * 6);

  return (
    <WhiteboardStage
      absFrame={absFrame}
      chapterNumber={9}
      chapterTitle="Concurrency & Interview Summary"
      mode={stage === 'race' || stage === 'mutex' ? 'CONCURRENCY' : 'CONCEPT'}
      subtitle={
        stage === 'mutex'
          ? 'Proposed fix: sync.Mutex across map + recency state'
          : 'Why combining Hashmap + DLL solves LRU'
      }
    >
      {/* 1. Two Goroutine Lanes colliding on Get hit */}
      {stage === 'race' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
            paddingTop: 18,
            opacity: settleIn(absFrame, fRace, 16),
          }}
        >
          <div style={{ fontFamily: LRU_FONTS.heading, fontSize: 38, fontWeight: 800, color: LRU_COLORS.coral, textAlign: 'center' }}>
            Data Race: Even Get(key) mutates shared state!
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {[
              { g: 'Goroutine G1', call: 'Get(A) → writes head/tail & counter', color: LRU_COLORS.cyan },
              { g: 'Goroutine G2', call: 'Get(C) → writes head/tail & map!', color: LRU_COLORS.amber },
            ].map((lane) => (
              <div
                key={lane.g}
                style={{
                  backgroundColor: LRU_COLORS.surface,
                  border: `2.5px solid ${lane.color}`,
                  borderRadius: 16,
                  padding: '24px 30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontFamily: LRU_FONTS.mono, fontSize: 31, fontWeight: 800, color: lane.color }}>
                  {lane.g}
                </span>
                <span style={{ fontFamily: LRU_FONTS.mono, fontSize: 27, fontWeight: 600, color: LRU_COLORS.offWhite }}>
                  {lane.call}
                </span>
                <span
                  style={{
                    fontFamily: LRU_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: LRU_COLORS.coral,
                    opacity: 0.7 + 0.3 * racePulse,
                  }}
                >
                  CONCURRENT WRITE ×
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              alignSelf: 'center',
              backgroundColor: LRU_COLORS.coralDim,
              border: `2px solid ${LRU_COLORS.coral}`,
              borderRadius: 14,
              padding: '16px 32px',
              fontFamily: LRU_FONTS.mono,
              fontSize: 27,
              fontWeight: 700,
              color: LRU_COLORS.coral,
            }}
          >
            No lock → torn pointers + fatal Go concurrent map write!
          </div>
        </div>
      )}

      {/* 2. Proposed fix: full-width Code + bottom Mutex boundary callout */}
      {stage === 'mutex' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            alignItems: 'center',
            paddingTop: 6,
            opacity: settleIn(absFrame, fMutex, 16),
          }}
        >
          <CodePanel
            block={GO_MUTEX_FIX}
            activeLines={[2, 6, 7]}
            activeTone="check"
            width={1752}
            fontSize={38}
            headerNote="Proposed fix (not in base)"
          />

          <div
            style={{
              width: 1752,
              backgroundColor: LRU_COLORS.checkDim,
              border: `2.5px solid ${LRU_COLORS.check}`,
              borderRadius: 16,
              padding: '20px 30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 30, fontWeight: 800, color: LRU_COLORS.check }}>
              Single Mutex Boundary ✓
            </div>
            <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 28, fontWeight: 700, color: LRU_COLORS.offWhite }}>
              One mu.Lock() wraps Get / Put across map + list together
            </div>
          </div>
        </div>
      )}

      {/* 3. Interview derivation roadmap */}
      {stage === 'interview' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            paddingTop: 22,
            opacity: settleIn(absFrame, fInterview, 16),
          }}
        >
          <div style={{ fontFamily: LRU_FONTS.heading, fontSize: 42, fontWeight: 800, color: LRU_COLORS.offWhite, textAlign: 'center' }}>
            How to Derive This in an Interview
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, marginTop: 10 }}>
            {[
              { n: '1. Clarify Requirements', desc: 'Get(key), Put(key, val), capacity eviction, O(1) goal', color: LRU_COLORS.cyan, offset: 0 },
              { n: '2. Hashmap Alone', desc: 'O(1) lookup, but finding LRU entry requires O(N) scan', color: LRU_COLORS.amber, offset: 240 },
              { n: '3. Introduce Doubly Linked List', desc: 'Maintains recency order: O(1) detach & head/tail updates', color: LRU_COLORS.violet, offset: 520 },
              { n: '4. Combine Both', desc: 'Map locates node; DLL orders recency → zero linear scans ✓', color: LRU_COLORS.check, offset: 700 },
            ].map((card) => (
              <div
                key={card.n}
                style={{
                  backgroundColor: LRU_COLORS.surface,
                  border: `2.5px solid ${card.color}`,
                  borderRadius: 18,
                  padding: 28,
                  opacity: settleIn(absFrame, fInterview + card.offset, 18),
                }}
              >
                <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 31, fontWeight: 800, color: card.color }}>
                  {card.n}
                </div>
                <div style={{ fontFamily: LRU_FONTS.body, fontSize: 26, color: LRU_COLORS.bodyInk, marginTop: 10 }}>
                  {card.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Final Insight on the SAME D <-> A <-> C cache: Where vs How Recently */}
      {stage === 'closing' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            opacity: settleIn(absFrame, fInsight, 16),
          }}
        >
          <DoublyLinkedListDiagram
            width={1680}
            height={540}
            nodeWidth={188}
            nodeHeight={110}
            nullKeyword="nil"
            mapTitle="HASHMAP: WHERE an item is → O(1) Lookup"
            mapBuckets={[
              { keyLabel: 'A', targetNodeId: 'A', highlight: 'lookup' },
              { keyLabel: 'C', targetNodeId: 'C', highlight: 'lookup' },
              { keyLabel: 'D', targetNodeId: 'D', highlight: 'lookup' },
            ]}
            nodes={[
              { id: 'D', keyLabel: 'D', valueLabel: 'vD', x: 430, y: 325, state: 'confirmed' },
              { id: 'A', keyLabel: 'A', valueLabel: 'vA', x: 840, y: 325, state: 'confirmed' },
              { id: 'C', keyLabel: 'C', valueLabel: 'vC', x: 1250, y: 325, state: 'confirmed' },
            ]}
            links={[
              { fromId: 'D', toId: 'A', kind: 'next', highlight: 'new' },
              { fromId: 'A', toId: 'D', kind: 'prev', highlight: 'new' },
              { fromId: 'A', toId: 'C', kind: 'next', highlight: 'new' },
              { fromId: 'C', toId: 'A', kind: 'prev', highlight: 'new' },
            ]}
            headTargetId="D"
            tailTargetId="C"
            annotation={{
              text: 'DOUBLY LINKED LIST: HOW RECENTLY used → O(1) Order ✓',
              tone: 'check',
            }}
          />

          <div
            style={{
              display: 'flex',
              gap: 32,
              fontFamily: LRU_FONTS.mono,
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            <span style={{ padding: '12px 26px', borderRadius: 12, backgroundColor: LRU_COLORS.cyanDim, border: `2px solid ${LRU_COLORS.cyan}`, color: LRU_COLORS.cyan }}>
              Hashmap = Where it is
            </span>
            <span style={{ padding: '12px 26px', borderRadius: 12, backgroundColor: LRU_COLORS.checkDim, border: `2px solid ${LRU_COLORS.check}`, color: LRU_COLORS.check }}>
              Doubly Linked List = How recently used
            </span>
          </div>
        </div>
      )}
    </WhiteboardStage>
  );
};

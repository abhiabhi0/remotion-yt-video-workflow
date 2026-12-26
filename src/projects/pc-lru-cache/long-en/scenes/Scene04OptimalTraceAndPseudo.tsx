import React from 'react';
import {
  PSEUDO_DLL_ADD,
  PSEUDO_DLL_GET,
  PSEUDO_DLL_INIT,
  PSEUDO_DLL_MOVE,
  PSEUDO_DLL_PUT,
  PSEUDO_DLL_REMOVE,
} from '../codeMasters';
import { LRU_COLORS, LRU_FONTS } from '../theme';
import type { ChapterTiming } from '../timelineTypes';
import { lerp, ramp, settleIn } from '../syncUtils';
import { CodePanel } from '../components/CodePanel';
import {
  DoublyLinkedListDiagram,
  type DllLinkSpec,
  type DllNodeSpec,
  type MapBucketSpec,
} from '../components/DoublyLinkedListDiagram';
import { WhiteboardStage } from '../components/WhiteboardStage';

interface Props {
  chapter: ChapterTiming;
  absFrame: number;
}

function cueFrame(chapter: ChapterTiming, id: string, fallbackOffset: number): number {
  const found = chapter.cues.find((c) => c.id === id);
  return found ? found.startFrame : chapter.startFrame + fallbackOffset;
}

export const Scene04OptimalTraceAndPseudo: React.FC<Props> = ({ chapter, absFrame }) => {
  const fSetup = cueFrame(chapter, 'c4_setup', 0);
  const fGetA = cueFrame(chapter, 'c4_get_a', 710);
  const fDetachA = cueFrame(chapter, 'c4_detach_a', 900);
  const fPutD = cueFrame(chapter, 'c4_put_d', 1410);
  const fEvictB = cueFrame(chapter, 'c4_evict_b', 1660);
  const fPseudoInit = cueFrame(chapter, 'c4_pseudo_init', 2300);
  const fPseudoRem = cueFrame(chapter, 'c4_pseudo_remove', 2780);
  const fPseudoAdd = cueFrame(chapter, 'c4_pseudo_add', 3200);
  const fPseudoMove = cueFrame(chapter, 'c4_pseudo_move', 3520);
  const fPseudoGet = cueFrame(chapter, 'c4_pseudo_get', 3960);
  const fPseudoPut = cueFrame(chapter, 'c4_pseudo_put', 4330);

  const isPseudo = absFrame >= fPseudoInit;

  // Trace coordinates (3 slots: left=470, mid=810, right=1150, y=380)
  const slotX = [470, 810, 1150];
  const rowY = 390;

  let nodes: DllNodeSpec[] = [];
  let links: DllLinkSpec[] = [];
  let buckets: MapBucketSpec[] = [];
  let headId: string | null = 'C';
  let tailId: string | null = 'A';
  let annotation: { text: string; tone: 'cyan' | 'amber' | 'coral' | 'check' | 'violet' } = {
    text: 'Insert A → B → C at head: order C ↔ B ↔ A',
    tone: 'cyan',
  };

  if (absFrame < fGetA) {
    // Setup C <-> B <-> A (start revealing A immediately after fSetup+75 so 8:36 isn't empty)
    const showA = absFrame >= fSetup + 75;
    const showB = absFrame >= fSetup + 170;
    const showC = absFrame >= fSetup + 240;
    if (!showA) {
      headId = null;
      tailId = null;
      annotation = { text: 'Capacity = 3 • Insert A, then B, then C at head', tone: 'cyan' };
    } else if (!showB) {
      nodes = [{ id: 'A', keyLabel: 'A', valueLabel: 'vA', x: slotX[0], y: rowY }];
      buckets = [{ keyLabel: 'A', targetNodeId: 'A', highlight: 'insert' }];
      headId = 'A';
      tailId = 'A';
    } else if (!showC) {
      nodes = [
        { id: 'B', keyLabel: 'B', valueLabel: 'vB', x: slotX[0], y: rowY },
        { id: 'A', keyLabel: 'A', valueLabel: 'vA', x: slotX[1], y: rowY },
      ];
      links = [
        { fromId: 'B', toId: 'A', kind: 'next' },
        { fromId: 'A', toId: 'B', kind: 'prev' },
      ];
      buckets = [
        { keyLabel: 'A', targetNodeId: 'A' },
        { keyLabel: 'B', targetNodeId: 'B', highlight: 'insert' },
      ];
      headId = 'B';
      tailId = 'A';
    } else {
      nodes = [
        { id: 'C', keyLabel: 'C', valueLabel: 'vC', x: slotX[0], y: rowY },
        { id: 'B', keyLabel: 'B', valueLabel: 'vB', x: slotX[1], y: rowY },
        { id: 'A', keyLabel: 'A', valueLabel: 'vA', x: slotX[2], y: rowY },
      ];
      links = [
        { fromId: 'C', toId: 'B', kind: 'next' },
        { fromId: 'B', toId: 'C', kind: 'prev' },
        { fromId: 'B', toId: 'A', kind: 'next' },
        { fromId: 'A', toId: 'B', kind: 'prev' },
      ];
      buckets = [
        { keyLabel: 'A', targetNodeId: 'A' },
        { keyLabel: 'B', targetNodeId: 'B' },
        { keyLabel: 'C', targetNodeId: 'C' },
      ];
      headId = 'C';
      tailId = 'A';
      annotation = {
        text: 'Order: C ↔ B ↔ A • head → C, tail → A • 3 direct map pointers',
        tone: 'check',
      };
    }
  } else if (absFrame < fPutD) {
    // Get(A): lookup map[A], detach A (tail becomes B), move A to head with map arrow attached!
    const pDetach = ramp(absFrame, fDetachA, fDetachA + 60);
    const pMove = ramp(absFrame, fDetachA + 70, fDetachA + 145);

    const aX =
      absFrame < fDetachA + 70
        ? slotX[2]
        : lerp(slotX[2], slotX[0], pMove);
    const aY =
      absFrame < fDetachA
        ? rowY
        : absFrame < fDetachA + 70
          ? lerp(rowY, rowY + 130, pDetach)
          : lerp(rowY + 130, rowY, pMove);

    const shiftRight = absFrame < fDetachA + 70 ? 0 : pMove;
    const cX = lerp(slotX[0], slotX[1], shiftRight);
    const bX = lerp(slotX[1], slotX[2], shiftRight);

    const detached = absFrame >= fDetachA && absFrame < fDetachA + 135;

    nodes = [
      { id: 'C', keyLabel: 'C', valueLabel: 'vC', x: cX, y: rowY },
      { id: 'B', keyLabel: 'B', valueLabel: 'vB', x: bX, y: rowY },
      {
        id: 'A',
        keyLabel: 'A',
        valueLabel: 'vA',
        x: aX,
        y: aY,
        state: detached ? 'detached' : 'lookup',
        showClearedLinks: absFrame >= fDetachA + 20 && absFrame < fDetachA + 85,
      },
    ];

    if (absFrame < fDetachA + 15) {
      links = [
        { fromId: 'C', toId: 'B', kind: 'next' },
        { fromId: 'B', toId: 'C', kind: 'prev' },
        { fromId: 'B', toId: 'A', kind: 'next', highlight: absFrame >= fDetachA ? 'severed' : 'normal' },
        { fromId: 'A', toId: 'B', kind: 'prev', highlight: absFrame >= fDetachA ? 'severed' : 'normal' },
      ];
      headId = 'C';
      tailId = 'A';
      annotation = { text: 'Get(A): map[A] jumps straight to node A — zero search!', tone: 'cyan' };
    } else if (absFrame < fDetachA + 135) {
      links = [
        { fromId: 'C', toId: 'B', kind: 'next' },
        { fromId: 'B', toId: 'C', kind: 'prev' },
      ];
      headId = 'C';
      tailId = 'B';
      annotation = {
        text: 'Detach A, update tail → B, move A to head (map[A] stays attached!)',
        tone: 'amber',
      };
    } else {
      links = [
        { fromId: 'A', toId: 'C', kind: 'next', highlight: 'new' },
        { fromId: 'C', toId: 'A', kind: 'prev', highlight: 'new' },
        { fromId: 'C', toId: 'B', kind: 'next' },
        { fromId: 'B', toId: 'C', kind: 'prev' },
      ];
      headId = 'A';
      tailId = 'B';
      annotation = { text: 'Order: A ↔ C ↔ B • O(1) promotion complete ✓', tone: 'check' };
    }

    buckets = [
      { keyLabel: 'A', targetNodeId: 'A', highlight: 'lookup' },
      { keyLabel: 'B', targetNodeId: 'B' },
      { keyLabel: 'C', targetNodeId: 'C' },
    ];
  } else {
    // Put(D): tail points to B -> DELETE cache[B] + REMOVE(B) -> Insert D at head -> D A C
    const pEvict = ramp(absFrame, fEvictB, fEvictB + 70);
    const pInsertD = ramp(absFrame, fEvictB + 95, fEvictB + 175);

    if (absFrame < fEvictB) {
      nodes = [
        { id: 'A', keyLabel: 'A', valueLabel: 'vA', x: slotX[0], y: rowY },
        { id: 'C', keyLabel: 'C', valueLabel: 'vC', x: slotX[1], y: rowY },
        { id: 'B', keyLabel: 'B', valueLabel: 'vB', x: slotX[2], y: rowY, state: 'evict' },
      ];
      links = [
        { fromId: 'A', toId: 'C', kind: 'next' },
        { fromId: 'C', toId: 'A', kind: 'prev' },
        { fromId: 'C', toId: 'B', kind: 'next' },
        { fromId: 'B', toId: 'C', kind: 'prev' },
      ];
      buckets = [
        { keyLabel: 'A', targetNodeId: 'A' },
        { keyLabel: 'B', targetNodeId: 'B', highlight: 'delete' },
        { keyLabel: 'C', targetNodeId: 'C' },
      ];
      headId = 'A';
      tailId = 'B';
      annotation = {
        text: 'Put(D): cache full • tail already points to victim B!',
        tone: 'coral',
      };
    } else if (absFrame < fEvictB + 95) {
      nodes = [
        { id: 'A', keyLabel: 'A', valueLabel: 'vA', x: slotX[0], y: rowY },
        { id: 'C', keyLabel: 'C', valueLabel: 'vC', x: slotX[1], y: rowY },
        {
          id: 'B',
          keyLabel: 'B',
          valueLabel: 'vB',
          x: slotX[2],
          y: rowY + pEvict * 160,
          opacity: Math.max(0, 1 - pEvict * 1.1),
          state: 'evict',
        },
      ];
      links = [
        { fromId: 'A', toId: 'C', kind: 'next' },
        { fromId: 'C', toId: 'A', kind: 'prev' },
      ];
      buckets = [
        { keyLabel: 'A', targetNodeId: 'A' },
        { keyLabel: 'B', targetNodeId: pEvict < 0.5 ? 'B' : null, highlight: 'delete' },
        { keyLabel: 'C', targetNodeId: 'C' },
      ];
      headId = 'A';
      tailId = 'C';
      annotation = {
        text: 'DELETE cache[B.key] & REMOVE(B) • tail moves to C',
        tone: 'coral',
      };
    } else {
      const aX = lerp(slotX[0], slotX[1], pInsertD);
      const cX = lerp(slotX[1], slotX[2], pInsertD);
      const dY = lerp(240, rowY, pInsertD);
      nodes = [
        { id: 'D', keyLabel: 'D', valueLabel: 'vD', x: slotX[0], y: dY, opacity: pInsertD, state: 'confirmed' },
        { id: 'A', keyLabel: 'A', valueLabel: 'vA', x: aX, y: rowY },
        { id: 'C', keyLabel: 'C', valueLabel: 'vC', x: cX, y: rowY },
      ];
      links =
        pInsertD > 0.45
          ? [
              { fromId: 'D', toId: 'A', kind: 'next', highlight: 'new' },
              { fromId: 'A', toId: 'D', kind: 'prev', highlight: 'new' },
              { fromId: 'A', toId: 'C', kind: 'next' },
              { fromId: 'C', toId: 'A', kind: 'prev' },
            ]
          : [
              { fromId: 'A', toId: 'C', kind: 'next' },
              { fromId: 'C', toId: 'A', kind: 'prev' },
            ];
      buckets = [
        { keyLabel: 'A', targetNodeId: 'A' },
        { keyLabel: 'C', targetNodeId: 'C' },
        { keyLabel: 'D', targetNodeId: 'D', highlight: 'insert' },
      ];
      headId = pInsertD > 0.5 ? 'D' : 'A';
      tailId = 'C';
      annotation = {
        text: 'Insert D at head, store cache[D] → *D • Final order: D ↔ A ↔ C ✓',
        tone: 'check',
      };
    }
  }

  // Pseudocode 2 active block & branch range
  let pseudoBlock = PSEUDO_DLL_INIT;
  let pseudoVisibleRange: readonly [number, number] | undefined;
  let activeLines: number[] = [2, 3, 4];
  let activeTone: 'amber' | 'cyan' | 'coral' | 'check' | 'violet' = 'cyan';
  let helperSummary = 'cache ← {}, head ← NULL, tail ← NULL';

  if (absFrame >= fPseudoRem && absFrame < fPseudoAdd) {
    pseudoBlock = PSEUDO_DLL_REMOVE;
    const p = ramp(absFrame, fPseudoRem, fPseudoAdd);
    if (p < 0.45) {
      pseudoVisibleRange = [5, 7];
      activeLines = [6, 7];
      activeTone = 'amber';
      helperSummary = 'Detach left link (n.prev.next ← n.next or head ← n.next)';
    } else if (p < 0.8) {
      pseudoVisibleRange = [8, 9];
      activeLines = [8, 9];
      activeTone = 'amber';
      helperSummary = 'Detach right link (n.next.prev ← n.prev or tail ← n.prev)';
    } else {
      pseudoVisibleRange = [10, 11];
      activeLines = [10, 11];
      activeTone = 'coral';
      helperSummary = 'Clear detached pointers: n.prev ← NULL, n.next ← NULL';
    }
  } else if (absFrame >= fPseudoAdd && absFrame < fPseudoMove) {
    pseudoBlock = PSEUDO_DLL_ADD;
    pseudoVisibleRange = [12, 17];
    const p = ramp(absFrame, fPseudoAdd, fPseudoMove);
    if (p < 0.45) {
      activeLines = [13, 14];
      activeTone = 'cyan';
      helperSummary = 'n.prev ← NULL, n.next ← head (link new node at front)';
    } else if (p < 0.78) {
      activeLines = [15, 16];
      activeTone = 'amber';
      helperSummary = 'head ≠ NULL → head.prev ← n (else tail ← n)';
    } else {
      activeLines = [17];
      activeTone = 'check';
      helperSummary = 'head ← n ✓';
    }
  } else if (absFrame >= fPseudoMove && absFrame < fPseudoGet) {
    pseudoBlock = PSEUDO_DLL_MOVE;
    pseudoVisibleRange = [18, 21];
    const p = ramp(absFrame, fPseudoMove, fPseudoGet);
    if (p < 0.35) {
      activeLines = [19];
      activeTone = 'cyan';
      helperSummary = 'n = head → already most recent (no-op)';
    } else if (p < 0.68) {
      activeLines = [20];
      activeTone = 'amber';
      helperSummary = '1. REMOVE(n) detaches from current spot in O(1)';
    } else {
      activeLines = [21];
      activeTone = 'check';
      helperSummary = '2. ADD_TO_FRONT(n) promotes n to head ✓';
    }
  } else if (absFrame >= fPseudoGet && absFrame < fPseudoPut) {
    pseudoBlock = PSEUDO_DLL_GET;
    pseudoVisibleRange = [22, 26];
    const p = ramp(absFrame, fPseudoGet, fPseudoPut);
    if (p < 0.35) {
      activeLines = [23];
      activeTone = 'coral';
      helperSummary = 'Key absent → RETURN -1';
    } else {
      activeLines = [24, 25, 26];
      activeTone = 'check';
      helperSummary = 'Hit → n ← cache[key], MOVE_TO_FRONT(n), RETURN n.value';
    }
  } else if (absFrame >= fPseudoPut) {
    pseudoBlock = PSEUDO_DLL_PUT;
    const p = ramp(absFrame, fPseudoPut, chapter.endFrame);
    if (p < 0.36) {
      pseudoVisibleRange = [28, 33];
      activeLines = [29, 30, 31, 32, 33];
      activeTone = 'cyan';
      helperSummary = 'Existing key → update n.value & MOVE_TO_FRONT(n)';
    } else if (p < 0.72) {
      pseudoVisibleRange = [34, 37];
      activeLines = [34, 35, 36, 37];
      activeTone = 'coral';
      helperSummary = 'Full → victim ← tail, DELETE cache[victim.key], REMOVE(victim)';
    } else {
      pseudoVisibleRange = [38, 40];
      activeLines = [38, 39, 40];
      activeTone = 'check';
      helperSummary = 'NEW NODE → ADD_TO_FRONT(n) → cache[key] ← n ✓';
    }
  }

  return (
    <WhiteboardStage
      absFrame={absFrame}
      chapterNumber={4}
      chapterTitle="Optimal O(1) Design & Pseudocode"
      mode={isPseudo ? 'PSEUDOCODE' : 'CONCEPT'}
      subtitle={isPseudo ? 'Helper-driven pointer logic' : 'Same keys, zero scanning'}
    >
      {!isPseudo ? (
        <div style={{ opacity: settleIn(absFrame, fSetup, 14) }}>
          <DoublyLinkedListDiagram
            width={1752}
            height={690}
            nodeWidth={192}
            nodeHeight={112}
            nullKeyword="NULL"
            mapTitle="cache : map[key] → *Node"
            mapBuckets={buckets}
            nodes={nodes}
            links={links}
            headTargetId={headId}
            tailTargetId={tailId}
            annotation={annotation}
          />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, paddingTop: 10 }}>
          <CodePanel
            block={pseudoBlock}
            activeLines={activeLines}
            activeTone={activeTone}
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
            <span style={{ fontFamily: LRU_FONTS.mono, fontSize: 27, fontWeight: 800, color: LRU_COLORS.violet }}>
              {pseudoBlock.pinnedTitle}
            </span>
            <span style={{ fontFamily: LRU_FONTS.mono, fontSize: 29, fontWeight: 700, color: LRU_COLORS.offWhite }}>
              {helperSummary}
            </span>
          </div>
        </div>
      )}
    </WhiteboardStage>
  );
};

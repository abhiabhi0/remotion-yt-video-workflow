import React from 'react';
import {
  GO_DLL_ADD,
  GO_DLL_CTOR,
  GO_DLL_GET,
  GO_DLL_MOVE,
  GO_DLL_PUT,
  GO_DLL_REMOVE,
  GO_DLL_TYPES,
} from '../codeMasters';
import { LRU_COLORS, LRU_FONTS } from '../theme';
import type { ChapterTiming } from '../timelineTypes';
import { lerp, ramp } from '../syncUtils';
import { CodePanel, type HighlightTone } from '../components/CodePanel';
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

export const Scene06GoDll: React.FC<Props> = ({ chapter, absFrame }) => {
  const fNode = cueFrame(chapter, 'c6_node', 310);
  const fNodeKey = cueFrame(chapter, 'c6_node_key', 550);
  const fCache = cueFrame(chapter, 'c6_cache', 1015);
  const fRemMid = cueFrame(chapter, 'c6_rem_mid', 1570);
  const fRemEdges = cueFrame(chapter, 'c6_rem_edges', 2080);
  const fAdd = cueFrame(chapter, 'c6_add', 3000);
  const fMove = cueFrame(chapter, 'c6_move', 3880);
  const fGet = cueFrame(chapter, 'c6_get', 4180);
  const fPutUpd = cueFrame(chapter, 'c6_put_update', 4585);
  const fPutEvict = cueFrame(chapter, 'c6_put_evict', 4995);

  let block = GO_DLL_TYPES;
  let activeLines: number[] = [];
  let activeTone: HighlightTone = 'cyan';
  let visibleRange: readonly [number, number] | undefined;
  let branchTag: { lineNumber: number; text: string; tone: HighlightTone } | undefined;
  let useSideBySide = false;
  let diagramH = 460;

  let nodes: DllNodeSpec[] = [];
  let links: DllLinkSpec[] = [];
  let buckets: MapBucketSpec[] | undefined;
  let headId: string | null = 'A';
  let tailId: string | null = 'C';
  let traceTailKey = false;
  let ann: { text: string; tone: 'cyan' | 'amber' | 'coral' | 'check' | 'violet' } | undefined;

  if (absFrame < fCache) {
    block = GO_DLL_TYPES;
    visibleRange = [5, 8];
    diagramH = 485;
    if (absFrame < fNode) {
      activeLines = [5, 6, 7, 8];
      activeTone = 'cyan';
    } else if (absFrame < fNodeKey) {
      activeLines = [6, 7];
      activeTone = 'cyan';
    } else {
      activeLines = [6];
      activeTone = 'coral';
      traceTailKey = true;
    }
    nodes = [
      { id: 'D', keyLabel: 'D', valueLabel: 'vD', x: 460, y: 292 },
      { id: 'A', keyLabel: 'A', valueLabel: 'vA', x: 876, y: 292 },
      { id: 'C', keyLabel: 'C', valueLabel: 'vC', x: 1292, y: 292, state: traceTailKey ? 'evict' : 'normal' },
    ];
    links = [
      { fromId: 'D', toId: 'A', kind: 'next' },
      { fromId: 'A', toId: 'D', kind: 'prev' },
      { fromId: 'A', toId: 'C', kind: 'next' },
      { fromId: 'C', toId: 'A', kind: 'prev' },
    ];
    buckets = [
      { keyLabel: 'D', targetNodeId: 'D' },
      { keyLabel: 'A', targetNodeId: 'A' },
      { keyLabel: 'C', targetNodeId: 'C', highlight: traceTailKey ? 'delete' : 'normal' },
    ];
    headId = 'D';
    tailId = 'C';
    ann = traceTailKey
      ? { text: 'tail.Key → delete(l.cache, lru.Key) directly!', tone: 'coral' }
      : { text: 'Node holds Key, Value, Prev, Next (no container/list)', tone: 'cyan' };
  } else if (absFrame < fRemMid) {
    const isStruct = absFrame < fCache + 260;
    block = isStruct ? GO_DLL_TYPES : GO_DLL_CTOR;
    visibleRange = isStruct ? [10, 14] : [16, 21];
    activeLines = isStruct ? [10, 11, 12, 13, 14] : [16, 17, 18, 19, 20, 21];
    activeTone = 'cyan';
    diagramH = 390;
    nodes = [];
    links = [];
    headId = null;
    tailId = null;
    ann = { text: 'Empty LRUCache: head = nil, tail = nil', tone: 'cyan' };
  } else if (absFrame < fRemEdges) {
    // Helper example A <-> B <-> C: removeNode(B) -> wide shot so A.Next = C & C.Prev = A read clearly!
    block = GO_DLL_REMOVE;
    const p = (absFrame - fRemMid) / Math.max(1, fRemEdges - fRemMid);
    if (p < 0.44) {
      visibleRange = [23, 25];
      activeLines = [23];
      activeTone = 'amber';
      diagramH = 495;
      nodes = [
        { id: 'A', keyLabel: 'A', valueLabel: '1', x: 460, y: 215 },
        { id: 'B', keyLabel: 'B', valueLabel: '2', x: 876, y: 215, state: 'active' },
        { id: 'C', keyLabel: 'C', valueLabel: '3', x: 1292, y: 215 },
      ];
      links = [
        { fromId: 'A', toId: 'B', kind: 'next' },
        { fromId: 'B', toId: 'A', kind: 'prev' },
        { fromId: 'B', toId: 'C', kind: 'next' },
        { fromId: 'C', toId: 'B', kind: 'prev' },
      ];
      ann = { text: 'Example: A ↔ B ↔ C • removeNode(B)', tone: 'amber' };
    } else if (p < 0.64) {
      // Step 1: A.Next = C (frame 25350): show active branch [24..28] + wide 850px rewrite diagram
      visibleRange = [24, 28];
      activeLines = [24, 25];
      activeTone = 'check';
      diagramH = 408;
      nodes = [
        { id: 'A', keyLabel: 'A', valueLabel: '1', x: 450, y: 152 },
        { id: 'B', keyLabel: 'B', valueLabel: '2', x: 876, y: 300, state: 'detached' },
        { id: 'C', keyLabel: 'C', valueLabel: '3', x: 1302, y: 152 },
      ];
      links = [
        { fromId: 'A', toId: 'C', kind: 'next', highlight: 'new', label: 'A.Next = C' },
        { fromId: 'C', toId: 'B', kind: 'prev' },
      ];
      ann = { text: 'Step 1: A.Next = C', tone: 'check' };
    } else {
      // Step 2: C.Prev = A, then clear B.Prev=nil, B.Next=nil
      visibleRange = p < 0.84 ? [29, 33] : [31, 35];
      activeLines = p < 0.84 ? [29, 30] : [34, 35];
      activeTone = p < 0.84 ? 'amber' : 'coral';
      diagramH = 408;
      nodes = [
        { id: 'A', keyLabel: 'A', valueLabel: '1', x: 450, y: 146 },
        { id: 'B', keyLabel: 'B', valueLabel: '2', x: 876, y: 304, state: 'detached', showClearedLinks: p >= 0.84 },
        { id: 'C', keyLabel: 'C', valueLabel: '3', x: 1302, y: 146 },
      ];
      links = [
        { fromId: 'A', toId: 'C', kind: 'next', highlight: 'new' },
        { fromId: 'C', toId: 'A', kind: 'prev', highlight: 'new', label: 'C.Prev = A' },
      ];
      ann = {
        text: p >= 0.84 ? 'B.Prev = nil, B.Next = nil (detached ✓)' : 'Step 2: C.Prev = A',
        tone: p >= 0.84 ? 'check' : 'amber',
      };
    }
    headId = 'A';
    tailId = 'C';
  } else if (absFrame < fAdd) {
    // Separate branch inputs: Head removal, Tail removal, Singleton removal!
    block = GO_DLL_REMOVE;
    const p = ramp(absFrame, fRemEdges, fAdd);
    if (p < 0.36) {
      visibleRange = [26, 28];
      activeLines = [26, 27];
      activeTone = 'cyan';
      branchTag = { lineNumber: 27, text: 'head removal', tone: 'cyan' };
      diagramH = 485;
      nodes = [
        { id: 'A', keyLabel: 'A', valueLabel: '1', x: 876, y: 345, opacity: 0.9, state: 'evict', showClearedLinks: true },
        { id: 'B', keyLabel: 'B', valueLabel: '2', x: 560, y: 165, state: 'confirmed' },
        { id: 'C', keyLabel: 'C', valueLabel: '3', x: 1192, y: 165 },
      ];
      links = [
        { fromId: 'B', toId: 'C', kind: 'next' },
        { fromId: 'C', toId: 'B', kind: 'prev' },
      ];
      headId = 'B';
      tailId = 'C';
      ann = { text: 'Edge case 1: node == head → l.head = node.Next', tone: 'cyan' };
    } else if (p < 0.72) {
      visibleRange = [31, 33];
      activeLines = [31, 32];
      activeTone = 'coral';
      branchTag = { lineNumber: 32, text: 'tail removal', tone: 'coral' };
      diagramH = 485;
      nodes = [
        { id: 'A', keyLabel: 'A', valueLabel: '1', x: 560, y: 165 },
        { id: 'B', keyLabel: 'B', valueLabel: '2', x: 1192, y: 165, state: 'confirmed' },
        { id: 'C', keyLabel: 'C', valueLabel: '3', x: 876, y: 345, opacity: 0.9, state: 'evict', showClearedLinks: true },
      ];
      links = [
        { fromId: 'A', toId: 'B', kind: 'next' },
        { fromId: 'B', toId: 'A', kind: 'prev' },
      ];
      headId = 'A';
      tailId = 'B';
      ann = { text: 'Edge case 2: node == tail → l.tail = node.Prev', tone: 'coral' };
    } else {
      // Singleton: side-by-side keeps both head/tail branches [26..35] active with generous padding around X!
      useSideBySide = true;
      visibleRange = [26, 35];
      activeLines = [27, 32, 34, 35];
      activeTone = 'amber';
      branchTag = { lineNumber: 32, text: 'singleton → nil', tone: 'amber' };
      nodes = [
        { id: 'X', keyLabel: 'A', valueLabel: '1', x: 376, y: 335, opacity: 0.9, state: 'evict', showClearedLinks: true },
      ];
      links = [];
      headId = null;
      tailId = null;
      ann = { text: 'Edge case 3: Singleton → head = nil, tail = nil', tone: 'amber' };
    }
  } else if (absFrame < fMove) {
    // addToFront: non-empty vs empty insertion
    block = GO_DLL_ADD;
    const p = ramp(absFrame, fAdd, fMove);
    if (p < 0.56) {
      visibleRange = [39, 43];
      activeLines = [39, 40, 41, 42];
      activeTone = 'cyan';
      diagramH = 455;
      nodes = [
        { id: 'N', keyLabel: 'D', valueLabel: '4', x: 460, y: 195, state: 'confirmed' },
        { id: 'A', keyLabel: 'A', valueLabel: '1', x: 876, y: 195 },
        { id: 'C', keyLabel: 'C', valueLabel: '3', x: 1292, y: 195 },
      ];
      links = [
        { fromId: 'N', toId: 'A', kind: 'next', highlight: 'new' },
        { fromId: 'A', toId: 'N', kind: 'prev', highlight: 'new' },
        { fromId: 'A', toId: 'C', kind: 'next' },
        { fromId: 'C', toId: 'A', kind: 'prev' },
      ];
      headId = 'N';
      tailId = 'C';
      ann = { text: 'Non-empty: l.head.Prev = node, l.head = node', tone: 'cyan' };
    } else {
      visibleRange = [43, 46];
      activeLines = [43, 44, 46];
      activeTone = 'check';
      branchTag = { lineNumber: 44, text: 'empty → tail = node', tone: 'check' };
      diagramH = 475;
      nodes = [{ id: 'N', keyLabel: 'D', valueLabel: '4', x: 876, y: 180, state: 'confirmed' }];
      links = [];
      headId = 'N';
      tailId = 'N';
      ann = { text: 'Empty list: l.tail = node, l.head = node', tone: 'check' };
    }
  } else if (absFrame < fGet) {
    // moveToFront: already-head early return!
    block = GO_DLL_MOVE;
    visibleRange = [50, 54];
    diagramH = 455;
    const p = ramp(absFrame, fMove, fGet);
    if (p < 0.55) {
      activeLines = [50, 51];
      activeTone = 'cyan';
      branchTag = { lineNumber: 51, text: 'already head → no-op ✓', tone: 'check' };
      nodes = [
        { id: 'A', keyLabel: 'A', valueLabel: '1', x: 580, y: 200, state: 'lookup' },
        { id: 'C', keyLabel: 'C', valueLabel: '3', x: 1172, y: 200 },
      ];
      links = [
        { fromId: 'A', toId: 'C', kind: 'next' },
        { fromId: 'C', toId: 'A', kind: 'prev' },
      ];
      headId = 'A';
      tailId = 'C';
      ann = { text: 'l.head == node → return immediately', tone: 'cyan' };
    } else {
      activeLines = [53, 54];
      activeTone = 'check';
      nodes = [
        { id: 'C', keyLabel: 'C', valueLabel: '3', x: 580, y: 200, state: 'confirmed' },
        { id: 'A', keyLabel: 'A', valueLabel: '1', x: 1172, y: 200 },
      ];
      links = [
        { fromId: 'C', toId: 'A', kind: 'next', highlight: 'new' },
        { fromId: 'A', toId: 'C', kind: 'prev', highlight: 'new' },
      ];
      headId = 'C';
      tailId = 'A';
      ann = { text: 'Otherwise: removeNode(node) + addToFront(node)', tone: 'check' };
    }
  } else if (absFrame < fPutUpd) {
    // Get: map entries survive promotion
    block = GO_DLL_GET;
    visibleRange = [58, 63];
    diagramH = 425;
    const p = ramp(absFrame, fGet, fPutUpd);
    if (p < 0.45) {
      activeLines = [58, 59, 60];
      activeTone = 'coral';
      branchTag = { lineNumber: 60, text: 'miss → -1', tone: 'coral' };
    } else {
      activeLines = [62, 63];
      activeTone = 'check';
      branchTag = { lineNumber: 63, text: 'map[key] stays valid ✓', tone: 'check' };
    }
    const moveT = ramp(absFrame, fGet + 160, fGet + 260);
    nodes = [
      { id: 'C', keyLabel: 'C', valueLabel: '3', x: lerp(580, 1172, moveT), y: 252 },
      { id: 'A', keyLabel: 'A', valueLabel: '1', x: lerp(1172, 580, moveT), y: 252 - Math.sin(moveT * Math.PI) * 50, state: 'lookup' },
    ];
    links =
      moveT > 0.5
        ? [
            { fromId: 'A', toId: 'C', kind: 'next', highlight: 'new' },
            { fromId: 'C', toId: 'A', kind: 'prev', highlight: 'new' },
          ]
        : [
            { fromId: 'C', toId: 'A', kind: 'next' },
            { fromId: 'A', toId: 'C', kind: 'prev' },
          ];
    buckets = [
      { keyLabel: 'A', targetNodeId: 'A', highlight: 'lookup' },
      { keyLabel: 'C', targetNodeId: 'C' },
    ];
    headId = moveT > 0.5 ? 'A' : 'C';
    tailId = moveT > 0.5 ? 'C' : 'A';
    ann = { text: 'Map pointers survive promotion — only links change!', tone: 'cyan' };
  } else {
    // Put: active branch [67..73], [75..79] evict, [80..83] insert
    block = GO_DLL_PUT;
    if (absFrame < fPutEvict) {
      const p = ramp(absFrame, fPutUpd, fPutEvict);
      visibleRange = p < 0.35 ? [67, 70] : [70, 74];
      diagramH = 445;
      activeLines = p < 0.35 ? [67, 68] : [70, 71, 72, 73];
      activeTone = p < 0.35 ? 'coral' : 'cyan';
      nodes = [
        { id: 'A', keyLabel: 'A', valueLabel: '99', x: 580, y: 268, state: 'lookup' },
        { id: 'C', keyLabel: 'C', valueLabel: '3', x: 1172, y: 268 },
      ];
      links = [
        { fromId: 'A', toId: 'C', kind: 'next' },
        { fromId: 'C', toId: 'A', kind: 'prev' },
      ];
      buckets = [
        { keyLabel: 'A', targetNodeId: 'A', highlight: 'lookup' },
        { keyLabel: 'C', targetNodeId: 'C' },
      ];
      headId = 'A';
      tailId = 'C';
      ann = { text: 'Key exists → update node.Value & moveToFront', tone: 'cyan' };
    } else {
      const p = ramp(absFrame, fPutEvict, chapter.endFrame);
      diagramH = 455;
      if (p < 0.55) {
        visibleRange = [75, 79];
        activeLines = [75, 76, 77, 78];
        activeTone = 'coral';
        traceTailKey = true;
        nodes = [
          { id: 'A', keyLabel: 'A', valueLabel: '1', x: 580, y: 268 },
          { id: 'C', keyLabel: 'C', valueLabel: '3', x: 1172, y: 268, state: 'evict' },
        ];
        links = [
          { fromId: 'A', toId: 'C', kind: 'next' },
          { fromId: 'C', toId: 'A', kind: 'prev' },
        ];
        buckets = [
          { keyLabel: 'A', targetNodeId: 'A' },
          { keyLabel: 'C', targetNodeId: 'C', highlight: 'delete' },
        ];
        headId = 'A';
        tailId = 'C';
        ann = { text: 'tail.Key → delete(cache, lru.Key) → removeNode', tone: 'coral' };
      } else {
        visibleRange = [80, 83];
        activeLines = [80, 81, 82];
        activeTone = 'check';
        nodes = [
          { id: 'D', keyLabel: 'D', valueLabel: '4', x: 580, y: 268, state: 'confirmed' },
          { id: 'A', keyLabel: 'A', valueLabel: '1', x: 1172, y: 268 },
        ];
        links = [
          { fromId: 'D', toId: 'A', kind: 'next', highlight: 'new' },
          { fromId: 'A', toId: 'D', kind: 'prev', highlight: 'new' },
        ];
        buckets = [
          { keyLabel: 'A', targetNodeId: 'A' },
          { keyLabel: 'D', targetNodeId: 'D', highlight: 'insert' },
        ];
        headId = 'D';
        tailId = 'A';
        ann = { text: 'addToFront(node) → l.cache[key] = node ✓', tone: 'check' };
      }
    }
  }

  return (
    <WhiteboardStage
      absFrame={absFrame}
      chapterNumber={6}
      chapterTitle="Go: Map + Custom Doubly Linked List"
      mode="GO · MAP + DOUBLY LINKED LIST"
      subtitle="Manual pointers, edge removals & eviction order"
    >
      {useSideBySide ? (
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', paddingTop: 6 }}>
          <CodePanel
            block={block}
            activeLines={activeLines}
            activeTone={activeTone}
            visibleRange={visibleRange}
            branchTag={branchTag}
            width={960}
            fontSize={36}
          />

          <div
            style={{
              flex: 1,
              backgroundColor: LRU_COLORS.surface,
              border: `2px solid ${LRU_COLORS.borderBright}`,
              borderRadius: 16,
              padding: 14,
              height: 754,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <DoublyLinkedListDiagram
              width={736}
              height={660}
              nullKeyword="nil"
              nodeWidth={154}
              nodeHeight={98}
              mapBuckets={buckets}
              nodes={nodes}
              links={links}
              headTargetId={headId}
              tailTargetId={tailId}
              annotation={ann}
              traceTailKeyToMap={traceTailKey}
            />
          </div>
        </div>
      ) : (() => {
        const lineCount = visibleRange ? (visibleRange[1] - visibleRange[0] + 1) : block.lines.length;
        const codeFont = lineCount >= 6 ? 34 : lineCount >= 5 ? 37 : 40;
        const estCodeH = 98 + lineCount * Math.round(codeFont * 1.42);
        const safeDiagramH = Math.min(diagramH, Math.max(360, 774 - estCodeH));
        return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', paddingTop: 4 }}>
          <CodePanel
            block={block}
            activeLines={activeLines}
            activeTone={activeTone}
            visibleRange={visibleRange}
            branchTag={branchTag}
            width={1752}
            fontSize={codeFont}
          />

          <div
            style={{
              width: 1752,
              backgroundColor: LRU_COLORS.surface,
              border: `2px solid ${LRU_COLORS.borderBright}`,
              borderRadius: 16,
              padding: '6px 14px',
              height: safeDiagramH,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {nodes.length === 0 ? (
              <div style={{ textAlign: 'center', fontFamily: LRU_FONTS.mono, fontSize: 32, fontWeight: 800, color: LRU_COLORS.cyan }}>
                {ann?.text}
              </div>
            ) : (
              <DoublyLinkedListDiagram
                width={1720}
                height={safeDiagramH - 12}
                nullKeyword="nil"
                nodeWidth={204}
                nodeHeight={90}
                mapBuckets={buckets}
                nodes={nodes}
                links={links}
                headTargetId={headId}
                tailTargetId={tailId}
                annotation={ann}
                traceTailKeyToMap={traceTailKey}
              />
            )}
          </div>
        </div>
        );
      })()}
    </WhiteboardStage>
  );
};

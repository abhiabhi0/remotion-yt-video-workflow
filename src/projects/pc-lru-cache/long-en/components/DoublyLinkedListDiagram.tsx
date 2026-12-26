import React from 'react';
import { KEY_COLORS, LRU_COLORS, LRU_FONTS } from '../theme';

export type NodeVisualState =
  | 'normal'
  | 'lookup'
  | 'active'
  | 'evict'
  | 'confirmed'
  | 'detached';

export interface DllNodeSpec {
  id: string;
  keyLabel: string;
  valueLabel: string;
  /** Center X in SVG coordinate space */
  x: number;
  /** Center Y in SVG coordinate space */
  y: number;
  opacity?: number;
  scale?: number;
  state?: NodeVisualState;
  showClearedLinks?: boolean;
}

export interface DllLinkSpec {
  fromId: string;
  toId: string;
  /** 'next' is drawn ABOVE, 'prev' is drawn BELOW */
  kind: 'next' | 'prev';
  highlight?: 'normal' | 'active' | 'new' | 'severed';
  label?: string;
}

export interface MapBucketSpec {
  keyLabel: string;
  targetNodeId: string | null;
  highlight?: 'normal' | 'lookup' | 'delete' | 'insert';
  /** Optional X override inside map strip */
  x?: number;
}

export interface DoublyLinkedListDiagramProps {
  width: number;
  height: number;
  nullKeyword?: 'nil' | 'NULL';
  nodes: readonly DllNodeSpec[];
  links: readonly DllLinkSpec[];
  headTargetId: string | null;
  tailTargetId: string | null;
  /** Show left-to-right MRU -> LRU axis guide */
  showOrderLabels?: boolean;
  /** Optional map[key]*Node strip above the list with arrows anchored to nodes */
  mapBuckets?: readonly MapBucketSpec[];
  mapTitle?: string;
  /** Optional pointer/step banner */
  annotation?: {
    text: string;
    tone: 'cyan' | 'amber' | 'coral' | 'check' | 'violet';
  };
  /** Node box dimensions */
  nodeWidth?: number;
  nodeHeight?: number;
  /** Show explicit head.Prev = nil and tail.Next = nil endpoints */
  showEndNulls?: boolean;
  /** Independently show/hide bottom head and tail pointer badges while keeping endpoint NULL links accurate */
  showHeadBadge?: boolean;
  showTailBadge?: boolean;
  /** Custom MRU / LRU axis labels */
  orderLeftLabel?: string;
  orderRightLabel?: string;
  /** Trace tail.Key back to map entry (Go Ch6) */
  traceTailKeyToMap?: boolean;
}

const STATE_BORDER: Record<NodeVisualState, { border: string; bg: string; tag?: string }> = {
  normal: { border: LRU_COLORS.borderBright, bg: '#070C18' },
  lookup: { border: LRU_COLORS.cyan, bg: '#071B26', tag: 'LOOKUP' },
  active: { border: LRU_COLORS.amber, bg: '#1B1406', tag: 'WORK' },
  evict: { border: LRU_COLORS.coral, bg: '#220A14', tag: 'EVICT' },
  confirmed: { border: LRU_COLORS.check, bg: '#061D17', tag: '✓' },
  detached: { border: LRU_COLORS.amber, bg: '#1A1306', tag: 'DETACHED' },
};

const ANN_TONE: Record<string, string> = {
  cyan: LRU_COLORS.cyan,
  amber: LRU_COLORS.amber,
  coral: LRU_COLORS.coral,
  check: LRU_COLORS.check,
  violet: LRU_COLORS.violet,
};

/**
 * Deterministic SVG Doubly Linked List + Hashmap pointer diagram.
 * - MRU/head always LEFT, LRU/tail always RIGHT
 * - Next drawn ABOVE, Prev drawn BELOW with separate arrowheads
 * - Explicit nil/NULL endpoints
 * - Map arrows anchored directly to each moving node's live coordinates
 */
export const DoublyLinkedListDiagram: React.FC<DoublyLinkedListDiagramProps> = ({
  width,
  height,
  nullKeyword = 'nil',
  nodes,
  links,
  headTargetId,
  tailTargetId,
  showOrderLabels = true,
  mapBuckets,
  mapTitle = 'cache : map[int]*Node',
  annotation,
  nodeWidth = 176,
  nodeHeight = 104,
  showEndNulls = true,
  showHeadBadge = true,
  showTailBadge = true,
  orderLeftLabel = '◀ MRU (head)',
  orderRightLabel = 'LRU (tail) ▶',
  traceTailKeyToMap = false,
}) => {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const headNode = headTargetId ? nodeMap.get(headTargetId) : undefined;
  const tailNode = tailTargetId ? nodeMap.get(tailTargetId) : undefined;

  const isCompact = width < 840;
  const isWideShort = width >= 1400 && height <= 500;
  const mapY = isWideShort ? 82 : isCompact ? 100 : 104;
  const bucketW = isCompact ? 132 : 154;
  const bucketH = isWideShort ? 58 : isCompact ? 66 : 70;
  const mapCount = mapBuckets?.length ?? 0;
  const mapGap = isCompact ? 18 : 26;
  const mapTotalW = mapCount * bucketW + Math.max(0, mapCount - 1) * mapGap;
  const mapStartX = (width - mapTotalW) / 2;
  const endArrowLen = isCompact ? 28 : 42;
  const endBadgeW = nullKeyword === 'nil' ? 58 : 72;
  const endBadgeH = 40;
  const endGap = 4;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <marker id="arrow-next" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M 1 2 L 10 6 L 1 10 z" fill={LRU_COLORS.cyan} />
        </marker>
        <marker id="arrow-next-new" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M 1 2 L 10 6 L 1 10 z" fill={LRU_COLORS.check} />
        </marker>
        <marker id="arrow-prev" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M 1 2 L 10 6 L 1 10 z" fill={LRU_COLORS.violet} />
        </marker>
        <marker id="arrow-prev-new" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M 1 2 L 10 6 L 1 10 z" fill={LRU_COLORS.amber} />
        </marker>
        <marker id="arrow-map" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M 1 2 L 10 6 L 1 10 z" fill={LRU_COLORS.cyan} />
        </marker>
        <marker id="arrow-coral" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M 1 2 L 10 6 L 1 10 z" fill={LRU_COLORS.coral} />
        </marker>
        <marker id="arrow-amber" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M 1 2 L 10 6 L 1 10 z" fill={LRU_COLORS.amber} />
        </marker>
      </defs>

      {/* MRU (left) vs LRU (right) axis */}
      {showOrderLabels && (
        <g>
          <text
            x={24}
            y={height - 12}
            fill={LRU_COLORS.cyan}
            fontFamily={LRU_FONTS.mono}
            fontSize={isCompact ? 22 : 26}
            fontWeight={800}
          >
            {orderLeftLabel}
          </text>
          <text
            x={width - 24}
            y={height - 12}
            textAnchor="end"
            fill={LRU_COLORS.coral}
            fontFamily={LRU_FONTS.mono}
            fontSize={isCompact ? 22 : 26}
            fontWeight={800}
          >
            {orderRightLabel}
          </text>
        </g>
      )}

      {/* Optional Annotation Banner */}
      {annotation && (() => {
        const maxPillW = width - 20;
        const baseFont = isCompact ? 23 : 27;
        const neededW = annotation.text.length * (baseFont * 0.62) + 48;
        const pillW = Math.min(maxPillW, neededW);
        const pillFontSize =
          neededW > maxPillW
            ? Math.max(17, Math.floor((maxPillW - 36) / (annotation.text.length * 0.62)))
            : baseFont;
        return (
          <g transform={`translate(${width / 2}, 25)`}>
            <rect
              x={-pillW / 2}
              y={-22}
              width={pillW}
              height={42}
              rx={10}
              fill="#060A14"
              stroke={ANN_TONE[annotation.tone]}
              strokeWidth={2}
            />
            <text
              x={0}
              y={7}
              textAnchor="middle"
              fill={ANN_TONE[annotation.tone]}
              fontFamily={LRU_FONTS.mono}
              fontSize={pillFontSize}
              fontWeight={800}
            >
              {annotation.text}
            </text>
          </g>
        );
      })()}

      {/* Optional Hashmap Strip */}
      {mapBuckets && mapBuckets.length > 0 && (() => {
        const minTitleW = mapTitle.length * 13.4 + 44;
        const boxW = Math.min(width - 24, Math.max(mapTotalW + 44, minTitleW));
        const boxX = (width - boxW) / 2;
        return (
        <g>
          <rect
            x={boxX}
            y={mapY - 38}
            width={boxW}
            height={bucketH + 56}
            rx={14}
            fill="#060A14"
            stroke={LRU_COLORS.borderBright}
            strokeWidth={1.5}
          />
          <text
            x={boxX + 18}
            y={mapY - 12}
            fill={LRU_COLORS.offWhite}
            fontFamily={LRU_FONTS.mono}
            fontSize={isCompact ? 20 : 22}
            fontWeight={700}
          >
            {mapTitle}
          </text>
          {mapBuckets.map((b, i) => {
            const bx = b.x ?? mapStartX + i * (bucketW + mapGap);
            const by = mapY;
            const target = b.targetNodeId ? nodeMap.get(b.targetNodeId) : undefined;
            const hl = b.highlight ?? 'normal';
            const stroke =
              hl === 'lookup'
                ? LRU_COLORS.cyan
                : hl === 'delete'
                  ? LRU_COLORS.coral
                  : hl === 'insert'
                    ? LRU_COLORS.check
                    : LRU_COLORS.borderBright;
            const keyColor = KEY_COLORS[b.keyLabel] ?? LRU_COLORS.cyan;

            // Anchor map arrow directly to target node top center!
            const startX = bx + bucketW / 2;
            const startY = by + bucketH;
            const endX = target ? target.x : startX;
            const endY = target ? target.y - nodeHeight / 2 - 8 : startY + 40;
            const ctrlY = (startY + endY) / 2;

            return (
              <g key={`${b.keyLabel}-${i}`}>
                {target && (
                  <path
                    d={`M ${startX} ${startY} C ${startX} ${ctrlY}, ${endX} ${ctrlY}, ${endX} ${endY}`}
                    fill="none"
                    stroke={
                      hl === 'delete'
                        ? LRU_COLORS.coral
                        : hl === 'insert'
                          ? LRU_COLORS.check
                          : LRU_COLORS.cyan
                    }
                    strokeWidth={hl === 'normal' ? 2.4 : 3.6}
                    strokeDasharray={hl === 'delete' ? '8 6' : undefined}
                    opacity={(target.opacity ?? 1) * (hl === 'normal' ? 0.72 : 1)}
                    markerEnd={
                      hl === 'delete'
                        ? 'url(#arrow-coral)'
                        : hl === 'insert'
                          ? 'url(#arrow-next-new)'
                          : 'url(#arrow-map)'
                    }
                  />
                )}
                <rect
                  x={bx}
                  y={by}
                  width={bucketW}
                  height={bucketH}
                  rx={10}
                  fill="#0A1122"
                  stroke={stroke}
                  strokeWidth={hl === 'normal' ? 2 : 3}
                />
                <text
                  x={bx + 18}
                  y={by + 42}
                  fill={keyColor}
                  fontFamily={LRU_FONTS.mono}
                  fontSize={27}
                  fontWeight={800}
                >
                  {b.keyLabel}
                </text>
                <text
                  x={bx + 50}
                  y={by + 41}
                  fill={hl === 'delete' ? LRU_COLORS.coral : LRU_COLORS.offWhite}
                  fontFamily={LRU_FONTS.mono}
                  fontSize={22}
                  fontWeight={700}
                >
                  {hl === 'delete' ? 'DEL' : '→ *N'}
                </text>
              </g>
            );
          })}
        </g>
        );
      })()}

      {/* Trace tail.Key back to map entry (Go Ch6) */}
      {traceTailKeyToMap && tailNode && mapBuckets && (
        (() => {
          const idx = mapBuckets.findIndex((m) => m.keyLabel === tailNode.keyLabel);
          if (idx < 0) return null;
          const b = mapBuckets[idx];
          const bx = (b.x ?? mapStartX + idx * (bucketW + mapGap)) + bucketW;
          const by = mapY + bucketH / 2;
          const tx = tailNode.x + nodeWidth / 2 - 20;
          const ty = tailNode.y - nodeHeight / 2;
          const ctrlX = Math.min(width - 14, tx + 48);
          return (
            <g>
              <path
                d={`M ${tx} ${ty} C ${ctrlX} ${ty - 75}, ${bx + 48} ${by}, ${bx + 8} ${by}`}
                fill="none"
                stroke={LRU_COLORS.coral}
                strokeWidth={3.2}
                strokeDasharray="7 5"
                markerEnd="url(#arrow-coral)"
              />
              <text
                x={Math.min(width - 115, tx + 22)}
                y={(ty + by) / 2 - 6}
                fill={LRU_COLORS.coral}
                fontFamily={LRU_FONTS.mono}
                fontSize={22}
                fontWeight={800}
              >
                lru.Key
              </text>
            </g>
          );
        })()
      )}

      {/* Next (ABOVE) & Prev (BELOW) Links between nodes */}
      {links.map((lk, idx) => {
        const a = nodeMap.get(lk.fromId);
        const b = nodeMap.get(lk.toId);
        if (!a || !b) return null;
        const opacity = Math.min(a.opacity ?? 1, b.opacity ?? 1);
        if (opacity <= 0.02) return null;

        const isNext = lk.kind === 'next';
        const yOff = isNext ? -24 : 24;
        const dir = b.x >= a.x ? 1 : -1;
        const startX = a.x + dir * (nodeWidth / 2);
        const endX = b.x - dir * (nodeWidth / 2) - dir * 6;
        const startY = a.y + yOff;
        const endY = b.y + yOff;
        const sameRow = Math.abs(a.y - b.y) < 12;
        const midX = (startX + endX) / 2;
        const arcLift = sameRow ? (isNext ? -18 : 18) : 0;

        const isSevered = lk.highlight === 'severed';
        const isNew = lk.highlight === 'new' || lk.highlight === 'active';
        const stroke = isSevered
          ? LRU_COLORS.coral
          : isNext
            ? isNew
              ? LRU_COLORS.check
              : LRU_COLORS.cyan
            : isNew
              ? LRU_COLORS.amber
              : LRU_COLORS.violet;

        const marker = isSevered
          ? 'url(#arrow-coral)'
          : isNext
            ? isNew
              ? 'url(#arrow-next-new)'
              : 'url(#arrow-next)'
            : isNew
              ? 'url(#arrow-prev-new)'
              : 'url(#arrow-prev)';

        const pathD =
          Math.abs(a.x - b.x) > nodeWidth * 1.6 && sameRow
            ? `M ${startX} ${startY} Q ${midX} ${startY + (isNext ? -64 : 64)} ${endX} ${endY}`
            : `M ${startX} ${startY} Q ${midX} ${(startY + endY) / 2 + arcLift} ${endX} ${endY}`;

        return (
          <g key={`${lk.fromId}-${lk.toId}-${lk.kind}-${idx}`} opacity={opacity}>
            <path
              d={pathD}
              fill="none"
              stroke={stroke}
              strokeWidth={isNew ? 3.8 : 2.8}
              strokeDasharray={isSevered ? '6 5' : undefined}
              markerEnd={marker}
            />
            <text
              x={!sameRow ? midX - 24 : midX}
              y={
                !sameRow
                  ? (startY + endY) / 2 - 4
                  : Math.abs(a.x - b.x) > nodeWidth * 1.6
                    ? startY + (isNext ? -44 : 56)
                    : (startY + endY) / 2 + (isNext ? -15 : 30)
              }
              textAnchor="middle"
              fill={stroke}
              stroke="#060A14"
              strokeWidth={6}
              paintOrder="stroke"
              fontFamily={LRU_FONTS.mono}
              fontSize={isCompact ? 21 : (lk.label ? 29 : 25)}
              fontWeight={800}
            >
              {lk.label ?? (isNext ? 'Next' : 'Prev')}
            </text>
          </g>
        );
      })}

      {/* Explicit nil/NULL endpoints for head.Prev and tail.Next */}
      {showEndNulls && headNode && (headNode.opacity ?? 1) > 0.2 && (() => {
        const edgeX = headNode.x - nodeWidth / 2;
        const badgeX = Math.max(8, edgeX - endArrowLen - endGap - endBadgeW);
        const arrowEndX = badgeX + endBadgeW + endGap;
        const y = headNode.y + 22;
        return (
          <g opacity={headNode.opacity ?? 1}>
            <line
              x1={edgeX}
              y1={y}
              x2={arrowEndX}
              y2={y}
              stroke={LRU_COLORS.violet}
              strokeWidth={2.6}
              markerEnd="url(#arrow-prev)"
            />
            <rect
              x={badgeX}
              y={y - endBadgeH / 2}
              width={endBadgeW}
              height={endBadgeH}
              rx={8}
              fill="#060A14"
              stroke={LRU_COLORS.borderBright}
              strokeWidth={1.8}
            />
            <text
              x={badgeX + endBadgeW / 2}
              y={y + 7}
              textAnchor="middle"
              fill={LRU_COLORS.offWhite}
              fontFamily={LRU_FONTS.mono}
              fontSize={21}
              fontWeight={800}
            >
              {nullKeyword}
            </text>
          </g>
        );
      })()}

      {showEndNulls && tailNode && (tailNode.opacity ?? 1) > 0.2 && (() => {
        const edgeX = tailNode.x + nodeWidth / 2;
        const badgeX = Math.min(width - endBadgeW - 8, edgeX + endArrowLen + endGap);
        const arrowEndX = badgeX - endGap;
        const y = tailNode.y - 22;
        return (
          <g opacity={tailNode.opacity ?? 1}>
            <line
              x1={edgeX}
              y1={y}
              x2={arrowEndX}
              y2={y}
              stroke={LRU_COLORS.cyan}
              strokeWidth={2.6}
              markerEnd="url(#arrow-next)"
            />
            <rect
              x={badgeX}
              y={y - endBadgeH / 2}
              width={endBadgeW}
              height={endBadgeH}
              rx={8}
              fill="#060A14"
              stroke={LRU_COLORS.borderBright}
              strokeWidth={1.8}
            />
            <text
              x={badgeX + endBadgeW / 2}
              y={y + 7}
              textAnchor="middle"
              fill={LRU_COLORS.offWhite}
              fontFamily={LRU_FONTS.mono}
              fontSize={21}
              fontWeight={800}
            >
              {nullKeyword}
            </text>
          </g>
        );
      })()}

      {/* Nodes */}
      {nodes.map((node) => {
        const op = node.opacity ?? 1;
        if (op <= 0.01) return null;
        const st = STATE_BORDER[node.state ?? 'normal'];
        const badgeColor = KEY_COLORS[node.keyLabel] ?? LRU_COLORS.cyan;
        const scale = node.scale ?? 1;
        const halfW = nodeWidth / 2;
        const halfH = nodeHeight / 2;

        return (
          <g
            key={node.id}
            transform={`translate(${node.x}, ${node.y}) scale(${scale})`}
            opacity={op}
          >
            {/* Node container */}
            <rect
              x={-halfW}
              y={-halfH}
              width={nodeWidth}
              height={nodeHeight}
              rx={14}
              fill={st.bg}
              stroke={st.border}
              strokeWidth={node.state && node.state !== 'normal' ? 3.5 : 2.2}
            />
            {/* Key identity strip */}
            <rect
              x={-halfW + 8}
              y={-halfH + 10}
              width={isCompact ? 46 : 56}
              height={nodeHeight - 20}
              rx={10}
              fill="rgba(11, 17, 32, 0.9)"
              stroke={badgeColor}
              strokeWidth={2}
            />
            <text
              x={-halfW + 8 + (isCompact ? 23 : 28)}
              y={11}
              textAnchor="middle"
              fill={badgeColor}
              fontFamily={LRU_FONTS.mono}
              fontSize={isCompact ? 32 : 36}
              fontWeight={800}
            >
              {node.keyLabel}
            </text>

            {/* Value & pointer ports */}
            <text
              x={-halfW + (isCompact ? 62 : 76)}
              y={-10}
              fill={LRU_COLORS.bodyInk}
              fontFamily={LRU_FONTS.mono}
              fontSize={isCompact ? 18 : 20}
              fontWeight={700}
            >
              val:
            </text>
            <text
              x={-halfW + (isCompact ? 62 : 76)}
              y={24}
              fill={LRU_COLORS.offWhite}
              fontFamily={LRU_FONTS.mono}
              fontSize={isCompact ? 28 : 32}
              fontWeight={800}
            >
              {node.valueLabel}
            </text>

            {/* Optional cleared links for detached nodes */}
            {node.showClearedLinks && (
              <g>
                <text
                  x={-halfW - 10}
                  y={26}
                  textAnchor="end"
                  fill={LRU_COLORS.amber}
                  stroke="#060A14"
                  strokeWidth={4}
                  paintOrder="stroke"
                  fontFamily={LRU_FONTS.mono}
                  fontSize={20}
                  fontWeight={800}
                >
                  Prev={nullKeyword}
                </text>
                <text
                  x={halfW + 10}
                  y={-18}
                  textAnchor="start"
                  fill={LRU_COLORS.amber}
                  stroke="#060A14"
                  strokeWidth={4}
                  paintOrder="stroke"
                  fontFamily={LRU_FONTS.mono}
                  fontSize={20}
                  fontWeight={800}
                >
                  Next={nullKeyword}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* head and tail pointer markers */}
      {showHeadBadge && (headNode ? (
        <g>
          <rect
            x={headNode.x - 56}
            y={headNode.y + nodeHeight / 2 + 48}
            width={112}
            height={40}
            rx={9}
            fill={LRU_COLORS.cyanDim}
            stroke={LRU_COLORS.cyan}
            strokeWidth={2}
          />
          <text
            x={headNode.x}
            y={headNode.y + nodeHeight / 2 + 75}
            textAnchor="middle"
            fill={LRU_COLORS.cyan}
            fontFamily={LRU_FONTS.mono}
            fontSize={24}
            fontWeight={800}
          >
            head
          </text>
          <line
            x1={headNode.x}
            y1={headNode.y + nodeHeight / 2 + 48}
            x2={headNode.x}
            y2={headNode.y + nodeHeight / 2 + 8}
            stroke={LRU_COLORS.cyan}
            strokeWidth={3}
            markerEnd="url(#arrow-map)"
          />
        </g>
      ) : (
        <g transform={`translate(${width / 2 - 186}, ${height - 80})`}>
          <rect
            x={0}
            y={0}
            width={166}
            height={42}
            rx={9}
            fill={LRU_COLORS.cyanDim}
            stroke={LRU_COLORS.cyan}
            strokeWidth={2}
          />
          <text
            x={83}
            y={28}
            textAnchor="middle"
            fill={LRU_COLORS.cyan}
            fontFamily={LRU_FONTS.mono}
            fontSize={22}
            fontWeight={800}
          >
            head = {nullKeyword}
          </text>
        </g>
      ))}

      {showTailBadge && (tailNode ? (
        <g>
          <rect
            x={tailNode.x - 56}
            y={tailNode.y + nodeHeight / 2 + (headNode === tailNode ? 98 : 48)}
            width={112}
            height={40}
            rx={9}
            fill={LRU_COLORS.coralDim}
            stroke={LRU_COLORS.coral}
            strokeWidth={2}
          />
          <text
            x={tailNode.x}
            y={tailNode.y + nodeHeight / 2 + (headNode === tailNode ? 125 : 75)}
            textAnchor="middle"
            fill={LRU_COLORS.coral}
            fontFamily={LRU_FONTS.mono}
            fontSize={24}
            fontWeight={800}
          >
            tail
          </text>
          <line
            x1={tailNode.x + (headNode === tailNode ? 36 : 0)}
            y1={tailNode.y + nodeHeight / 2 + (headNode === tailNode ? 98 : 48)}
            x2={tailNode.x + (headNode === tailNode ? 36 : 0)}
            y2={tailNode.y + nodeHeight / 2 + 8}
            stroke={LRU_COLORS.coral}
            strokeWidth={3}
            markerEnd="url(#arrow-coral)"
          />
        </g>
      ) : (
        <g transform={`translate(${width / 2 + 20}, ${height - 80})`}>
          <rect
            x={0}
            y={0}
            width={166}
            height={42}
            rx={9}
            fill={LRU_COLORS.coralDim}
            stroke={LRU_COLORS.coral}
            strokeWidth={2}
          />
          <text
            x={83}
            y={28}
            textAnchor="middle"
            fill={LRU_COLORS.coral}
            fontFamily={LRU_FONTS.mono}
            fontSize={22}
            fontWeight={800}
          >
            tail = {nullKeyword}
          </text>
        </g>
      ))}
    </svg>
  );
};

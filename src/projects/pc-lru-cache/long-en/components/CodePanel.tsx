import React from 'react';
import { interpolate } from 'remotion';
import type { CodeBlockSpec } from '../codeMasters';
import { LRU_COLORS, LRU_FONTS } from '../theme';

export type HighlightTone = 'amber' | 'cyan' | 'coral' | 'check' | 'violet';

export interface CodePanelProps {
  block: CodeBlockSpec;
  /** 1-based file line numbers currently active (highlighted) */
  activeLines?: readonly number[];
  activeTone?: HighlightTone;
  /** Optional 1-based file line numbers visible (progressive logical block reveal) */
  visibleRange?: readonly [number, number];
  /** Optional inline branch/condition evaluation pill shown on the active line */
  branchTag?: {
    lineNumber: number;
    text: string;
    tone: HighlightTone;
  };
  /** Layout width in px; used to verify clip-free font sizing */
  width: number;
  /** Desired code font size (36-42px per art direction; auto-clamped only if needed to prevent clipping) */
  fontSize?: number;
  /** Optional local state subtitle pinned inside header */
  headerNote?: string;
}

const TONE_MAP: Record<HighlightTone, { bg: string; border: string; text: string }> = {
  amber: { bg: 'rgba(120, 53, 15, 0.45)', border: LRU_COLORS.amber, text: '#FCD34D' },
  cyan: { bg: 'rgba(8, 51, 68, 0.55)', border: LRU_COLORS.cyan, text: '#67E8F9' },
  coral: { bg: 'rgba(136, 19, 55, 0.45)', border: LRU_COLORS.coral, text: '#FDA4AF' },
  check: { bg: 'rgba(6, 78, 59, 0.45)', border: LRU_COLORS.check, text: '#6EE7B7' },
  violet: { bg: 'rgba(76, 29, 149, 0.45)', border: LRU_COLORS.violet, text: '#DDD6FE' },
};

interface Token {
  text: string;
  color: string;
  bold?: boolean;
}

const KEYWORDS = new Set([
  'type',
  'struct',
  'func',
  'return',
  'if',
  'else',
  'for',
  'range',
  'var',
  'map',
  'int',
  'uint64',
  'make',
  'delete',
  'len',
  'nil',
  'true',
  'false',
  'defer',
  'IF',
  'THEN',
  'ELSE',
  'RETURN',
  'DELETE',
  'NEW',
  'NODE',
  'NULL',
  'key',
  'present',
  'absent',
  'by',
  'full',
  'scan',
  'empty',
]);

const TYPES_OR_CAPS = new Set([
  'Entry',
  'LRUCache',
  'Node',
  'SafeLRUCache',
  'NewLRUCache',
  'Get',
  'Put',
  'removeNode',
  'addToFront',
  'moveToFront',
  'INITIALIZE',
  'GET',
  'PUT',
  'REMOVE',
  'ADD_TO_FRONT',
  'MOVE_TO_FRONT',
  'sync',
  'Mutex',
  'Lock',
  'Unlock',
  'fmt',
  'Println',
]);

function tokenizeLine(raw: string): Token[] {
  const expanded = raw.replace(/\t/g, '  ');
  const commentIdx = expanded.indexOf('//');
  const codePart = commentIdx >= 0 ? expanded.slice(0, commentIdx) : expanded;
  const commentPart = commentIdx >= 0 ? expanded.slice(commentIdx) : '';

  const tokens: Token[] = [];
  const regex = /(\s+|-?\d+|[A-Za-z_][A-Za-z0-9_]*|:=|<=|>=|!=|<-|←|≠|≤|[^\sA-Za-z0-9_])/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(codePart)) !== null) {
    const word = match[0];
    if (/^\s+$/.test(word)) {
      tokens.push({ text: word, color: LRU_COLORS.synIdent });
    } else if (/^-?\d+$/.test(word)) {
      tokens.push({ text: word, color: LRU_COLORS.synNumber });
    } else if (KEYWORDS.has(word)) {
      tokens.push({ text: word, color: LRU_COLORS.synKeyword, bold: true });
    } else if (TYPES_OR_CAPS.has(word)) {
      tokens.push({ text: word, color: LRU_COLORS.synType, bold: true });
    } else if (/^[:=<>!&|+\-*/.,(){}[\]←≠≤]+$/.test(word)) {
      tokens.push({ text: word, color: LRU_COLORS.synOp });
    } else {
      tokens.push({ text: word, color: LRU_COLORS.synIdent });
    }
  }
  if (commentPart) {
    tokens.push({ text: commentPart, color: LRU_COLORS.synComment });
  }
  return tokens;
}

/**
 * Clean stationary code surface (no fake IDE chrome, no typing filler).
 * Enforces 36-42px JetBrains Mono where space allows, with measured clip-free width guard.
 */
export const CodePanel: React.FC<CodePanelProps> = ({
  block,
  activeLines = [],
  activeTone = 'amber',
  visibleRange,
  branchTag,
  width,
  fontSize = 38,
  headerNote,
}) => {
  const activeSet = new Set(activeLines);
  const lines = visibleRange
    ? block.lines.filter(
        (l) => l.lineNumber >= visibleRange[0] && l.lineNumber <= visibleRange[1],
      )
    : block.lines;

  // Measure horizontal budget: gutter (52px) + padding/border (34px) + right safety margin (28px)
  const availableTextPx = Math.max(240, width - (branchTag ? 185 : 114));
  const longestVisibleChars = lines.reduce(
    (m, l) => Math.max(m, l.text.replace(/\t/g, '  ').length),
    10,
  );
  // JetBrains Mono char advance ~0.605 * fontSize
  const maxSafeFont = Math.floor(availableTextPx / (longestVisibleChars * 0.605));
  const resolvedFontSize = Math.max(24, Math.min(fontSize, maxSafeFont));
  const lineHeight = Math.round(resolvedFontSize * 1.42);

  const isPseudo = block.kind === 'pseudocode';
  const badgeColor = isPseudo
    ? LRU_COLORS.violet
    : block.kind === 'go-map'
      ? LRU_COLORS.amber
      : LRU_COLORS.check;

  return (
    <div
      style={{
        width,
        backgroundColor: LRU_COLORS.surfaceCode,
        border: `2px solid ${LRU_COLORS.borderBright}`,
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)',
      }}
    >
      {/* Pinned Function / Block Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 24px',
          backgroundColor: LRU_COLORS.surface,
          borderBottom: `1.5px solid ${LRU_COLORS.border}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span
            style={{
              fontFamily: LRU_FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              color: badgeColor,
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              border: `1.5px solid ${badgeColor}`,
              borderRadius: 7,
              padding: '4px 12px',
            }}
          >
            {isPseudo ? 'PSEUDOCODE' : 'GO'}
          </span>
          <span
            style={{
              fontFamily: LRU_FONTS.mono,
              fontSize: 24,
              fontWeight: 700,
              color: LRU_COLORS.offWhite,
            }}
          >
            {block.pinnedTitle}
          </span>
        </div>
        {headerNote ? (
          <span
            style={{
              fontFamily: LRU_FONTS.mono,
              fontSize: 20,
              fontWeight: 600,
              color: LRU_COLORS.cyan,
            }}
          >
            {headerNote}
          </span>
        ) : null}
      </div>

      {/* Stationary Code Rows */}
      <div style={{ padding: '16px 16px 20px 12px' }}>
        {lines.map((line) => {
          const isActive = activeSet.has(line.lineNumber);
          const tone = TONE_MAP[activeTone];
          const showBranchTag = branchTag && branchTag.lineNumber === line.lineNumber;
          const tagTone = showBranchTag ? TONE_MAP[branchTag.tone] : null;
          const tokens = tokenizeLine(line.text);
          const activeBarOpacity = isActive ? interpolate(1, [0, 1], [0, 1]) : 0;

          return (
            <div
              key={line.lineNumber}
              style={{
                display: 'flex',
                alignItems: 'center',
                minHeight: lineHeight,
                borderRadius: 8,
                paddingRight: 16,
                backgroundColor: isActive ? tone.bg : 'transparent',
                borderLeft: isActive
                  ? `5px solid ${tone.border}`
                  : '5px solid transparent',
                opacity: activeSet.size > 0 && !isActive ? 0.94 : 1,
                position: 'relative',
              }}
            >
              {/* Stable line number */}
              <span
                style={{
                  width: 52,
                  flexShrink: 0,
                  textAlign: 'right',
                  paddingRight: 14,
                  fontFamily: LRU_FONTS.mono,
                  fontSize: Math.max(22, resolvedFontSize * 0.64),
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? tone.text : LRU_COLORS.dim,
                  userSelect: 'none',
                  opacity: isActive ? activeBarOpacity || 1 : 0.85,
                }}
              >
                {line.lineNumber}
              </span>

              {/* Highlighted code tokens */}
              <span
                style={{
                  fontFamily: LRU_FONTS.mono,
                  fontSize: resolvedFontSize,
                  lineHeight: 1.38,
                  whiteSpace: 'pre',
                  fontWeight: 500,
                }}
              >
                {tokens.length === 0 ? ' ' : tokens.map((tok, i) => (
                  <span
                    key={i}
                    style={{
                      color: tok.color,
                      fontWeight: tok.bold ? 700 : 500,
                    }}
                  >
                    {tok.text}
                  </span>
                ))}
              </span>

              {/* Inline branch result tag */}
              {showBranchTag && tagTone ? (
                <span
                  style={{
                    marginLeft: 'auto',
                    fontFamily: LRU_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    color: tagTone.text,
                    backgroundColor: tagTone.bg,
                    border: `1.5px solid ${tagTone.border}`,
                    borderRadius: 8,
                    padding: '3px 12px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {branchTag.text}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

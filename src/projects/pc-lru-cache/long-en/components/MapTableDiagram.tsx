import React from 'react';
import { KEY_COLORS, LRU_COLORS, LRU_FONTS } from '../theme';

export interface MapTableRow {
  keyLabel: string;
  valueLabel: string;
  lastUsed: number;
  state?: 'normal' | 'scanning' | 'min' | 'hit' | 'evict' | 'inserted';
}

export interface MapTableDiagramProps {
  title?: string;
  counter: number;
  counterChanged?: boolean;
  rows: readonly MapTableRow[];
  /** Show unordered map disclaimer label */
  showUnorderedLabel?: boolean;
  /** Optional scan variables for O(N) eviction trace */
  scanVars?: {
    found: boolean;
    minLastUsed: number | string;
    lruKey: string;
    comparingText?: string;
  };
  /** Optional Go local struct copy card beside the stored row */
  localEntryCopy?: {
    keyLabel: string;
    valueLabel: string;
    lastUsed: number;
    writtenBack: boolean;
  };
  width?: number;
  /** Render rows as a wide horizontal strip for stacked full-width code + live table close-ups */
  horizontalLayout?: boolean;
}

const ROW_STYLES: Record<
  NonNullable<MapTableRow['state']>,
  { bg: string; border: string; badge?: string; badgeColor?: string }
> = {
  normal: { bg: '#070C18', border: LRU_COLORS.borderBright },
  scanning: {
    bg: '#1D1405',
    border: LRU_COLORS.amber,
    badge: 'SCANNING',
    badgeColor: '#FCD34D',
  },
  min: {
    bg: '#241806',
    border: LRU_COLORS.amber,
    badge: 'MIN CANDIDATE',
    badgeColor: '#FCD34D',
  },
  hit: {
    bg: '#071B26',
    border: LRU_COLORS.cyan,
    badge: 'HIT ✓',
    badgeColor: '#67E8F9',
  },
  evict: {
    bg: '#230A14',
    border: LRU_COLORS.coral,
    badge: 'EVICT',
    badgeColor: '#FDA4AF',
  },
  inserted: {
    bg: '#061D17',
    border: LRU_COLORS.check,
    badge: 'NEW ✓',
    badgeColor: '#6EE7B7',
  },
};

/**
 * Unordered hashmap table (never sorted by recency) with logical counter,
 * optional running-minimum scan state, and Go local-copy semantics callout.
 */
export const MapTableDiagram: React.FC<MapTableDiagramProps> = ({
  title = 'cache : map[int]Entry',
  counter,
  counterChanged = false,
  rows,
  showUnorderedLabel = true,
  scanVars,
  localEntryCopy,
  width = 680,
  horizontalLayout = false,
}) => {
  if (horizontalLayout) {
    return (
      <div
        style={{
          width,
          backgroundColor: LRU_COLORS.surface,
          border: `2px solid ${LRU_COLORS.borderBright}`,
          borderRadius: 16,
          padding: '16px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 26, fontWeight: 800, color: LRU_COLORS.offWhite }}>
            {title}
            {showUnorderedLabel ? (
              <span style={{ fontSize: 21, fontWeight: 600, color: LRU_COLORS.muted, marginLeft: 14 }}>
                • Unordered
              </span>
            ) : null}
          </div>
          {scanVars && (
            <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 24, fontWeight: 800, color: LRU_COLORS.cyan }}>
              {scanVars.comparingText ?? `minLastUsed: ${scanVars.minLastUsed} · lruKey: ${scanVars.lruKey}`}
            </div>
          )}
          <div
            style={{
              fontFamily: LRU_FONTS.mono,
              fontSize: 29,
              fontWeight: 800,
              color: counterChanged ? LRU_COLORS.amber : LRU_COLORS.cyan,
              backgroundColor: counterChanged ? LRU_COLORS.amberDim : LRU_COLORS.cyanDim,
              border: `2px solid ${counterChanged ? LRU_COLORS.amber : LRU_COLORS.cyan}`,
              borderRadius: 10,
              padding: '6px 20px',
            }}
          >
            l.counter = {counter}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 20 }}>
          {rows.map((r) => {
            const st = ROW_STYLES[r.state ?? 'normal'];
            const keyColor = KEY_COLORS[r.keyLabel] ?? LRU_COLORS.cyan;
            return (
              <div
                key={r.keyLabel}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 22px',
                  borderRadius: 12,
                  backgroundColor: st.bg,
                  border: `2.5px solid ${st.border}`,
                  fontFamily: LRU_FONTS.mono,
                }}
              >
                <span style={{ fontSize: 36, fontWeight: 800, color: keyColor }}>{r.keyLabel}</span>
                <span style={{ fontSize: 30, fontWeight: 700, color: LRU_COLORS.offWhite }}>
                  val:{r.valueLabel}
                </span>
                <span
                  style={{
                    fontSize: 30,
                    fontWeight: 800,
                    color: r.state === 'evict' ? LRU_COLORS.coral : r.state === 'inserted' || r.state === 'hit' ? LRU_COLORS.check : LRU_COLORS.amber,
                  }}
                >
                  lu:{r.lastUsed}
                </span>
                {st.badge ? (
                  <span style={{ fontSize: 23, fontWeight: 800, color: st.badgeColor }}>
                    {st.badge}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>

        {localEntryCopy && (
          <div
            style={{
              padding: '14px 24px',
              borderRadius: 12,
              backgroundColor: localEntryCopy.writtenBack ? LRU_COLORS.checkDim : LRU_COLORS.amberDim,
              border: `2.5px solid ${localEntryCopy.writtenBack ? LRU_COLORS.check : LRU_COLORS.amber}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontFamily: LRU_FONTS.mono,
            }}
          >
            <span style={{ fontSize: 25, fontWeight: 800, color: localEntryCopy.writtenBack ? LRU_COLORS.check : LRU_COLORS.amber }}>
              local copy: entry := l.cache[{localEntryCopy.keyLabel}]
            </span>
            <span style={{ fontSize: 29, fontWeight: 800, color: LRU_COLORS.offWhite }}>
              Entry{'{'}Value: {localEntryCopy.valueLabel}, LastUsed: {localEntryCopy.lastUsed}{'}'}
            </span>
            <span style={{ fontSize: 25, fontWeight: 800, color: localEntryCopy.writtenBack ? LRU_COLORS.check : LRU_COLORS.coral }}>
              {localEntryCopy.writtenBack ? '✓ WRITTEN BACK TO MAP' : 'MAP ROW UNCHANGED'}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      style={{
        width,
        backgroundColor: LRU_COLORS.surface,
        border: `2px solid ${LRU_COLORS.borderBright}`,
        borderRadius: 16,
        padding: 22,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      {/* Header + Counter */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div
            style={{
              fontFamily: LRU_FONTS.mono,
              fontSize: 25,
              fontWeight: 700,
              color: LRU_COLORS.offWhite,
            }}
          >
            {title}
          </div>
          {showUnorderedLabel && (
            <div
              style={{
                fontFamily: LRU_FONTS.body,
                fontSize: 20,
                fontWeight: 600,
                color: LRU_COLORS.muted,
                marginTop: 2,
              }}
            >
              Unordered • scan order
            </div>
          )}
        </div>

        <div
          style={{
            fontFamily: LRU_FONTS.mono,
            fontSize: 27,
            fontWeight: 800,
            color: counterChanged ? LRU_COLORS.amber : LRU_COLORS.cyan,
            backgroundColor: counterChanged ? LRU_COLORS.amberDim : LRU_COLORS.cyanDim,
            border: `2px solid ${counterChanged ? LRU_COLORS.amber : LRU_COLORS.cyan}`,
            borderRadius: 10,
            padding: '8px 18px',
          }}
        >
          counter = {counter}
        </div>
      </div>

      {/* Column Headers */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '95px 125px 140px 1fr',
          padding: '8px 14px',
          borderBottom: `1.5px solid ${LRU_COLORS.border}`,
          fontFamily: LRU_FONTS.mono,
          fontSize: 21,
          fontWeight: 700,
          color: LRU_COLORS.muted,
        }}
      >
        <span>key</span>
        <span>value</span>
        <span>lastUsed</span>
        <span style={{ textAlign: 'right' }}>status</span>
      </div>

      {/* Unordered Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {rows.map((r) => {
          const st = ROW_STYLES[r.state ?? 'normal'];
          const keyColor = KEY_COLORS[r.keyLabel] ?? LRU_COLORS.cyan;
          return (
            <div
              key={r.keyLabel}
              style={{
                display: 'grid',
                gridTemplateColumns: '95px 125px 140px 1fr',
                alignItems: 'center',
                padding: '12px 16px',
                borderRadius: 12,
                backgroundColor: st.bg,
                border: `2px solid ${st.border}`,
                fontFamily: LRU_FONTS.mono,
              }}
            >
              <span style={{ fontSize: 30, fontWeight: 800, color: keyColor }}>
                {r.keyLabel}
              </span>
              <span style={{ fontSize: 28, fontWeight: 700, color: LRU_COLORS.offWhite }}>
                {r.valueLabel}
              </span>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color:
                    r.state === 'min' || r.state === 'evict'
                      ? LRU_COLORS.coral
                      : r.state === 'hit' || r.state === 'inserted'
                        ? LRU_COLORS.check
                        : LRU_COLORS.amber,
                }}
              >
                {r.lastUsed}
              </span>
              <span
                style={{
                  textAlign: 'right',
                  fontSize: 21,
                  fontWeight: 800,
                  color: st.badgeColor ?? LRU_COLORS.muted,
                }}
              >
                {st.badge ?? ''}
              </span>
            </div>
          );
        })}
      </div>

      {/* Go value-semantics local copy box */}
      {localEntryCopy && (
        <div
          style={{
            marginTop: 4,
            padding: '14px 18px',
            borderRadius: 12,
            backgroundColor: localEntryCopy.writtenBack
              ? LRU_COLORS.checkDim
              : LRU_COLORS.amberDim,
            border: `2px solid ${
              localEntryCopy.writtenBack ? LRU_COLORS.check : LRU_COLORS.amber
            }`,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            fontFamily: LRU_FONTS.mono,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontSize: 19,
                fontWeight: 700,
                color: localEntryCopy.writtenBack ? LRU_COLORS.check : LRU_COLORS.amber,
              }}
            >
              local copy: entry := l.cache[{localEntryCopy.keyLabel}]
            </span>
            <span
              style={{
                fontSize: 19,
                fontWeight: 800,
                color: localEntryCopy.writtenBack ? LRU_COLORS.check : LRU_COLORS.coral,
              }}
            >
              {localEntryCopy.writtenBack ? '✓ written back' : 'map unchanged'}
            </span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: LRU_COLORS.offWhite, whiteSpace: 'nowrap' }}>
            Entry{'{'}Value: {localEntryCopy.valueLabel}, LastUsed: {localEntryCopy.lastUsed}
            {'}'}
          </div>
        </div>
      )}

      {/* Running Minimum Scan Registers */}
      {scanVars && (
        <div
          style={{
            marginTop: 4,
            padding: '14px 16px',
            borderRadius: 12,
            backgroundColor: LRU_COLORS.bgInk,
            border: `1.5px solid ${LRU_COLORS.borderBright}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            fontFamily: LRU_FONTS.mono,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14, fontSize: 20 }}>
            <span>
              <span style={{ color: LRU_COLORS.muted }}>found: </span>
              <span style={{ color: scanVars.found ? LRU_COLORS.check : LRU_COLORS.coral, fontWeight: 700 }}>
                {String(scanVars.found)}
              </span>
            </span>
            <span>
              <span style={{ color: LRU_COLORS.muted }}>minLastUsed: </span>
              <span style={{ color: LRU_COLORS.amber, fontWeight: 800 }}>
                {scanVars.minLastUsed}
              </span>
            </span>
            <span>
              <span style={{ color: LRU_COLORS.muted }}>lruKey: </span>
              <span style={{ color: LRU_COLORS.coral, fontWeight: 800 }}>
                {scanVars.lruKey}
              </span>
            </span>
          </div>
          {scanVars.comparingText && (
            <div style={{ fontSize: 22, fontWeight: 700, color: LRU_COLORS.cyan }}>
              {scanVars.comparingText}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

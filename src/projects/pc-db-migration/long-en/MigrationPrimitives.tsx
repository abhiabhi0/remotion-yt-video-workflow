import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame } from 'remotion';
import { FONTS } from '../../pc-circuit-breaker/long-en/scenes/constants';

export const WB = {
  bg: '#090E1A',
  bgDeep: '#060A13',
  surface: '#11192C',
  surfaceAlt: '#162038',
  surfaceCode: '#0B1222',
  border: '#26344E',
  borderBright: '#3E5277',
  text: '#F8FAFC',
  textBody: '#CBD5E1',
  textMuted: '#94A3B8',
  cyan: '#38BDF8',
  cyanBright: '#7DD3FC',
  emerald: '#10B981',
  emeraldBright: '#6EE7B7',
  amber: '#F59E0B',
  amberBright: '#FCD34D',
  red: '#F43F5E',
  redBright: '#FDA4AF',
  indigo: '#818CF8',
  indigoBright: '#C7D2FE',
} as const;

export const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

export function absToFrame(absSec: number, sceneStartSec: number, fps: number): number {
  return Math.round((absSec - sceneStartSec) * fps);
}

export function reachAbs(
  frame: number,
  fps: number,
  sceneStartSec: number,
  absSec: number
): boolean {
  return frame >= absToFrame(absSec, sceneStartSec, fps);
}

export function interpAbs(
  frame: number,
  fps: number,
  sceneStartSec: number,
  absRange: readonly number[],
  outputRange: readonly number[],
  easing: (t: number) => number = Easing.out(Easing.cubic)
): number {
  const frames: number[] = [];
  for (let i = 0; i < absRange.length; i++) {
    const f = absToFrame(absRange[i], sceneStartSec, fps);
    frames.push(i > 0 && f <= frames[i - 1] ? frames[i - 1] + 1 : f);
  }
  return interpolate(frame, frames, outputRange, { ...CLAMP, easing });
}

export function springAbs(
  frame: number,
  fps: number,
  sceneStartSec: number,
  absSec: number,
  config: { damping?: number; stiffness?: number; mass?: number } = {
    damping: 20,
    stiffness: 150,
    mass: 0.9,
  }
): number {
  const delay = absToFrame(absSec, sceneStartSec, fps);
  if (frame < delay) return 0;
  return spring({
    frame: frame - delay,
    fps,
    config,
  });
}

export const WhiteboardStage: React.FC<{
  accent?: string;
  cameraX?: number;
  cameraY?: number;
  cameraZoom?: number;
  children: React.ReactNode;
}> = ({
  accent = WB.cyan,
  cameraX = 0,
  cameraY = 0,
  cameraZoom = 1,
  children,
}) => {
  const frame = useCurrentFrame();
  // Subtle, continuous ambient drift so held reads never feel frozen
  const driftX = (frame * 0.14) % 40;
  const driftY = (frame * 0.08) % 40;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: WB.bg,
        overflow: 'hidden',
        colorScheme: 'dark',
      }}
    >
      {/* Ambient studio lighting */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 22% 16%, ${accent}14 0%, transparent 48%), radial-gradient(circle at 80% 82%, ${WB.indigo}12 0%, transparent 50%)`,
        }}
      />

      {/* Crisp drafting dot-grid */}
      <svg
        width="1920"
        height="1080"
        style={{ position: 'absolute', inset: 0, opacity: 0.28, pointerEvents: 'none' }}
      >
        <defs>
          <pattern
            id="wb-dot-grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${driftX + cameraX * 0.2} ${driftY + cameraY * 0.2})`}
          >
            <circle cx="2" cy="2" r="1.4" fill={WB.borderBright} />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#wb-dot-grid)" />
      </svg>

      {/* Camera-controlled stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformOrigin: '960px 540px',
          transform: `translate(${cameraX}px, ${cameraY}px) scale(${cameraZoom})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const StageHeader: React.FC<{
  title: string;
  subtitle?: string;
  phase?: string;
  phaseColor?: string;
  opacity?: number;
}> = ({ title, subtitle, phase, phaseColor = WB.cyan, opacity = 1 }) => (
  <div
    style={{
      position: 'absolute',
      top: 56,
      left: 88,
      right: 88,
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 32,
      opacity,
      zIndex: 20,
    }}
  >
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 1320 }}>
      <h2
        style={{
          margin: 0,
          fontFamily: FONTS.heading,
          fontSize: 44,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          lineHeight: 1.15,
          color: WB.text,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            margin: 0,
            fontFamily: FONTS.body,
            fontSize: 23,
            fontWeight: 400,
            lineHeight: 1.38,
            color: WB.textBody,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>

    {phase && (
      <div
        style={{
          padding: '10px 22px',
          borderRadius: 999,
          backgroundColor: `${phaseColor}1A`,
          border: `1.5px solid ${phaseColor}`,
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          color: phaseColor,
          whiteSpace: 'nowrap',
          flexShrink: 0,
          marginTop: 4,
        }}
      >
        {phase}
      </div>
    )}
  </div>
);

export type EmcPhase = 'expand' | 'migrate' | 'contract';

export const ExpandMigrateContractTrack: React.FC<{
  active: EmcPhase;
  opacity?: number;
}> = ({ active, opacity = 1 }) => {
  const steps: { id: EmcPhase; label: string; color: string }[] = [
    { id: 'expand', label: 'Expand', color: WB.cyan },
    { id: 'migrate', label: 'Migrate', color: WB.amber },
    { id: 'contract', label: 'Contract', color: WB.emerald },
  ];
  const activeIdx = steps.findIndex((s) => s.id === active);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '8px 14px',
        borderRadius: 999,
        backgroundColor: WB.surface,
        border: `1.5px solid ${WB.border}`,
        opacity,
      }}
    >
      {steps.map((step, i) => {
        const isCurrent = step.id === active;
        const isDone = i < activeIdx;
        return (
          <React.Fragment key={step.id}>
            {i > 0 && (
              <span style={{ color: WB.textMuted, fontFamily: FONTS.mono, fontSize: 16 }}>
                →
              </span>
            )}
            <div
              style={{
                padding: '6px 16px',
                borderRadius: 999,
                backgroundColor: isCurrent ? `${step.color}24` : 'transparent',
                border: `1.5px solid ${isCurrent ? step.color : 'transparent'}`,
                fontFamily: FONTS.heading,
                fontSize: 18,
                fontWeight: isCurrent ? 700 : 500,
                color: isCurrent ? step.color : isDone ? WB.emeraldBright : WB.textMuted,
              }}
            >
              {isDone ? `✓ ${step.label}` : step.label}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export type NodeTone = 'neutral' | 'cyan' | 'emerald' | 'amber' | 'red' | 'indigo';

export function toneColor(tone: NodeTone): string {
  switch (tone) {
    case 'cyan':
      return WB.cyan;
    case 'emerald':
      return WB.emerald;
    case 'amber':
      return WB.amber;
    case 'red':
      return WB.red;
    case 'indigo':
      return WB.indigo;
    default:
      return WB.borderBright;
  }
}

export const ServiceCard: React.FC<{
  x: number;
  y: number;
  width?: number;
  height?: number;
  title: string;
  subtitle?: string;
  badge?: string;
  tone?: NodeTone;
  opacity?: number;
  scale?: number;
  footer?: React.ReactNode;
}> = ({
  x,
  y,
  width = 300,
  height = 132,
  title,
  subtitle,
  badge,
  tone = 'cyan',
  opacity = 1,
  scale = 1,
  footer,
}) => {
  const color = toneColor(tone);
  const bg =
    tone === 'red'
      ? '#211019'
      : tone === 'amber'
        ? '#211A0E'
        : tone === 'emerald'
          ? '#0D211B'
          : WB.surface;

  return (
    <div
      style={{
        position: 'absolute',
        left: x - width / 2,
        top: y - height / 2,
        width,
        minHeight: height,
        borderRadius: 18,
        backgroundColor: bg,
        border: `2px solid ${color}`,
        boxShadow: `0 18px 42px rgba(0,0,0,0.42)`,
        padding: '18px 22px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 8,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <span
          style={{
            fontFamily: FONTS.heading,
            fontSize: 24,
            fontWeight: 700,
            color: WB.text,
            lineHeight: 1.15,
          }}
        >
          {title}
        </span>
        {badge && (
          <span
            style={{
              padding: '4px 11px',
              borderRadius: 999,
              backgroundColor: `${color}22`,
              border: `1px solid ${color}`,
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 700,
              color: tone === 'neutral' ? WB.textBody : color,
              whiteSpace: 'nowrap',
            }}
          >
            {badge}
          </span>
        )}
      </div>
      {subtitle && (
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 17,
            fontWeight: 500,
            color: WB.textBody,
            lineHeight: 1.35,
            whiteSpace: 'pre-line',
          }}
        >
          {subtitle}
        </div>
      )}
      {footer}
    </div>
  );
};

export interface TableColumnDef {
  name: string;
  type?: string;
  tone?: NodeTone;
  dropped?: boolean;
  highlight?: boolean;
}

export interface TableRowDef {
  id: string | number;
  cells: Record<string, { value: string; tone?: NodeTone; nullState?: boolean }>;
  lockedBy?: string;
  highlightTone?: NodeTone;
}

export const PostgresTableCard: React.FC<{
  x: number;
  y: number;
  width?: number;
  tableName?: string;
  columns: TableColumnDef[];
  rows: TableRowDef[];
  badge?: string;
  tone?: NodeTone;
  opacity?: number;
  scale?: number;
}> = ({
  x,
  y,
  width = 560,
  tableName = 'PostgreSQL · users',
  columns,
  rows,
  badge,
  tone = 'emerald',
  opacity = 1,
  scale = 1,
}) => {
  const accent = toneColor(tone);
  const gridCols = `92px ${columns.map(() => '1fr').join(' ')}`;

  return (
    <div
      style={{
        position: 'absolute',
        left: x - width / 2,
        top: y,
        width,
        borderRadius: 20,
        backgroundColor: WB.surface,
        border: `2px solid ${accent}`,
        boxShadow: '0 22px 54px rgba(0, 0, 0, 0.5)',
        overflow: 'hidden',
        opacity,
        transform: `translateY(-50%) scale(${scale})`,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '14px 22px',
          backgroundColor: WB.bgDeep,
          borderBottom: `1.5px solid ${WB.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: '50%',
              backgroundColor: accent,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 19,
              fontWeight: 700,
              color: WB.text,
            }}
          >
            {tableName}
          </span>
        </div>
        {badge && (
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 999,
              backgroundColor: `${accent}22`,
              border: `1px solid ${accent}`,
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 700,
              color: accent,
            }}
          >
            {badge}
          </span>
        )}
      </div>

      {/* Column Headers */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: gridCols,
          padding: '12px 22px',
          backgroundColor: WB.surfaceAlt,
          borderBottom: `1px solid ${WB.border}`,
          fontFamily: FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          color: WB.textMuted,
          gap: 12,
        }}
      >
        <span>id</span>
        {columns.map((col) => {
          const colColor = col.tone ? toneColor(col.tone) : WB.textBody;
          return (
            <span
              key={col.name}
              style={{
                color: col.dropped ? WB.redBright : colColor,
                textDecoration: col.dropped ? 'line-through' : 'none',
                opacity: col.dropped ? 0.65 : 1,
              }}
            >
              {col.name}
              {col.type && (
                <span style={{ color: WB.textMuted, fontWeight: 500, fontSize: 14 }}>
                  {' '}
                  {col.type}
                </span>
              )}
            </span>
          );
        })}
      </div>

      {/* Rows */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {rows.map((row, idx) => {
          const rowColor = row.highlightTone ? toneColor(row.highlightTone) : undefined;
          return (
            <div
              key={row.id}
              style={{
                display: 'grid',
                gridTemplateColumns: gridCols,
                padding: '15px 22px',
                borderBottom: idx < rows.length - 1 ? `1px solid ${WB.border}` : 'none',
                backgroundColor: rowColor ? `${rowColor}16` : 'transparent',
                alignItems: 'center',
                gap: 12,
                position: 'relative',
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 600,
                  color: WB.textMuted,
                }}
              >
                {row.id}
              </span>
              {columns.map((col) => {
                const cell = row.cells[col.name] ?? { value: 'NULL', nullState: true };
                const cellColor = cell.tone
                  ? toneColor(cell.tone)
                  : cell.nullState
                    ? WB.textMuted
                    : WB.text;
                return (
                  <div
                    key={col.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      opacity: col.dropped ? 0.35 : 1,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 22,
                        fontWeight: cell.nullState ? 500 : 700,
                        fontStyle: cell.nullState ? 'italic' : 'normal',
                        color: cellColor,
                        textDecoration: col.dropped ? 'line-through' : 'none',
                      }}
                    >
                      {cell.value}
                    </span>
                  </div>
                );
              })}

              {row.lockedBy && (
                <div
                  style={{
                    position: 'absolute',
                    right: 18,
                    padding: '4px 10px',
                    borderRadius: 8,
                    backgroundColor: '#291D0A',
                    border: `1.5px solid ${WB.amber}`,
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color: WB.amberBright,
                  }}
                >
                  LOCKED ({row.lockedBy})
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ApiPayloadCard: React.FC<{
  x: number;
  y: number;
  width?: number;
  endpoint: string;
  lines: { key: string; value: string; tone?: NodeTone; strike?: boolean }[];
  statusLabel?: string;
  tone?: NodeTone;
  opacity?: number;
  scale?: number;
}> = ({
  x,
  y,
  width = 400,
  endpoint,
  lines,
  statusLabel,
  tone = 'cyan',
  opacity = 1,
  scale = 1,
}) => {
  const accent = toneColor(tone);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - width / 2,
        top: y,
        width,
        borderRadius: 18,
        backgroundColor: WB.surfaceCode,
        border: `2px solid ${accent}`,
        boxShadow: '0 20px 46px rgba(0, 0, 0, 0.45)',
        overflow: 'hidden',
        opacity,
        transform: `translateY(-50%) scale(${scale})`,
      }}
    >
      <div
        style={{
          padding: '12px 18px',
          backgroundColor: WB.bgDeep,
          borderBottom: `1px solid ${WB.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            color: WB.cyanBright,
          }}
        >
          {endpoint}
        </span>
        {statusLabel && (
          <span
            style={{
              padding: '3px 10px',
              borderRadius: 999,
              backgroundColor: `${accent}24`,
              border: `1px solid ${accent}`,
              fontFamily: FONTS.mono,
              fontSize: 13,
              fontWeight: 700,
              color: accent,
            }}
          >
            {statusLabel}
          </span>
        )}
      </div>

      <div
        style={{
          padding: '16px 22px',
          fontFamily: FONTS.mono,
          fontSize: 20,
          lineHeight: 1.55,
          color: WB.textBody,
        }}
      >
        <div>{'{'}</div>
        {lines.map((line) => {
          const valColor = line.tone ? toneColor(line.tone) : WB.emeraldBright;
          return (
            <div
              key={line.key}
              style={{
                paddingLeft: 22,
                textDecoration: line.strike ? 'line-through' : 'none',
                opacity: line.strike ? 0.5 : 1,
              }}
            >
              <span style={{ color: WB.cyanBright }}>&quot;{line.key}&quot;</span>
              <span style={{ color: WB.textMuted }}>: </span>
              <span style={{ color: valColor, fontWeight: 700 }}>{line.value}</span>
            </div>
          );
        })}
        <div>{'}'}</div>
      </div>
    </div>
  );
};

export const SqlSnippetCard: React.FC<{
  x: number;
  y: number;
  width?: number;
  label?: string;
  lines: { text: string; tone?: NodeTone }[];
  status?: { text: string; tone: NodeTone };
  opacity?: number;
  scale?: number;
}> = ({ x, y, width = 620, label, lines, status, opacity = 1, scale = 1 }) => {
  const accent = status ? toneColor(status.tone) : WB.borderBright;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - width / 2,
        top: y,
        width,
        borderRadius: 16,
        backgroundColor: WB.surfaceCode,
        border: `2px solid ${accent}`,
        boxShadow: '0 18px 42px rgba(0, 0, 0, 0.45)',
        overflow: 'hidden',
        opacity,
        transform: `translateY(-50%) scale(${scale})`,
      }}
    >
      {(label || status) && (
        <div
          style={{
            padding: '10px 18px',
            backgroundColor: WB.bgDeep,
            borderBottom: `1px solid ${WB.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 600,
              color: WB.textMuted,
            }}
          >
            {label ?? 'PostgreSQL'}
          </span>
          {status && (
            <span
              style={{
                padding: '3px 10px',
                borderRadius: 999,
                backgroundColor: `${accent}24`,
                border: `1px solid ${accent}`,
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
                color: accent,
              }}
            >
              {status.text}
            </span>
          )}
        </div>
      )}
      <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: FONTS.mono,
              fontSize: 19,
              fontWeight: 600,
              lineHeight: 1.4,
              color: line.tone ? toneColor(line.tone) : WB.text,
              whiteSpace: 'pre-wrap',
            }}
          >
            {line.text}
          </div>
        ))}
      </div>
    </div>
  );
};

export const BottomCallout: React.FC<{
  text: string;
  tone?: NodeTone;
  opacity?: number;
}> = ({ text, tone = 'cyan', opacity = 1 }) => {
  if (opacity <= 0.01) return null;
  const color = toneColor(tone);
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 48,
        left: 88,
        right: 88,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity,
        zIndex: 25,
      }}
    >
      <div
        style={{
          padding: '14px 30px',
          borderRadius: 14,
          backgroundColor: 'rgba(11, 18, 34, 0.94)',
          border: `1.5px solid ${color}`,
          boxShadow: '0 14px 36px rgba(0,0,0,0.45)',
          fontFamily: FONTS.body,
          fontSize: 23,
          fontWeight: 600,
          color: WB.text,
          textAlign: 'center',
          maxWidth: 1460,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const SvgConnector: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cx?: number;
  cy?: number;
  color?: string;
  progress?: number;
  dashed?: boolean;
  label?: string;
  labelDy?: number;
  width?: number;
  opacity?: number;
}> = ({
  x1,
  y1,
  x2,
  y2,
  cx,
  cy,
  color = WB.borderBright,
  progress = 1,
  dashed = false,
  label,
  labelDy = -16,
  width = 3.5,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= 0.01 || opacity <= 0.01) return null;

  const isCurved = cx !== undefined && cy !== undefined;
  const d = isCurved ? `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}` : `M ${x1} ${y1} L ${x2} ${y2}`;
  const len = Math.hypot(x2 - x1, y2 - y1) * (isCurved ? 1.15 : 1);
  const angle = Math.atan2(
    isCurved ? y2 - cy : y2 - y1,
    isCurved ? x2 - cx : x2 - x1
  ) * (180 / Math.PI);
  const midX = isCurved ? 0.25 * x1 + 0.5 * cx + 0.25 * x2 : (x1 + x2) / 2;
  const midY = isCurved ? 0.25 * y1 + 0.5 * cy + 0.25 * y2 : (y1 + y2) / 2;

  const labelW = label ? Math.max(90, label.length * 10.5 + 26) : 0;

  return (
    <g opacity={opacity}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? '10 8' : `${len}`}
        strokeDashoffset={dashed ? -(frame * 1.4) : len * (1 - clamped)}
      />
      {clamped > 0.85 && (
        <g transform={`translate(${x2}, ${y2}) rotate(${angle})`}>
          <polygon points="0,0 -15,-7.5 -11,0 -15,7.5" fill={color} />
        </g>
      )}
      {label && clamped > 0.45 && (
        <g transform={`translate(${midX}, ${midY + labelDy})`}>
          <rect
            x={-labelW / 2}
            y={-15}
            width={labelW}
            height={30}
            rx={15}
            fill={WB.bgDeep}
            stroke={color}
            strokeWidth={1.5}
          />
          <text
            x={0}
            y={5}
            textAnchor="middle"
            fill={WB.text}
            fontFamily={FONTS.mono}
            fontSize={15}
            fontWeight={700}
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
};

export const PacketDot: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cx?: number;
  cy?: number;
  t: number;
  label: string;
  color?: string;
}> = ({ x1, y1, x2, y2, cx, cy, t, label, color = WB.cyan }) => {
  if (t < 0 || t > 1) return null;
  const u = Math.max(0, Math.min(1, t));
  const isCurved = cx !== undefined && cy !== undefined;
  const px = isCurved
    ? (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * cx + u * u * x2
    : x1 + (x2 - x1) * u;
  const py = isCurved
    ? (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * cy + u * u * y2
    : y1 + (y2 - y1) * u;

  const op = Math.min(
    interpolate(u, [0, 0.08], [0, 1], CLAMP),
    interpolate(u, [0.9, 1], [1, 0], CLAMP)
  );
  const w = Math.max(88, label.length * 10.5 + 28);

  return (
    <g transform={`translate(${px}, ${py})`} opacity={op}>
      <rect
        x={-w / 2}
        y={-17}
        width={w}
        height={34}
        rx={17}
        fill={WB.bgDeep}
        stroke={color}
        strokeWidth={2.2}
      />
      <circle cx={-w / 2 + 14} cy={0} r={4.5} fill={color} />
      <text
        x={6}
        y={5}
        textAnchor="middle"
        fill={WB.text}
        fontFamily={FONTS.mono}
        fontSize={15}
        fontWeight={700}
      >
        {label}
      </text>
    </g>
  );
};

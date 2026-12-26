import React from 'react';
import { CS_COLORS, CS_FONTS } from '../theme';
import { clamp01, lerp } from '../syncUtils';

/** Suppressed to keep the screen pure diagram + captions with zero competing phrases. */
export const ConceptBanner: React.FC<{
  text: string;
  subtext?: string;
  accent?: string;
  bg?: string;
  opacity?: number;
  y?: number;
  tag?: string;
}> = () => null;

/** Suppressed to keep the screen pure diagram + captions with zero competing phrases. */
export const TakeawayPill: React.FC<{
  label: string;
  accent?: string;
  opacity?: number;
  bottom?: number;
}> = () => null;

/** Clean rounded architecture box node. Positioned by center (cx, cy). */
export const SystemBox: React.FC<{
  cx: number;
  cy: number;
  w: number;
  h: number;
  title: string;
  subtitle?: string;
  badge?: string;
  accent?: string;
  bg?: string;
  opacity?: number;
  scale?: number;
  statusText?: string;
  statusColor?: string;
  children?: React.ReactNode;
}> = ({
  cx,
  cy,
  w,
  h,
  title,
  subtitle,
  badge,
  accent = CS_COLORS.borderBright,
  bg = CS_COLORS.surface,
  opacity = 1,
  scale = 1,
  statusText,
  statusColor = accent,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      left: cx - w / 2,
      top: cy - h / 2,
      width: w,
      height: h,
      backgroundColor: bg,
      border: `2.5px solid ${accent}`,
      borderRadius: 20,
      boxShadow: `0 14px 36px rgba(0, 0, 0, 0.42)`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16,
      opacity,
      transform: `scale(${scale})`,
      boxSizing: 'border-box',
    }}
  >
    {badge ? (
      <div
        style={{
          position: 'absolute',
          top: -15,
          fontFamily: CS_FONTS.mono,
          fontSize: 15,
          fontWeight: 700,
          color: '#060A14',
          backgroundColor: accent,
          borderRadius: 8,
          padding: '3px 12px',
          letterSpacing: '0.04em',
          whiteSpace: 'nowrap',
        }}
      >
        {badge}
      </div>
    ) : null}
    <div
      style={{
        fontFamily: CS_FONTS.heading,
        fontSize: 28,
        fontWeight: 700,
        color: CS_COLORS.white,
        textAlign: 'center',
        lineHeight: 1.15,
      }}
    >
      {title}
    </div>
    {subtitle ? (
      <div
        style={{
          fontFamily: CS_FONTS.mono,
          fontSize: 18,
          fontWeight: 500,
          color: CS_COLORS.muted,
          marginTop: 8,
          textAlign: 'center',
        }}
      >
        {subtitle}
      </div>
    ) : null}
    {children}
    {statusText ? (
      <div
        style={{
          marginTop: 12,
          fontFamily: CS_FONTS.mono,
          fontSize: 17,
          fontWeight: 700,
          color: statusColor,
          backgroundColor: 'rgba(6, 10, 20, 0.72)',
          border: `1.5px solid ${statusColor}`,
          borderRadius: 8,
          padding: '4px 14px',
          whiteSpace: 'nowrap',
        }}
      >
        {statusText}
      </div>
    ) : null}
  </div>
);

/** Crisp SVG Database Cylinder with optional illustrative load meter (0..1). */
export const DatabaseNode: React.FC<{
  cx: number;
  cy: number;
  w?: number;
  h?: number;
  label?: string;
  load?: number; // 0..1 illustrative load
  loadLabel?: string;
  accent?: string;
  opacity?: number;
}> = ({
  cx,
  cy,
  w = 210,
  h = 200,
  label = 'Database',
  load,
  loadLabel,
  accent = CS_COLORS.cyan,
  opacity = 1,
}) => {
  const safeLoad = load !== undefined ? clamp01(load) : undefined;
  const meterColor =
    safeLoad === undefined
      ? accent
      : safeLoad > 0.75
        ? CS_COLORS.coral
        : safeLoad > 0.4
          ? CS_COLORS.amber
          : CS_COLORS.green;

  return (
    <div
      style={{
        position: 'absolute',
        left: cx - w / 2,
        top: cy - h / 2,
        width: w,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity,
      }}
    >
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <linearGradient id={`db-body-${Math.round(cx)}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0E1930" />
            <stop offset="50%" stopColor="#172747" />
            <stop offset="100%" stopColor="#0C1427" />
          </linearGradient>
        </defs>
        <path
          d={`M 16 36 L 16 ${h - 36} A ${(w - 32) / 2} 22 0 0 0 ${w - 16} ${h - 36} L ${w - 16} 36 Z`}
          fill={`url(#db-body-${Math.round(cx)})`}
          stroke={accent}
          strokeWidth={3}
        />
        <path
          d={`M 16 ${h * 0.44} A ${(w - 32) / 2} 20 0 0 0 ${w - 16} ${h * 0.44}`}
          fill="none"
          stroke={accent}
          strokeOpacity={0.45}
          strokeWidth={2}
        />
        <path
          d={`M 16 ${h * 0.65} A ${(w - 32) / 2} 20 0 0 0 ${w - 16} ${h * 0.65}`}
          fill="none"
          stroke={accent}
          strokeOpacity={0.45}
          strokeWidth={2}
        />
        <ellipse
          cx={w / 2}
          cy={36}
          rx={(w - 32) / 2}
          ry={22}
          fill="#1B2E52"
          stroke={accent}
          strokeWidth={3}
        />
        <text
          x={w / 2}
          y={h * 0.56}
          textAnchor="middle"
          fill={CS_COLORS.white}
          fontFamily={CS_FONTS.heading}
          fontSize="26"
          fontWeight="700"
        >
          {label}
        </text>
      </svg>

      {safeLoad !== undefined ? (
        <div style={{ width: w - 16, marginTop: 10 }}>
          <div
            style={{
              height: 14,
              backgroundColor: '#0A1020',
              border: `1.5px solid ${CS_COLORS.borderBright}`,
              borderRadius: 99,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${Math.round(safeLoad * 100)}%`,
                height: '100%',
                backgroundColor: meterColor,
                borderRadius: 99,
              }}
            />
          </div>
          {loadLabel ? (
            <div
              style={{
                marginTop: 6,
                textAlign: 'center',
                fontFamily: CS_FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: meterColor,
              }}
            >
              {loadLabel}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

/** Small crisp user silhouette icon (inline SVG). */
export const UserPill: React.FC<{
  cx: number;
  cy: number;
  label: string;
  color?: string;
  opacity?: number;
  width?: number;
  status?: string;
}> = ({ cx, cy, label, color = CS_COLORS.cyan, opacity = 1, width = 148, status }) => (
  <div
    style={{
      position: 'absolute',
      left: cx - width / 2,
      top: cy - 26,
      width,
      height: 52,
      backgroundColor: CS_COLORS.surfaceElevated,
      border: `2px solid ${color}`,
      borderRadius: 999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 9,
      opacity,
      boxShadow: '0 6px 16px rgba(0,0,0,0.35)',
    }}
  >
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" fill={color} />
      <path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" fill={color} />
    </svg>
    <span
      style={{
        fontFamily: CS_FONTS.mono,
        fontSize: 19,
        fontWeight: 700,
        color: CS_COLORS.white,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
    {status ? (
      <span
        style={{
          fontFamily: CS_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          color,
        }}
      >
        {status}
      </span>
    ) : null}
  </div>
);

/** SVG straight or curved arrow with arrowhead + optional centered label. */
export const SvgArrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  strokeWidth?: number;
  dashed?: boolean;
  progress?: number; // 0..1 draw-in
  opacity?: number;
  label?: string;
  labelOffsetY?: number;
  curveY?: number;
}> = ({
  x1,
  y1,
  x2,
  y2,
  color = CS_COLORS.cyan,
  strokeWidth = 3.5,
  dashed = false,
  progress = 1,
  opacity = 1,
  label,
  labelOffsetY = -18,
  curveY = 0,
}) => {
  const p = clamp01(progress);
  if (p <= 0.01 || opacity <= 0.01) return null;

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + curveY;
  const d =
    curveY !== 0
      ? `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`
      : `M ${x1} ${y1} L ${x2} ${y2}`;

  // Endpoint tangent angle for arrowhead
  const endX = curveY !== 0 ? (1 - p) * (1 - p) * x1 + 2 * (1 - p) * p * mx + p * p * x2 : lerp(x1, x2, p);
  const endY = curveY !== 0 ? (1 - p) * (1 - p) * y1 + 2 * (1 - p) * p * my + p * p * y2 : lerp(y1, y2, p);
  const tx = curveY !== 0 ? 2 * (1 - p) * (mx - x1) + 2 * p * (x2 - mx) : x2 - x1;
  const ty = curveY !== 0 ? 2 * (1 - p) * (my - y1) + 2 * p * (y2 - my) : y2 - y1;
  const ang = Math.atan2(ty, tx);
  const ah = 13;
  const ax1 = endX - ah * Math.cos(ang - 0.5);
  const ay1 = endY - ah * Math.sin(ang - 0.5);
  const ax2 = endX - ah * Math.cos(ang + 0.5);
  const ay2 = endY - ah * Math.sin(ang + 0.5);

  // Label position at curve midpoint
  const lx = mx;
  const ly = curveY !== 0 ? 0.25 * y1 + 0.5 * my + 0.25 * y2 + labelOffsetY : my + labelOffsetY;

  return (
    <g opacity={opacity}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? '10 9' : undefined}
        pathLength={1}
        strokeDashoffset={dashed ? 0 : 1 - p}
      />
      <polygon
        points={`${endX},${endY} ${ax1},${ay1} ${ax2},${ay2}`}
        fill={color}
      />
      {label ? (
        <g transform={`translate(${lx}, ${ly})`}>
          <rect
            x={-Math.max(44, label.length * 5.2 + 12)}
            y={-15}
            width={Math.max(88, label.length * 10.4 + 24)}
            height={29}
            rx={8}
            fill="rgba(6, 10, 20, 0.95)"
            stroke={color}
            strokeWidth={1.5}
          />
          <text
            x={0}
            y={5}
            textAnchor="middle"
            fill={color}
            fontFamily={CS_FONTS.mono}
            fontSize="15.5"
            fontWeight="700"
          >
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Glowing dot traveling from (x1,y1) -> (x2,y2) along progress 0..1 */
export const SvgPacket: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number; // 0..1
  color?: string;
  r?: number;
  curveY?: number;
  label?: string;
}> = ({ x1, y1, x2, y2, t, color = CS_COLORS.cyan, r = 9, curveY = 0, label }) => {
  const p = clamp01(t);
  if (p <= 0 || p >= 1) return null;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + curveY;
  const x = curveY !== 0 ? (1 - p) * (1 - p) * x1 + 2 * (1 - p) * p * mx + p * p * x2 : lerp(x1, x2, p);
  const y = curveY !== 0 ? (1 - p) * (1 - p) * y1 + 2 * (1 - p) * p * my + p * p * y2 : lerp(y1, y2, p);
  return (
    <g>
      <circle cx={x} cy={y} r={r * 1.9} fill={color} opacity={0.22} />
      <circle cx={x} cy={y} r={r} fill={color} stroke="#060A14" strokeWidth={2} />
      {label ? (
        <text
          x={x}
          y={y - r - 8}
          textAnchor="middle"
          fill={CS_COLORS.white}
          fontFamily={CS_FONTS.mono}
          fontSize="15"
          fontWeight="700"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
};

/** Crisp padlock icon */
export const LockIcon: React.FC<{
  size?: number;
  color?: string;
  locked?: boolean;
}> = ({ size = 34, color = CS_COLORS.violet, locked = true }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {locked ? (
      <path
        d="M7 10V7a5 5 0 0 1 10 0v3"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    ) : (
      <path
        d="M7 10V7a5 5 0 0 1 9.6-2"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    )}
    <rect x="4" y="10" width="16" height="11" rx="3" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="2.2" />
    <circle cx="12" cy="15.5" r="1.7" fill={color} />
  </svg>
);

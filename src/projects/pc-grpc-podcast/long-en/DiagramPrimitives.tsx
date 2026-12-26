import React from 'react';
import { GRPC_COLORS, GRPC_FONTS } from './theme';

export type NodeKind =
  | 'order'
  | 'payment'
  | 'browser'
  | 'gateway'
  | 'proxy'
  | 'sidecar'
  | 'service'
  | 'ca'
  | 'cron';

/**
 * Consistent service node box. Order is always placed on the left and Payment on the right
 * when paired in architecture diagrams.
 */
export const ServiceNode: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string;
  subtitle?: string;
  kind?: NodeKind;
  ground?: 'midnight' | 'whiteboard';
  accent?: string;
  opacity?: number;
  badge?: string;
}> = ({
  x,
  y,
  w = 270,
  h = 132,
  title,
  subtitle,
  kind = 'service',
  ground = 'midnight',
  accent,
  opacity = 1,
  badge,
}) => {
  const isWb = ground === 'whiteboard';
  const strokeColor =
    accent ??
    (kind === 'order'
      ? isWb
        ? GRPC_COLORS.connBlueInk
        : GRPC_COLORS.connBlueLight
      : kind === 'payment'
        ? isWb
          ? GRPC_COLORS.callCyanInk
          : GRPC_COLORS.callCyan
        : kind === 'ca'
          ? isWb
            ? GRPC_COLORS.credAmberInk
            : GRPC_COLORS.credAmberLight
          : isWb
            ? GRPC_COLORS.navyInk
            : GRPC_COLORS.midnightBorder);

  const fillColor = isWb ? GRPC_COLORS.ivorySurface : GRPC_COLORS.midnightSurface;
  const textColor = isWb ? GRPC_COLORS.navyInk : GRPC_COLORS.lightInk;
  const subColor = isWb ? GRPC_COLORS.navyMuted : GRPC_COLORS.mutedInk;

  return (
    <g opacity={opacity} transform={`translate(${x}, ${y})`}>
      <rect
        x={0}
        y={0}
        width={w}
        height={h}
        rx={16}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={3}
      />
      {/* Left semantic bar (shape + contrast, not color alone) */}
      <rect x={0} y={14} width={8} height={h - 28} rx={4} fill={strokeColor} />

      {/* Small glyph icon top-left */}
      {kind === 'browser' && (
        <g transform="translate(24, 22)" stroke={strokeColor} strokeWidth={2.5} fill="none">
          <rect x={0} y={0} width={30} height={22} rx={4} />
          <line x1={0} y1={7} x2={30} y2={7} />
        </g>
      )}
      {kind === 'ca' && (
        <g transform="translate(24, 20)" stroke={strokeColor} strokeWidth={2.5} fill="none">
          <path d="M14 2 L26 7 V15 C26 22 14 28 14 28 C14 28 2 22 2 15 V7 Z" />
        </g>
      )}
      {kind === 'cron' && (
        <g transform="translate(24, 20)" stroke={strokeColor} strokeWidth={2.5} fill="none">
          <circle cx={13} cy={13} r={11} />
          <polyline points="13,7 13,13 18,16" />
        </g>
      )}
      {(kind === 'order' || kind === 'payment' || kind === 'service' || kind === 'gateway' || kind === 'proxy' || kind === 'sidecar') && (
        <g transform="translate(24, 21)" stroke={strokeColor} strokeWidth={2.5} fill="none">
          <rect x={0} y={0} width={28} height={11} rx={3} />
          <rect x={0} y={15} width={28} height={11} rx={3} />
        </g>
      )}

      {badge && (
        <g transform={`translate(${w - 118}, 14)`}>
          <rect
            x={0}
            y={0}
            width={102}
            height={28}
            rx={6}
            fill={strokeColor}
            fillOpacity={0.18}
            stroke={strokeColor}
            strokeWidth={1.5}
          />
          <text
            x={51}
            y={19}
            textAnchor="middle"
            fill={strokeColor}
            fontFamily={GRPC_FONTS.mono}
            fontSize={16}
            fontWeight={700}
          >
            {badge}
          </text>
        </g>
      )}

      <text
        x={24}
        y={h * 0.61}
        fill={textColor}
        fontFamily={GRPC_FONTS.question}
        fontSize={34}
        fontWeight={700}
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={24}
          y={h * 0.84}
          fill={subColor}
          fontFamily={GRPC_FONTS.mono}
          fontSize={21}
          fontWeight={500}
        >
          {subtitle}
        </text>
      )}
    </g>
  );
};

/**
 * Paired blue lines marking an underlying HTTP/2 or TLS connection.
 */
export const ConnectionRail: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress?: number;
  label?: string;
  encrypted?: boolean;
  ground?: 'midnight' | 'whiteboard';
}> = ({
  x1,
  y1,
  x2,
  y2,
  progress = 1,
  label,
  encrypted = false,
  ground = 'midnight',
}) => {
  const isWb = ground === 'whiteboard';
  const blue = isWb ? GRPC_COLORS.connBlueInk : GRPC_COLORS.connBlueLight;
  const cx2 = x1 + (x2 - x1) * Math.max(0, Math.min(1, progress));
  const cy2 = y1 + (y2 - y1) * Math.max(0, Math.min(1, progress));
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * 6;
  const ny = (dx / len) * 6;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  return (
    <g>
      <line
        x1={x1 + nx}
        y1={y1 + ny}
        x2={cx2 + nx}
        y2={cy2 + ny}
        stroke={blue}
        strokeWidth={3.5}
        strokeLinecap="round"
        opacity={0.85}
      />
      <line
        x1={x1 - nx}
        y1={y1 - ny}
        x2={cx2 - nx}
        y2={cy2 - ny}
        stroke={blue}
        strokeWidth={3.5}
        strokeLinecap="round"
        opacity={0.85}
      />
      {label && progress > 0.6 && (
        <g transform={`translate(${mx}, ${my - 28})`}>
          <rect
            x={-115}
            y={-18}
            width={230}
            height={32}
            rx={8}
            fill={isWb ? GRPC_COLORS.ivorySurface : GRPC_COLORS.midnightSurface}
            stroke={blue}
            strokeWidth={1.8}
          />
          <text
            x={0}
            y={4}
            textAnchor="middle"
            fill={blue}
            fontFamily={GRPC_FONTS.mono}
            fontSize={19}
            fontWeight={600}
          >
            {encrypted ? '🔒 ' : ''}
            {label}
          </text>
        </g>
      )}
    </g>
  );
};

/**
 * Cyan arrow carrying an RPC call.
 */
export const RpcCallArrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress?: number;
  label?: string;
  ground?: 'midnight' | 'whiteboard';
  packetProgress?: number;
}> = ({
  x1,
  y1,
  x2,
  y2,
  progress = 1,
  label,
  ground = 'midnight',
  packetProgress,
}) => {
  const isWb = ground === 'whiteboard';
  const cyan = isWb ? GRPC_COLORS.callCyanInk : GRPC_COLORS.callCyan;
  const p = Math.max(0, Math.min(1, progress));
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={ex}
        y2={ey}
        stroke={cyan}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
      {p > 0.12 && (
        <polygon
          points="-14,-8 2,0 -14,8"
          fill={cyan}
          transform={`translate(${ex}, ${ey}) rotate(${angle})`}
        />
      )}
      {packetProgress !== undefined && packetProgress >= 0 && packetProgress <= 1 && (
        <circle
          cx={x1 + (x2 - x1) * packetProgress}
          cy={y1 + (y2 - y1) * packetProgress}
          r={8}
          fill={cyan}
          stroke={isWb ? GRPC_COLORS.ivoryBg : GRPC_COLORS.midnightBg}
          strokeWidth={2.5}
        />
      )}
      {label && p > 0.45 && (
        <g transform={`translate(${mx}, ${my - 22})`}>
          <rect
            x={-110}
            y={-18}
            width={220}
            height={30}
            rx={6}
            fill={isWb ? GRPC_COLORS.ivorySurface : GRPC_COLORS.midnightElevated}
            stroke={cyan}
            strokeWidth={1.5}
          />
          <text
            x={0}
            y={3}
            textAnchor="middle"
            fill={cyan}
            fontFamily={GRPC_FONTS.mono}
            fontSize={19}
            fontWeight={700}
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
};

/**
 * Amber credential ticket (X.509 cert, JWT, Bearer token). Distinct notched ticket shape.
 */
export const CredentialTicket: React.FC<{
  x: number;
  y: number;
  label: string;
  sublabel?: string;
  w?: number;
  h?: number;
  ground?: 'midnight' | 'whiteboard';
  opacity?: number;
  expired?: boolean;
}> = ({
  x,
  y,
  label,
  sublabel,
  w = 240,
  h = 74,
  ground = 'midnight',
  opacity = 1,
  expired = false,
}) => {
  const isWb = ground === 'whiteboard';
  const amber = expired
    ? isWb
      ? GRPC_COLORS.denyRedInk
      : GRPC_COLORS.denyRed
    : isWb
      ? GRPC_COLORS.credAmberInk
      : GRPC_COLORS.credAmberLight;
  const bg = isWb ? '#FFF9EB' : '#1E1A12';
  const textCol = isWb ? GRPC_COLORS.navyInk : GRPC_COLORS.lightInk;

  // Ticket silhouette with left/right semicircular notches
  const r = 10;
  const d = `M 12 0 H ${w - 12} Q ${w} 0 ${w} 12 V ${h / 2 - r} A ${r} ${r} 0 0 0 ${w} ${h / 2 + r} V ${h - 12} Q ${w} ${h} ${w - 12} ${h} H 12 Q 0 ${h} 0 ${h - 12} V ${h / 2 + r} A ${r} ${r} 0 0 0 0 ${h / 2 - r} V 12 Q 0 0 12 0 Z`;

  return (
    <g opacity={opacity} transform={`translate(${x}, ${y})`}>
      <path d={d} fill={bg} stroke={amber} strokeWidth={2.5} />
      <line
        x1={48}
        y1={8}
        x2={48}
        y2={h - 8}
        stroke={amber}
        strokeWidth={1.8}
        strokeDasharray="5 5"
      />
      {/* Key/ticket icon */}
      <circle cx={26} cy={h / 2 - 4} r={7} fill="none" stroke={amber} strokeWidth={2.5} />
      <line x1={26} y1={h / 2 + 3} x2={26} y2={h / 2 + 14} stroke={amber} strokeWidth={2.5} />
      <text
        x={64}
        y={sublabel ? 31 : h / 2 + 6}
        fill={textCol}
        fontFamily={GRPC_FONTS.mono}
        fontSize={21}
        fontWeight={700}
      >
        {label}
      </text>
      {sublabel && (
        <text
          x={64}
          y={56}
          fill={amber}
          fontFamily={GRPC_FONTS.mono}
          fontSize={17}
          fontWeight={600}
        >
          {sublabel}
        </text>
      )}
    </g>
  );
};

/**
 * Accessible decision indicator: always renders check or stop bar + explicit text reason.
 */
export const OutcomeStamp: React.FC<{
  x: number;
  y: number;
  w?: number;
  allowed: boolean;
  code?: string;
  reason: string;
  ground?: 'midnight' | 'whiteboard';
  opacity?: number;
}> = ({ x, y, w = 420, allowed, code, reason, ground = 'midnight', opacity = 1 }) => {
  const isWb = ground === 'whiteboard';
  const color = allowed
    ? isWb
      ? GRPC_COLORS.allowGreenInk
      : GRPC_COLORS.allowGreen
    : isWb
      ? GRPC_COLORS.denyRedInk
      : GRPC_COLORS.denyRed;
  const bg = isWb
    ? allowed
      ? '#ECFDF5'
      : '#FEF2F2'
    : allowed
      ? 'rgba(34, 197, 94, 0.14)'
      : 'rgba(239, 68, 68, 0.14)';

  return (
    <g opacity={opacity} transform={`translate(${x}, ${y})`}>
      <rect
        x={0}
        y={0}
        width={w}
        height={64}
        rx={12}
        fill={bg}
        stroke={color}
        strokeWidth={2.5}
      />
      <circle cx={34} cy={32} r={16} fill={color} />
      {allowed ? (
        <polyline
          points="25,32 32,39 44,25"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <line
          x1={24}
          y1={32}
          x2={44}
          y2={32}
          stroke="#FFFFFF"
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      )}
      <text
        x={64}
        y={code ? 27 : 39}
        fill={color}
        fontFamily={GRPC_FONTS.mono}
        fontSize={21}
        fontWeight={800}
      >
        {code ?? (allowed ? 'ALLOW' : 'STOP')}
      </text>
      <text
        x={64}
        y={code ? 50 : 39}
        fill={isWb ? GRPC_COLORS.navyInk : GRPC_COLORS.lightInk}
        fontFamily={GRPC_FONTS.body}
        fontSize={code ? 19 : 22}
        fontWeight={600}
      >
        {code ? reason : ''}
      </text>
    </g>
  );
};

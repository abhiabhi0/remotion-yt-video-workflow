import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  CHAPTER_COLORS,
  COLORS,
  FONTS,
  SCENES,
  TOTAL_DURATION_FRAMES,
  getSceneAtFrame,
} from './constants';

export const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

export const EASE_SMOOTH = Easing.inOut(Easing.quad);
export const EASE_OUT = Easing.out(Easing.cubic);

export function useLocalSec(): number {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}

export function fadeWindow(
  sec: number,
  inStart: number,
  inEnd: number,
  outStart?: number,
  outEnd?: number
): number {
  const fadeInVal = interpolate(sec, [inStart, inEnd], [0, 1], CLAMP);
  if (outStart !== undefined && outEnd !== undefined) {
    const fadeOutVal = interpolate(sec, [outStart, outEnd], [1, 0], CLAMP);
    return Math.min(fadeInVal, fadeOutVal);
  }
  return fadeInVal;
}

export function springAtSec(
  frame: number,
  fps: number,
  startSec: number,
  damping = 18,
  stiffness = 160
): number {
  const delayFrames = Math.round(startSec * fps);
  if (frame < delayFrames) return 0;
  return spring({
    frame: frame - delayFrames,
    fps,
    config: { damping, stiffness, mass: 0.9 },
  });
}

export function absSecToLocalFrame(
  cueAbsSec: number,
  sceneStartSeconds: number,
  fps: number
): number {
  return Math.round((cueAbsSec - sceneStartSeconds) * fps);
}

export function reachedAbsSec(
  frame: number,
  fps: number,
  sceneStartSeconds: number,
  cueAbsSec: number
): boolean {
  return frame >= absSecToLocalFrame(cueAbsSec, sceneStartSeconds, fps);
}

export function interpolateAbs(
  frame: number,
  fps: number,
  sceneStartSeconds: number,
  absSecondsRange: readonly number[],
  outputRange: readonly number[],
  easing?: (t: number) => number
): number {
  const frameRange: number[] = [];
  for (let i = 0; i < absSecondsRange.length; i++) {
    const f = absSecToLocalFrame(absSecondsRange[i], sceneStartSeconds, fps);
    frameRange.push(i > 0 && f <= frameRange[i - 1] ? frameRange[i - 1] + 1 : f);
  }
  return interpolate(frame, frameRange, outputRange, {
    ...CLAMP,
    easing,
  });
}

export function springAtAbsSec(
  frame: number,
  fps: number,
  sceneStartSeconds: number,
  cueAbsSec: number,
  damping = 18,
  stiffness = 160
): number {
  const delayFrames = absSecToLocalFrame(cueAbsSec, sceneStartSeconds, fps);
  if (frame < delayFrames) return 0;
  return spring({
    frame: frame - delayFrames,
    fps,
    config: { damping, stiffness, mass: 0.9 },
  });
}

export function brightTextForAccent(accentColor: string): string {
  switch (accentColor) {
    case COLORS.healthyBlue:
      return '#93C5FD';
    case COLORS.conceptPurple:
      return '#C4B5FD';
    case COLORS.databaseNode:
      return '#6EE7B7';
    case COLORS.successGreen:
      return '#86EFAC';
    case COLORS.warningAmber:
      return '#FCD34D';
    case COLORS.requestCyan:
      return '#67E8F9';
    case COLORS.failureRed:
      return '#FCA5A5';
    default:
      return COLORS.textPrimary;
  }
}

export const CanvasBackdrop: React.FC<{
  panX?: number;
  panY?: number;
  accentColor?: string;
}> = ({ panX = 0, panY = 0, accentColor = COLORS.healthyBlue }) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: COLORS.background,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 18% 18%, ${accentColor}16 0%, transparent 45%), radial-gradient(circle at 82% 84%, ${COLORS.conceptPurple}12 0%, transparent 48%)`,
        }}
      />
      <svg
        width="1920"
        height="1080"
        style={{ position: 'absolute', inset: 0, opacity: 0.2 }}
      >
        <defs>
          <pattern
            id="arch-grid-cb"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${panX % 48} ${panY % 48})`}
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke={COLORS.borderSubtle}
              strokeWidth="1"
            />
            <circle cx="0" cy="0" r="1.5" fill={COLORS.borderBright} />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#arch-grid-cb)" />
      </svg>
    </div>
  );
};

export const ChapterProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = getSceneAtFrame(frame);
  const progressPct = interpolate(frame, [0, TOTAL_DURATION_FRAMES], [0, 100], CLAMP);
  const chapterColor = CHAPTER_COLORS[scene.chapter];
  const sceneCounter = `${String(scene.sceneNumber).padStart(2, '0')} / ${String(SCENES.length).padStart(2, '0')}`;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 64,
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'rgba(9, 15, 30, 0.92)',
        borderBottom: `1px solid ${COLORS.borderSubtle}`,
      }}
    >
      <div
        style={{
          width: '100%',
          height: 4,
          backgroundColor: COLORS.surfaceCard,
          position: 'relative',
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${COLORS.healthyBlue}, ${chapterColor})`,
          }}
        />
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 40px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '5px 15px',
              borderRadius: 999,
              backgroundColor: `${chapterColor}20`,
              border: `1.5px solid ${chapterColor}`,
              color: COLORS.textPrimary,
              fontFamily: FONTS.heading,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.02em',
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: chapterColor,
                display: 'inline-block',
              }}
            />
            {scene.chapter}
          </div>

          <span
            style={{
              color: COLORS.textBody,
              fontFamily: FONTS.body,
              fontSize: 16,
              fontWeight: 500,
            }}
          >
            {scene.sceneTitle}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
            {SCENES.map((s) => {
              const isCurrent = s.sceneNumber === scene.sceneNumber;
              const isDone = s.sceneNumber < scene.sceneNumber;
              return (
                <div
                  key={s.sceneNumber}
                  style={{
                    width: isCurrent ? 18 : 6,
                    height: 6,
                    borderRadius: 999,
                    backgroundColor: isCurrent
                      ? chapterColor
                      : isDone
                        ? COLORS.textSecondary
                        : COLORS.borderSubtle,
                  }}
                />
              );
            })}
          </div>

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 600,
              color: COLORS.textPrimary,
              backgroundColor: COLORS.surfaceCard,
              border: `1px solid ${COLORS.borderSubtle}`,
              padding: '4px 12px',
              borderRadius: 8,
            }}
          >
            {sceneCounter}
          </div>
        </div>
      </div>
    </div>
  );
};

export const SceneHeader: React.FC<{
  badge?: string;
  badgeColor?: string;
  title: string;
  subtitle?: string;
  opacity?: number;
  translateY?: number;
}> = ({
  badge,
  badgeColor = COLORS.healthyBlue,
  title,
  subtitle,
  opacity = 1,
  translateY = 0,
}) => (
  <div
    style={{
      position: 'absolute',
      top: 90,
      left: 72,
      right: 72,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      opacity,
      transform: `translateY(${translateY}px)`,
      zIndex: 10,
    }}
  >
    {badge && (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span
          style={{
            display: 'inline-block',
            padding: '5px 14px',
            borderRadius: 999,
            backgroundColor: `${badgeColor}20`,
            border: `1px solid ${badgeColor}88`,
            color: brightTextForAccent(badgeColor),
            fontFamily: FONTS.mono,
            fontSize: 14,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
          }}
        >
          {badge}
        </span>
      </div>
    )}
    <h1
      style={{
        margin: 0,
        fontFamily: FONTS.heading,
        fontSize: 44,
        fontWeight: 800,
        color: COLORS.textPrimary,
        letterSpacing: '-0.02em',
        lineHeight: 1.15,
      }}
    >
      {title}
    </h1>
    {subtitle && (
      <p
        style={{
          margin: 0,
          fontFamily: FONTS.body,
          fontSize: 21,
          fontWeight: 500,
          color: COLORS.textSecondary,
        }}
      >
        {subtitle}
      </p>
    )}
  </div>
);

export type NodeKind = 'client' | 'order' | 'payment' | 'db' | 'breaker' | 'gateway' | 'service';
export type NodeStatus =
  | 'HEALTHY'
  | 'OK'
  | 'SLOW'
  | 'OVERLOADED'
  | 'FAILING'
  | 'DEGRADED'
  | 'PROTECTED'
  | 'CLOSED'
  | 'OPEN'
  | 'HALF-OPEN'
  | 'RECOVERING'
  | 'STRUGGLING';

const NODE_KIND_COLORS: Record<NodeKind, string> = {
  client: COLORS.conceptPurple,
  order: COLORS.healthyBlue,
  payment: COLORS.healthyBlue,
  db: COLORS.databaseNode,
  breaker: COLORS.requestCyan,
  gateway: COLORS.requestCyan,
  service: COLORS.healthyBlue,
};

const STATUS_COLORS: Record<NodeStatus, { bg: string; border: string; text: string }> = {
  HEALTHY: { bg: '#14532D', border: COLORS.successGreen, text: '#86EFAC' },
  OK: { bg: '#14532D', border: COLORS.successGreen, text: '#86EFAC' },
  PROTECTED: { bg: '#0C4A6E', border: COLORS.requestCyan, text: '#67E8F9' },
  CLOSED: { bg: '#14532D', border: COLORS.successGreen, text: '#86EFAC' },
  RECOVERING: { bg: '#064E3B', border: COLORS.databaseNode, text: '#6EE7B7' },
  SLOW: { bg: '#78350F', border: COLORS.warningAmber, text: '#FCD34D' },
  'HALF-OPEN': { bg: '#78350F', border: COLORS.warningAmber, text: '#FCD34D' },
  DEGRADED: { bg: '#78350F', border: COLORS.warningAmber, text: '#FCD34D' },
  OVERLOADED: { bg: '#7F1D1D', border: COLORS.failureRed, text: '#FCA5A5' },
  FAILING: { bg: '#7F1D1D', border: COLORS.failureRed, text: '#FCA5A5' },
  STRUGGLING: { bg: '#7F1D1D', border: COLORS.failureRed, text: '#FECACA' },
  OPEN: { bg: '#7F1D1D', border: COLORS.failureRed, text: '#FCA5A5' },
};

const NodeIcon: React.FC<{ kind: NodeKind; color: string }> = ({ kind, color }) => {
  if (kind === 'db') {
    return (
      <g transform="translate(-18, -18)">
        <ellipse cx="18" cy="8" rx="14" ry="5" fill={`${color}33`} stroke={color} strokeWidth="2.2" />
        <path
          d="M 4 8 L 4 28 C 4 31 10 33 18 33 C 26 33 32 31 32 28 L 32 8"
          fill={`${color}18`}
          stroke={color}
          strokeWidth="2.2"
        />
        <path
          d="M 4 18 C 4 21 10 23 18 23 C 26 23 32 21 32 18"
          fill="none"
          stroke={color}
          strokeWidth="2"
        />
      </g>
    );
  }
  if (kind === 'client') {
    return (
      <g transform="translate(-18, -18)">
        <circle cx="18" cy="12" r="6" fill={`${color}33`} stroke={color} strokeWidth="2.2" />
        <path
          d="M 6 31 C 6 24 11 21 18 21 C 25 21 30 24 30 31"
          fill={`${color}22`}
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    );
  }
  if (kind === 'breaker') {
    return (
      <g transform="translate(-18, -18)">
        <circle cx="8" cy="18" r="4" fill={color} />
        <circle cx="28" cy="18" r="4" fill={color} />
        <line x1="11" y1="16" x2="26" y2="9" stroke={color} strokeWidth="3" strokeLinecap="round" />
      </g>
    );
  }
  if (kind === 'gateway') {
    return (
      <g transform="translate(-18, -18)">
        <polygon
          points="18,3 33,11 33,25 18,33 3,25 3,11"
          fill={`${color}26`}
          stroke={color}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="18" r="4.5" fill={color} />
      </g>
    );
  }
  // Microservice server icon
  return (
    <g transform="translate(-18, -18)">
      <rect x="4" y="5" width="28" height="11" rx="3" fill={`${color}33`} stroke={color} strokeWidth="2.2" />
      <rect x="4" y="20" width="28" height="11" rx="3" fill={`${color}22`} stroke={color} strokeWidth="2.2" />
      <circle cx="10" cy="10.5" r="1.8" fill={color} />
      <circle cx="10" cy="25.5" r="1.8" fill={color} />
      <line x1="16" y1="10.5" x2="26" y2="10.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="16" y1="25.5" x2="26" y2="25.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
};

export interface ArchNodeProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  kind: NodeKind;
  title: string;
  subtitle?: string;
  status?: NodeStatus;
  accentOverride?: string;
  highlight?: boolean;
  dangerFlash?: number; // 0..1
  warningFlash?: number; // 0..1
  loadRatio?: number; // 0..1 optional mini load bar at bottom of card
  opacity?: number;
  scale?: number;
  drawProgress?: number;
}

export const ArchNode: React.FC<ArchNodeProps> = ({
  x,
  y,
  width = 276,
  height = 140,
  kind,
  title,
  subtitle,
  status,
  accentOverride,
  highlight = false,
  dangerFlash = 0,
  warningFlash = 0,
  loadRatio,
  opacity = 1,
  scale = 1,
  drawProgress = 1,
}) => {
  const baseColor =
    dangerFlash > 0.25
      ? COLORS.failureRed
      : warningFlash > 0.25
        ? COLORS.warningAmber
        : accentOverride ?? NODE_KIND_COLORS[kind];
  const rx = 18;
  const perimeter = 2 * (width + height);
  const dashOffset = perimeter * (1 - Math.max(0, Math.min(1, drawProgress)));
  const statusStyle = status ? STATUS_COLORS[status] : null;
  const badgeWidth = status ? Math.max(88, status.length * 9 + 28) : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {(highlight || dangerFlash > 0.25 || warningFlash > 0.25) && (
        <rect
          x={-width / 2 - 10}
          y={-height / 2 - 10}
          width={width + 20}
          height={height + 20}
          rx={rx + 6}
          fill="none"
          stroke={baseColor}
          strokeWidth={3}
          strokeOpacity={0.55}
          strokeDasharray={dangerFlash > 0.25 ? '8 6' : undefined}
        />
      )}

      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={rx}
        fill={
          dangerFlash > 0.25
            ? '#2A1215'
            : warningFlash > 0.25
              ? '#241B0D'
              : COLORS.surfaceCard
        }
        stroke={baseColor}
        strokeWidth={highlight ? 3.2 : 2.2}
        strokeDasharray={drawProgress < 1 ? perimeter : undefined}
        strokeDashoffset={drawProgress < 1 ? dashOffset : undefined}
      />

      <rect
        x={-width / 2 + 16}
        y={-height / 2}
        width={width - 32}
        height={4}
        rx={2}
        fill={baseColor}
      />

      <g transform={`translate(${-width / 2 + 44}, ${loadRatio !== undefined ? -6 : 0})`}>
        <circle cx="0" cy="0" r="27" fill={`${baseColor}18`} stroke={`${baseColor}55`} strokeWidth="1.5" />
        <NodeIcon kind={kind} color={baseColor} />
      </g>

      <text
        x={-width / 2 + 86}
        y={subtitle ? (loadRatio !== undefined ? -14 : -8) : 6}
        fill={COLORS.textPrimary}
        fontFamily={FONTS.heading}
        fontSize={21}
        fontWeight={700}
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={-width / 2 + 86}
          y={loadRatio !== undefined ? 12 : 19}
          fill={COLORS.textSecondary}
          fontFamily={FONTS.mono}
          fontSize={14}
          fontWeight={600}
        >
          {subtitle}
        </text>
      )}

      {/* Optional inline resource load bar */}
      {loadRatio !== undefined && (
        <g transform={`translate(${-width / 2 + 20}, ${height / 2 - 24})`}>
          <rect
            x={0}
            y={0}
            width={width - 40}
            height={8}
            rx={4}
            fill={COLORS.surfaceElevated}
          />
          <rect
            x={0}
            y={0}
            width={Math.max(0, Math.min(1, loadRatio)) * (width - 40)}
            height={8}
            rx={4}
            fill={
              loadRatio > 0.8
                ? COLORS.failureRed
                : loadRatio > 0.55
                  ? COLORS.warningAmber
                  : COLORS.successGreen
            }
          />
        </g>
      )}

      {status && statusStyle && (
        <g transform={`translate(${width / 2 - 10}, ${-height / 2 - 14})`}>
          <rect
            x={-badgeWidth}
            y={-13}
            width={badgeWidth}
            height={28}
            rx={14}
            fill={statusStyle.bg}
            stroke={statusStyle.border}
            strokeWidth={2}
          />
          <text
            x={-badgeWidth / 2}
            y={5}
            textAnchor="middle"
            fill={statusStyle.text}
            fontFamily={FONTS.mono}
            fontSize={12.5}
            fontWeight={800}
            letterSpacing="0.05em"
          >
            {status}
          </text>
        </g>
      )}
    </g>
  );
};

export interface AnimatedArrowProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cx?: number;
  cy?: number;
  color?: string;
  strokeWidth?: number;
  progress?: number;
  dashed?: boolean;
  dashSpeed?: number;
  label?: string;
  labelOffsetY?: number;
  stepNumber?: number;
  opacity?: number;
  bidirectional?: boolean;
}

export const AnimatedArrow: React.FC<AnimatedArrowProps> = ({
  x1,
  y1,
  x2,
  y2,
  cx,
  cy,
  color = COLORS.textSecondary,
  strokeWidth = 3.5,
  progress = 1,
  dashed = false,
  dashSpeed = 0,
  label,
  labelOffsetY = -18,
  stepNumber,
  opacity = 1,
  bidirectional = false,
}) => {
  const frame = useCurrentFrame();
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= 0.001 || opacity <= 0.001) return null;

  const isCurved = cx !== undefined && cy !== undefined;
  const pathD = isCurved ? `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}` : `M ${x1} ${y1} L ${x2} ${y2}`;

  const straightLen = Math.hypot(x2 - x1, y2 - y1);
  const pathLen = isCurved
    ? (Math.hypot(cx - x1, cy - y1) + Math.hypot(x2 - cx, y2 - cy) + straightLen) / 2
    : straightLen;

  const endDx = isCurved ? x2 - cx : x2 - x1;
  const endDy = isCurved ? y2 - cy : y2 - y1;
  const endAngle = (Math.atan2(endDy, endDx) * 180) / Math.PI;

  const startDx = isCurved ? x1 - cx : x1 - x2;
  const startDy = isCurved ? y1 - cy : y1 - y2;
  const startAngle = (Math.atan2(startDy, startDx) * 180) / Math.PI;

  const midX = isCurved ? 0.25 * x1 + 0.5 * cx + 0.25 * x2 : (x1 + x2) / 2;
  const midY = isCurved ? 0.25 * y1 + 0.5 * cy + 0.25 * y2 : (y1 + y2) / 2;

  const dashOffset = dashed ? -(frame * dashSpeed) : pathLen * (1 - clamped);
  const labelWidth = label ? Math.max(76, label.length * 8.6 + 24) : 0;

  return (
    <g opacity={opacity}>
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? '10 8' : `${pathLen}`}
        strokeDashoffset={dashOffset}
        opacity={dashed ? clamped : 1}
      />

      {clamped > 0.85 && (
        <g transform={`translate(${x2}, ${y2}) rotate(${endAngle})`}>
          <polygon points="0,0 -14,-7 -11,0 -14,7" fill={color} />
        </g>
      )}

      {bidirectional && clamped > 0.85 && (
        <g transform={`translate(${x1}, ${y1}) rotate(${startAngle})`}>
          <polygon points="0,0 -14,-7 -11,0 -14,7" fill={color} />
        </g>
      )}

      {label && clamped > 0.45 && (
        <g transform={`translate(${midX}, ${midY + labelOffsetY})`}>
          <rect
            x={-labelWidth / 2}
            y={-14}
            width={labelWidth}
            height={28}
            rx={14}
            fill={COLORS.backgroundDeep}
            stroke={color}
            strokeWidth={1.6}
          />
          <text
            x={0}
            y={5}
            textAnchor="middle"
            fill={COLORS.textPrimary}
            fontFamily={FONTS.mono}
            fontSize={12.5}
            fontWeight={600}
          >
            {label}
          </text>
        </g>
      )}

      {stepNumber !== undefined && clamped > 0.3 && (
        <g transform={`translate(${midX - (label ? labelWidth / 2 + 18 : 0)}, ${midY + labelOffsetY})`}>
          <circle cx={0} cy={0} r={13} fill={color} />
          <text
            x={0}
            y={5}
            textAnchor="middle"
            fill={COLORS.backgroundDeep}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={800}
          >
            {stepNumber}
          </text>
        </g>
      )}
    </g>
  );
};

export interface DataPacketProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cx?: number;
  cy?: number;
  t: number;
  label?: string;
  color?: string;
  visible?: boolean;
}

export const DataPacket: React.FC<DataPacketProps> = ({
  x1,
  y1,
  x2,
  y2,
  cx,
  cy,
  t,
  label,
  color = COLORS.requestCyan,
  visible = true,
}) => {
  if (!visible || t < 0 || t > 1) return null;
  const clamped = Math.max(0, Math.min(1, t));
  const isCurved = cx !== undefined && cy !== undefined;

  const px = isCurved
    ? (1 - clamped) * (1 - clamped) * x1 + 2 * (1 - clamped) * clamped * cx + clamped * clamped * x2
    : x1 + (x2 - x1) * clamped;
  const py = isCurved
    ? (1 - clamped) * (1 - clamped) * y1 + 2 * (1 - clamped) * clamped * cy + clamped * clamped * y2
    : y1 + (y2 - y1) * clamped;

  const edgeOpacity = Math.min(
    interpolate(clamped, [0, 0.08], [0, 1], CLAMP),
    interpolate(clamped, [0.92, 1], [1, 0], CLAMP)
  );

  const pillW = label ? Math.max(60, label.length * 8.4 + 22) : 22;

  return (
    <g transform={`translate(${px}, ${py})`} opacity={edgeOpacity}>
      {label ? (
        <>
          <rect
            x={-pillW / 2}
            y={-14}
            width={pillW}
            height={28}
            rx={14}
            fill={COLORS.backgroundDeep}
            stroke={color}
            strokeWidth={2.2}
          />
          <circle cx={-pillW / 2 + 12} cy={0} r={4} fill={color} />
          <text
            x={6}
            y={4.5}
            textAnchor="middle"
            fill={COLORS.textPrimary}
            fontFamily={FONTS.mono}
            fontSize={12.5}
            fontWeight={700}
          >
            {label}
          </text>
        </>
      ) : (
        <>
          <circle cx={0} cy={0} r={11} fill={`${color}38`} />
          <circle cx={0} cy={0} r={6} fill={color} />
        </>
      )}
    </g>
  );
};

export interface MetricCardProps {
  title: string;
  value: string;
  delta?: string;
  accentColor: string;
  sparkline: number[];
  drawProgress?: number;
  width?: number;
  opacity?: number;
  translateY?: number;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  delta,
  accentColor,
  sparkline,
  drawProgress = 1,
  width = 340,
  opacity = 1,
  translateY = 0,
}) => {
  const sparkW = width - 48;
  const sparkH = 40;
  const count = Math.max(2, sparkline.length);
  const visibleCount = Math.max(2, Math.round(count * Math.max(0.1, Math.min(1, drawProgress))));
  const pts = sparkline.slice(0, visibleCount).map((val, idx) => {
    const px = (idx / (count - 1)) * sparkW;
    const py = sparkH - (val / 100) * (sparkH - 8) - 4;
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  });

  return (
    <div
      style={{
        width,
        backgroundColor: COLORS.surfaceCard,
        border: `1.5px solid ${COLORS.borderSubtle}`,
        borderTop: `4px solid ${accentColor}`,
        borderRadius: 16,
        padding: '16px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        opacity,
        transform: `translateY(${translateY}px)`,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: 14,
            fontWeight: 600,
            color: COLORS.textSecondary,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {title}
        </span>
        {delta && (
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 13,
              fontWeight: 700,
              color: brightTextForAccent(accentColor),
              backgroundColor: `${accentColor}26`,
              border: `1px solid ${accentColor}66`,
              padding: '3px 10px',
              borderRadius: 999,
            }}
          >
            {delta}
          </span>
        )}
      </div>

      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 30,
          fontWeight: 800,
          color: COLORS.textPrimary,
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>

      <svg width={sparkW} height={sparkH} style={{ overflow: 'visible' }}>
        <polyline
          points={pts.join(' ')}
          fill="none"
          stroke={accentColor}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export interface CountdownRingProps {
  x: number;
  y: number;
  radius?: number;
  progress: number; // 0 -> 1 elapsed
  displayValue: string;
  label: string;
  color: string;
  opacity?: number;
}

export const CountdownRing: React.FC<CountdownRingProps> = ({
  x,
  y,
  radius = 46,
  progress,
  displayValue,
  label,
  color,
  opacity = 1,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ * (1 - clamped);

  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity}>
      <circle
        cx={0}
        cy={0}
        r={radius + 7}
        fill={COLORS.backgroundDeep}
        stroke={COLORS.borderSubtle}
        strokeWidth={1.5}
      />
      <circle cx={0} cy={0} r={radius} fill="none" stroke={COLORS.surfaceElevated} strokeWidth={7} />
      <circle
        cx={0}
        cy={0}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={dashOffset}
        transform="rotate(-90)"
      />
      <text
        x={0}
        y={-8}
        textAnchor="middle"
        fill={COLORS.textSecondary}
        fontFamily={FONTS.mono}
        fontSize={11.5}
        fontWeight={800}
      >
        {label}
      </text>
      <text
        x={0}
        y={15}
        textAnchor="middle"
        fill={color}
        fontFamily={FONTS.mono}
        fontSize={19}
        fontWeight={800}
      >
        {displayValue}
      </text>
    </g>
  );
};

export const PillBadge: React.FC<{
  text: string;
  color: string;
  icon?: string;
  opacity?: number;
  scale?: number;
}> = ({ text, color, icon, opacity = 1, scale = 1 }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 20px',
      borderRadius: 999,
      backgroundColor: `${color}1C`,
      border: `1.8px solid ${color}`,
      color: COLORS.textPrimary,
      fontFamily: FONTS.heading,
      fontSize: 18,
      fontWeight: 700,
      opacity,
      transform: `scale(${scale})`,
      whiteSpace: 'nowrap',
    }}
  >
    {icon && <span style={{ color }}>{icon}</span>}
    <span>{text}</span>
  </div>
);

/**
 * High-contrast synchronized keyword callout placed cleanly outside diagram connections.
 */
export const KeywordOverlay: React.FC<{
  text: string;
  subtext?: string;
  color: string;
  opacity: number;
  scale?: number;
  top?: number;
}> = ({ text, subtext, color, opacity, scale = 1, top = 918 }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 72,
        right: 72,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 25,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          padding: '12px 28px',
          borderRadius: 16,
          backgroundColor: 'rgba(9, 15, 30, 0.94)',
          border: `2px solid ${color}`,
          boxShadow: `0 12px 32px rgba(0, 0, 0, 0.45)`,
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: color,
          }}
        />
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: '0.06em',
            color: brightTextForAccent(color),
          }}
        >
          {text}
        </span>
        {subtext && (
          <span
            style={{
              fontFamily: FONTS.body,
              fontSize: 18,
              fontWeight: 500,
              color: COLORS.textBody,
              borderLeft: `1px solid ${COLORS.borderSubtle}`,
              paddingLeft: 16,
            }}
          >
            {subtext}
          </span>
        )}
      </div>
    </div>
  );
};

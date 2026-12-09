import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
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
  damping = 14,
  stiffness = 140
): number {
  const delayFrames = Math.round(startSec * fps);
  if (frame < delayFrames) return 0;
  return spring({
    frame: frame - delayFrames,
    fps,
    config: { damping, stiffness, mass: 0.9 },
  });
}

/**
 * Converts an absolute video timestamp (seconds) into a scene-local frame index
 * using exact rounding to eliminate fractional-second drift.
 */
export function absSecToLocalFrame(
  cueAbsSec: number,
  sceneStartSeconds: number,
  fps: number
): number {
  return Math.round((cueAbsSec - sceneStartSeconds) * fps);
}

/**
 * Checks whether the current local frame has reached or passed an absolute video cue second.
 */
export function reachedAbsSec(
  frame: number,
  fps: number,
  sceneStartSeconds: number,
  cueAbsSec: number
): boolean {
  return frame >= absSecToLocalFrame(cueAbsSec, sceneStartSeconds, fps);
}

/**
 * Interpolates against local frame using strictly monotonic frame breakpoints
 * derived from absolute video timestamps (in seconds).
 */
export function interpolateAbs(
  frame: number,
  fps: number,
  sceneStartSeconds: number,
  absSecondsRange: readonly number[],
  outputRange: readonly number[]
): number {
  const frameRange: number[] = [];
  for (let i = 0; i < absSecondsRange.length; i++) {
    const f = absSecToLocalFrame(absSecondsRange[i], sceneStartSeconds, fps);
    frameRange.push(i > 0 && f <= frameRange[i - 1] ? frameRange[i - 1] + 1 : f);
  }
  return interpolate(frame, frameRange, outputRange, CLAMP);
}

/**
 * Triggers a deterministic spring animation at an absolute video timestamp (in seconds).
 */
export function springAtAbsSec(
  frame: number,
  fps: number,
  sceneStartSeconds: number,
  cueAbsSec: number,
  damping = 14,
  stiffness = 140
): number {
  const delayFrames = absSecToLocalFrame(cueAbsSec, sceneStartSeconds, fps);
  if (frame < delayFrames) return 0;
  return spring({
    frame: frame - delayFrames,
    fps,
    config: { damping, stiffness, mass: 0.9 },
  });
}

/**
 * Returns a high-contrast light tint for text rendered inside dark tinted badges/cards.
 */
export function brightTextForAccent(accentColor: string): string {
  switch (accentColor) {
    case COLORS.appNode:
      return '#93C5FD';
    case COLORS.highlightAccent:
      return '#C4B5FD';
    case COLORS.databaseNode:
      return '#6EE7B7';
    case COLORS.hitSuccess:
      return '#86EFAC';
    case COLORS.cacheNode:
      return '#FCD34D';
    case COLORS.cyanAccent:
      return '#67E8F9';
    case COLORS.missFailure:
      return '#FCA5A5';
    default:
      return COLORS.textPrimary;
  }
}

/**
 * Architectural dark-mode background with subtle dot/line grid.
 */
export const CanvasBackdrop: React.FC<{
  panX?: number;
  panY?: number;
  accentColor?: string;
}> = ({ panX = 0, panY = 0, accentColor = COLORS.appNode }) => {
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
          background: `radial-gradient(circle at 18% 18%, ${accentColor}16 0%, transparent 45%), radial-gradient(circle at 82% 84%, ${COLORS.highlightAccent}14 0%, transparent 48%)`,
        }}
      />
      <svg
        width="1920"
        height="1080"
        style={{ position: 'absolute', inset: 0, opacity: 0.22 }}
      >
        <defs>
          <pattern
            id="arch-grid"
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
        <rect width="1920" height="1080" fill="url(#arch-grid)" />
      </svg>
    </div>
  );
};

/**
 * Persistent top HUD with overall progress bar, active chapter pill, and scene counter.
 */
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
        height: 68,
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'rgba(15, 23, 42, 0.92)',
        borderBottom: `1px solid ${COLORS.borderSubtle}`,
      }}
    >
      {/* Overall top progress bar */}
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
            background: `linear-gradient(90deg, ${COLORS.appNode}, ${chapterColor})`,
          }}
        />
      </div>

      {/* HUD content row */}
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
          {/* Active Chapter Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 16px',
              borderRadius: 999,
              backgroundColor: `${chapterColor}22`,
              border: `1.5px solid ${chapterColor}`,
              color: COLORS.textPrimary,
              fontFamily: FONTS.heading,
              fontSize: 15,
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
              color: COLORS.textSecondary,
              fontFamily: FONTS.body,
              fontSize: 16,
              fontWeight: 500,
            }}
          >
            {scene.sceneTitle}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {/* Scene dots */}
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
              fontSize: 16,
              fontWeight: 600,
              color: COLORS.textPrimary,
              backgroundColor: COLORS.surfaceCard,
              border: `1px solid ${COLORS.borderSubtle}`,
              padding: '5px 12px',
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

/**
 * Standard Scene Title Banner positioned below the top HUD.
 */
export const SceneHeader: React.FC<{
  badge?: string;
  badgeColor?: string;
  title: string;
  subtitle?: string;
  opacity?: number;
  translateY?: number;
}> = ({
  badge,
  badgeColor = COLORS.appNode,
  title,
  subtitle,
  opacity = 1,
  translateY = 0,
}) => (
  <div
    style={{
      position: 'absolute',
      top: 96,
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
            color: badgeColor,
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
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
        fontSize: 46,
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
          fontSize: 22,
          fontWeight: 500,
          color: COLORS.textSecondary,
        }}
      >
        {subtitle}
      </p>
    )}
  </div>
);

export type NodeKind = 'app' | 'cache' | 'db' | 'service' | 'client';
export type NodeStatus = 'HIT' | 'MISS' | 'FRESH' | 'STALE' | 'CRASH' | 'SYNC';

const NODE_KIND_COLORS: Record<NodeKind, string> = {
  app: COLORS.appNode,
  cache: COLORS.cacheNode,
  db: COLORS.databaseNode,
  service: COLORS.cyanAccent,
  client: COLORS.highlightAccent,
};

const STATUS_COLORS: Record<NodeStatus, { bg: string; border: string; text: string }> = {
  HIT: { bg: '#14532D', border: COLORS.hitSuccess, text: '#86EFAC' },
  MISS: { bg: '#7F1D1D', border: COLORS.missFailure, text: '#FCA5A5' },
  FRESH: { bg: '#14532D', border: COLORS.hitSuccess, text: '#86EFAC' },
  STALE: { bg: '#7F1D1D', border: COLORS.missFailure, text: '#FCA5A5' },
  CRASH: { bg: '#7F1D1D', border: COLORS.missFailure, text: '#FECACA' },
  SYNC: { bg: '#3B0764', border: COLORS.highlightAccent, text: '#DDD6FE' },
};

const NodeIcon: React.FC<{ kind: NodeKind; color: string }> = ({ kind, color }) => {
  if (kind === 'cache') {
    // Lightning / fast memory stack
    return (
      <g transform="translate(-18, -18)">
        <polygon
          points="20,2 6,20 17,20 14,34 30,15 19,15"
          fill={`${color}33`}
          stroke={color}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
    );
  }
  if (kind === 'db') {
    // Classic cylinder DB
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
    // User / Browser window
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
  // App / Service server box
  return (
    <g transform="translate(-18, -18)">
      <rect
        x="4"
        y="5"
        width="28"
        height="11"
        rx="3"
        fill={`${color}33`}
        stroke={color}
        strokeWidth="2.2"
      />
      <rect
        x="4"
        y="20"
        width="28"
        height="11"
        rx="3"
        fill={`${color}22`}
        stroke={color}
        strokeWidth="2.2"
      />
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
  versionTag?: string;
  highlight?: boolean;
  dangerFlash?: number; // 0..1
  opacity?: number;
  scale?: number;
  drawProgress?: number; // 0..1
}

/**
 * SVG Architecture Node (App / Cache / DB / Service / Client) with status badges and version tags.
 */
export const ArchNode: React.FC<ArchNodeProps> = ({
  x,
  y,
  width = 250,
  height = 136,
  kind,
  title,
  subtitle,
  status,
  versionTag,
  highlight = false,
  dangerFlash = 0,
  opacity = 1,
  scale = 1,
  drawProgress = 1,
}) => {
  const baseColor = dangerFlash > 0.25 ? COLORS.missFailure : NODE_KIND_COLORS[kind];
  const rx = 18;
  const perimeter = 2 * (width + height);
  const dashOffset = perimeter * (1 - Math.max(0, Math.min(1, drawProgress)));
  const statusStyle = status ? STATUS_COLORS[status] : null;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      opacity={opacity}
    >
      {/* Subtle outer halo when highlighted */}
      {(highlight || dangerFlash > 0.25) && (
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

      {/* Card body */}
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={rx}
        fill={dangerFlash > 0.25 ? '#2A1215' : COLORS.surfaceCard}
        stroke={baseColor}
        strokeWidth={highlight ? 3.2 : 2.2}
        strokeDasharray={drawProgress < 1 ? perimeter : undefined}
        strokeDashoffset={drawProgress < 1 ? dashOffset : undefined}
      />

      {/* Top accent strip */}
      <rect
        x={-width / 2 + 16}
        y={-height / 2}
        width={width - 32}
        height={4}
        rx={2}
        fill={baseColor}
      />

      {/* Icon */}
      <g transform={`translate(${-width / 2 + 44}, 0)`}>
        <circle cx="0" cy="0" r="28" fill={`${baseColor}18`} stroke={`${baseColor}55`} strokeWidth="1.5" />
        <NodeIcon kind={kind} color={baseColor} />
      </g>

      {/* Title & Subtitle */}
      <text
        x={-width / 2 + 86}
        y={subtitle ? -8 : 6}
        fill={COLORS.textPrimary}
        fontFamily={FONTS.heading}
        fontSize={22}
        fontWeight={700}
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={-width / 2 + 86}
          y={20}
          fill={COLORS.textSecondary}
          fontFamily={FONTS.mono}
          fontSize={15}
          fontWeight={600}
        >
          {subtitle}
        </text>
      )}

      {/* Version tag (top-left) */}
      {versionTag && (
        <g transform={`translate(${-width / 2 + 16}, ${-height / 2 - 14})`}>
          <rect
            x={0}
            y={-12}
            width={Math.max(46, versionTag.length * 10 + 18)}
            height={26}
            rx={13}
            fill={COLORS.surfaceElevated}
            stroke={COLORS.cyanAccent}
            strokeWidth={1.6}
          />
          <text
            x={Math.max(46, versionTag.length * 10 + 18) / 2}
            y={5}
            textAnchor="middle"
            fill={COLORS.cyanAccent}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={700}
          >
            {versionTag}
          </text>
        </g>
      )}

      {/* Status badge (top-right) */}
      {status && statusStyle && (
        <g transform={`translate(${width / 2 - 10}, ${-height / 2 - 14})`}>
          <rect
            x={-84}
            y={-13}
            width={84}
            height={28}
            rx={14}
            fill={statusStyle.bg}
            stroke={statusStyle.border}
            strokeWidth={2}
          />
          <text
            x={-42}
            y={5}
            textAnchor="middle"
            fill={statusStyle.text}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={800}
            letterSpacing="0.06em"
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
  cx?: number; // optional quadratic curve control point X
  cy?: number; // optional quadratic curve control point Y
  color?: string;
  strokeWidth?: number;
  progress?: number; // 0..1 draw-in
  dashed?: boolean;
  dashSpeed?: number; // animated dash flow when dashed=true
  label?: string;
  labelOffsetY?: number;
  stepNumber?: number;
  opacity?: number;
  bidirectional?: boolean;
}

/**
 * SVG Animated Arrow with stroke draw-in, optional quadratic curve, dashed async mode,
 * directional arrowheads, step badge, and midpoint label.
 */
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
  labelOffsetY = -16,
  stepNumber,
  opacity = 1,
  bidirectional = false,
}) => {
  const frame = useCurrentFrame();
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= 0.001 || opacity <= 0.001) return null;

  const isCurved = cx !== undefined && cy !== undefined;
  const pathD = isCurved
    ? `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`
    : `M ${x1} ${y1} L ${x2} ${y2}`;

  // Approximate path length
  const straightLen = Math.hypot(x2 - x1, y2 - y1);
  const pathLen = isCurved
    ? (Math.hypot(cx - x1, cy - y1) + Math.hypot(x2 - cx, y2 - cy) + straightLen) / 2
    : straightLen;

  // Tangent at end for arrowhead
  const endDx = isCurved ? x2 - cx : x2 - x1;
  const endDy = isCurved ? y2 - cy : y2 - y1;
  const endAngle = (Math.atan2(endDy, endDx) * 180) / Math.PI;

  // Tangent at start for bidirectional arrowhead
  const startDx = isCurved ? x1 - cx : x1 - x2;
  const startDy = isCurved ? y1 - cy : y1 - y2;
  const startAngle = (Math.atan2(startDy, startDx) * 180) / Math.PI;

  // Midpoint for label
  const midX = isCurved ? 0.25 * x1 + 0.5 * cx + 0.25 * x2 : (x1 + x2) / 2;
  const midY = isCurved ? 0.25 * y1 + 0.5 * cy + 0.25 * y2 : (y1 + y2) / 2;

  const dashOffset = dashed
    ? -(frame * dashSpeed)
    : pathLen * (1 - clamped);

  const labelWidth = label ? Math.max(76, label.length * 9 + 24) : 0;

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

      {/* End arrowhead */}
      {clamped > 0.85 && (
        <g transform={`translate(${x2}, ${y2}) rotate(${endAngle})`}>
          <polygon points="0,0 -14,-7 -11,0 -14,7" fill={color} />
        </g>
      )}

      {/* Optional start arrowhead */}
      {bidirectional && clamped > 0.85 && (
        <g transform={`translate(${x1}, ${y1}) rotate(${startAngle})`}>
          <polygon points="0,0 -14,-7 -11,0 -14,7" fill={color} />
        </g>
      )}

      {/* Optional midpoint label pill */}
      {label && clamped > 0.45 && (
        <g transform={`translate(${midX}, ${midY + labelOffsetY})`}>
          <rect
            x={-labelWidth / 2}
            y={-15}
            width={labelWidth}
            height={30}
            rx={15}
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
            fontSize={13}
            fontWeight={600}
          >
            {label}
          </text>
        </g>
      )}

      {/* Optional numbered step badge */}
      {stepNumber !== undefined && clamped > 0.3 && (
        <g transform={`translate(${midX - (label ? labelWidth / 2 + 18 : 0)}, ${midY + labelOffsetY})`}>
          <circle cx={0} cy={0} r={14} fill={color} />
          <text
            x={0}
            y={5}
            textAnchor="middle"
            fill={COLORS.backgroundDeep}
            fontFamily={FONTS.mono}
            fontSize={14}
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
  t: number; // 0..1 position along path
  label?: string;
  color?: string;
  visible?: boolean;
}

/**
 * Animated payload pill traveling along a straight or quadratic Bezier path.
 */
export const DataPacket: React.FC<DataPacketProps> = ({
  x1,
  y1,
  x2,
  y2,
  cx,
  cy,
  t,
  label,
  color = COLORS.hitSuccess,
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

  const pillW = label ? Math.max(58, label.length * 8.6 + 22) : 22;

  return (
    <g transform={`translate(${px}, ${py})`} opacity={edgeOpacity}>
      {label ? (
        <>
          <rect
            x={-pillW / 2}
            y={-15}
            width={pillW}
            height={30}
            rx={15}
            fill={COLORS.backgroundDeep}
            stroke={color}
            strokeWidth={2.4}
          />
          <circle cx={-pillW / 2 + 12} cy={0} r={4} fill={color} />
          <text
            x={6}
            y={5}
            textAnchor="middle"
            fill={COLORS.textPrimary}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={700}
          >
            {label}
          </text>
        </>
      ) : (
        <>
          <circle cx={0} cy={0} r={11} fill={`${color}38`} />
          <circle cx={0} cy={0} r={6.5} fill={color} />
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
  sparkline: number[]; // values 0..100
  drawProgress?: number;
  width?: number;
  opacity?: number;
  translateY?: number;
}

/**
 * KPI & animated sparkline card (HTML/SVG hybrid).
 */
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
  const sparkH = 44;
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
        padding: '18px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        opacity,
        transform: `translateY(${translateY}px)`,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: 15,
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
              fontSize: 14,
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
          fontSize: 32,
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

export interface TTLCountdownProps {
  x: number;
  y: number;
  radius?: number;
  remainingRatio: number; // 1 -> 0
  totalSeconds?: number;
  label?: string;
}

/**
 * Animated circular TTL countdown timer in SVG.
 */
export const TTLCountdown: React.FC<TTLCountdownProps> = ({
  x,
  y,
  radius = 44,
  remainingRatio,
  totalSeconds = 300,
  label = 'TTL',
}) => {
  const ratio = Math.max(0, Math.min(1, remainingRatio));
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ * (1 - ratio);
  const secsLeft = Math.ceil(totalSeconds * ratio);
  const mins = Math.floor(secsLeft / 60);
  const secs = secsLeft % 60;
  const timeText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const isExpired = ratio <= 0.01;
  const ringColor = isExpired
    ? COLORS.missFailure
    : ratio < 0.3
      ? COLORS.cacheNode
      : COLORS.hitSuccess;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle
        cx={0}
        cy={0}
        r={radius + 6}
        fill={COLORS.backgroundDeep}
        stroke={COLORS.borderSubtle}
        strokeWidth={1.5}
      />
      <circle
        cx={0}
        cy={0}
        r={radius}
        fill="none"
        stroke={COLORS.surfaceElevated}
        strokeWidth={7}
      />
      <circle
        cx={0}
        cy={0}
        r={radius}
        fill="none"
        stroke={ringColor}
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={dashOffset}
        transform="rotate(-90)"
      />
      <text
        x={0}
        y={-6}
        textAnchor="middle"
        fill={COLORS.textSecondary}
        fontFamily={FONTS.mono}
        fontSize={12}
        fontWeight={800}
      >
        {label}
      </text>
      <text
        x={0}
        y={14}
        textAnchor="middle"
        fill={isExpired ? COLORS.missFailure : COLORS.textPrimary}
        fontFamily={FONTS.mono}
        fontSize={18}
        fontWeight={800}
      >
        {timeText}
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
      fontSize: 19,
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

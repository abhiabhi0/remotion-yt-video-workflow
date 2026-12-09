import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  AnimatedArrow,
  ArchNode,
  CLAMP,
  CanvasBackdrop,
  DataPacket,
  SceneHeader,
  absSecToLocalFrame,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(7);

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 163.62..181.0: Direct App->DB link fades out, linear pipeline App -> Cache Layer -> DB forms
  const oldLinkOpacity = interpolateAbs(frame, fps, s0, [166.0, 169.0], [0.85, 0]);
  const pipelineProg = interpolateAbs(frame, fps, s0, [166.5, 170.0], [0, 1]);

  // 181.56..191.84: Full Read-Through miss flow
  const reqAppToCache = interpolateAbs(frame, fps, s0, [181.56, 184.0], [0, 1]);
  const cacheToDbReq = interpolateAbs(frame, fps, s0, [188.0, 189.4], [0, 1]);
  const dbToCacheRes = interpolateAbs(frame, fps, s0, [189.5, 190.4], [0, 1]);
  const cacheToAppRes = interpolateAbs(frame, fps, s0, [190.4, 191.84], [0, 1]);

  const isLoadingGear = reachedAbsSec(frame, fps, s0, 186.6) && !reachedAbsSec(frame, fps, s0, 190.6);
  const gearStartF = absSecToLocalFrame(186.6, s0, fps);
  const gearAngle = isLoadingGear ? ((frame - gearStartF) / fps) * 160 : sec * 25;

  // 192.28..202.5: Side-by-side comparison box slides up
  const compareSpring = springAtAbsSec(frame, fps, s0, 192.28, 13, 140);
  const diagramShiftY = interpolate(compareSpring, [0, 1], [0, -70], CLAMP);
  const leftActive = reachedAbsSec(frame, fps, s0, 195.44) && !reachedAbsSec(frame, fps, s0, 198.52);
  const rightActive = reachedAbsSec(frame, fps, s0, 198.52);
  const pulseLeft = leftActive ? 1.03 : 1;
  const pulseRight = rightActive ? 1.03 : 1;

  const cacheStatus = reachedAbsSec(frame, fps, s0, 189.8)
    ? 'FRESH'
    : reachedAbsSec(frame, fps, s0, 186.6)
      ? 'MISS'
      : undefined;

  const showP1 = reachedAbsSec(frame, fps, s0, 181.56) && !reachedAbsSec(frame, fps, s0, 184.2);
  const showP2 = reachedAbsSec(frame, fps, s0, 188.0) && !reachedAbsSec(frame, fps, s0, 189.5);
  const showP3 = reachedAbsSec(frame, fps, s0, 189.5) && !reachedAbsSec(frame, fps, s0, 190.5);
  const showP4 = reachedAbsSec(frame, fps, s0, 190.4) && !reachedAbsSec(frame, fps, s0, 192.0);
  const dbActive = reachedAbsSec(frame, fps, s0, 188.0) && !reachedAbsSec(frame, fps, s0, 190.5);
  const cacheActive = reachedAbsSec(frame, fps, s0, 186.6) && !reachedAbsSec(frame, fps, s0, 191.5);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} accentColor={COLORS.cyanAccent} />

      <SceneHeader
        badge="Strategy 2 • Read Pattern"
        badgeColor={COLORS.cyanAccent}
        title="2. Read-Through Caching"
        subtitle="Application talks ONLY to the cache — the cache layer handles misses & DB loading"
      />

      {/* Linear Pipeline Diagram */}
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${diagramShiftY}px)` }}>
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Erased old direct App -> DB link */}
          {oldLinkOpacity > 0.01 && (
            <g opacity={oldLinkOpacity}>
              <AnimatedArrow
                x1={450}
                y1={560}
                x2={1470}
                y2={560}
                cx={960}
                cy={710}
                color={COLORS.missFailure}
                strokeWidth={3}
                dashed
                label="No Direct App → DB Call"
                labelOffsetY={24}
              />
            </g>
          )}

          {/* App <-> Cache Layer */}
          <AnimatedArrow
            x1={475}
            y1={470}
            x2={795}
            y2={470}
            color={COLORS.appNode}
            strokeWidth={4}
            progress={pipelineProg}
            label="cache.get(key)"
            labelOffsetY={-26}
            bidirectional
          />

          {/* Cache Layer <-> Database */}
          <AnimatedArrow
            x1={1125}
            y1={470}
            x2={1445}
            y2={470}
            color={dbActive ? COLORS.databaseNode : COLORS.cacheNode}
            strokeWidth={4}
            progress={pipelineProg}
            label="Loader Fetch on Miss"
            labelOffsetY={-26}
            bidirectional
          />

          {/* Animated Packets (181.56..191.84s) */}
          {showP1 && (
            <DataPacket x1={475} y1={470} x2={795} y2={470} t={reqAppToCache} label="GET key" color={COLORS.appNode} />
          )}
          {showP2 && (
            <DataPacket x1={1125} y1={470} x2={1445} y2={470} t={cacheToDbReq} label="LOAD DB" color={COLORS.cacheNode} />
          )}
          {showP3 && (
            <DataPacket x1={1445} y1={470} x2={1125} y2={470} t={dbToCacheRes} label="STORE" color={COLORS.databaseNode} />
          )}
          {showP4 && (
            <DataPacket x1={795} y1={470} x2={475} y2={470} t={cacheToAppRes} label="RETURN ✓" color={COLORS.hitSuccess} />
          )}

          {/* Nodes */}
          <ArchNode
            x={335}
            y={470}
            width={275}
            height={148}
            kind="app"
            title="App Server"
            subtitle="Only calls Cache"
          />

          {/* Expanded Cache Layer with Loader Gear */}
          <ArchNode
            x={960}
            y={470}
            width={325}
            height={164}
            kind="cache"
            title="Cache Layer"
            subtitle="Built-in Loader"
            status={cacheStatus}
            highlight={cacheActive}
          />

          {/* Rotating Loader Abstraction Gear badge inside Cache Layer */}
          <g transform={`translate(1082, 514) rotate(${gearAngle})`}>
            <circle cx={0} cy={0} r={14} fill="none" stroke={COLORS.cacheNode} strokeWidth={3} strokeDasharray="5 3" />
            <circle cx={0} cy={0} r={5} fill={COLORS.cacheNode} />
          </g>

          <ArchNode
            x={1585}
            y={470}
            width={275}
            height={148}
            kind="db"
            title="Database"
            subtitle="Source of Truth"
            highlight={dbActive}
          />
        </svg>
      </div>

      {/* Bottom Side-by-Side Comparison Box (28.5s..38s) */}
      <div
        style={{
          position: 'absolute',
          bottom: 62,
          left: 110,
          right: 110,
          opacity: interpolate(compareSpring, [0, 0.35], [0, 1], CLAMP),
          transform: `translateY(${interpolate(compareSpring, [0, 1], [70, 0], CLAMP)}px)`,
          backgroundColor: COLORS.surfaceCard,
          border: `2px solid ${COLORS.borderBright}`,
          borderRadius: 22,
          padding: '26px 34px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div
          style={{
            textAlign: 'center',
            fontFamily: FONTS.heading,
            fontSize: 24,
            fontWeight: 800,
            color: COLORS.textPrimary,
          }}
        >
          Key Difference: Who manages the cache miss?
        </div>

        <div style={{ display: 'flex', gap: 28 }}>
          {/* Cache-Aside Box */}
          <div
            style={{
              flex: 1,
              backgroundColor: COLORS.backgroundDeep,
              border: `2.5px solid ${leftActive ? COLORS.appNode : COLORS.borderSubtle}`,
              borderRadius: 16,
              padding: '20px 26px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transform: `scale(${pulseLeft})`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: COLORS.textSecondary, fontWeight: 700 }}>
                CACHE-ASIDE
              </div>
              <div style={{ fontFamily: FONTS.heading, fontSize: 28, fontWeight: 800, color: COLORS.appNode, marginTop: 4 }}>
                Application Code
              </div>
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                color: COLORS.textPrimary,
                backgroundColor: COLORS.surfaceElevated,
                border: `1px solid ${COLORS.borderBright}`,
                padding: '8px 14px',
                borderRadius: 10,
              }}
            >
              Manual DB fallback
            </span>
          </div>

          {/* Read-Through Box */}
          <div
            style={{
              flex: 1,
              backgroundColor: COLORS.backgroundDeep,
              border: `2.5px solid ${rightActive ? COLORS.cacheNode : COLORS.borderSubtle}`,
              borderRadius: 16,
              padding: '20px 26px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transform: `scale(${pulseRight})`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: COLORS.textSecondary, fontWeight: 700 }}>
                READ-THROUGH
              </div>
              <div style={{ fontFamily: FONTS.heading, fontSize: 28, fontWeight: 800, color: COLORS.cacheNode, marginTop: 4 }}>
                Cache Layer
              </div>
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                color: COLORS.textPrimary,
                backgroundColor: COLORS.surfaceElevated,
                border: `1px solid ${COLORS.borderBright}`,
                padding: '8px 14px',
                borderRadius: 10,
              }}
            >
              Loader abstraction
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

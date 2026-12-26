import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../pc-circuit-breaker/long-en/scenes/constants';
import {
  BottomCallout,
  CLAMP,
  ExpandMigrateContractTrack,
  PostgresTableCard,
  ServiceCard,
  SqlSnippetCard,
  StageHeader,
  SvgConnector,
  WB,
  WhiteboardStage,
  interpAbs,
  reachAbs,
  springAbs,
} from './MigrationPrimitives';

const S0 = 81.22;

export const MigrationScene05ExpandLock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // WhisperX cues:
  // 84.06 -> 90.20: We add the new column and leave the old one in place. That's the expand step in Expand Migrate Contract.
  // 90.70 -> 96.85: Ada's record now has two columns. Name has a value. Full name is empty. The old app keeps working.
  // 97.13 -> 104.01: There's a catch. PostgreSQL can add this nullable column without rewriting the table, but it still needs a lock that can block reads and writes.
  // 104.57 -> 110.03: I'd use a short lock timeout so the migration can back off if a long transaction is holding up the change.

  const colAdded = reachAbs(frame, fps, S0, 84.5);
  const lockPhase = reachAbs(frame, fps, S0, 97.13);
  const timeoutActive = reachAbs(frame, fps, S0, 104.57);
  const backedOff = reachAbs(frame, fps, S0, 106.9);
  const retrySucceeded = reachAbs(frame, fps, S0, 108.9);

  const tableScale = interpolate(
    springAbs(frame, fps, S0, 84.2, { damping: 20, stiffness: 140 }),
    [0, 1],
    [0.95, 1],
    CLAMP
  );

  // Lock queue animation progress
  const timeoutBar = interpAbs(frame, fps, S0, [104.8, 106.8], [0, 1], Easing.linear);
  const queuePanelOp = interpAbs(frame, fps, S0, [97.4, 98.1], [0, 1]);

  // Subtle camera zoom out/pan when lock queue appears on right
  const camZoom = interpAbs(frame, fps, S0, [97.2, 98.2], [1, 0.98], Easing.inOut(Easing.quad));

  return (
    <AbsoluteFill>
      <WhiteboardStage
        accent={backedOff && !retrySucceeded ? WB.amber : lockPhase && !backedOff ? WB.red : WB.cyan}
        cameraZoom={camZoom}
      >
        <StageHeader
          title="Expand: Add the New Column Without Breaking App v1"
          subtitle="Leave the old column intact; guard metadata DDL with a short lock_timeout"
          opacity={1}
        />

        <div style={{ position: 'absolute', top: 62, right: 88, zIndex: 25 }}>
          <ExpandMigrateContractTrack active="expand" />
        </div>

        {/* Left Column: App v1 + Ada's Record + DDL */}
        <svg
          width="1920"
          height="1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <SvgConnector
            x1={330}
            y1={360}
            x2={585}
            y2={360}
            color={lockPhase && !backedOff ? WB.red : WB.emerald}
            label={lockPhase && !backedOff ? 'QUEUED' : 'SELECT name (OK)'}
            labelDy={-24}
          />
        </svg>

        <ServiceCard
          x={208}
          y={360}
          width={240}
          height={138}
          title="App v1"
          subtitle="Reads & writes name"
          badge={lockPhase && !backedOff ? 'WAITING' : '200 OK'}
          tone={lockPhase && !backedOff ? 'amber' : 'emerald'}
        />

        <PostgresTableCard
          x={860}
          y={360}
          width={540}
          badge={colAdded ? '2 COLUMNS' : '1 COLUMN'}
          tone="cyan"
          scale={tableScale}
          columns={
            colAdded
              ? [
                  { name: 'name', type: 'TEXT', tone: 'emerald' },
                  { name: 'full_name', type: 'TEXT', tone: 'cyan' },
                ]
              : [{ name: 'name', type: 'TEXT', tone: 'emerald' }]
          }
          rows={[
            {
              id: 1,
              cells: {
                name: { value: "'Ada'", tone: 'emerald' },
                full_name: { value: 'NULL', nullState: true },
              },
            },
          ]}
        />

        <SqlSnippetCard
          x={605}
          y={650}
          width={1030}
          label="PostgreSQL DDL (Illustrative)"
          status={
            retrySucceeded
              ? { text: 'APPLIED (NO TABLE REWRITE)', tone: 'emerald' }
              : backedOff
                ? { text: 'BACKED OFF — RETRY LATER', tone: 'amber' }
                : lockPhase
                  ? { text: 'WAITING FOR ACCESS EXCLUSIVE', tone: 'red' }
                  : { text: 'METADATA-ONLY ADD', tone: 'cyan' }
          }
          lines={[
            {
              text: "SET lock_timeout = '2s';",
              tone: timeoutActive ? 'amber' : 'neutral',
            },
            {
              text: 'ALTER TABLE users ADD COLUMN full_name TEXT;',
              tone: 'cyan',
            },
          ]}
        />

        {/* Right Column: PostgreSQL Lock Queue Visualization (appears at 97.4s) */}
        <div
          style={{
            position: 'absolute',
            top: 235,
            right: 88,
            width: 670,
            padding: '24px 26px',
            borderRadius: 20,
            backgroundColor: WB.surface,
            border: `2px solid ${
              retrySucceeded
                ? WB.emerald
                : backedOff
                  ? WB.amber
                  : lockPhase
                    ? WB.red
                    : WB.border
            }`,
            boxShadow: '0 22px 54px rgba(0,0,0,0.48)',
            opacity: queuePanelOp,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: `1px solid ${WB.border}`,
              paddingBottom: 12,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: WB.text,
              }}
            >
              PostgreSQL Lock Queue
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 700,
                color: backedOff ? WB.emeraldBright : WB.redBright,
              }}
            >
              {retrySucceeded
                ? 'LOCK ACQUIRED'
                : backedOff
                  ? 'TRAFFIC UNBLOCKED'
                  : 'QUEUE BLOCKED'}
            </span>
          </div>

          {/* 1. Long running tx */}
          <div
            style={{
              padding: '14px 18px',
              borderRadius: 12,
              backgroundColor: retrySucceeded ? WB.surfaceAlt : '#251B0B',
              border: `1.5px solid ${retrySucceeded ? WB.border : WB.amber}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontFamily: FONTS.heading, fontSize: 19, fontWeight: 700, color: WB.text }}>
                Long-running query / tx
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: WB.textMuted }}>
                Holds ACCESS SHARE lock
              </div>
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: retrySucceeded ? WB.emeraldBright : WB.amberBright,
              }}
            >
              {retrySucceeded ? 'COMMITTED' : 'ACTIVE'}
            </span>
          </div>

          {/* 2. ALTER TABLE waiting */}
          <div
            style={{
              padding: '14px 18px',
              borderRadius: 12,
              backgroundColor: backedOff && !retrySucceeded ? '#1A1625' : '#24101A',
              border: `1.5px solid ${
                retrySucceeded ? WB.emerald : backedOff ? WB.amber : WB.red
              }`,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: FONTS.heading, fontSize: 19, fontWeight: 700, color: WB.text }}>
                  ALTER TABLE ... ADD COLUMN
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: WB.textMuted }}>
                  Needs ACCESS EXCLUSIVE
                </div>
              </div>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: retrySucceeded
                    ? WB.emeraldBright
                    : backedOff
                      ? WB.amberBright
                      : WB.redBright,
                }}
              >
                {retrySucceeded ? 'DONE' : backedOff ? 'ABORTED (TIMEOUT)' : 'QUEUED'}
              </span>
            </div>

            {timeoutActive && !retrySucceeded && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: WB.amberBright }}>
                  lock_timeout 2s
                </span>
                <div
                  style={{
                    flex: 1,
                    height: 8,
                    borderRadius: 999,
                    backgroundColor: WB.bgDeep,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${Math.round(timeoutBar * 100)}%`,
                      height: '100%',
                      backgroundColor: backedOff ? WB.amber : WB.red,
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* 3. Incoming reads and writes */}
          <div
            style={{
              padding: '14px 18px',
              borderRadius: 12,
              backgroundColor: backedOff ? '#0D211B' : '#24101A',
              border: `1.5px solid ${backedOff ? WB.emerald : WB.red}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontFamily: FONTS.heading, fontSize: 19, fontWeight: 700, color: WB.text }}>
                Incoming SELECT &amp; UPDATE queries
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: WB.textMuted }}>
                {backedOff ? 'Proceed immediately' : 'Stuck behind ALTER TABLE in queue'}
              </div>
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: backedOff ? WB.emeraldBright : WB.redBright,
              }}
            >
              {backedOff ? 'FLOWING' : 'BLOCKED'}
            </span>
          </div>
        </div>

        <BottomCallout
          text={
            backedOff
              ? 'With lock_timeout, the DDL aborts and retries later so live reads and writes never pile up.'
              : lockPhase
                ? 'Adding a nullable column skips a table rewrite, but ACCESS EXCLUSIVE still queues behind long transactions.'
                : 'Expand adds full_name as nullable while App v1 keeps using name untouched.'
          }
          tone={backedOff ? 'emerald' : lockPhase ? 'amber' : 'cyan'}
        />
      </WhiteboardStage>
    </AbsoluteFill>
  );
};

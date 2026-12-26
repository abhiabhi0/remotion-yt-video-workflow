import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../pc-circuit-breaker/long-en/scenes/constants';
import {
  ApiPayloadCard,
  BottomCallout,
  ExpandMigrateContractTrack,
  PostgresTableCard,
  SqlSnippetCard,
  StageHeader,
  WB,
  WhiteboardStage,
  reachAbs,
} from './MigrationPrimitives';

const S0 = 201.89;

export const MigrationScene09ContractWindow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // WhisperX cues:
  // 203.79 -> 210.11: After the new path has been stable through the rollback window, we check that no running app or job still depends on the old column.
  // 210.67 -> 213.58: We stop writing to it and drop it in a separate migration.
  // 214.22 -> 218.44: The old API can still return name by reading the value from the new column.
  // 218.92 -> 225.81: Here's where recovery changes. As soon as we stop updating the old column, switching reads back can return stale data.
  // 226.34 -> 228.77: Once we drop it, the old query fails outright.
  // 229.31 -> 233.03: The time to decide how you'd recover is before you close that rollback window.

  const depsVerified = reachAbs(frame, fps, S0, 206.6);
  const stoppedOldWrites = reachAbs(frame, fps, S0, 210.7);
  const droppedColumn =
    (reachAbs(frame, fps, S0, 212.0) && !reachAbs(frame, fps, S0, 220.8)) ||
    reachAbs(frame, fps, S0, 226.3);
  const apiCompatNote = reachAbs(frame, fps, S0, 214.2) && !reachAbs(frame, fps, S0, 219.0);
  const staleWarning = reachAbs(frame, fps, S0, 221.1);
  const dropFailWarning = reachAbs(frame, fps, S0, 226.3);
  const windowGate = reachAbs(frame, fps, S0, 229.3);

  return (
    <AbsoluteFill>
      <WhiteboardStage accent={dropFailWarning ? WB.red : staleWarning ? WB.amber : WB.emerald}>
        <StageHeader
          title="Contract: Stopping Old Writes Changes Rollback"
          subtitle="Separate stopping writes from dropping the column — and decide recovery before closing the window"
        />

        <div style={{ position: 'absolute', top: 62, right: 88, zIndex: 25 }}>
          <ExpandMigrateContractTrack active="contract" />
        </div>

        {/* Left: Contract Sequence */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            top: 225,
            width: 580,
            padding: '22px 26px',
            borderRadius: 20,
            backgroundColor: WB.surface,
            border: `1.5px solid ${WB.borderBright}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: WB.emeraldBright }}>
            CONTRACT CHECKLIST
          </div>
          {[
            {
              title: 'Rollback window stable & 0 readers on "name"',
              done: depsVerified,
              tone: WB.emerald,
            },
            {
              title: 'Stop writing to old column "name"',
              done: stoppedOldWrites,
              tone: WB.amber,
            },
            {
              title: 'Drop "name" in a separate migration',
              done: droppedColumn,
              tone: WB.red,
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                padding: '13px 16px',
                borderRadius: 12,
                backgroundColor: item.done ? `${item.tone}1A` : WB.surfaceAlt,
                border: `1.5px solid ${item.done ? item.tone : WB.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <span style={{ fontFamily: FONTS.heading, fontSize: 20, fontWeight: 600, color: WB.text }}>
                {item.title}
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: item.done ? item.tone : WB.textMuted,
                }}
              >
                {item.done ? 'DONE' : 'NEXT'}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Left: API Compat OR Drop SQL */}
        {apiCompatNote ? (
          <ApiPayloadCard
            x={378}
            y={715}
            width={580}
            endpoint="GET /v1/users/42"
            statusLabel='READS "full_name" -> RETURNS "name"'
            tone="cyan"
            lines={[
              { key: 'id', value: '42', tone: 'neutral' },
              { key: 'name', value: '"Ada Lee"', tone: 'cyan' },
            ]}
          />
        ) : (
          <SqlSnippetCard
            x={378}
            y={715}
            width={580}
            label="Separate Cleanup Migration"
            status={{
              text: droppedColumn ? 'POINT OF NO SIMPLE FLAG ROLLBACK' : 'TWO SEPARATE STEPS',
              tone: droppedColumn ? 'red' : 'emerald',
            }}
            lines={[
              { text: '-- Step 1: deploy app writing only full_name', tone: 'amber' },
              { text: 'ALTER TABLE users DROP COLUMN name;', tone: droppedColumn ? 'red' : 'cyan' },
            ]}
          />
        )}

        {/* Right Top: Ada's Record Showing Stale vs Dropped */}
        <PostgresTableCard
          x={1275}
          y={360}
          width={1100}
          badge={
            dropFailWarning
              ? 'COLUMN DROPPED'
              : staleWarning
                ? 'OLD COLUMN STALE'
                : 'CONTRACT'
          }
          tone={dropFailWarning ? 'red' : staleWarning ? 'amber' : 'emerald'}
          columns={[
            {
              name: 'name',
              type: 'TEXT',
              tone: staleWarning ? 'amber' : 'emerald',
              dropped: droppedColumn,
            },
            { name: 'full_name', type: 'TEXT', tone: 'emerald' },
          ]}
          rows={[
            {
              id: 42,
              cells: {
                name: {
                  value: staleWarning ? "'Ada Lee' (STALE)" : "'Ada Lee'",
                  tone: staleWarning ? 'amber' : 'emerald',
                },
                full_name: {
                  value: staleWarning ? "'Ada Lee-Kim'" : "'Ada Lee'",
                  tone: 'emerald',
                },
              },
            },
          ]}
        />

        {/* Right Bottom: Recovery Boundary Comparison */}
        <div
          style={{
            position: 'absolute',
            left: 725,
            top: 545,
            width: 1100,
            display: 'flex',
            gap: 24,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: '22px 24px',
              borderRadius: 18,
              backgroundColor: staleWarning ? '#251B0B' : WB.surface,
              border: `2px solid ${staleWarning ? WB.amber : WB.border}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: WB.amberBright }}>
              STOP OLD WRITES
            </div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 22, fontWeight: 700, color: WB.text }}>
              Switching reads back returns stale data
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 19, color: WB.textBody }}>
              New updates only touch full_name, so name falls behind.
            </div>
          </div>

          <div
            style={{
              flex: 1,
              padding: '22px 24px',
              borderRadius: 18,
              backgroundColor: dropFailWarning ? '#24101A' : WB.surface,
              border: `2px solid ${dropFailWarning ? WB.red : WB.border}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: WB.redBright }}>
              DROP OLD COLUMN
            </div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 22, fontWeight: 700, color: WB.text }}>
              Old queries fail outright
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 19, color: WB.textBody }}>
              Any rollback to SELECT name immediately throws an error.
            </div>
          </div>
        </div>

        <BottomCallout
          text={
            windowGate
              ? 'Decide your recovery plan before you stop dual writes and close the rollback window.'
              : dropFailWarning
                ? 'Once DROP COLUMN runs, reverting to old SQL fails outright.'
                : staleWarning
                  ? 'Stopping old writes freezes "name" — flipping reads back now serves stale values.'
                  : 'Keep /v1 compatible by reading full_name and returning it under "name".'
          }
          tone={windowGate ? 'cyan' : dropFailWarning ? 'red' : staleWarning ? 'amber' : 'emerald'}
        />
      </WhiteboardStage>
    </AbsoluteFill>
  );
};

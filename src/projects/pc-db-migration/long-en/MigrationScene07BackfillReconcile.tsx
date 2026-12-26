import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../pc-circuit-breaker/long-en/scenes/constants';
import {
  BottomCallout,
  ExpandMigrateContractTrack,
  PostgresTableCard,
  ServiceCard,
  SqlSnippetCard,
  StageHeader,
  WB,
  WhiteboardStage,
  interpAbs,
  reachAbs,
} from './MigrationPrimitives';

const S0 = 149.6;

export const MigrationScene07BackfillReconcile: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // WhisperX cues:
  // 149.94 -> 160.00: Once the writers are covered, we can copy the historical data. I'd do that in small, retryable batches so we can pause if query latency, lock waits, or replica lag rises.
  // 160.54 -> 171.31: Say the backfill reaches Ada's row while another transaction has it locked. If the job skips locked rows, it can move on and eventually report an empty batch even though Ada's row still needs attention.
  // 171.87 -> 180.89: Before switching reads, I'd revisit skipped rows and compare the two columns using a null-safe comparison. That catches a mismatch even if one side is empty.

  const throttleSpike = reachAbs(frame, fps, S0, 156.5) && !reachAbs(frame, fps, S0, 160.5);
  const rowLockedPhase = reachAbs(frame, fps, S0, 160.54) && !reachAbs(frame, fps, S0, 171.8);
  const skippedReportedEmpty = reachAbs(frame, fps, S0, 167.5) && !reachAbs(frame, fps, S0, 171.8);
  const reconcilePhase = reachAbs(frame, fps, S0, 171.8);
  const adaFixed = reachAbs(frame, fps, S0, 177.8);

  const batch1Done = reachAbs(frame, fps, S0, 153.8);
  const batch2Done = reachAbs(frame, fps, S0, 166.5);

  const camZoom =
    interpAbs(frame, fps, S0, [161.0, 162.4], [1, 1.05], Easing.inOut(Easing.quad)) -
    interpAbs(frame, fps, S0, [172.0, 173.2], [0, 0.05], Easing.inOut(Easing.quad));

  return (
    <AbsoluteFill>
      <WhiteboardStage
        accent={reconcilePhase ? (adaFixed ? WB.emerald : WB.cyan) : rowLockedPhase ? WB.amber : WB.cyan}
        cameraZoom={camZoom}
      >
        <StageHeader
          title="Backfill in Batches & Reconcile Skipped Rows"
          subtitle="Throttle on database health; verify with null-safe comparison before switching reads"
        />

        <div style={{ position: 'absolute', top: 62, right: 88, zIndex: 25 }}>
          <ExpandMigrateContractTrack active="migrate" />
        </div>

        {/* Left Column: Backfill Worker + Health Guards */}
        <ServiceCard
          x={295}
          y={330}
          width={410}
          height={150}
          title="Backfill Worker"
          subtitle={
            adaFixed
              ? 'Reconciliation complete'
              : reconcilePhase
                ? 'Revisiting skipped rows'
                : skippedReportedEmpty
                  ? 'Reported 0 rows remaining'
                  : 'Small retryable batches (e.g. 500 rows)'
          }
          badge={
            adaFixed
              ? 'VERIFIED'
              : skippedReportedEmpty
                ? 'FALSE DONE'
                : throttleSpike
                  ? 'PAUSED'
                  : 'RUNNING'
          }
          tone={
            adaFixed
              ? 'emerald'
              : skippedReportedEmpty
                ? 'red'
                : throttleSpike
                  ? 'amber'
                  : 'cyan'
          }
        />

        {/* Health Guard Gauges */}
        <div
          style={{
            position: 'absolute',
            left: 90,
            top: 440,
            width: 410,
            padding: '18px 22px',
            borderRadius: 18,
            backgroundColor: WB.surface,
            border: `1.5px solid ${throttleSpike ? WB.amber : WB.border}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: WB.textMuted }}>
            AUTO-PAUSE THRESHOLDS
          </div>
          {[
            { label: 'Query latency', warn: throttleSpike },
            { label: 'Lock waits', warn: throttleSpike },
            { label: 'Replica lag', warn: throttleSpike },
          ].map((m) => (
            <div
              key={m.label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '9px 14px',
                borderRadius: 10,
                backgroundColor: m.warn ? '#251B0B' : WB.surfaceAlt,
                border: `1px solid ${m.warn ? WB.amber : WB.border}`,
              }}
            >
              <span style={{ fontFamily: FONTS.heading, fontSize: 19, color: WB.text }}>
                {m.label}
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: m.warn ? WB.amberBright : WB.emeraldBright,
                }}
              >
                {m.warn ? 'SPIKE → PAUSE' : 'NOMINAL'}
              </span>
            </div>
          ))}
        </div>

        {/* Right Top: Multi-row PostgreSQL Table showing batch progress + Ada's locked row */}
        <PostgresTableCard
          x={1205}
          y={415}
          width={1260}
          badge={
            adaFixed
              ? 'ALL ROWS MATCH'
              : skippedReportedEmpty
                ? '1 SKIPPED ROW STILL NULL'
                : 'HISTORICAL BACKFILL'
          }
          tone={adaFixed ? 'emerald' : skippedReportedEmpty ? 'red' : 'cyan'}
          columns={[
            { name: 'name', type: 'TEXT', tone: 'emerald' },
            { name: 'full_name', type: 'TEXT', tone: 'cyan' },
          ]}
          rows={[
            {
              id: 1,
              cells: {
                name: { value: "'Grace'", tone: 'emerald' },
                full_name: batch1Done
                  ? { value: "'Grace'", tone: 'emerald' }
                  : { value: 'NULL', nullState: true },
              },
            },
            {
              id: 2,
              cells: {
                name: { value: "'Linus'", tone: 'emerald' },
                full_name: batch1Done
                  ? { value: "'Linus'", tone: 'emerald' }
                  : { value: 'NULL', nullState: true },
              },
            },
            {
              id: 42,
              lockedBy: rowLockedPhase ? 'Tx B' : undefined,
              highlightTone: adaFixed
                ? 'emerald'
                : rowLockedPhase || (reconcilePhase && !adaFixed)
                  ? 'amber'
                  : undefined,
              cells: {
                name: { value: "'Ada Lee'", tone: 'emerald' },
                full_name: adaFixed
                  ? { value: "'Ada Lee'", tone: 'emerald' }
                  : { value: 'NULL', nullState: true, tone: rowLockedPhase ? 'amber' : undefined },
              },
            },
            {
              id: 43,
              cells: {
                name: { value: "'Alan'", tone: 'emerald' },
                full_name: batch2Done
                  ? { value: "'Alan'", tone: 'emerald' }
                  : { value: 'NULL', nullState: true },
              },
            },
          ]}
        />

        {/* Right Bottom: SQL Explanation (SKIP LOCKED trap vs IS DISTINCT FROM) */}
        {!reconcilePhase ? (
          <SqlSnippetCard
            x={1205}
            y={775}
            width={1260}
            label="Batch Backfill Query (Illustrative)"
            status={
              skippedReportedEmpty
                ? { text: '0 ROWS RETURNED — ROW 42 MISSED', tone: 'red' }
                : rowLockedPhase
                  ? { text: 'SKIP LOCKED BYPASSES ROW 42', tone: 'amber' }
                  : { text: 'RETRYABLE BATCH', tone: 'cyan' }
            }
            lines={[
              {
                text: 'SELECT id FROM users WHERE full_name IS NULL',
                tone: 'cyan',
              },
              {
                text: 'ORDER BY id LIMIT 500 FOR UPDATE SKIP LOCKED;',
                tone: rowLockedPhase ? 'amber' : 'cyan',
              },
            ]}
          />
        ) : (
          <SqlSnippetCard
            x={1205}
            y={775}
            width={1260}
            label="Null-Safe Reconciliation Query"
            status={{
              text: adaFixed ? 'MISMATCH REPAIRED' : 'CATCHES NULL vs VALUE',
              tone: adaFixed ? 'emerald' : 'cyan',
            }}
            lines={[
              {
                text: 'SELECT id, name, full_name FROM users',
                tone: 'cyan',
              },
              {
                text: 'WHERE full_name IS DISTINCT FROM name;  -- NULL != value is TRUE',
                tone: 'emerald',
              },
            ]}
          />
        )}

        <BottomCallout
          text={
            reconcilePhase
              ? 'IS DISTINCT FROM catches mismatches even when one side is NULL — unlike <> or !=.'
              : rowLockedPhase
                ? 'SKIP LOCKED avoids waiting, so an empty batch can still leave locked rows unbackfilled.'
                : 'Copy historical rows in small batches that pause if latency, lock waits, or replica lag climbs.'
          }
          tone={reconcilePhase ? 'emerald' : rowLockedPhase ? 'amber' : 'cyan'}
        />
      </WhiteboardStage>
    </AbsoluteFill>
  );
};

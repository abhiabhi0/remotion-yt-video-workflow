import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../pc-circuit-breaker/long-en/scenes/constants';
import {
  BottomCallout,
  ExpandMigrateContractTrack,
  PacketDot,
  PostgresTableCard,
  ServiceCard,
  SqlSnippetCard,
  StageHeader,
  SvgConnector,
  WB,
  WhiteboardStage,
  interpAbs,
  reachAbs,
} from './MigrationPrimitives';

const S0 = 110.33;

export const MigrationScene06DualWriteWriters: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // WhisperX cues:
  // 110.63 -> 120.46: Next, we roll out an intermediate app version. It still reads from name, but when Ada updates her name to Ada Lee, it writes Ada Lee to both columns in the same transaction.
  // 121.06 -> 123.46: Either both writes commit or both roll back.
  // 123.90 -> 131.38: Now imagine there's a background job we forgot about. It changes Ada's name back in the old column, and the new column still says Ada Lee.
  // 131.96 -> 135.54: If we switch reads now, what Ada sees depends on which column we read.
  // 136.06 -> 149.26: That's why I check every writer before backfilling. API instances, workers, import scripts... Every write needs to keep both columns in sync. A database trigger can also handle that during the transition.

  const dualWriteCommitted = reachAbs(frame, fps, S0, 118.4);
  const forgottenJobEnters = reachAbs(frame, fps, S0, 124.2);
  const diverged = reachAbs(frame, fps, S0, 127.8) && !reachAbs(frame, fps, S0, 144.2);
  const splitReadWarning = reachAbs(frame, fps, S0, 132.0) && !reachAbs(frame, fps, S0, 136.2);
  const auditPhase = reachAbs(frame, fps, S0, 136.2);
  const triggerMentioned = reachAbs(frame, fps, S0, 146.3);

  const txPacket = interpAbs(frame, fps, S0, [115.6, 118.2], [0, 1], Easing.inOut(Easing.quad));
  const jobPacket = interpAbs(frame, fps, S0, [126.6, 128.2], [0, 1], Easing.inOut(Easing.quad));

  const jobOp = interpAbs(frame, fps, S0, [124.0, 124.8], [0, 1]);
  const auditOp = interpAbs(frame, fps, S0, [136.2, 137.0], [0, 1]);

  const nameVal = diverged ? "'Ada'" : dualWriteCommitted ? "'Ada Lee'" : "'Ada'";
  const fullNameVal = dualWriteCommitted ? "'Ada Lee'" : 'NULL';

  // Camera subtle push toward Ada's row during divergence
  const camZoom =
    interpAbs(frame, fps, S0, [126.5, 128.2], [1, 1.04], Easing.inOut(Easing.quad)) -
    interpAbs(frame, fps, S0, [135.8, 136.8], [0, 0.04], Easing.inOut(Easing.quad));

  return (
    <AbsoluteFill>
      <WhiteboardStage
        accent={diverged ? WB.red : auditPhase ? WB.emerald : WB.amber}
        cameraZoom={camZoom}
      >
        <StageHeader
          title="Migrate: Dual Writes & Covering Every Writer"
          subtitle="All writes must keep name and full_name in sync before any backfill begins"
        />

        <div style={{ position: 'absolute', top: 62, right: 88, zIndex: 25 }}>
          <ExpandMigrateContractTrack active="migrate" />
        </div>

        <svg
          width="1920"
          height="1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {/* App v1.5 -> PostgreSQL */}
          <SvgConnector
            x1={470}
            y1={360}
            x2={1060}
            y2={380}
            color={WB.amber}
            label="READ name · WRITE both (1 tx)"
            labelDy={-22}
          />
          <PacketDot
            x1={470}
            y1={360}
            x2={1060}
            y2={380}
            t={txPacket}
            label="BEGIN ... COMMIT"
            color={WB.emerald}
          />

          {/* Forgotten Worker -> PostgreSQL */}
          {forgottenJobEnters && (
            <>
              <SvgConnector
                x1={470}
                y1={640}
                x2={1060}
                y2={455}
                color={auditPhase ? WB.emerald : WB.red}
                label={auditPhase ? 'UPDATED: WRITE both' : 'UPDATE name ONLY'}
                labelDy={26}
              />
              {!auditPhase && (
                <PacketDot
                  x1={470}
                  y1={640}
                  x2={1060}
                  y2={455}
                  t={jobPacket}
                  label="SET name = 'Ada'"
                  color={WB.red}
                />
              )}
            </>
          )}
        </svg>

        {/* Left Top: Intermediate App v1.5 */}
        <ServiceCard
          x={290}
          y={360}
          width={360}
          height={155}
          title="App v1.5 (Intermediate)"
          subtitle={'Reads: name\nWrites: name + full_name'}
          badge="DUAL WRITE"
          tone="amber"
        />

        {/* Left Bottom: Forgotten Background Job -> Covered */}
        {forgottenJobEnters && !auditPhase && (
          <ServiceCard
            x={290}
            y={640}
            width={360}
            height={145}
            title="Legacy Worker"
            subtitle="Forgotten job writing only old column"
            badge="STALE WRITER"
            tone="red"
            opacity={jobOp}
          />
        )}

        {/* Writer Audit Checklist (136.2s -> 149.6s) */}
        {auditPhase && (
          <div
            style={{
              position: 'absolute',
              left: 110,
              top: 530,
              width: 520,
              padding: '22px 26px',
              borderRadius: 18,
              backgroundColor: WB.surface,
              border: `2px solid ${WB.emerald}`,
              opacity: auditOp,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: WB.emeraldBright,
              }}
            >
              ALL WRITERS AUDITED
            </div>
            {[
              { label: 'API instances', cue: 139.0 },
              { label: 'Background workers', cue: 140.2 },
              { label: 'Import scripts & cron jobs', cue: 141.3 },
            ].map((w) => {
              const checked = reachAbs(frame, fps, S0, w.cue);
              return (
                <div
                  key={w.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    borderRadius: 10,
                    backgroundColor: checked ? '#0D211B' : WB.surfaceAlt,
                    border: `1px solid ${checked ? WB.emerald : WB.border}`,
                    fontFamily: FONTS.heading,
                    fontSize: 20,
                    fontWeight: 600,
                    color: WB.text,
                  }}
                >
                  <span>{w.label}</span>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: checked ? WB.emeraldBright : WB.textMuted,
                    }}
                  >
                    {checked ? 'SYNCED' : 'CHECKING'}
                  </span>
                </div>
              );
            })}
            {triggerMentioned && (
              <div
                style={{
                  marginTop: 4,
                  padding: '10px 14px',
                  borderRadius: 10,
                  backgroundColor: `${WB.cyan}1A`,
                  border: `1px solid ${WB.cyan}`,
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: WB.cyanBright,
                }}
              >
                Optional safeguard: BEFORE INSERT/UPDATE DB trigger
              </div>
            )}
          </div>
        )}

        {/* Right Top: Ada's Row */}
        <PostgresTableCard
          x={1445}
          y={400}
          width={740}
          badge={diverged ? 'DIVERGED' : dualWriteCommitted ? 'IN SYNC' : 'EXPANDED'}
          tone={diverged ? 'red' : 'emerald'}
          columns={[
            { name: 'name', type: 'TEXT', tone: diverged ? 'red' : 'emerald' },
            { name: 'full_name', type: 'TEXT', tone: dualWriteCommitted ? 'emerald' : 'cyan' },
          ]}
          rows={[
            {
              id: 1,
              highlightTone: diverged ? 'red' : undefined,
              cells: {
                name: { value: nameVal, tone: diverged ? 'red' : 'emerald' },
                full_name: {
                  value: fullNameVal,
                  tone: dualWriteCommitted ? 'emerald' : undefined,
                  nullState: !dualWriteCommitted,
                },
              },
            },
          ]}
        />

        {/* Right Bottom: Atomic Transaction SQL or Divergence Split Warning */}
        {!diverged ? (
          <SqlSnippetCard
            x={1445}
            y={695}
            width={740}
            label="Atomic Dual-Write Transaction"
            status={{
              text: dualWriteCommitted ? 'COMMITTED (ALL OR NOTHING)' : 'PENDING UPDATE',
              tone: 'emerald',
            }}
            lines={[
              { text: 'BEGIN;', tone: 'indigo' },
              {
                text: "UPDATE users SET name = 'Ada Lee', full_name = 'Ada Lee'",
                tone: 'emerald',
              },
              { text: 'WHERE id = 1;', tone: 'emerald' },
              { text: 'COMMIT;  -- both commit or both roll back', tone: 'indigo' },
            ]}
          />
        ) : (
          <div
            style={{
              position: 'absolute',
              left: 1075,
              top: 590,
              width: 740,
              padding: '22px 26px',
              borderRadius: 18,
              backgroundColor: '#24101A',
              border: `2px solid ${WB.red}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ fontFamily: FONTS.heading, fontSize: 23, fontWeight: 700, color: WB.redBright }}>
              {splitReadWarning
                ? 'Switch reads now → result depends on which column is queried'
                : 'Forgotten job overwrote only "name"'}
            </div>
            <div style={{ display: 'flex', gap: 18 }}>
              <div
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: 12,
                  backgroundColor: WB.bgDeep,
                  border: `1px solid ${WB.red}`,
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  color: WB.text,
                  whiteSpace: 'nowrap',
                }}
              >
                SELECT name → <span style={{ color: WB.redBright }}>&apos;Ada&apos;</span>
              </div>
              <div
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: 12,
                  backgroundColor: WB.bgDeep,
                  border: `1px solid ${WB.amber}`,
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  color: WB.text,
                  whiteSpace: 'nowrap',
                }}
              >
                SELECT full_name → <span style={{ color: WB.amberBright }}>&apos;Ada Lee&apos;</span>
              </div>
            </div>
          </div>
        )}

        <BottomCallout
          text={
            auditPhase
              ? 'Audit every API instance, worker, and script (or enforce sync with a trigger) before backfilling.'
              : diverged
                ? 'One missed writer silently splits the two columns — reads become inconsistent.'
                : 'Dual writes run inside one transaction so both columns commit or roll back together.'
          }
          tone={diverged ? 'red' : auditPhase ? 'emerald' : 'amber'}
        />
      </WhiteboardStage>
    </AbsoluteFill>
  );
};

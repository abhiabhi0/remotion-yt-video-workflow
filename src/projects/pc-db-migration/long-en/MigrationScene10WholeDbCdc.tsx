import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../pc-circuit-breaker/long-en/scenes/constants';
import {
  BottomCallout,
  PacketDot,
  ServiceCard,
  StageHeader,
  SvgConnector,
  WB,
  WhiteboardStage,
  interpAbs,
  reachAbs,
} from './MigrationPrimitives';

const S0 = 233.32;

export const MigrationScene10WholeDbCdc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // WhisperX cues:
  // 235.53 -> 237.11: What if you're moving the whole database?
  // 237.51 -> 241.44: I'd start with a consistent snapshot tied to a position in the source change log.
  // 241.96 -> 249.26: Then I'd use change data capture to apply subsequent inserts, updates, and deletes to the target while the source is still serving traffic.
  // 249.71 -> 261.33: The critical moment is handing over writes. Stop new writes from reaching the source, let in-flight transactions finish, and verify the target has applied those final changes before enabling writes there.
  // 262.07 -> 270.03: If the API needs to keep accepting writes during that handoff, how you buffer and replay them has to fit what a successful response promises.
  // 270.55 -> 275.69: And once the target starts accepting writes, going back requires a way to preserve those writes too.

  const snapshotStage = reachAbs(frame, fps, S0, 237.6);
  const cdcStage = reachAbs(frame, fps, S0, 242.0);
  const fenceSource = reachAbs(frame, fps, S0, 252.6);
  const drainInflight = reachAbs(frame, fps, S0, 254.9);
  const verifyCatchup = reachAbs(frame, fps, S0, 257.1);
  const enableTargetWrites = reachAbs(frame, fps, S0, 259.9);
  const bufferCaveat = reachAbs(frame, fps, S0, 262.1);
  const failbackCaveat = reachAbs(frame, fps, S0, 270.55);

  const snapshotProgress = interpAbs(frame, fps, S0, [238.1, 241.2], [0, 1], Easing.inOut(Easing.quad));
  const cdcT1 = ((frame % 54) / 54);
  const cdcT2 = (((frame + 27) % 54) / 54);
  const writeToSourceT = ((frame % 48) / 48);
  const writeToTargetT = ((frame % 48) / 48);

  const lsnSource = enableTargetWrites ? '0/1A9C40 (FENCED)' : cdcStage ? '0/1A9C40' : '0/1A4F00';
  const lsnTarget = verifyCatchup
    ? '0/1A9C40 (CAUGHT UP)'
    : cdcStage
      ? '0/1A8B10 (ASYNC LAG)'
      : snapshotStage
        ? '0/1A4F00 (SNAPSHOT)'
        : 'EMPTY';

  const caveatPanelOp = interpAbs(frame, fps, S0, [262.0, 262.8], [0, 1]);

  return (
    <AbsoluteFill>
      <WhiteboardStage
        accent={
          enableTargetWrites
            ? WB.emerald
            : fenceSource
              ? WB.amber
              : WB.cyan
        }
      >
        <StageHeader
          title="Whole-Database Migration: Snapshot, CDC & Cutover"
          subtitle="What if you're moving the entire database?"
          phase="Whole-DB Cutover"
          phaseColor={enableTargetWrites ? WB.emerald : WB.cyan}
        />

        <svg
          width="1920"
          height="1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {/* App Writes -> Source DB (until fenced) */}
          <SvgConnector
            x1={380}
            y1={430}
            x2={560}
            y2={350}
            color={fenceSource ? WB.red : WB.cyan}
            dashed={fenceSource}
            label={fenceSource ? 'WRITES FENCED' : 'LIVE WRITES'}
            labelDy={-22}
          />

          {/* App Writes -> Target DB (after cutover) */}
          <SvgConnector
            x1={380}
            y1={490}
            x2={1320}
            y2={420}
            cx={860}
            cy={650}
            color={enableTargetWrites ? WB.emerald : WB.border}
            dashed={!enableTargetWrites}
            label={enableTargetWrites ? 'TARGET WRITES ENABLED' : 'Target writes off'}
            labelDy={26}
          />

          {/* Snapshot link Source -> Target */}
          {snapshotStage && (
            <SvgConnector
              x1={920}
              y1={315}
              x2={1320}
              y2={315}
              color={WB.indigo}
              progress={snapshotProgress}
              label="Consistent Snapshot @ LSN"
              labelDy={-22}
            />
          )}

          {/* Async CDC stream Source WAL -> Target */}
          {cdcStage && (
            <SvgConnector
              x1={920}
              y1={410}
              x2={1320}
              y2={410}
              color={verifyCatchup ? WB.emerald : WB.amber}
              dashed
              label="CDC: INSERT · UPDATE · DELETE"
              labelDy={38}
            />
          )}

          {!fenceSource && (
            <PacketDot
              x1={380}
              y1={430}
              x2={560}
              y2={350}
              t={writeToSourceT}
              label="WRITE"
              color={WB.cyan}
            />
          )}

          {cdcStage && !enableTargetWrites && (
            <>
              <PacketDot
                x1={920}
                y1={410}
                x2={1320}
                y2={410}
                t={cdcT1}
                label="WAL"
                color={WB.amber}
              />
              <PacketDot
                x1={920}
                y1={410}
                x2={1320}
                y2={410}
                t={cdcT2}
                label="CDC"
                color={WB.cyan}
              />
            </>
          )}

          {enableTargetWrites && (
            <PacketDot
              x1={380}
              y1={490}
              x2={1320}
              y2={420}
              cx={860}
              cy={650}
              t={writeToTargetT}
              label="WRITE TARGET"
              color={WB.emerald}
            />
          )}
        </svg>

        {/* Left: Application Traffic */}
        <ServiceCard
          x={235}
          y={455}
          width={290}
          height={165}
          title="Application"
          subtitle={
            enableTargetWrites
              ? 'Writes routed to Target'
              : fenceSource
                ? 'Source writes paused / fenced'
                : 'Reads & writes on Source'
          }
          badge={enableTargetWrites ? 'CUTOVER DONE' : fenceSource ? 'FENCING' : 'SERVING'}
          tone={enableTargetWrites ? 'emerald' : fenceSource ? 'amber' : 'cyan'}
        />

        {/* Center: Source DB + Change Log */}
        <ServiceCard
          x={740}
          y={360}
          width={360}
          height={190}
          title="Source PostgreSQL"
          subtitle={`Change Log (illustrative): ${lsnSource}\n${drainInflight && !verifyCatchup ? 'Draining in-flight transactions...' : fenceSource ? 'Read-only / fenced' : 'Accepting writes'}`}
          badge={fenceSource ? 'FENCED' : 'PRIMARY'}
          tone={fenceSource ? 'amber' : 'emerald'}
        />

        {/* Right: Target DB */}
        <ServiceCard
          x={1500}
          y={360}
          width={360}
          height={190}
          title="Target PostgreSQL"
          subtitle={`Applied LSN: ${lsnTarget}\n${enableTargetWrites ? 'Single active writer' : 'Applying CDC stream'}`}
          badge={enableTargetWrites ? 'PRIMARY' : verifyCatchup ? 'SYNCED' : 'CATCHING UP'}
          tone={enableTargetWrites ? 'emerald' : verifyCatchup ? 'cyan' : 'amber'}
        />

        {/* Ordered Write-Handoff Checklist Strip */}
        <div
          style={{
            position: 'absolute',
            top: 635,
            left: 88,
            right: 88,
            display: 'flex',
            gap: 18,
          }}
        >
          {[
            { label: 'Fence source writes', active: fenceSource },
            { label: 'Drain in-flight tx', active: drainInflight },
            { label: 'Verify target catch-up', active: verifyCatchup },
            { label: 'Enable target writes', active: enableTargetWrites },
          ].map((step) => (
            <div
              key={step.label}
              style={{
                flex: 1,
                padding: '15px 18px',
                borderRadius: 14,
                backgroundColor: step.active ? '#0D211B' : WB.surface,
                border: `2px solid ${step.active ? WB.emerald : WB.border}`,
                fontFamily: FONTS.heading,
                fontSize: 20,
                fontWeight: 700,
                color: step.active ? WB.emeraldBright : WB.textMuted,
                textAlign: 'center',
              }}
            >
              {step.active ? `✓ ${step.label}` : step.label}
            </div>
          ))}
        </div>

        {/* Buffering & Failback Tradeoff Cards (appear 262.0s+) */}
        <div
          style={{
            position: 'absolute',
            top: 735,
            left: 88,
            right: 88,
            display: 'flex',
            gap: 24,
            opacity: caveatPanelOp,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: '18px 24px',
              borderRadius: 16,
              backgroundColor: bufferCaveat && !failbackCaveat ? '#251B0B' : WB.surface,
              border: `1.5px solid ${bufferCaveat ? WB.amber : WB.border}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: WB.amberBright }}>
              BUFFERING DURING HANDOFF
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 20, color: WB.text }}>
              Async CDC alone does not guarantee uninterrupted writes — buffer &amp; replay must match API durability promises.
            </div>
          </div>

          <div
            style={{
              flex: 1,
              padding: '18px 24px',
              borderRadius: 16,
              backgroundColor: failbackCaveat ? '#24101A' : WB.surface,
              border: `1.5px solid ${failbackCaveat ? WB.red : WB.border}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: WB.redBright }}>
              FAILBACK AFTER CUTOVER
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 20, color: WB.text }}>
              Once Target accepts writes, rolling back requires reverse CDC or capturing new Target writes.
            </div>
          </div>
        </div>

        {!bufferCaveat && (
          <BottomCallout
            text={
              fenceSource
                ? 'Coordinate a single-writer handoff: fence source, drain active transactions, verify target LSN, then switch.'
                : cdcStage
                  ? 'Async CDC streams inserts, updates, and deletes after the snapshot while the source serves traffic.'
                  : 'Anchor the consistent snapshot to an exact source change-log position (LSN).'
            }
            tone={enableTargetWrites ? 'emerald' : fenceSource ? 'amber' : 'cyan'}
          />
        )}
      </WhiteboardStage>
    </AbsoluteFill>
  );
};

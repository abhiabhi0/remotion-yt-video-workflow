import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../pc-circuit-breaker/long-en/scenes/constants';
import {
  BottomCallout,
  ExpandMigrateContractTrack,
  PacketDot,
  PostgresTableCard,
  ServiceCard,
  StageHeader,
  SvgConnector,
  WB,
  WhiteboardStage,
  interpAbs,
  reachAbs,
} from './MigrationPrimitives';

const S0 = 181.19;

export const MigrationScene08CanaryRollback: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // WhisperX cues:
  // 183.97 -> 190.84: I'd use a feature flag to send a small share of reads to full_name, check errors and latency, and increase traffic gradually.
  // 191.54 -> 193.60: Suppose the new read path starts failing.
  // 193.90 -> 195.06: We flip the flag back.
  // 195.58 -> 201.73: Ada still sees her current name because we've kept writing both columns the whole time. That's what makes the rollback work.

  const rampStart = 184.4;
  const failStart = reachAbs(frame, fps, S0, 192.2);
  const rolledBack = reachAbs(frame, fps, S0, 193.95);

  let canaryPct = 0;
  if (!failStart) {
    canaryPct = Math.round(
      interpAbs(frame, fps, S0, [rampStart, 187.5, 190.5], [5, 20, 50], Easing.inOut(Easing.quad))
    );
  } else if (!rolledBack) {
    canaryPct = 50;
  } else {
    canaryPct = Math.round(interpAbs(frame, fps, S0, [193.95, 194.6], [50, 0], Easing.out(Easing.cubic)));
  }

  const readPktOld = ((frame % 45) / 45);
  const readPktNew = (((frame + 22) % 45) / 45);
  const dualWritePulse = ((frame % 54) / 54);

  return (
    <AbsoluteFill>
      <WhiteboardStage accent={failStart && !rolledBack ? WB.red : rolledBack ? WB.emerald : WB.indigo}>
        <StageHeader
          title="Gradual Read Cutover & Instant Flag Rollback"
          subtitle="Keep dual writes active throughout the canary so flipping reads back is lossless"
        />

        <div style={{ position: 'absolute', top: 62, right: 88, zIndex: 25 }}>
          <ExpandMigrateContractTrack active="migrate" />
        </div>

        <svg
          width="1920"
          height="1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 12 }}
        >
          {/* App -> Feature Flag */}
          <SvgConnector
            x1={380}
            y1={460}
            x2={570}
            y2={460}
            color={WB.indigo}
            label="READ request"
            labelDy={-20}
          />

          {/* Flag -> Old Column (name) */}
          <SvgConnector
            x1={920}
            y1={420}
            x2={1250}
            y2={375}
            color={WB.emerald}
            label={`${100 - canaryPct}% → name`}
            labelDy={-24}
          />

          {/* Flag -> New Column (full_name) */}
          <SvgConnector
            x1={920}
            y1={505}
            x2={1250}
            y2={530}
            color={failStart && !rolledBack ? WB.red : canaryPct > 0 ? WB.cyan : WB.border}
            dashed={canaryPct === 0}
            label={
              failStart && !rolledBack
                ? `${canaryPct}% → ERROR`
                : `${canaryPct}% → full_name`
            }
            labelDy={28}
          />

          {/* Continuous Dual Write Path along bottom */}
          <SvgConnector
            x1={380}
            y1={720}
            x2={1250}
            y2={570}
            cx={810}
            cy={760}
            color={WB.amber}
            label="DUAL WRITES STAY ON (name + full_name)"
            labelDy={38}
          />

          <PacketDot
            x1={920}
            y1={420}
            x2={1250}
            y2={375}
            t={readPktOld}
            label="SELECT name"
            color={WB.emerald}
          />

          {(canaryPct > 0 || (failStart && !rolledBack)) && (
            <PacketDot
              x1={920}
              y1={505}
              x2={1250}
              y2={530}
              t={readPktNew}
              label={failStart && !rolledBack ? 'READ FAIL' : 'SELECT full_name'}
              color={failStart && !rolledBack ? WB.red : WB.cyan}
            />
          )}

          <PacketDot
            x1={380}
            y1={720}
            x2={1250}
            y2={570}
            cx={810}
            cy={760}
            t={dualWritePulse}
            label="WRITE BOTH"
            color={WB.amber}
          />
        </svg>

        <ServiceCard
          x={235}
          y={460}
          width={290}
          height={150}
          title="Users Service"
          subtitle="Reads via feature flag"
          badge="CANARY"
          tone="indigo"
        />

        <ServiceCard
          x={235}
          y={720}
          width={290}
          height={120}
          title="Write Path"
          subtitle="Updates both columns"
          badge="ALWAYS ON"
          tone="amber"
        />

        {/* Center Feature Flag Control Card */}
        <div
          style={{
            position: 'absolute',
            left: 575,
            top: 345,
            width: 345,
            padding: '22px 24px',
            borderRadius: 20,
            backgroundColor: failStart && !rolledBack ? '#24101A' : WB.surface,
            border: `2px solid ${
              failStart && !rolledBack ? WB.red : rolledBack ? WB.emerald : WB.indigo
            }`,
            boxShadow: '0 20px 46px rgba(0,0,0,0.45)',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: WB.textMuted }}>
              FEATURE FLAG
            </span>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: 999,
                backgroundColor:
                  failStart && !rolledBack ? `${WB.red}24` : `${WB.emerald}24`,
                border: `1px solid ${failStart && !rolledBack ? WB.red : WB.emerald}`,
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
                color: failStart && !rolledBack ? WB.redBright : WB.emeraldBright,
              }}
            >
              {failStart && !rolledBack ? 'ALERT' : rolledBack ? 'ROLLED BACK' : 'MONITORING'}
            </span>
          </div>

          <div style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, color: WB.text }}>
            read_full_name: {canaryPct}%
          </div>

          <div
            style={{
              height: 12,
              borderRadius: 999,
              backgroundColor: WB.bgDeep,
              overflow: 'hidden',
              border: `1px solid ${WB.border}`,
            }}
          >
            <div
              style={{
                width: `${canaryPct}%`,
                height: '100%',
                backgroundColor: failStart && !rolledBack ? WB.red : WB.cyan,
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONTS.mono, fontSize: 15 }}>
            <span style={{ color: WB.textMuted }}>Errors:</span>
            <span style={{ color: failStart && !rolledBack ? WB.redBright : WB.emeraldBright, fontWeight: 700 }}>
              {failStart && !rolledBack ? 'SPIKE' : '0%'}
            </span>
          </div>
        </div>

        {/* Right: Ada's Record stays fresh on both columns */}
        <PostgresTableCard
          x={1545}
          y={455}
          width={580}
          badge="BOTH FRESH"
          tone="emerald"
          columns={[
            { name: 'name', type: 'TEXT', tone: 'emerald' },
            { name: 'full_name', type: 'TEXT', tone: failStart && !rolledBack ? 'red' : 'cyan' },
          ]}
          rows={[
            {
              id: 42,
              cells: {
                name: { value: "'Ada Lee'", tone: 'emerald' },
                full_name: { value: "'Ada Lee'", tone: failStart && !rolledBack ? 'red' : 'cyan' },
              },
            },
          ]}
        />

        <BottomCallout
          text={
            rolledBack
              ? 'Flag flips to 0%: Ada still sees her latest name because dual writes kept "name" up to date.'
              : failStart
                ? 'New read path fails → flip the feature flag back without losing writes.'
                : 'Gradually shift reads from 5% to 50% while watching error rate and latency.'
          }
          tone={rolledBack ? 'emerald' : failStart ? 'red' : 'indigo'}
        />
      </WhiteboardStage>
    </AbsoluteFill>
  );
};

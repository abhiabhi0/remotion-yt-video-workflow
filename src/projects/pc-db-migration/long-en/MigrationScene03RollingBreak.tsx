import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../pc-circuit-breaker/long-en/scenes/constants';
import {
  ApiPayloadCard,
  BottomCallout,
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

const S0 = 40.1;

export const MigrationScene03RollingBreak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // WhisperX cues:
  // 40.40 -> 45.13: During a rolling deployment, both app versions can serve traffic against the same database.
  // 45.65 -> 47.97: Rename the column first and the old app breaks.
  // 48.47 -> 52.65: Deploy the new app first and have it query full name immediately and the new app breaks.
  // 53.19 -> 59.28: Rename the public API field at the same time and some clients can break even if every database query succeeds.

  const case1 = reachAbs(frame, fps, S0, 45.65) && !reachAbs(frame, fps, S0, 48.4);
  const case2 = reachAbs(frame, fps, S0, 48.4) && !reachAbs(frame, fps, S0, 53.15);
  const case3 = reachAbs(frame, fps, S0, 53.15);

  const dbColName = case1 ? 'full_name' : case3 ? 'full_name' : 'name';
  const pkt1 = interpAbs(frame, fps, S0, [46.0, 47.6], [0, 1], Easing.inOut(Easing.quad));
  const pkt2 = interpAbs(frame, fps, S0, [49.3, 51.6], [0, 1], Easing.inOut(Easing.quad));
  const pkt3 = interpAbs(frame, fps, S0, [53.8, 56.5], [0, 1], Easing.inOut(Easing.quad));

  const calloutText = case1
    ? 'Rename column first → App v1 queries "name" and fails'
    : case2
      ? 'Deploy App v2 first → queries "full_name" before it exists and fails'
      : case3
        ? 'Rename API field at the same time → strict clients break even when SQL succeeds'
        : 'Rolling deployment: App v1 and App v2 share one PostgreSQL database';

  const calloutTone = case1 || case2 || case3 ? 'red' : 'cyan';

  return (
    <AbsoluteFill>
      <WhiteboardStage accent={case1 || case2 || case3 ? WB.red : WB.cyan}>
        <StageHeader
          title="Why Naive Ordering Breaks Rolling Deployments"
          subtitle="App v1 and App v2 serve live traffic against one shared schema"
          phase="Rolling Deployment"
          phaseColor={case1 || case2 || case3 ? WB.red : WB.cyan}
        />

        {/* Three failure scenario indicator strip */}
        <div
          style={{
            position: 'absolute',
            top: 205,
            left: 88,
            right: 88,
            display: 'flex',
            gap: 20,
          }}
        >
          {[
            {
              title: 'Rename DB column first',
              outcome: 'App v1 breaks',
              active: case1,
              done: reachAbs(frame, fps, S0, 48.4),
            },
            {
              title: 'Deploy App v2 first',
              outcome: 'App v2 breaks',
              active: case2,
              done: reachAbs(frame, fps, S0, 53.15),
            },
            {
              title: 'Rename API field too',
              outcome: 'Clients break',
              active: case3,
              done: false,
            },
          ].map((item) => {
            const border = item.active
              ? WB.red
              : item.done
                ? WB.borderBright
                : WB.border;
            return (
              <div
                key={item.title}
                style={{
                  flex: 1,
                  padding: '14px 20px',
                  borderRadius: 14,
                  backgroundColor: item.active ? '#24101A' : WB.surface,
                  border: `2px solid ${border}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  opacity: item.active ? 1 : item.done ? 0.65 : 0.45,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 20,
                    fontWeight: 700,
                    color: WB.text,
                  }}
                >
                  {item.title}
                </span>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: item.active ? WB.redBright : WB.textMuted,
                  }}
                >
                  {item.outcome}
                </span>
              </div>
            );
          })}
        </div>

        {/* Shared System Topology */}
        <svg
          width="1920"
          height="1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {/* Client -> App v1 & App v2 */}
          <SvgConnector
            x1={415}
            y1={560}
            x2={690}
            y2={420}
            color={case3 ? WB.red : WB.cyan}
            label={case3 ? 'data.name -> undefined' : undefined}
            labelDy={-26}
          />
          <SvgConnector
            x1={415}
            y1={560}
            x2={690}
            y2={700}
            color={case3 ? WB.red : WB.cyan}
          />

          {/* App v1 -> DB */}
          <SvgConnector
            x1={1000}
            y1={420}
            x2={1260}
            y2={530}
            color={case1 ? WB.red : WB.emerald}
            label={case1 ? 'SELECT name (ERR)' : 'SELECT name'}
            labelDy={-22}
          />
          {/* App v2 -> DB */}
          <SvgConnector
            x1={1000}
            y1={700}
            x2={1260}
            y2={590}
            color={case2 ? WB.red : case3 ? WB.emerald : WB.amber}
            label={case2 ? 'SELECT full_name (ERR)' : 'SELECT full_name'}
            labelDy={28}
          />

          {case1 && (
            <PacketDot
              x1={1000}
              y1={420}
              x2={1260}
              y2={530}
              t={pkt1}
              label="SELECT name"
              color={WB.red}
            />
          )}
          {case2 && (
            <PacketDot
              x1={1000}
              y1={700}
              x2={1260}
              y2={590}
              t={pkt2}
              label="SELECT full_name"
              color={WB.red}
            />
          )}
          {case3 && (
            <PacketDot
              x1={690}
              y1={420}
              x2={415}
              y2={560}
              t={pkt3}
              label='{ "full_name": "Ada" }'
              color={WB.red}
            />
          )}
        </svg>

        {/* Left: API Client */}
        {case3 ? (
          <ApiPayloadCard
            x={240}
            y={560}
            width={340}
            endpoint="Client expects .name"
            statusLabel="CLIENT ERROR"
            tone="red"
            lines={[
              { key: 'full_name', value: '"Ada"', tone: 'amber' },
              { key: 'name', value: 'undefined', tone: 'red' },
            ]}
          />
        ) : (
          <ServiceCard
            x={240}
            y={560}
            width={340}
            height={145}
            title="API Clients"
            subtitle='Expect JSON field "name"'
            badge="LIVE TRAFFIC"
            tone="indigo"
          />
        )}

        {/* Middle: App v1 + App v2 */}
        <ServiceCard
          x={845}
          y={420}
          width={300}
          height={138}
          title="App v1"
          subtitle="Reads DB: name"
          badge={case1 ? 'SQL FAIL' : 'OK'}
          tone={case1 ? 'red' : 'cyan'}
        />

        <ServiceCard
          x={845}
          y={700}
          width={300}
          height={138}
          title="App v2"
          subtitle="Reads DB: full_name"
          badge={case2 ? 'SQL FAIL' : case3 ? 'SQL OK' : 'ROLLING'}
          tone={case2 ? 'red' : case3 ? 'emerald' : 'amber'}
        />

        {/* Right: Shared Database */}
        <PostgresTableCard
          x={1545}
          y={560}
          width={560}
          badge={case3 ? 'SQL 200 OK' : case1 ? 'NO "name"' : 'NO "full_name"'}
          tone={case1 || case2 ? 'red' : 'emerald'}
          columns={[
            {
              name: dbColName,
              type: 'TEXT',
              tone: case1 ? 'amber' : 'emerald',
            },
          ]}
          rows={[
            {
              id: 1,
              cells: {
                [dbColName]: {
                  value: "'Ada'",
                  tone: case1 ? 'amber' : 'emerald',
                },
              },
            },
          ]}
        />

        <BottomCallout text={calloutText} tone={calloutTone} />
      </WhiteboardStage>
    </AbsoluteFill>
  );
};

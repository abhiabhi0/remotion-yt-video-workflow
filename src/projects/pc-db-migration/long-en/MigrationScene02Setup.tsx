import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../pc-circuit-breaker/long-en/scenes/constants';
import {
  ApiPayloadCard,
  BottomCallout,
  CLAMP,
  PostgresTableCard,
  ServiceCard,
  StageHeader,
  SvgConnector,
  WB,
  WhiteboardStage,
  interpAbs,
  reachAbs,
  springAbs,
} from './MigrationPrimitives';

const S0 = 21.94;

export const MigrationScene02Setup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOp = interpAbs(frame, fps, S0, [22.0, 22.6], [0, 1]);
  const recordScale = interpolate(
    springAbs(frame, fps, S0, 23.2, { damping: 20, stiffness: 140 }),
    [0, 1],
    [0.94, 1],
    CLAMP
  );

  // Beat cues from WhisperX:
  // 27.97s: "Say our user service stores Ada's name in a column called Name."
  // 31.65s: "The API also returns a field called Name."
  // 34.84s: "We want to move to a new column called Full Name and eventually offer that field in the API."
  const serviceIn = interpAbs(frame, fps, S0, [27.8, 28.4], [0, 1]);
  const dbIn = interpAbs(frame, fps, S0, [28.9, 29.6], [0, 1]);
  const apiIn = interpAbs(frame, fps, S0, [31.5, 32.2], [0, 1]);
  const targetReveal = interpAbs(frame, fps, S0, [34.8, 35.6], [0, 1]);

  const highlightGoal = reachAbs(frame, fps, S0, 36.2);
  const camZoom = interpAbs(frame, fps, S0, [27.5, 34.0], [1.03, 1], Easing.inOut(Easing.quad));

  return (
    <AbsoluteFill>
      <WhiteboardStage accent={WB.cyan} cameraZoom={camZoom}>
        <StageHeader
          title="Separating the Public API from the Database Column"
          subtitle="Two independent contracts using Ada's user record"
          phase="Worked Example"
          phaseColor={WB.cyan}
          opacity={headerOp}
        />

        {/* Boundary Labels */}
        <div
          style={{
            position: 'absolute',
            top: 235,
            left: 100,
            width: 440,
            textAlign: 'center',
            fontFamily: FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
            color: WB.cyanBright,
            opacity: apiIn,
          }}
        >
          PUBLIC API CONTRACT
        </div>
        <div
          style={{
            position: 'absolute',
            top: 235,
            left: 1250,
            width: 570,
            textAlign: 'center',
            fontFamily: FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
            color: WB.emeraldBright,
            opacity: dbIn,
          }}
        >
          DATABASE SCHEMA
        </div>

        <svg
          width="1920"
          height="1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <SvgConnector
            x1={790}
            y1={425}
            x2={550}
            y2={425}
            color={WB.cyan}
            progress={apiIn}
            label="JSON response"
            labelDy={-20}
          />
          <SvgConnector
            x1={1130}
            y1={425}
            x2={1250}
            y2={425}
            color={WB.emerald}
            progress={dbIn}
            label="SQL query"
            labelDy={-20}
          />
        </svg>

        {/* Left: Current API Payload */}
        <ApiPayloadCard
          x={320}
          y={425}
          width={440}
          endpoint="GET /users/1"
          statusLabel="CURRENT"
          tone="cyan"
          opacity={apiIn}
          lines={[
            { key: 'id', value: '1', tone: 'neutral' },
            { key: 'name', value: '"Ada"', tone: 'cyan' },
          ]}
        />

        {/* Center: Users Service */}
        <ServiceCard
          x={960}
          y={425}
          width={330}
          height={150}
          title="Users Service"
          subtitle="Reads & serializes user record"
          badge="API + APP"
          tone="indigo"
          opacity={serviceIn}
          scale={recordScale}
        />

        {/* Right: Current PostgreSQL Record */}
        <PostgresTableCard
          x={1535}
          y={425}
          width={560}
          badge="CURRENT"
          tone="emerald"
          opacity={dbIn}
          scale={recordScale}
          columns={[{ name: 'name', type: 'TEXT', tone: 'emerald' }]}
          rows={[
            {
              id: 1,
              cells: {
                name: { value: "'Ada'", tone: 'emerald' },
              },
            },
          ]}
        />

        {/* Target State Cards Appearing Below at 34.84s */}
        <div style={{ opacity: targetReveal }}>
          <ApiPayloadCard
            x={320}
            y={740}
            width={440}
            endpoint="GET /users/1 (Target)"
            statusLabel="GOAL"
            tone={highlightGoal ? 'amber' : 'neutral'}
            lines={[
              { key: 'id', value: '1', tone: 'neutral' },
              { key: 'full_name', value: '"Ada"', tone: 'amber' },
            ]}
          />

          <div
            style={{
              position: 'absolute',
              left: 785,
              top: 700,
              width: 350,
              padding: '18px 24px',
              borderRadius: 16,
              backgroundColor: WB.surfaceAlt,
              border: `1.5px dashed ${WB.amber}`,
              fontFamily: FONTS.body,
              fontSize: 21,
              fontWeight: 600,
              color: WB.amberBright,
              textAlign: 'center',
            }}
          >
            Two separate boundaries:
            <br />
            schema change ≠ API change
          </div>

          <PostgresTableCard
            x={1535}
            y={740}
            width={560}
            badge="GOAL"
            tone={highlightGoal ? 'amber' : 'neutral'}
            columns={[{ name: 'full_name', type: 'TEXT', tone: 'amber' }]}
            rows={[
              {
                id: 1,
                cells: {
                  full_name: { value: "'Ada'", tone: 'amber' },
                },
              },
            ]}
          />
        </div>

        <BottomCallout
          text="Treat the API field and the database column as separate steps — never rename both in one cut."
          tone="cyan"
          opacity={interpAbs(frame, fps, S0, [36.5, 37.2], [0, 1])}
        />
      </WhiteboardStage>
    </AbsoluteFill>
  );
};

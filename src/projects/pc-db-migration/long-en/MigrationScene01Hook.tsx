import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../pc-circuit-breaker/long-en/scenes/constants';
import {
  BottomCallout,
  CLAMP,
  PacketDot,
  PostgresTableCard,
  ServiceCard,
  SvgConnector,
  WB,
  WhiteboardStage,
  interpAbs,
  reachAbs,
  springAbs,
} from './MigrationPrimitives';

const S0 = 0;

const QUESTION_WORDS = [
  { text: 'How', sec: 1.65 },
  { text: 'do', sec: 1.81 },
  { text: 'you', sec: 1.93 },
  { text: 'design', sec: 2.05 },
  { text: 'a', sec: 2.47 },
  { text: 'zero-downtime', sec: 2.59, accent: true },
  { text: 'API', sec: 3.53, accent: true },
  { text: 'and', sec: 4.19 },
  { text: 'database', sec: 4.33, accent: true },
  { text: 'migration?', sec: 4.85 },
];

export const MigrationScene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Question hero (0..6.0s), then docks smoothly to top (5.6..6.6s)
  const dockT = interpAbs(frame, fps, S0, [5.6, 6.5], [0, 1], Easing.inOut(Easing.cubic));
  const leadOp = interpAbs(frame, fps, S0, [0.05, 0.45, 5.5, 6.0], [0, 1, 1, 0]);

  const qScale = interpolate(dockT, [0, 1], [1, 0.56], CLAMP);
  const qY = interpolate(dockT, [0, 1], [355, 58], CLAMP);

  // Phase 2: V1 + V2 + PostgreSQL whiteboard enters at 6.1s
  const diagramOp = interpAbs(frame, fps, S0, [6.0, 6.7], [0, 1]);
  const diagramScale = interpolate(
    springAbs(frame, fps, S0, 6.0, { damping: 20, stiffness: 130 }),
    [0, 1],
    [0.95, 1],
    CLAMP
  );

  // Column rename occurs at 6.74s ("rename one column")
  const renamed = reachAbs(frame, fps, S0, 7.1);
  const renameBannerOp = interpAbs(frame, fps, S0, [6.74, 7.15, 10.6, 11.1], [0, 1, 1, 0]);

  // Request packet lands on App v1 (11.7..13.2s), then queries DB (13.84..15.3s), fails at 15.72s
  const reqToV1 = interpAbs(frame, fps, S0, [11.6, 13.2], [0, 1], Easing.inOut(Easing.quad));
  const queryToDb = interpAbs(frame, fps, S0, [13.84, 15.35], [0, 1], Easing.inOut(Easing.quad));
  const queryFailed = reachAbs(frame, fps, S0, 15.65);

  // Open questions appear only while relevant (17.10..21.94s)
  const q1Op = interpAbs(frame, fps, S0, [17.05, 17.5], [0, 1]);
  const q2Op = interpAbs(frame, fps, S0, [18.8, 19.25], [0, 1]);
  const questionsFade = interpAbs(frame, fps, S0, [21.35, 21.85], [1, 0]);

  // Subtle camera push toward App v1 -> DB failure during 12.5..16.8s, pull back at 17.0s
  const camZoom =
    interpAbs(frame, fps, S0, [12.0, 13.5], [1, 1.06], Easing.inOut(Easing.quad)) -
    interpAbs(frame, fps, S0, [16.8, 17.8], [0, 0.06], Easing.inOut(Easing.quad));
  const camY =
    interpAbs(frame, fps, S0, [12.0, 13.5], [0, -24], Easing.inOut(Easing.quad)) +
    interpAbs(frame, fps, S0, [16.8, 17.8], [0, 24], Easing.inOut(Easing.quad));

  return (
    <AbsoluteFill>
      <WhiteboardStage
        accent={queryFailed ? WB.red : WB.cyan}
        cameraZoom={camZoom}
        cameraY={camY}
      >
        {/* Opening Context Lead */}
        <div
          style={{
            position: 'absolute',
            top: 280,
            left: 140,
            right: 140,
            textAlign: 'center',
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 600,
            color: WB.cyanBright,
            opacity: leadOp,
          }}
        >
          System Design Interview Question
        </div>

        {/* Interview Question (Hero -> Docked Top Context) */}
        <div
          style={{
            position: 'absolute',
            top: qY,
            left: 120,
            right: 120,
            transformOrigin: 'center top',
            transform: `scale(${qScale})`,
            textAlign: 'center',
            zIndex: 30,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '12px 18px',
              maxWidth: 1420,
              fontFamily: FONTS.heading,
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.025em',
              color: WB.text,
            }}
          >
            {QUESTION_WORDS.map((w, i) => {
              const op = interpAbs(frame, fps, S0, [w.sec - 0.08, w.sec + 0.16], [0, 1]);
              const ty = interpolate(op, [0, 1], [14, 0], CLAMP);
              return (
                <span
                  key={i}
                  style={{
                    opacity: op,
                    transform: `translateY(${ty}px)`,
                    color: w.accent ? WB.cyanBright : WB.text,
                  }}
                >
                  {w.text}
                </span>
              );
            })}
          </div>
        </div>

        {/* Evolving System Diagram: Client -> App v1 & App v2 -> PostgreSQL */}
        <div style={{ opacity: diagramOp, transform: `scale(${diagramScale})` }}>
          <svg
            width="1920"
            height="1080"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            {/* Client -> App v1 & App v2 */}
            <SvgConnector
              x1={350}
              y1={500}
              x2={640}
              y2={375}
              cx={485}
              cy={395}
              color={queryFailed ? WB.red : WB.cyan}
              width={4}
            />
            <SvgConnector
              x1={350}
              y1={500}
              x2={640}
              y2={625}
              cx={485}
              cy={605}
              color={WB.borderBright}
              width={3}
              dashed
            />

            {/* App v1 & App v2 -> PostgreSQL */}
            <SvgConnector
              x1={950}
              y1={375}
              x2={1210}
              y2={470}
              cx={1090}
              cy={390}
              color={queryFailed ? WB.red : WB.emerald}
              width={4}
              label={queryFailed ? 'ERROR: column "name" missing' : 'SELECT name'}
              labelDy={-24}
            />
            <SvgConnector
              x1={950}
              y1={625}
              x2={1210}
              y2={530}
              cx={1090}
              cy={610}
              color={WB.borderBright}
              width={3}
              dashed
            />

            {/* Animated Request Packet landing on App v1 */}
            <PacketDot
              x1={350}
              y1={500}
              x2={640}
              y2={375}
              cx={485}
              cy={395}
              t={reqToV1}
              label="GET /users/1"
              color={WB.cyan}
            />

            {/* Animated SQL Query Packet failing at PostgreSQL */}
            <PacketDot
              x1={950}
              y1={375}
              x2={1210}
              y2={470}
              cx={1090}
              cy={390}
              t={queryToDb}
              label="SELECT name"
              color={queryFailed ? WB.red : WB.amber}
            />
          </svg>

          <ServiceCard
            x={230}
            y={500}
            width={240}
            height={120}
            title="Traffic"
            subtitle="Live requests"
            tone="indigo"
          />

          <ServiceCard
            x={795}
            y={375}
            width={310}
            height={138}
            title="App v1"
            subtitle="SELECT id, name FROM users"
            badge={queryFailed ? '500 FAIL' : 'SERVING'}
            tone={queryFailed ? 'red' : 'cyan'}
          />

          <ServiceCard
            x={795}
            y={625}
            width={310}
            height={138}
            title="App v2"
            subtitle="Rolling out..."
            badge="STANDBY"
            tone="neutral"
            opacity={0.78}
          />

          <PostgresTableCard
            x={1520}
            y={500}
            width={590}
            badge={renamed ? 'RENAMED' : 'LIVE'}
            tone={queryFailed ? 'red' : renamed ? 'amber' : 'emerald'}
            columns={[
              {
                name: renamed ? 'full_name' : 'name',
                type: 'TEXT',
                tone: renamed ? 'amber' : 'emerald',
              },
            ]}
            rows={[
              {
                id: 1,
                cells: {
                  [renamed ? 'full_name' : 'name']: {
                    value: "'Ada'",
                    tone: renamed ? 'amber' : 'emerald',
                  },
                },
                highlightTone: queryFailed ? 'red' : undefined,
              },
            ]}
          />

          {/* DDL Flash Callout while renaming */}
          <div
            style={{
              position: 'absolute',
              top: 215,
              left: 1225,
              width: 590,
              padding: '12px 20px',
              borderRadius: 12,
              backgroundColor: '#251B0B',
              border: `1.5px solid ${WB.amber}`,
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              color: WB.amberBright,
              opacity: renameBannerOp,
              textAlign: 'center',
            }}
          >
            ALTER TABLE users RENAME COLUMN name TO full_name;
          </div>
        </div>

        {/* Two Core Questions (visible only 17.10s -> 21.94s) */}
        <div
          style={{
            position: 'absolute',
            bottom: 72,
            left: 160,
            right: 160,
            display: 'flex',
            justifyContent: 'center',
            gap: 32,
            opacity: questionsFade,
          }}
        >
          <div
            style={{
              flex: 1,
              maxWidth: 660,
              padding: '22px 28px',
              borderRadius: 16,
              backgroundColor: WB.surface,
              border: `2px solid ${WB.cyan}`,
              fontFamily: FONTS.heading,
              fontSize: 28,
              fontWeight: 700,
              color: WB.text,
              opacity: q1Op,
              textAlign: 'center',
            }}
          >
            What would you deploy first?
          </div>
          <div
            style={{
              flex: 1,
              maxWidth: 660,
              padding: '22px 28px',
              borderRadius: 16,
              backgroundColor: WB.surface,
              border: `2px solid ${WB.indigo}`,
              fontFamily: FONTS.heading,
              fontSize: 28,
              fontWeight: 700,
              color: WB.text,
              opacity: q2Op,
              textAlign: 'center',
            }}
          >
            Halfway through, what can you still roll back?
          </div>
        </div>

        {queryFailed && !reachAbs(frame, fps, S0, 17.05) && (
          <BottomCallout
            text='ERROR: column "name" does not exist — App v1 fails on the very next request'
            tone="red"
            opacity={interpAbs(frame, fps, S0, [15.65, 16.0], [0, 1])}
          />
        )}
      </WhiteboardStage>
    </AbsoluteFill>
  );
};

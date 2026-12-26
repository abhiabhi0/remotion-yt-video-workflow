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

const S0 = 59.59;

export const MigrationScene04ApiContract: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // WhisperX cues:
  // 59.90 -> 67.90: Start by keeping the API contract stable. The server can eventually read Ada's name from the new column and still return it under the old field.
  // 68.36 -> 73.85: If we want to return both fields in the same response, we test that existing clients accept the extra field.
  // 74.41 -> 80.89: If we need to make a breaking change, we introduce a new API version and keep the old one available until its consumers have migrated.

  const step1 = !reachAbs(frame, fps, S0, 68.3);
  const step2 = reachAbs(frame, fps, S0, 68.3) && !reachAbs(frame, fps, S0, 74.35);
  const step3 = reachAbs(frame, fps, S0, 74.35);

  const additiveScale = interpolate(
    springAbs(frame, fps, S0, 68.36, { damping: 20, stiffness: 150 }),
    [0, 1],
    [0.92, 1],
    CLAMP
  );
  const versionScale = interpolate(
    springAbs(frame, fps, S0, 74.4, { damping: 20, stiffness: 150 }),
    [0, 1],
    [0.92, 1],
    CLAMP
  );

  // Migration drain gauge in step 3
  const v1Share = Math.round(interpAbs(frame, fps, S0, [76.2, 80.2], [75, 10], Easing.inOut(Easing.quad)));
  const v2Share = 100 - v1Share;

  return (
    <AbsoluteFill>
      <WhiteboardStage accent={step3 ? WB.indigo : step2 ? WB.amber : WB.emerald}>
        <StageHeader
          title="Keep the Public API Contract Stable"
          subtitle="Decouple internal database columns from what API consumers parse"
          phase="API Compatibility"
          phaseColor={step3 ? WB.indigo : WB.cyan}
        />

        {/* 3 API Evolution Patterns */}
        {!step3 ? (
          <>
            <svg
              width="1920"
              height="1080"
              style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
            >
              <SvgConnector
                x1={1200}
                y1={530}
                x2={960}
                y2={530}
                color={WB.emerald}
                label="SELECT full_name"
                labelDy={-22}
              />
              <SvgConnector
                x1={630}
                y1={530}
                x2={450}
                y2={530}
                color={step2 ? WB.amber : WB.cyan}
                label={step2 ? 'map both fields' : 'alias as "name"'}
                labelDy={-22}
              />
            </svg>

            <PostgresTableCard
              x={1490}
              y={530}
              width={570}
              badge="INTERNAL"
              tone="emerald"
              columns={[{ name: 'full_name', type: 'TEXT', tone: 'emerald' }]}
              rows={[
                {
                  id: 1,
                  cells: {
                    full_name: { value: "'Ada'", tone: 'emerald' },
                  },
                },
              ]}
            />

            <ServiceCard
              x={795}
              y={530}
              width={330}
              height={175}
              title="Users Service"
              subtitle={
                step2
                  ? 'name = row.full_name\nfull_name = row.full_name'
                  : 'name = row.full_name'
              }
              badge={step2 ? 'ADDITIVE' : 'ADAPTER'}
              tone={step2 ? 'amber' : 'cyan'}
            />

            {step1 ? (
              <ApiPayloadCard
                x={260}
                y={530}
                width={380}
                endpoint="GET /users/1"
                statusLabel="STABLE CONTRACT"
                tone="emerald"
                lines={[
                  { key: 'id', value: '1', tone: 'neutral' },
                  { key: 'name', value: '"Ada"', tone: 'emerald' },
                ]}
              />
            ) : (
              <ApiPayloadCard
                x={260}
                y={530}
                width={390}
                endpoint="GET /users/1"
                statusLabel="TEST CLIENTS FIRST"
                tone="amber"
                scale={additiveScale}
                lines={[
                  { key: 'id', value: '1', tone: 'neutral' },
                  { key: 'name', value: '"Ada"', tone: 'emerald' },
                  { key: 'full_name', value: '"Ada"', tone: 'amber' },
                ]}
              />
            )}
          </>
        ) : (
          /* Step 3: Versioned APIs coexisting until consumers migrate */
          <div style={{ transform: `scale(${versionScale})`, transformOrigin: 'center center' }}>
            <svg
              width="1920"
              height="1080"
              style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
            >
              <SvgConnector
                x1={560}
                y1={390}
                x2={790}
                y2={490}
                color={WB.cyan}
                label={`${v1Share}% traffic`}
                labelDy={-20}
              />
              <SvgConnector
                x1={560}
                y1={690}
                x2={790}
                y2={580}
                color={WB.indigo}
                label={`${v2Share}% traffic`}
                labelDy={24}
              />
              <SvgConnector
                x1={1130}
                y1={535}
                x2={1270}
                y2={535}
                color={WB.emerald}
                label="full_name"
                labelDy={-20}
              />
            </svg>

            <ApiPayloadCard
              x={340}
              y={390}
              width={440}
              endpoint="GET /v1/users/1"
              statusLabel="KEEP UNTIL DRAINED"
              tone="cyan"
              lines={[
                { key: 'id', value: '1', tone: 'neutral' },
                { key: 'name', value: '"Ada"', tone: 'cyan' },
              ]}
            />

            <ApiPayloadCard
              x={340}
              y={690}
              width={440}
              endpoint="GET /v2/users/1"
              statusLabel="NEW BREAKING CONTRACT"
              tone="indigo"
              lines={[
                { key: 'id', value: '1', tone: 'neutral' },
                { key: 'full_name', value: '"Ada"', tone: 'indigo' },
              ]}
            />

            <ServiceCard
              x={960}
              y={535}
              width={340}
              height={180}
              title="Users Service"
              subtitle="Serves /v1 and /v2 from the same backing data"
              badge="DUAL VERSION"
              tone="indigo"
            />

            <PostgresTableCard
              x={1555}
              y={535}
              width={560}
              badge="SINGLE SOURCE"
              tone="emerald"
              columns={[{ name: 'full_name', type: 'TEXT', tone: 'emerald' }]}
              rows={[
                {
                  id: 1,
                  cells: {
                    full_name: { value: "'Ada'", tone: 'emerald' },
                  },
                },
              ]}
            />

            <div
              style={{
                position: 'absolute',
                top: 230,
                left: 120,
                padding: '10px 18px',
                borderRadius: 12,
                backgroundColor: WB.surface,
                border: `1.5px solid ${WB.indigo}`,
                fontFamily: FONTS.mono,
                fontSize: 17,
                color: WB.indigoBright,
              }}
            >
              Retire /v1 only after consumer traffic reaches 0%
            </div>
          </div>
        )}

        <BottomCallout
          text={
            step1
              ? 'Read from the new column internally, but keep returning "name" until clients are ready.'
              : step2
                ? 'Adding "full_name" alongside "name"? Verify existing clients ignore unknown JSON fields.'
                : 'For breaking contract changes, run /v1 and /v2 in parallel until consumers migrate.'
          }
          tone={step3 ? 'indigo' : step2 ? 'amber' : 'emerald'}
        />
      </WhiteboardStage>
    </AbsoluteFill>
  );
};

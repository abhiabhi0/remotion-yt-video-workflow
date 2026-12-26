import React from 'react';
import { Easing, interpolate } from 'remotion';
import { ClubIllustration } from '../ClubIllustration';
import {
  ConnectionRail,
  OutcomeStamp,
  RpcCallArrow,
  ServiceNode,
} from '../DiagramPrimitives';
import { CLAMP, progressSec, springAtSec } from '../syncHelpers';
import { TechnicalStage } from '../TechnicalStage';
import { GRPC_COLORS, GRPC_FONTS, GRPC_SAFE } from '../theme';
import type { BeatRenderProps } from '../types';
import { WhiteboardQuestion, WhiteboardStage } from '../WhiteboardStage';

export const Act7RecapAndClosing: React.FC<BeatRenderProps> = ({
  beat,
  localFrame,
  absFrame,
}) => {
  const absSec = absFrame / 30;
  const fps = 30;

  if (beat.sceneId === '32-recap-whiteboard-build' || beat.sceneId === '33-recap-hold') {
    const isHold = beat.sceneId === '33-recap-hold';
    // Five spoken lines arrive between ~1181s (19:41) and ~1239s (20:39)
    const line1 = isHold ? 1 : progressSec(absSec, 1181.0, 1193.0);
    const line2 = isHold ? 1 : progressSec(absSec, 1194.0, 1200.5);
    const line3 = isHold ? 1 : progressSec(absSec, 1206.0, 1214.0);
    const line4 = isHold ? 1 : progressSec(absSec, 1214.8, 1223.5);
    const line5 = isHold ? 1 : progressSec(absSec, 1226.0, 1239.0);
    const completeBadge = isHold ? 1 : springAtSec(absFrame, fps, 1240.0);

    return (
      <WhiteboardStage chapterLabel="11. Completed Interview Whiteboard" residueOpacity={0.03}>
        <WhiteboardQuestion
          text="The Interview Answer — Whiteboard Blueprint"
          localFrame={isHold ? 30 : Math.max(0, absFrame - beat.startFrame)}
          top={96}
          fontSize={70}
          highlight="Whiteboard Blueprint"
        />

        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Left Whiteboard Box: 1. Where? */}
          <g transform="translate(134, 240)">
            <rect x={0} y={0} width={760} height={540} rx={20} fill={GRPC_COLORS.ivorySurface} stroke={GRPC_COLORS.callCyanInk} strokeWidth={4} />
            <text x={36} y={62} fill={GRPC_COLORS.callCyanInk} fontFamily={GRPC_FONTS.question} fontSize={42} fontWeight={800}>
              1. Where?
            </text>

            {/* Line 1a: Internal service-to-service */}
            <g opacity={line1}>
              <rect x={36} y={96} width={688} height={170} rx={14} fill="#F0FDFA" stroke={GRPC_COLORS.callCyanInk} strokeWidth={2.5} />
              <text x={60} y={142} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={30} fontWeight={700}>
                1. Internal service-to-service only
              </text>
              <text x={60} y={186} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.body} fontSize={26}>
                Multiplexed HTTP/2 + binary Protobuf
              </text>
              <text x={60} y={230} fill={GRPC_COLORS.denyRedInk} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
                ✗ Not direct browsers (HTTP/2 trailers)
              </text>
            </g>

            {/* Compact route diagram inside box 1 */}
            <g opacity={line2} transform="translate(36, 300)">
              <ServiceNode x={0} y={20} w={205} h={115} title="Gateway" subtitle="REST->gRPC" kind="gateway" ground="whiteboard" />
              <ServiceNode x={250} y={20} w={200} h={115} title="Order" subtitle="Client" kind="order" ground="whiteboard" />
              <ServiceNode x={490} y={20} w={200} h={115} title="Payment" subtitle="Server" kind="payment" ground="whiteboard" />
              <RpcCallArrow x1={208} y1={78} x2={246} y2={78} ground="whiteboard" />
              <ConnectionRail x1={454} y1={78} x2={486} y2={78} ground="whiteboard" />
            </g>
          </g>

          {/* Right Whiteboard Box: 2. How do services establish trust? */}
          <g transform="translate(946, 240)">
            <rect x={0} y={0} width={840} height={540} rx={20} fill={GRPC_COLORS.ivorySurface} stroke={GRPC_COLORS.connBlueInk} strokeWidth={4} />
            <text x={36} y={62} fill={GRPC_COLORS.connBlueInk} fontFamily={GRPC_FONTS.question} fontSize={42} fontWeight={800}>
              2. How do services establish trust?
            </text>

            {/* Line 2: Transport mTLS + rotation */}
            <g opacity={line2} transform="translate(36, 92)">
              <rect x={0} y={0} width={768} height={90} rx={12} fill="#EFF6FF" stroke={GRPC_COLORS.connBlueInk} strokeWidth={2} />
              <text x={24} y={38} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={28} fontWeight={700}>
                2. Transport: Mutual TLS + Auto-Rotation
              </text>
              <text x={24} y={72} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.mono} fontSize={21}>
                Strict peer verification (never InsecureSkipVerify)
              </text>
            </g>

            {/* Line 3: Metadata JWT / OAuth */}
            <g opacity={line3} transform="translate(36, 198)">
              <rect x={0} y={0} width={768} height={90} rx={12} fill="#FFFBEB" stroke={GRPC_COLORS.credAmberInk} strokeWidth={2} />
              <text x={24} y={38} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={28} fontWeight={700}>
                3. Application: JWT / OAuth 2.0 in Metadata
              </text>
              <text x={24} y={72} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.mono} fontSize={21}>
                Attached to outgoing RPC context
              </text>
            </g>

            {/* Line 4: Unary + Stream Interceptors */}
            <g opacity={line4} transform="translate(36, 304)">
              <rect x={0} y={0} width={768} height={90} rx={12} fill="#F0FDFA" stroke={GRPC_COLORS.callCyanInk} strokeWidth={2} />
              <text x={24} y={38} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={28} fontWeight={700}>
                4. Server: Both Unary & Stream Interceptors
              </text>
              <text x={24} y={72} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.mono} fontSize={21}>
                No unprotected streaming backdoors
              </text>
            </g>

            {/* Line 5: Native gRPC Status Codes */}
            <g opacity={line5} transform="translate(36, 410)">
              <rect x={0} y={0} width={768} height={96} rx={12} fill="#FEF2F2" stroke={GRPC_COLORS.denyRedInk} strokeWidth={2} />
              <text x={24} y={38} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={24} fontWeight={700}>
                5. Errors: 16 UNAUTHENTICATED · 7 PERMISSION_DENIED
              </text>
              <text x={24} y={74} fill={GRPC_COLORS.denyRedInk} fontFamily={GRPC_FONTS.mono} fontSize={21} fontWeight={700}>
                Native gRPC codes — never raw HTTP 401/403
              </text>
            </g>
          </g>

          {/* Clean completion stamp on hold */}
          {isHold && (
            <OutcomeStamp
              x={134}
              y={792}
              w={760}
              allowed
              code="INTERVIEW READY"
              reason="Wait — one final obscure vulnerability challenges this board..."
              ground="whiteboard"
              opacity={completeBadge}
            />
          )}
        </svg>
      </WhiteboardStage>
    );
  }

  if (beat.sceneId === '34-connection-hoarding-stream') {
    const restIn = springAtSec(absFrame, fps, 1277.0);
    const streamIn = springAtSec(absFrame, fps, 1291.5);
    const hoardGrow = progressSec(absSec, 1305.0, 1332.0, Easing.inOut(Easing.quad));
    const occupancyPct = Math.round(interpolate(hoardGrow, [0, 1], [18, 96], CLAMP));
    const pingPulse = (localFrame % 45) / 45;

    return (
      <TechnicalStage
        chapterLabel="12. The Final Challenge"
        sceneTitle="Connection Hoarding: 1 req/s Can Still Suffocate a Server"
        evidenceLabel="OWASP gRPC · Stream Resource Exhaustion"
        localFrame={localFrame}
        entryLineWipe
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Top: Traditional Volumetric Rate Limit */}
          <g transform="translate(150, 175)" opacity={restIn}>
            <rect x={0} y={0} width={1620} height={180} rx={16} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.connBlueLight} strokeWidth={2.5} />
            <text x={32} y={44} fill={GRPC_COLORS.connBlueLight} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={800}>
              TRADITIONAL RATE LIMIT · REQUESTS PER SECOND (RPS)
            </text>
            <text x={32} y={96} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={28} fontWeight={600}>
              100 new req/s → Blocked by volumetric rate limit.
            </text>
            <text x={32} y={140} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={700}>
              Attacker sends 1 request → Rate check says: ✓ 1 req/s (PASSES!)
            </text>
          </g>

          {/* Bottom: Long-Lived Streams inside Connections */}
          <g transform="translate(150, 385)" opacity={streamIn}>
            <rect x={0} y={0} width={1620} height={380} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.denyRed} strokeWidth={3} />
            <text x={32} y={44} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={800}>
              BIDIRECTIONAL STREAMING · LOW NEW CALL RATE vs. HIGH OCCUPANCY
            </text>

            {/* Blue paired connection rail housing multiple cyan streams */}
            <ConnectionRail x1={40} y1={96} x2={980} y2={96} label="LONG-LIVED CONNECTIONS" />
            {[0, 1, 2, 3, 4].map((idx) => {
              const sy = 142 + idx * 42;
              const active = hoardGrow > idx * 0.16;
              return (
                <g key={idx} opacity={active ? 1 : 0.15}>
                  <line x1={50} y1={sy} x2={970} y2={sy} stroke={GRPC_COLORS.callCyan} strokeWidth={3} />
                  <circle cx={50 + pingPulse * 920} cy={sy} r={6} fill={GRPC_COLORS.credAmberLight} />
                  <text x={60} y={sy - 8} fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={17}>
                    stream #{idx + 1} · tiny keepalive ping (open for days)
                  </text>
                </g>
              );
            })}

            {/* Conceptual Resource Occupancy Gauges (No fabricated telemetry) */}
            <g transform="translate(1040, 82)">
              <rect x={0} y={0} width={540} height={265} rx={14} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.denyRed} strokeWidth={2.5} />
              <text x={28} y={44} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={22} fontWeight={800}>
                CONCEPTUAL SERVER OCCUPANCY
              </text>

              <text x={28} y={92} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={24} fontWeight={600}>
                Memory Allocation (Conceptual)
              </text>
              <rect x={28} y={108} width={484} height={22} rx={8} fill={GRPC_COLORS.midnightBg} />
              <rect x={28} y={108} width={(484 * occupancyPct) / 100} height={22} rx={8} fill={occupancyPct > 75 ? GRPC_COLORS.denyRed : GRPC_COLORS.credAmberLight} />

              <text x={28} y={176} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={24} fontWeight={600}>
                Open File Descriptors (Conceptual)
              </text>
              <rect x={28} y={192} width={484} height={22} rx={8} fill={GRPC_COLORS.midnightBg} />
              <rect x={28} y={192} width={(484 * occupancyPct) / 100} height={22} rx={8} fill={occupancyPct > 75 ? GRPC_COLORS.denyRed : GRPC_COLORS.credAmberLight} />

              <text x={28} y={244} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={19}>
                Slow, silent suffocation — 1 stream ≠ 1 request/sec.
              </text>
            </g>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '35-club-callback-limits') {
    return (
      <ClubIllustration
        mode="callback"
        absFrame={absFrame}
        beatStartFrame={beat.startFrame}
      />
    );
  }

  // 36-closing-board-farewell
  const pillars = [
    {
      num: '01',
      title: 'ROUTE',
      color: GRPC_COLORS.callCyanInk,
      lines: ['Gateway translates REST', 'Internal HTTP/2 + Protobuf'],
    },
    {
      num: '02',
      title: 'IDENTITIES',
      color: GRPC_COLORS.connBlueInk,
      lines: ['2-way mTLS + auto-rotation', 'JWT / OAuth in metadata'],
    },
    {
      num: '03',
      title: 'DECISIONS',
      color: GRPC_COLORS.credAmberInk,
      lines: ['Unary + Stream interceptors', '16 UNAUTHENTICATED / 7 DENIED'],
    },
    {
      num: '04',
      title: 'STREAM LIMITS',
      color: GRPC_COLORS.denyRedInk,
      lines: ['Concurrent streams / client', 'Max stream duration policy'],
    },
  ];
  const boardIn = springAtSec(absFrame, fps, 1377.5);

  return (
    <WhiteboardStage chapterLabel="Complete Interview Board" residueOpacity={0.02}>
      <WhiteboardQuestion
        text="gRPC Auth: Route · Identities · Decisions · Limits"
        localFrame={Math.max(0, absFrame - beat.startFrame)}
        top={98}
        fontSize={68}
        highlight="gRPC Auth:"
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {pillars.map((p, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = GRPC_SAFE.marginX + col * 846;
          const y = 240 + row * 265;
          return (
            <g key={p.num} transform={`translate(${x}, ${y})`} opacity={boardIn}>
              <rect x={0} y={0} width={806} height={230} rx={18} fill={GRPC_COLORS.ivorySurface} stroke={p.color} strokeWidth={3.5} />
              <rect x={0} y={18} width={10} height={194} rx={5} fill={p.color} />
              <text x={36} y={56} fill={p.color} fontFamily={GRPC_FONTS.mono} fontSize={26} fontWeight={800}>
                {p.num} · {p.title}
              </text>
              <text x={36} y={118} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={34} fontWeight={700}>
                {p.lines[0]}
              </text>
              <text x={36} y={172} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.body} fontSize={31} fontWeight={500}>
                {p.lines[1]}
              </text>
            </g>
          );
        })}

        <g transform="translate(960, 812)" opacity={progressSec(absSec, 1388.0, 1393.5)}>
          <text x={0} y={0} textAnchor="middle" fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.question} fontSize={32} fontWeight={700}>
            Keep building. Keep questioning.
          </text>
        </g>
      </svg>
    </WhiteboardStage>
  );
};

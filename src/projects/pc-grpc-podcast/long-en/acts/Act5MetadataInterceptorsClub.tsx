import React from 'react';
import { interpolate } from 'remotion';
import { ClubIllustration } from '../ClubIllustration';
import {
  ConnectionRail,
  CredentialTicket,
  OutcomeStamp,
  RpcCallArrow,
  ServiceNode,
} from '../DiagramPrimitives';
import { progressSec, springAtSec } from '../syncHelpers';
import { TechnicalStage } from '../TechnicalStage';
import { GRPC_COLORS, GRPC_FONTS } from '../theme';
import type { BeatRenderProps } from '../types';

export const Act5MetadataInterceptorsClub: React.FC<BeatRenderProps> = ({
  beat,
  localFrame,
  absFrame,
}) => {
  const absSec = absFrame / 30;
  const fps = 30;

  if (beat.sceneId === '21-services-trust-not-user') {
    const channelOk = springAtSec(absFrame, fps, 613.2);
    const deleteCall = progressSec(absSec, 624.0, 629.0);
    const questionIn = springAtSec(absFrame, fps, 630.0);

    return (
      <TechnicalStage
        chapterLabel="7. Layer 2 · User Identity"
        sceneTitle="Services Trust Each Other — But Who Is the End User?"
        evidenceLabel="Order -> Payment · DeleteOrderHistory"
        localFrame={localFrame}
        entryLineWipe
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <ServiceNode x={170} y={350} w={300} h={165} title="Order" subtitle="Verified mTLS" kind="order" opacity={channelOk} />
          <ServiceNode x={1450} y={350} w={300} h={165} title="Payment" subtitle="Verified mTLS" kind="payment" opacity={channelOk} />

          <ConnectionRail x1={480} y1={432} x2={1440} y2={432} encrypted label="mTLS VERIFIED ✓" />

          {/* User delete action */}
          <g transform="translate(170, 175)" opacity={deleteCall}>
            <rect x={0} y={0} width={480} height={106} rx={14} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.callCyan} strokeWidth={2.5} />
            <text x={28} y={42} fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={21} fontWeight={700}>
              USER ACTION
            </text>
            <text x={28} y={80} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={28} fontWeight={700}>
              DeleteOrderHistory()
            </text>
          </g>

          <RpcCallArrow x1={480} y1={480} x2={1440} y2={480} progress={deleteCall} label="DeleteOrderHistory()" />

          <g transform="translate(560, 575)" opacity={questionIn}>
            <rect x={0} y={0} width={800} height={140} rx={16} fill="rgba(245, 158, 11, 0.14)" stroke={GRPC_COLORS.credAmberLight} strokeWidth={3} />
            <text x={400} y={56} textAnchor="middle" fill={GRPC_COLORS.credAmberLight} fontFamily={GRPC_FONTS.question} fontSize={38} fontWeight={800}>
              ? User Permission Still Open
            </text>
            <text x={400} y={102} textAnchor="middle" fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={27}>
              mTLS verifies the calling service, NOT the human user&apos;s authorization.
            </text>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '22-rpc-metadata-envelope') {
    const envIn = springAtSec(absFrame, fps, 650.0);
    const ticketAttach = progressSec(absSec, 667.5, 678.0);

    return (
      <TechnicalStage
        chapterLabel="7. Application Layer"
        sceneTitle="Opening the gRPC Envelope: Request Metadata"
        evidenceLabel="grpc.io/docs/guides/metadata"
        localFrame={localFrame}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Open RPC Envelope */}
          <g transform="translate(170, 195)" opacity={envIn}>
            <rect x={0} y={0} width={1040} height={530} rx={20} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.connBlueLight} strokeWidth={3.5} />
            <text x={36} y={52} fill={GRPC_COLORS.connBlueLight} fontFamily={GRPC_FONTS.mono} fontSize={25} fontWeight={700}>
              OUTGOING RPC CONTEXT ENVELOPE
            </text>

            {/* Top compartment: Request Metadata */}
            <rect x={36} y={84} width={968} height={195} rx={14} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.credAmberLight} strokeWidth={2.5} />
            <text x={60} y={128} fill={GRPC_COLORS.credAmberLight} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
              REQUEST METADATA (KEY-VALUE PAIRS · HTTP/2 HEADERS)
            </text>
            <CredentialTicket
              x={60}
              y={150}
              w={640}
              h={96}
              label="authorization: Bearer <redacted-jwt>"
              sublabel="Attached to outgoing context.Context"
              opacity={ticketAttach}
            />

            {/* Bottom compartment: Protobuf Binary Body */}
            <rect x={36} y={306} width={968} height={186} rx={14} fill={GRPC_COLORS.midnightBg} stroke={GRPC_COLORS.protoViolet} strokeWidth={2.5} />
            <text x={60} y={352} fill={GRPC_COLORS.protoViolet} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
              PROTOBUF BINARY PAYLOAD (UNCHANGED)
            </text>
            <text x={60} y={414} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={30}>
              0a 0c 6f 72 64 5f 38 34 39 32 ... (DeleteOrderHistoryReq)
            </text>
            <text x={60} y={460} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.body} fontSize={24}>
              Binary serialization stays pure — credentials ride cleanly in metadata.
            </text>
          </g>

          {/* Side comparison: REST Authorization Header */}
          <g transform="translate(1270, 240)" opacity={envIn}>
            <rect x={0} y={0} width={490} height={380} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.midnightBorder} strokeWidth={2.5} />
            <text x={32} y={54} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
              REST EQUIVALENT
            </text>
            <text x={32} y={120} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={25}>
              Authorization:
            </text>
            <text x={32} y={160} fill={GRPC_COLORS.credAmberLight} fontFamily={GRPC_FONTS.mono} fontSize={25}>
              Bearer eyJhbGci...
            </text>
            <line x1={32} y1={210} x2={458} y2={210} stroke={GRPC_COLORS.midnightBorder} strokeWidth={2} />
            <text x={32} y={266} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={27}>
              Functionally identical to HTTP headers, carried as HPACK-compressed HTTP/2 metadata.
            </text>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '23-oauth-flows-cron-vs-user') {
    const leftIn = springAtSec(absFrame, fps, 696.0);
    const rightIn = springAtSec(absFrame, fps, 705.5);

    return (
      <TechnicalStage
        chapterLabel="7. OAuth 2.0 Integration"
        sceneTitle="Machine Credentials vs. Delegated User Tokens"
        evidenceLabel="OneUptime OAuth 2.0 Guide"
        localFrame={localFrame}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Left: Scheduled Cron Job */}
          <g transform="translate(160, 205)" opacity={leftIn}>
            <rect x={0} y={0} width={760} height={510} rx={20} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.connBlueLight} strokeWidth={3} />
            <ServiceNode x={40} y={40} w={330} h={132} title="Scheduled Cron" subtitle="Nightly Reconciliation" kind="cron" />
            <CredentialTicket
              x={40}
              y={215}
              w={680}
              h={96}
              label="grant_type=client_credentials"
              sublabel="Machine identity · Service-to-Service Token"
            />
            <text x={40} y={376} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={29}>
              No human user present. The job authenticates as its own OAuth client identity.
            </text>
          </g>

          {/* Right: End User Delegated Token */}
          <g transform="translate(1000, 205)" opacity={rightIn}>
            <rect x={0} y={0} width={760} height={510} rx={20} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.callCyan} strokeWidth={3} />
            <ServiceNode x={40} y={40} w={330} h={132} title="Order -> Payment" subtitle="On Behalf of User" kind="order" />
            <CredentialTicket
              x={40}
              y={215}
              w={680}
              h={96}
              label="Delegated User JWT"
              sublabel="sub: user_42 · scope: orders:delete"
            />
            <text x={40} y={376} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={29}>
              Forwarded in gRPC metadata so Payment can enforce per-user permissions.
            </text>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '24-copy-paste-to-interceptor') {
    const collapse = progressSec(absSec, 742.0, 749.5);
    const handlers = ['DeleteOrderHistory', 'RefundPayment', 'ChargeCard', 'GetInvoice'];

    return (
      <TechnicalStage
        chapterLabel="8. Server-Side Validation"
        sceneTitle="Collapse Duplicated Auth Into One Interceptor Gate"
        evidenceLabel="Payment Service · 50 Endpoints"
        localFrame={localFrame}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Incoming DeleteOrderHistory call stays visible on the left */}
          <ServiceNode x={150} y={390} w={270} h={148} title="Order" subtitle="DeleteOrderHistory" kind="order" />
          <RpcCallArrow x1={430} y1={464} x2={565} y2={464} label="JWT in Metadata" />

          {/* Centralized Server Interceptor gate fading in */}
          <g transform="translate(575, 220)" opacity={collapse}>
            <rect x={0} y={0} width={300} height={490} rx={18} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.callCyan} strokeWidth={4} />
            <text x={150} y={62} textAnchor="middle" fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={800}>
              SERVER INTERCEPTOR
            </text>
            <text x={150} y={130} textAnchor="middle" fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
              1. Extract metadata
            </text>
            <text x={150} y={195} textAnchor="middle" fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
              2. Verify JWT sig
            </text>
            <text x={150} y={260} textAnchor="middle" fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
              3. Check expiry
            </text>
            <text x={150} y={325} textAnchor="middle" fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
              4. Validate roles
            </text>
            <OutcomeStamp x={-60} y={405} allowed code="SINGLE GATE" reason="Clean decoupled handlers" />
          </g>

          {/* 4 RPC handlers on the right */}
          {handlers.map((h, i) => {
            const hy = 200 + i * 135;
            const dupOpacity = 1 - collapse;
            return (
              <g key={h} transform={`translate(1040, ${hy})`}>
                <rect x={0} y={0} width={710} height={106} rx={14} fill={GRPC_COLORS.midnightSurface} stroke={i === 0 ? GRPC_COLORS.callCyan : GRPC_COLORS.midnightBorder} strokeWidth={2.5} />
                <text x={32} y={63} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={28} fontWeight={700}>
                  {h}()
                </text>
                {/* Duplicated copy-paste auth box fading out as it collapses */}
                <g opacity={dupOpacity} transform="translate(420, 18)">
                  <rect x={0} y={0} width={260} height={70} rx={10} fill="rgba(239, 68, 68, 0.18)" stroke={GRPC_COLORS.denyRed} strokeWidth={2} />
                  <text x={130} y={43} textAnchor="middle" fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={21} fontWeight={700}>
                    Copy-Pasted JWT?
                  </text>
                </g>
                <RpcCallArrow x1={-155} y1={53} x2={-8} y2={53} progress={collapse} />
              </g>
            );
          })}
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '25-club-bouncer-analogy') {
    return (
      <ClubIllustration
        mode="intro"
        absFrame={absFrame}
        beatStartFrame={beat.startFrame}
      />
    );
  }

  // 26-unary-vs-stream-trap
  const lanesIn = springAtSec(absFrame, fps, 802.0);
  const gapExposed = progressSec(absSec, 839.0, 847.0);
  const gapClosed = progressSec(absSec, 851.0, 857.5);
  const attackerX = interpolate(gapExposed, [0, 1], [380, 1340]);

  return (
    <TechnicalStage
      chapterLabel="8. The Interceptor Trap"
      sceneTitle="Unary vs. Streaming: Do Not Leave Streams Unprotected"
      evidenceLabel="pkg.go.dev/google.golang.org/grpc"
      localFrame={localFrame}
      entryLineWipe
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Top Lane: Unary RPCs */}
        <g transform="translate(150, 185)" opacity={lanesIn}>
          <rect x={0} y={0} width={1620} height={225} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.allowGreen} strokeWidth={2.5} />
          <text x={32} y={46} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={800}>
            LANE 1 · UNARY RPC (SINGLE REQUEST → RESPONSE)
          </text>
          <ServiceNode x={32} y={72} w={250} h={124} title="Client" subtitle="1 Call" kind="order" />
          <rect x={440} y={72} width={340} height={124} rx={14} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.allowGreen} strokeWidth={3} />
          <text x={610} y={124} textAnchor="middle" fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={800}>
            UnaryServerInterceptor
          </text>
          <text x={610} y={162} textAnchor="middle" fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={22}>
            Checks every call
          </text>
          <ServiceNode x={1310} y={72} w={270} h={124} title="Handler" subtitle="Protected ✓" kind="payment" />
          <RpcCallArrow x1={290} y1={134} x2={432} y2={134} />
          <RpcCallArrow x1={788} y1={134} x2={1300} y2={134} />
        </g>

        {/* Bottom Lane: Streaming RPCs */}
        <g transform="translate(150, 445)" opacity={lanesIn}>
          <rect
            x={0}
            y={0}
            width={1620}
            height={305}
            rx={18}
            fill={GRPC_COLORS.midnightSurface}
            stroke={gapClosed > 0.5 ? GRPC_COLORS.callCyan : GRPC_COLORS.denyRed}
            strokeWidth={3}
          />
          <text x={32} y={46} fill={gapClosed > 0.5 ? GRPC_COLORS.callCyan : GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={800}>
            LANE 2 · STREAMING RPC (CONTINUOUS OPEN STREAM)
          </text>

          <ServiceNode x={32} y={84} w={250} h={124} title={gapClosed > 0.5 ? 'Client' : 'Attacker'} subtitle="Opens Stream" kind="order" accent={gapClosed > 0.5 ? GRPC_COLORS.callCyan : GRPC_COLORS.denyRed} />

          {/* Stream Gate: Missing Gap -> Closed by StreamServerInterceptor */}
          {gapClosed < 0.5 ? (
            <g>
              <rect x={440} y={84} width={340} height={124} rx={14} fill="rgba(239, 68, 68, 0.14)" stroke={GRPC_COLORS.denyRed} strokeWidth={3} strokeDasharray="10 8" />
              <text x={610} y={136} textAnchor="middle" fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={800}>
                [ MISSING STREAM CHECK ]
              </text>
              <text x={610} y={172} textAnchor="middle" fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={22}>
                Bypasses unary-only auth!
              </text>
              <line x1={290} y1={146} x2={1300} y2={146} stroke={GRPC_COLORS.denyRed} strokeWidth={5} />
              <circle cx={attackerX} cy={146} r={14} fill={GRPC_COLORS.denyRed} />
            </g>
          ) : (
            <g>
              <rect x={440} y={84} width={340} height={124} rx={14} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.callCyan} strokeWidth={3.5} />
              <text x={610} y={132} textAnchor="middle" fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={800}>
                StreamServerInterceptor
              </text>
              <text x={610} y={168} textAnchor="middle" fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={22}>
                Checks at stream admission
              </text>
              <RpcCallArrow x1={290} y1={146} x2={432} y2={146} />
              <RpcCallArrow x1={788} y1={146} x2={1300} y2={146} label="Admitted Stream" />
            </g>
          )}

          <ServiceNode x={1310} y={84} w={270} h={124} title="Stream Handler" subtitle={gapClosed > 0.5 ? 'Admitted Once ✓' : 'Exposed!'} kind="payment" />

          {/* Crucial nuance: admission check vs ongoing messages */}
          <text x={32} y={266} fill={GRPC_COLORS.credAmberLight} fontFamily={GRPC_FONTS.mono} fontSize={22} fontWeight={600}>
            Note: Standard StreamServerInterceptor validates at stream creation — long streams may also need per-message checks.
          </text>
        </g>
      </svg>
    </TechnicalStage>
  );
};

import React from 'react';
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

export const Act6StatusCodesScaleProxy: React.FC<BeatRenderProps> = ({
  beat,
  localFrame,
  absFrame,
}) => {
  const absSec = absFrame / 30;
  const fps = 30;

  if (beat.sceneId === '27-expired-token-quiz') {
    const expiredTicket = springAtSec(absFrame, fps, 865.5);
    const http401 = springAtSec(absFrame, fps, 875.0);
    const cross401 = progressSec(absSec, 890.5, 898.0);
    const heldAnswer = progressSec(absSec, 905.0, 912.0);

    return (
      <TechnicalStage
        chapterLabel="9. Status Code Trap"
        sceneTitle="JWT Expired 5 Minutes Ago — What Do You Return?"
        evidenceLabel="Predict before the answer lands"
        localFrame={localFrame}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <CredentialTicket
            x={180}
            y={220}
            w={460}
            h={110}
            label="JWT (exp: -5 min)"
            sublabel="Cryptographically expired"
            expired
            opacity={expiredTicket}
          />

          <RpcCallArrow x1={655} y1={275} x2={895} y2={275} progress={http401} label="Interceptor" />

          {/* Crossed out HTTP 401 */}
          <g transform="translate(915, 195)" opacity={http401}>
            <rect x={0} y={0} width={820} height={180} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.denyRed} strokeWidth={3} />
            <text x={40} y={76} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={44} fontWeight={800}>
              HTTP 401 Unauthorized
            </text>
            <line
              x1={35}
              y1={62}
              x2={35 + 620 * cross401}
              y2={62}
              stroke={GRPC_COLORS.denyRed}
              strokeWidth={7}
            />
            <text x={40} y={136} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.body} fontSize={28} fontWeight={600}>
              Wrong layer — gRPC does NOT use HTTP status codes for RPC errors.
            </text>
          </g>

          {/* Mystery gRPC code box (answer intentionally delayed until Beat 28 at 929.3s!) */}
          <g transform="translate(360, 465)" opacity={heldAnswer}>
            <rect x={0} y={0} width={1200} height={240} rx={20} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.callCyan} strokeWidth={3} strokeDasharray="14 10" />
            <text x={600} y={96} textAnchor="middle" fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.question} fontSize={52} fontWeight={800}>
              gRPC Native Status Code = ?
            </text>
            <text x={600} y={162} textAnchor="middle" fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={30}>
              Which integer status code does OWASP specify for an invalid or expired token?
            </text>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '28-status-16-and-7') {
    // Strictly keyed to spoken arrival: 16 UNAUTHENTICATED at 929.3s; 7 PERMISSION_DENIED at 951.7s
    const code16Reveal = springAtSec(absFrame, fps, 929.3);
    const replayReadOnly = springAtSec(absFrame, fps, 935.5);
    const code7Reveal = springAtSec(absFrame, fps, 951.7);

    return (
      <TechnicalStage
        chapterLabel="9. Native gRPC Error Semantics"
        sceneTitle="Speak gRPC's Native Status Codes"
        evidenceLabel="grpc.io/docs/guides/status-codes · OWASP"
        localFrame={localFrame}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Row 1: 16 UNAUTHENTICATED */}
          <g transform="translate(150, 185)">
            <rect x={0} y={0} width={1620} height={265} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.denyRed} strokeWidth={3} />
            <CredentialTicket x={36} y={44} w={460} h={94} label="Expired / Missing JWT" sublabel="Caller identity unverified" expired />
            <RpcCallArrow x1={506} y1={91} x2={610} y2={91} />

            <g opacity={code16Reveal}>
              <rect x={625} y={32} width={955} height={198} rx={16} fill="rgba(239, 68, 68, 0.14)" stroke={GRPC_COLORS.denyRed} strokeWidth={3} />
              <text x={660} y={102} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={46} fontWeight={800}>
                16 UNAUTHENTICATED
              </text>
              <text x={660} y={154} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={29} fontWeight={600}>
                Missing, malformed, or expired credentials — cannot prove identity.
              </text>
              <text x={660} y={200} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={22}>
                (Rough REST analogy: HTTP 401)
              </text>
            </g>
          </g>

          {/* Row 2: Valid Read-Only Token Attempting Delete -> 7 PERMISSION_DENIED */}
          <g transform="translate(150, 485)" opacity={replayReadOnly}>
            <rect x={0} y={0} width={1620} height={265} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.credAmberLight} strokeWidth={3} />
            <CredentialTicket x={36} y={32} w={460} h={94} label="Valid JWT (role: read)" sublabel="Identity KNOWN · Scope lacks write" />
            <text x={36} y={182} fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={700}>
              RPC: DeleteDatabase()
            </text>
            <RpcCallArrow x1={506} y1={91} x2={610} y2={91} />

            <g opacity={code7Reveal}>
              <rect x={625} y={32} width={955} height={198} rx={16} fill="rgba(245, 158, 11, 0.14)" stroke={GRPC_COLORS.credAmberLight} strokeWidth={3} />
              <text x={660} y={102} fill={GRPC_COLORS.credAmberLight} fontFamily={GRPC_FONTS.mono} fontSize={46} fontWeight={800}>
                7 PERMISSION_DENIED
              </text>
              <text x={660} y={154} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={29} fontWeight={600}>
                Caller is authenticated, but lacks authorization for this RPC.
              </text>
              <text x={660} y={200} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={22}>
                (Rough REST analogy: HTTP 403)
              </text>
            </g>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '29-polyglot-bank-drift') {
    const services = [
      { lang: 'Go', sub: 'mTLS + JWT ✓', ok: true, x: 150 },
      { lang: 'Java', sub: 'mTLS + JWT ✓', ok: true, x: 565 },
      { lang: 'Python', sub: 'Buggy Interceptor!', ok: false, x: 980 },
      { lang: 'Node.js', sub: 'mTLS + JWT ✓', ok: true, x: 1395 },
    ];
    const gridIn = springAtSec(absFrame, fps, 976.0);
    const driftPulse = progressSec(absSec, 1004.5, 1012.5);

    return (
      <TechnicalStage
        chapterLabel="9. Polyglot Scale"
        sceneTitle="50 Services in 4 Languages: Duplicated Policy Drifts"
        evidenceLabel="Enterprise Bank · Weakest Link"
        localFrame={localFrame}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {services.map((s, idx) => {
            const fail = !s.ok && driftPulse > 0.2;
            return (
              <g key={s.lang} transform={`translate(${s.x}, 215)`} opacity={gridIn}>
                <rect
                  x={0}
                  y={0}
                  width={375}
                  height={375}
                  rx={18}
                  fill={fail ? 'rgba(239, 68, 68, 0.14)' : GRPC_COLORS.midnightSurface}
                  stroke={fail ? GRPC_COLORS.denyRed : GRPC_COLORS.connBlueLight}
                  strokeWidth={fail ? 4 : 2.5}
                />
                <text x={30} y={56} fill={fail ? GRPC_COLORS.denyRed : GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={800}>
                  SERVICE GROUP {idx + 1}
                </text>
                <text x={30} y={118} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.question} fontSize={50} fontWeight={800}>
                  {s.lang}
                </text>
                <text x={30} y={182} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.mono} fontSize={22}>
                  • Custom mTLS loader
                </text>
                <text x={30} y={222} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.mono} fontSize={22}>
                  • Custom JWT verifier
                </text>
                <text x={30} y={262} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.mono} fontSize={22}>
                  • Custom RBAC rules
                </text>
                <rect
                  x={30}
                  y={300}
                  width={315}
                  height={48}
                  rx={10}
                  fill={fail ? GRPC_COLORS.denyRed : GRPC_COLORS.allowGreen}
                  fillOpacity={0.18}
                />
                <text
                  x={187}
                  y={332}
                  textAnchor="middle"
                  fill={fail ? GRPC_COLORS.denyRed : GRPC_COLORS.allowGreen}
                  fontFamily={GRPC_FONTS.mono}
                  fontSize={21}
                  fontWeight={800}
                >
                  {fail ? '⛔ POLICY DRIFT' : s.sub}
                </text>
              </g>
            );
          })}

          <g transform="translate(260, 650)" opacity={driftPulse}>
            <rect x={0} y={0} width={1400} height={116} rx={14} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.denyRed} strokeWidth={2.5} />
            <text x={700} y={68} textAnchor="middle" fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.question} fontSize={36} fontWeight={700}>
              Whole system is only as strong as that one buggy Python service.
            </text>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '30-sidecar-vs-proxy-architecture') {
    const sidecarIn = springAtSec(absFrame, fps, 1044.5);
    const proxyIn = springAtSec(absFrame, fps, 1063.5);
    const flowIn = progressSec(absSec, 1076.0, 1096.0);

    return (
      <TechnicalStage
        chapterLabel="10. Scaling Architecture"
        sceneTitle="Istio Sidecar Mode vs. Centralized gRPC Security Proxy"
        evidenceLabel="istio.io · IJCA Aug 2025"
        localFrame={localFrame}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Top Half: Istio / Envoy (Sidecar Mode) */}
          <g transform="translate(150, 165)" opacity={sidecarIn}>
            <rect x={0} y={0} width={1620} height={240} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.credAmberLight} strokeWidth={2.5} />
            <text x={32} y={44} fill={GRPC_COLORS.credAmberLight} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={800}>
              OPTION A · ISTIO / ENVOY (SIDECAR MODE) — PER-POD PROXY OVERHEAD
            </text>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${40 + i * 390}, 70)`}>
                <rect x={0} y={0} width={350} height={138} rx={14} fill={GRPC_COLORS.midnightBg} stroke={GRPC_COLORS.midnightBorder} strokeWidth={2} />
                <rect x={16} y={24} width={145} height={90} rx={10} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.credAmberLight} strokeWidth={2} />
                <text x={88} y={64} textAnchor="middle" fill={GRPC_COLORS.credAmberLight} fontFamily={GRPC_FONTS.mono} fontSize={19} fontWeight={700}>
                  Envoy
                </text>
                <text x={88} y={92} textAnchor="middle" fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={16}>
                  Sidecar
                </text>
                <rect x={182} y={24} width={150} height={90} rx={10} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.connBlueLight} strokeWidth={2} />
                <text x={257} y={76} textAnchor="middle" fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={21} fontWeight={700}>
                  App #{i + 1}
                </text>
              </g>
            ))}
            <text x={1230} y={132} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
              High CPU, RAM &
            </text>
            <text x={1230} y={172} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
              mesh config overhead
            </text>
          </g>

          {/* Bottom Half: Proposed Centralized Security Proxy (IJCA 2025) */}
          <g transform="translate(150, 440)" opacity={proxyIn}>
            <rect x={0} y={0} width={1620} height={335} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.allowGreen} strokeWidth={3} />
            <text x={32} y={44} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={800}>
              OPTION B · CENTRALIZED gRPC SECURITY PROXY (IJCA PAPER)
            </text>

            <ServiceNode x={32} y={96} w={250} h={148} title="Clients" subtitle="mTLS + JWT" kind="order" />
            <RpcCallArrow x1={290} y1={170} x2={425} y2={170} progress={flowIn} />

            {/* Centralized Proxy */}
            <g transform="translate(435, 76)">
              <rect x={0} y={0} width={450} height={210} rx={16} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.callCyan} strokeWidth={3.5} />
              <text x={225} y={44} textAnchor="middle" fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={800}>
                gRPC SECURITY PROXY
              </text>
              <text x={28} y={94} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={25}>
                1. Terminates mTLS handshake
              </text>
              <text x={28} y={134} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={25}>
                2. Verifies JWT signature
              </text>
              <text x={28} y={174} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={25}>
                3. Enforces RBAC claims
              </text>
            </g>

            {/* Trust Boundary Line */}
            <line x1={945} y1={62} x2={945} y2={315} stroke={GRPC_COLORS.allowGreen} strokeWidth={3.5} strokeDasharray="10 8" />
            <text x={965} y={84} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={20} fontWeight={800}>
              TRUST BOUNDARY
            </text>

            {/* Separate persistent pre-warmed backend rail */}
            <ConnectionRail x1={895} y1={170} x2={1225} y2={170} progress={flowIn} label="PRE-WARMED gRPC" />
            <ServiceNode x={1235} y={96} w={345} h={148} title="Backend Svcs" subtitle="Pure Business Logic" kind="payment" accent={GRPC_COLORS.allowGreen} />
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  // 31-ijca-simulated-stress-test
  const attackIn = progressSec(absSec, 1117.5, 1127.0);
  const blockIn = springAtSec(absFrame, fps, 1128.0);
  const legitIn = progressSec(absSec, 1137.0, 1144.0);
  const tradeoffIn = progressSec(absSec, 1150.0, 1156.0);

  return (
    <TechnicalStage
      chapterLabel="10. Simulated Stress Test"
      sceneTitle="Edge Rejection Protects Backend Resources"
      evidenceLabel="IJCA Vol. 187 No. 28 (Aug 2025)"
      localFrame={localFrame}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Top traffic lane: 1 million unauthorized requests -> stopped at Proxy Edge */}
        <g transform="translate(150, 185)">
          <rect x={0} y={0} width={1620} height={225} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.denyRed} strokeWidth={2.5} />
          <text x={32} y={46} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={800}>
            SIMULATED ATTACK LANE · 1 MILLION UNAUTHORIZED REQUESTS · SIMULATED TEST
          </text>
          <rect x={32} y={82} width={450} height={106} rx={14} fill="rgba(239, 68, 68, 0.14)" stroke={GRPC_COLORS.denyRed} strokeWidth={2.5} opacity={attackIn} />
          <text x={257} y={132} textAnchor="middle" fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={28} fontWeight={800}>
            1,000,000 Invalid JWTs
          </text>
          <text x={257} y={168} textAnchor="middle" fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={20}>
            Simulated DDoS load
          </text>
          <RpcCallArrow x1={492} y1={135} x2={750} y2={135} progress={attackIn} />
          <OutcomeStamp
            x={765}
            y={103}
            w={460}
            allowed={false}
            code="REJECTED AT PROXY EDGE"
            reason="Zero DB lookups triggered"
            opacity={blockIn}
          />
        </g>

        {/* Bottom lane: Legitimate traffic preserved */}
        <g transform="translate(150, 445)" opacity={0.35 + 0.65 * legitIn}>
          <rect x={0} y={0} width={1620} height={215} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.allowGreen} strokeWidth={3} />
          <text x={32} y={46} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={800}>
            LEGITIMATE TRAFFIC LANE · PROTECTED BACKEND CAPACITY
          </text>
          <ServiceNode x={32} y={70} w={290} h={118} title="Valid Users" subtitle="Verified Tokens" kind="order" />
          <ServiceNode x={550} y={70} w={300} h={118} title="Security Proxy" subtitle="Edge Verified ✓" kind="proxy" accent={GRPC_COLORS.callCyan} />
          <ServiceNode x={1250} y={70} w={330} h={118} title="Backend Svcs" subtitle="Healthy Throughput" kind="payment" accent={GRPC_COLORS.allowGreen} />
          <RpcCallArrow x1={330} y1={129} x2={540} y2={129} />
          <ConnectionRail x1={860} y1={129} x2={1240} y2={129} label="WARMED CHANNEL" />
        </g>

        {/* Operational tradeoff note */}
        <g transform="translate(150, 695)" opacity={tradeoffIn}>
          <rect x={0} y={0} width={1620} height={88} rx={12} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.midnightBorder} strokeWidth={2} />
          <text x={810} y={54} textAnchor="middle" fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={27} fontWeight={600}>
            Architectural Trade-off: Marginal latency of one proxy hop vs. unified cross-language security policy.
          </text>
        </g>
      </svg>
    </TechnicalStage>
  );
};

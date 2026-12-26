import React from 'react';
import { interpolate } from 'remotion';
import {
  ConnectionRail,
  CredentialTicket,
  OutcomeStamp,
  RpcCallArrow,
  ServiceNode,
} from '../DiagramPrimitives';
import { CLAMP, progressSec, springAtSec } from '../syncHelpers';
import { TechnicalStage } from '../TechnicalStage';
import { GRPC_COLORS, GRPC_FONTS } from '../theme';
import type { BeatRenderProps } from '../types';
import { WhiteboardQuestion, WhiteboardStage } from '../WhiteboardStage';

export const Act4MtlsAndFridayPitfall: React.FC<BeatRenderProps> = ({
  beat,
  localFrame,
  absFrame,
}) => {
  const absSec = absFrame / 30;
  const fps = 30;

  if (beat.sceneId === '15-compromised-container') {
    const callTravel = progressSec(absSec, 390.0, 396.0);
    const freezeGlow = springAtSec(absFrame, fps, 397.5);
    const pulse = 0.7 + 0.3 * Math.sin(localFrame * 0.16);

    return (
      <TechnicalStage
        chapterLabel="5. Layer 1 · Transport Security"
        sceneTitle="Crossing the Internal Boundary: Who Is on the Other End?"
        evidenceLabel="Order -> Payment"
        localFrame={localFrame}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <ServiceNode x={180} y={330} w={320} h={170} title="Order" subtitle="gRPC Caller" kind="order" />
          <ServiceNode x={1400} y={240} w={320} h={170} title="Payment" subtitle="Genuine Pod" kind="payment" />

          {/* Spoofed / compromised container beside Payment */}
          <g opacity={freezeGlow}>
            <ServiceNode
              x={1400}
              y={470}
              w={320}
              h={170}
              title="Payment?"
              subtitle="Compromised Container"
              kind="service"
              accent={GRPC_COLORS.denyRed}
              badge="ROGUE"
            />
          </g>

          {/* Cyan arrow stops just before contact */}
          <RpcCallArrow
            x1={510}
            y1={415}
            x2={1220}
            y2={415}
            progress={callTravel}
            label="ChargeCard()"
          />

          <g transform="translate(1245, 415)" opacity={freezeGlow * pulse}>
            <circle cx={0} cy={0} r={44} fill="rgba(245, 158, 11, 0.2)" stroke={GRPC_COLORS.credAmberLight} strokeWidth={4} />
            <text x={0} y={16} textAnchor="middle" fill={GRPC_COLORS.credAmberLight} fontFamily={GRPC_FONTS.question} fontSize={48} fontWeight={800}>
              ?
            </text>
          </g>

          <g transform="translate(260, 690)" opacity={progressSec(absSec, 405.5, 410.0)}>
            <rect x={0} y={0} width={1400} height={106} rx={14} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.credAmberLight} strokeWidth={2.5} />
            <text x={700} y={64} textAnchor="middle" fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.question} fontSize={36} fontWeight={700}>
              Answer: Enforce Mutual TLS (mTLS) — a cryptographic two-way street
            </text>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '16-one-way-vs-mtls') {
    const showBank = absSec < 436.0;
    const bankCert = springAtSec(absFrame, fps, 417.0);
    const mtlsIn = springAtSec(absFrame, fps, 436.5);
    const bothVerified = progressSec(absSec, 449.0, 456.0);

    if (showBank) {
      return (
        <WhiteboardStage chapterLabel="Analogy: Standard 1-Way TLS">
          <WhiteboardQuestion
            text="Banking Website = 1-Way Street"
            localFrame={Math.max(0, absFrame - beat.startFrame)}
            top={100}
            fontSize={76}
            highlight="1-Way Street"
          />
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <ServiceNode x={200} y={350} w={340} h={160} title="Your Browser" subtitle="Anonymous Client" kind="browser" ground="whiteboard" />
            <ServiceNode x={1380} y={350} w={340} h={160} title="Bank Server" subtitle="Presents Cert" kind="payment" ground="whiteboard" />

            <ConnectionRail x1={550} y1={430} x2={1370} y2={430} encrypted label="TLS Encrypted" ground="whiteboard" />

            {/* Bank cert moves left toward browser */}
            <CredentialTicket
              x={840}
              y={260}
              label="Bank X.509 Cert"
              sublabel="Server Verified ✓"
              ground="whiteboard"
              opacity={bankCert}
            />

            <OutcomeStamp
              x={200}
              y={585}
              allowed={false}
              code="CLIENT ANONYMOUS"
              reason="Browser sends NO certificate back"
              ground="whiteboard"
              opacity={progressSec(absSec, 424.0, 428.0)}
            />
          </svg>
        </WhiteboardStage>
      );
    }

    return (
      <TechnicalStage
        chapterLabel="5. Layer 1 · Mutual TLS"
        sceneTitle="2-Way Street: Both Order and Payment Prove Identity"
        evidenceLabel="grpc.io/docs/guides/auth"
        localFrame={Math.max(0, absFrame - Math.round(436 * fps))}
        entryLineWipe
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <ServiceNode x={160} y={330} w={320} h={165} title="Order" subtitle="Client Identity" kind="order" opacity={mtlsIn} />
          <ServiceNode x={1440} y={330} w={320} h={165} title="Payment" subtitle="Server Identity" kind="payment" opacity={mtlsIn} />

          {/* Two-way X.509 tickets */}
          <CredentialTicket x={560} y={240} w={310} h={84} label="Order X.509 Cert" sublabel="Signed by Internal CA" opacity={mtlsIn} />
          <CredentialTicket x={1050} y={240} w={310} h={84} label="Payment X.509 Cert" sublabel="Signed by Internal CA" opacity={mtlsIn} />

          {/* Paired blue encrypted connection locks */}
          <ConnectionRail
            x1={490}
            y1={420}
            x2={1430}
            y2={420}
            progress={bothVerified}
            encrypted
            label="mTLS ENCRYPTED CHANNEL"
          />

          <OutcomeStamp
            x={510}
            y={530}
            allowed
            code="MUTUAL IDENTITY VERIFIED"
            reason="Both certificates checked before 1st app byte"
            opacity={bothVerified}
          />

          <text x={960} y={760} textAnchor="middle" fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={23} opacity={bothVerified}>
            Note: A certificate verifies transport identity, not workload integrity.
          </text>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '17-cert-rotation-scale') {
    const podsIn = springAtSec(absFrame, fps, 464.5);
    const loopPhase = (localFrame * 0.012) % 1;
    const ttlPct = Math.max(0, 1 - loopPhase);
    const expiring = ttlPct < 0.25;

    return (
      <TechnicalStage
        chapterLabel="5. Operational Reality"
        sceneTitle="100 Ephemeral Microservices = Thousands of Expiring Certs"
        evidenceLabel="OWASP gRPC · Short-Lived Certs"
        localFrame={localFrame}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Top: Scaling Kubernetes replicas */}
          <g opacity={podsIn}>
            <text x={150} y={190} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
              AUTOSCALING REPLICAS (EPHEMERAL PODS)
            </text>
            {[0, 1, 2, 3, 4].map((i) => {
              const bob = Math.sin(localFrame * 0.06 + i * 1.1) * 6;
              return (
                <g key={i} transform={`translate(${150 + i * 330}, ${216 + bob})`}>
                  <rect x={0} y={0} width={295} height={116} rx={14} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.connBlueLight} strokeWidth={2.5} />
                  <text x={24} y={48} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={700}>
                    pod-{i + 1}
                  </text>
                  <text x={24} y={88} fill={GRPC_COLORS.credAmberLight} fontFamily={GRPC_FONTS.mono} fontSize={20}>
                    cert #{1040 + i} · key isolated
                  </text>
                </g>
              );
            })}
          </g>

          {/* Bottom: Automated Rotation Lifecycle */}
          <g transform="translate(150, 410)" opacity={progressSec(absSec, 480.0, 486.0)}>
            <rect x={0} y={0} width={1620} height={350} rx={20} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.midnightBorder} strokeWidth={2.5} />
            <text x={40} y={52} fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={700}>
              CERTIFICATE ROTATION LOOP (NO PRIVATE KEY EXPOSURE)
            </text>

            <ServiceNode x={48} y={96} w={270} h={132} title="Internal CA" subtitle="Signs Public Cert" kind="ca" />
            <RpcCallArrow x1={326} y1={162} x2={446} y2={162} label="Issue" />

            <CredentialTicket
              x={456}
              y={114}
              w={340}
              h={96}
              label={expiring ? 'Cert Gen N+1' : 'Cert Gen N'}
              sublabel={`TTL ${Math.round(ttlPct * 24)}h remaining`}
              expired={expiring}
            />

            {/* TTL Bar */}
            <rect x={456} y={230} width={340} height={16} rx={8} fill={GRPC_COLORS.midnightBg} />
            <rect
              x={456}
              y={230}
              width={340 * ttlPct}
              height={16}
              rx={8}
              fill={expiring ? GRPC_COLORS.denyRed : GRPC_COLORS.allowGreen}
            />

            <RpcCallArrow x1={806} y1={162} x2={936} y2={162} label="Hot Swap" />

            <ServiceNode x={946} y={96} w={310} h={132} title="Order / Pod" subtitle="Private Key Stays Local" kind="order" />
            <OutcomeStamp
              x={1160}
              y={254}
              allowed
              code="ZERO DOWNTIME"
              reason="Automated rotation before expiry"
            />
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '18-friday-5pm-error') {
    const deskIn = springAtSec(absFrame, fps, 511.0);
    const clockTick = progressSec(absSec, 535.0, 541.5);
    const errIn = springAtSec(absFrame, fps, 531.0);
    const minuteAngle = interpolate(clockTick, [0, 1], [270, 360], CLAMP);

    return (
      <WhiteboardStage chapterLabel="Production Friction · Friday 5 PM">
        <WhiteboardQuestion
          text="5:00 PM Friday: The Local Cert Error"
          localFrame={Math.max(0, absFrame - beat.startFrame)}
          top={100}
          fontSize={76}
          highlight="5:00 PM Friday"
          highlightColor={GRPC_COLORS.denyRedInk}
        />

        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Wall Clock ticking to 5:00 PM */}
          <g transform="translate(320, 440)" opacity={deskIn}>
            <circle cx={0} cy={0} r={130} fill={GRPC_COLORS.ivorySurface} stroke={GRPC_COLORS.navyInk} strokeWidth={6} />
            {/* Hour hand at 5 */}
            <line x1={0} y1={0} x2={38} y2={62} stroke={GRPC_COLORS.navyInk} strokeWidth={8} strokeLinecap="round" />
            {/* Minute hand sweeping to 12 */}
            <line
              x1={0}
              y1={0}
              x2={Math.sin((minuteAngle * Math.PI) / 180) * 92}
              y2={-Math.cos((minuteAngle * Math.PI) / 180) * 92}
              stroke={GRPC_COLORS.denyRedInk}
              strokeWidth={6}
              strokeLinecap="round"
            />
            <circle cx={0} cy={0} r={8} fill={GRPC_COLORS.navyInk} />
            <rect x={-95} y={154} width={190} height={48} rx={10} fill="#FEF2F2" stroke={GRPC_COLORS.denyRedInk} strokeWidth={2.5} />
            <text x={0} y={187} textAnchor="middle" fill={GRPC_COLORS.denyRedInk} fontFamily={GRPC_FONTS.mono} fontSize={26} fontWeight={800}>
              FRI 5:00 PM
            </text>
          </g>

          {/* Developer Laptop + Docker Terminal Error */}
          <g transform="translate(620, 290)" opacity={errIn}>
            <rect x={0} y={0} width={1140} height={390} rx={18} fill={GRPC_COLORS.midnightBg} stroke={GRPC_COLORS.denyRedInk} strokeWidth={4} />
            <rect x={0} y={0} width={1140} height={54} rx={18} fill={GRPC_COLORS.midnightElevated} />
            <text x={32} y={36} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={22}>
              local-docker · order-service → payment-service:50051
            </text>
            <text x={36} y={134} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={32} fontWeight={700}>
              rpc error: code = Unavailable
            </text>
            <text x={36} y={190} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={30} fontWeight={600}>
              desc = connection error: tls: failed to verify cert:
            </text>
            <text x={36} y={244} fill={GRPC_COLORS.credAmberLight} fontFamily={GRPC_FONTS.mono} fontSize={32} fontWeight={800}>
              x509: certificate signed by unknown authority
            </text>
            <text x={36} y={336} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.body} fontSize={27}>
              Self-signed local cert with no corporate Root CA access...
            </text>
          </g>
        </svg>
      </WhiteboardStage>
    );
  }

  if (beat.sceneId === '19-insecure-skip-verify') {
    const codeIn = springAtSec(absFrame, fps, 546.5);
    const strikeIn = progressSec(absSec, 555.5, 560.0);
    const mitmIn = progressSec(absSec, 573.0, 583.0);

    return (
      <TechnicalStage
        chapterLabel="6. The Production Pitfall"
        sceneTitle="InsecureSkipVerify: true Renders mTLS Worthless"
        evidenceLabel="pkg.go.dev/crypto/tls#Config · StackHawk"
        localFrame={localFrame}
        entryLineWipe
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Code review finding block */}
          <g transform="translate(160, 175)" opacity={codeIn}>
            <rect x={0} y={0} width={1600} height={225} rx={16} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.denyRed} strokeWidth={3} />
            <text x={36} y={48} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={800}>
              PR REVIEW FINDING · CRITICAL SECURITY BLOCKER
            </text>
            <text x={36} y={114} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={36} fontWeight={700}>
              {'tlsCfg := &tls.Config{ '}
              <tspan fill={GRPC_COLORS.denyRed}>InsecureSkipVerify: true</tspan>
              {' }'}
            </text>
            {/* Crossed out red line */}
            <line
              x1={515}
              y1={103}
              x2={515 + 545 * strikeIn}
              y2={103}
              stroke={GRPC_COLORS.denyRed}
              strokeWidth={6}
            />
            <text x={36} y={180} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={27}>
              Traffic stays encrypted, yet the client accepts ANY certificate — chain & hostname verification disabled.
            </text>
          </g>

          {/* MitM Interception diagram */}
          <g opacity={mitmIn}>
            <ServiceNode x={160} y={470} w={290} h={150} title="Order" subtitle="Skips Verify" kind="order" />
            <ServiceNode x={815} y={470} w={290} h={150} title="Attacker" subtitle="Fake Cert Accepted" kind="service" accent={GRPC_COLORS.denyRed} badge="MitM" />
            <ServiceNode x={1470} y={470} w={290} h={150} title="Payment" subtitle="Target Server" kind="payment" />

            <ConnectionRail x1={460} y1={545} x2={805} y2={545} encrypted />
            <ConnectionRail x1={1115} y1={545} x2={1460} y2={545} encrypted />
            <OutcomeStamp x={750} y={665} allowed={false} code="CHAIN BYPASSED" reason="Encrypted tunnel to the wrong peer" />
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  // 20-mtls-verified-resolution
  const leftIn = springAtSec(absFrame, fps, 589.0);
  const rightIn = springAtSec(absFrame, fps, 596.0);

  return (
    <TechnicalStage
      chapterLabel="6. Interview-Ready Fix"
      sceneTitle="Enforce Strict Automated Verification"
      evidenceLabel="crypto/tls + Automated Rotation"
      localFrame={localFrame}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Left: Vulnerable shortcut */}
        <g transform="translate(150, 210)" opacity={leftIn}>
          <rect x={0} y={0} width={760} height={500} rx={20} fill="rgba(239, 68, 68, 0.08)" stroke={GRPC_COLORS.denyRed} strokeWidth={3} />
          <text x={38} y={64} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={26} fontWeight={800}>
            DO NOT SHIP
          </text>
          <text x={38} y={136} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={34} fontWeight={700}>
            InsecureSkipVerify: true
          </text>
          <text x={38} y={210} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={30}>
            • Accepts self-signed / rogue certs
          </text>
          <text x={38} y={265} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={30}>
            • Silently ships Friday workaround
          </text>
          <OutcomeStamp x={38} y={370} allowed={false} code="STOP · UNVERIFIED PEER" reason="mTLS mathematically defeated" />
        </g>

        {/* Right: Production Verification */}
        <g transform="translate(1010, 210)" opacity={rightIn}>
          <rect x={0} y={0} width={760} height={500} rx={20} fill="rgba(34, 197, 94, 0.08)" stroke={GRPC_COLORS.allowGreen} strokeWidth={3} />
          <text x={38} y={64} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={26} fontWeight={800}>
            PRODUCTION STANDARD
          </text>
          <text x={38} y={136} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={32} fontWeight={700}>
            RootCAs + SAN + Auto-Rotation
          </text>
          <text x={38} y={210} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={30}>
            • Trusted CA pool (local dev & prod)
          </text>
          <text x={38} y={265} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={30}>
            • Strict hostname / SAN identity check
          </text>
          <OutcomeStamp x={38} y={370} allowed code="VERIFIED PEER" reason="Short-lived certs auto-rotated" />
        </g>
      </svg>
    </TechnicalStage>
  );
};

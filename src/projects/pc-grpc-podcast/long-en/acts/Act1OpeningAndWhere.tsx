import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  ConnectionRail,
  CredentialTicket,
  OutcomeStamp,
  RpcCallArrow,
  ServiceNode,
} from '../DiagramPrimitives';
import { CLAMP, progressSec, springAtSec } from '../syncHelpers';
import { GRPC_COLORS, GRPC_FONTS, GRPC_SAFE } from '../theme';
import type { BeatRenderProps } from '../types';
import { DrawnPath, WhiteboardQuestion, WhiteboardStage } from '../WhiteboardStage';

export const Act1OpeningAndWhere: React.FC<BeatRenderProps> = ({
  beat,
  absFrame,
}) => {
  const absSec = absFrame / 30;
  const fps = 30;

  if (beat.sceneId === '01-wiped-board') {
    const sweep = progressSec(absSec, 1.2, 8.8, Easing.inOut(Easing.cubic));
    const eraserX = interpolate(sweep, [0, 1], [320, 1480]);
    const eraserY = 390 + Math.sin(sweep * Math.PI * 5) * 44;
    const oldSketchClip = interpolate(sweep, [0, 1], [0, 100]);
    const trayShow = progressSec(absSec, 7.5, 10.5);

    return (
      <WhiteboardStage residueOpacity={0.07 + 0.08 * sweep}>
        {/* Close-up perspective whiteboard frame */}
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Old faint architecture sketch being erased from left to right */}
          <defs>
            <clipPath id="erase-clip">
              <rect x={134 + (1652 * oldSketchClip) / 100} y={100} width={1700} height={680} />
            </clipPath>
          </defs>

          <g clipPath="url(#erase-clip)" opacity={0.48}>
            <rect
              x={310}
              y={220}
              width={320}
              height={160}
              rx={16}
              fill="none"
              stroke={GRPC_COLORS.navyInk}
              strokeWidth={5}
            />
            <text
              x={470}
              y={312}
              textAnchor="middle"
              fill={GRPC_COLORS.navyInk}
              fontFamily={GRPC_FONTS.mono}
              fontSize={34}
              fontWeight={600}
            >
              REST / Monolith
            </text>
            <path
              d="M 630 300 C 780 300 840 300 980 300"
              stroke={GRPC_COLORS.navyInk}
              strokeWidth={5}
              strokeDasharray="14 10"
              fill="none"
            />
            <rect
              x={980}
              y={220}
              width={360}
              height={160}
              rx={16}
              fill="none"
              stroke={GRPC_COLORS.navyInk}
              strokeWidth={5}
            />
            <text
              x={1160}
              y={312}
              textAnchor="middle"
              fill={GRPC_COLORS.navyInk}
              fontFamily={GRPC_FONTS.mono}
              fontSize={34}
              fontWeight={600}
            >
              Legacy Auth DB
            </text>
            <path
              d="M 470 380 L 470 500 L 1160 500 L 1160 380"
              stroke={GRPC_COLORS.navyInk}
              strokeWidth={4}
              fill="none"
            />
          </g>

          {/* Felt eraser sweeping across */}
          <g
            transform={`translate(${eraserX}, ${eraserY}) rotate(-6)`}
            opacity={interpolate(absSec, [8.8, 10.6], [1, 0.25], CLAMP)}
          >
            <rect
              x={-110}
              y={-52}
              width={220}
              height={104}
              rx={14}
              fill="#1E293B"
              stroke={GRPC_COLORS.navyInk}
              strokeWidth={4}
            />
            <rect x={-96} y={32} width={192} height={24} rx={6} fill="#64748B" />
            <rect x={-70} y={-28} width={140} height={18} rx={4} fill="#334155" />
          </g>

          {/* Bottom whiteboard marker tray (above caption zone y=864) */}
          <g opacity={trayShow} transform="translate(260, 770)">
            <rect
              x={0}
              y={0}
              width={1400}
              height={24}
              rx={8}
              fill="#D8CEB8"
              stroke="#B8AC92"
              strokeWidth={2}
            />
            {/* Resting navy marker */}
            <g transform="translate(880, -24)">
              <rect x={0} y={0} width={196} height={26} rx={6} fill="#FFFFFF" stroke={GRPC_COLORS.navyInk} strokeWidth={2.5} />
              <rect x={152} y={0} width={48} height={26} rx={5} fill={GRPC_COLORS.navyInk} />
              <rect x={28} y={7} width={96} height={12} rx={3} fill={GRPC_COLORS.callCyanInk} />
            </g>
          </g>
        </svg>

        <div
          style={{
            position: 'absolute',
            left: GRPC_SAFE.marginX,
            top: 112,
            opacity: progressSec(absSec, 0.4, 2.0),
            fontFamily: GRPC_FONTS.mono,
            fontSize: 30,
            fontWeight: 600,
            color: GRPC_COLORS.navyMuted,
            letterSpacing: '0.04em',
          }}
        >
          PRINCIPAL ENGINEERING INTERVIEW · FINAL ROUND
        </div>
      </WhiteboardStage>
    );
  }

  if (beat.sceneId === '02-interviewer-table') {
    const tableIn = springAtSec(absFrame, fps, 12.6);
    const leanIn = progressSec(absSec, 13.0, 17.0);
    const stakesLeft = springAtSec(absFrame, fps, 18.2);
    const stakesRight = springAtSec(absFrame, fps, 23.5);

    return (
      <WhiteboardStage chapterLabel="Interview Room" residueOpacity={0.05}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Clean empty whiteboard mounted on back wall */}
          <g transform="translate(360, 120)" opacity={tableIn}>
            <rect
              x={0}
              y={0}
              width={1200}
              height={420}
              rx={16}
              fill={GRPC_COLORS.ivorySurface}
              stroke={GRPC_COLORS.navyInk}
              strokeWidth={5}
            />
            <text
              x={600}
              y={220}
              textAnchor="middle"
              fill={GRPC_COLORS.navyMuted}
              fontFamily={GRPC_FONTS.mono}
              fontSize={32}
              opacity={0.45}
            >
              [ EMPTY WHITEBOARD ]
            </text>
          </g>

          {/* Interview table & interviewer leaning across */}
          <g
            transform={`translate(960, ${670 - leanIn * 14})`}
            opacity={tableIn}
          >
            {/* Interviewer silhouette */}
            <circle cx={0} cy={-86} r={42} fill={GRPC_COLORS.navyInk} />
            <path
              d="M -92 42 C -92 -22 -48 -36 0 -36 C 48 -36 92 -22 92 42 Z"
              fill={GRPC_COLORS.navyInk}
            />
            {/* Table surface */}
            <rect
              x={-480}
              y={42}
              width={960}
              height={28}
              rx={10}
              fill="#D4C7AD"
              stroke={GRPC_COLORS.navyInk}
              strokeWidth={3.5}
            />
          </g>

          {/* Stakes callouts — no full question revealed yet */}
          <g transform="translate(150, 560)" opacity={stakesLeft}>
            <rect
              x={0}
              y={0}
              width={440}
              height={110}
              rx={14}
              fill={GRPC_COLORS.ivorySurface}
              stroke={GRPC_COLORS.denyRedInk}
              strokeWidth={3}
            />
            <text x={28} y={44} fill={GRPC_COLORS.denyRedInk} fontFamily={GRPC_FONTS.mono} fontSize={22} fontWeight={700}>
              NOT ENOUGH
            </text>
            <text x={28} y={84} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={32} fontWeight={600}>
              Sunday Medium articles
            </text>
          </g>

          <g transform="translate(1330, 560)" opacity={stakesRight}>
            <rect
              x={0}
              y={0}
              width={440}
              height={110}
              rx={14}
              fill={GRPC_COLORS.ivorySurface}
              stroke={GRPC_COLORS.callCyanInk}
              strokeWidth={3}
            />
            <text x={28} y={44} fill={GRPC_COLORS.callCyanInk} fontFamily={GRPC_FONTS.mono} fontSize={22} fontWeight={700}>
              INTERVIEW SIGNAL
            </text>
            <text x={28} y={84} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={32} fontWeight={600}>
              Real production scars
            </text>
          </g>
        </svg>
      </WhiteboardStage>
    );
  }

  if (beat.sceneId === '03-two-questions') {
    const grpcInk = progressSec(absSec, 32.9, 34.4);
    const box1 = springAtSec(absFrame, fps, 33.8);
    const box2 = springAtSec(absFrame, fps, 36.2);
    const scarsNote = progressSec(absSec, 48.0, 52.0);

    return (
      <WhiteboardStage chapterLabel="The Whiteboard Prompt" residueOpacity={0.04}>
        <WhiteboardQuestion
          text="Where do you use gRPC, and how do you handle auth?"
          localFrame={Math.max(0, absFrame - Math.round(32.81 * fps))}
          top={108}
          fontSize={82}
          highlight="gRPC"
        />

        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Fresh ink gRPC badge */}
          <g transform="translate(134, 330)" opacity={grpcInk}>
            <rect
              x={0}
              y={0}
              width={780}
              height={420}
              rx={20}
              fill={GRPC_COLORS.ivorySurface}
              stroke={GRPC_COLORS.navyInk}
              strokeWidth={4}
              strokeDasharray="16 10"
              opacity={box1}
            />
            <text
              x={36}
              y={66}
              fill={GRPC_COLORS.callCyanInk}
              fontFamily={GRPC_FONTS.question}
              fontSize={46}
              fontWeight={800}
            >
              1. Where?
            </text>
            <text
              x={36}
              y={114}
              fill={GRPC_COLORS.navyMuted}
              fontFamily={GRPC_FONTS.body}
              fontSize={30}
              fontWeight={500}
            >
              Browser vs. Gateway vs. Internal Mesh
            </text>
            <DrawnPath
              d="M 48 185 H 640 M 48 250 H 580 M 48 315 H 510"
              length={1800}
              progress={box1 * 0.6}
              stroke={GRPC_COLORS.ivoryLine}
              strokeWidth={6}
            />
            <text
              x={390}
              y={378}
              textAnchor="middle"
              fill={GRPC_COLORS.navyMuted}
              fontFamily={GRPC_FONTS.mono}
              fontSize={24}
              opacity={0.7}
            >
              [ RESERVED FOR RECAP · 19:39 ]
            </text>
          </g>

          <g transform="translate(1006, 330)" opacity={box2}>
            <rect
              x={0}
              y={0}
              width={780}
              height={420}
              rx={20}
              fill={GRPC_COLORS.ivorySurface}
              stroke={GRPC_COLORS.navyInk}
              strokeWidth={4}
              strokeDasharray="16 10"
            />
            <text
              x={36}
              y={66}
              fill={GRPC_COLORS.connBlueInk}
              fontFamily={GRPC_FONTS.question}
              fontSize={36}
              fontWeight={800}
            >
              2. How do services establish trust?
            </text>
            <text
              x={36}
              y={114}
              fill={GRPC_COLORS.navyMuted}
              fontFamily={GRPC_FONTS.body}
              fontSize={30}
              fontWeight={500}
            >
              Transport mTLS · Metadata · Interceptors · Codes
            </text>
            <DrawnPath
              d="M 48 185 H 660 M 48 250 H 610 M 48 315 H 550"
              length={1800}
              progress={box2 * 0.6}
              stroke={GRPC_COLORS.ivoryLine}
              strokeWidth={6}
            />
            <text
              x={390}
              y={378}
              textAnchor="middle"
              fill={GRPC_COLORS.navyMuted}
              fontFamily={GRPC_FONTS.mono}
              fontSize={24}
              opacity={0.7}
            >
              [ RESERVED FOR RECAP · 19:39 ]
            </text>
          </g>

          <g transform="translate(960, 804)" opacity={scarsNote}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fill={GRPC_COLORS.navyInk}
              fontFamily={GRPC_FONTS.mono}
              fontSize={28}
              fontWeight={700}
            >
              Probing for production friction, not textbook buzzwords
            </text>
          </g>
        </svg>
      </WhiteboardStage>
    );
  }

  if (beat.sceneId === '04-source-clues') {
    const clue1 = springAtSec(absFrame, fps, 68.5);
    const clue2 = springAtSec(absFrame, fps, 74.5);
    const clue3 = springAtSec(absFrame, fps, 79.5);
    const clue4 = progressSec(absSec, 85.4, 88.5);

    return (
      <WhiteboardStage chapterLabel="Source Clues on the Board">
        <WhiteboardQuestion
          text="Three concrete clues from specs & studies"
          localFrame={Math.max(0, absFrame - beat.startFrame)}
          top={100}
          fontSize={72}
          highlight="Three concrete clues"
        />

        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Clue 1: A Route */}
          <g transform="translate(134, 270)" opacity={clue1}>
            <rect x={0} y={0} width={520} height={470} rx={18} fill={GRPC_COLORS.ivorySurface} stroke={GRPC_COLORS.callCyanInk} strokeWidth={3.5} />
            <text x={32} y={56} fill={GRPC_COLORS.callCyanInk} fontFamily={GRPC_FONTS.mono} fontSize={26} fontWeight={700}>
              CLUE 1 · THE ROUTE
            </text>
            <ServiceNode x={34} y={96} w={200} h={96} title="Gateway" kind="gateway" ground="whiteboard" />
            <ServiceNode x={286} y={96} w={200} h={96} title="Service" kind="service" ground="whiteboard" />
            <RpcCallArrow x1={236} y1={144} x2={284} y2={144} ground="whiteboard" />
            <text x={32} y={266} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={32} fontWeight={700}>
              Official gRPC Docs
            </text>
            <text x={32} y={316} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.body} fontSize={28}>
              + BME-OMIKK Go Webshop
            </text>
            <text x={32} y={366} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.body} fontSize={28}>
              (Kvancz & Forstner, 2024)
            </text>
          </g>

          {/* Clue 2: A Certificate */}
          <g transform="translate(700, 270)" opacity={clue2}>
            <rect x={0} y={0} width={520} height={470} rx={18} fill={GRPC_COLORS.ivorySurface} stroke={GRPC_COLORS.credAmberInk} strokeWidth={3.5} />
            <text x={32} y={56} fill={GRPC_COLORS.credAmberInk} fontFamily={GRPC_FONTS.mono} fontSize={26} fontWeight={700}>
              CLUE 2 · THE CREDENTIAL
            </text>
            <CredentialTicket x={100} y={102} w={320} h={84} label="X.509 + JWT" sublabel="mTLS & Metadata" ground="whiteboard" />
            <text x={32} y={266} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={32} fontWeight={700}>
              OWASP gRPC Cheat Sheet
            </text>
            <text x={32} y={316} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.body} fontSize={28}>
              + StackHawk mTLS Guide
            </text>
            <text x={32} y={366} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.body} fontSize={28}>
              + OneUptime OAuth 2.0
            </text>
          </g>

          {/* Clue 3: A Rejected Call */}
          <g transform="translate(1266, 270)" opacity={clue3}>
            <rect x={0} y={0} width={520} height={470} rx={18} fill={GRPC_COLORS.ivorySurface} stroke={GRPC_COLORS.denyRedInk} strokeWidth={3.5} />
            <text x={32} y={56} fill={GRPC_COLORS.denyRedInk} fontFamily={GRPC_FONTS.mono} fontSize={26} fontWeight={700}>
              CLUE 3 · THE REJECTION
            </text>
            <OutcomeStamp
              x={50}
              y={108}
              allowed={false}
              code="16 UNAUTHENTICATED"
              reason="Rejected at edge / interceptor"
              ground="whiteboard"
            />
            <text x={32} y={266} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={32} fontWeight={700}>
              IJCA Proxy Paper (2025)
            </text>
            <text x={32} y={316} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.body} fontSize={28}>
              Thiyagarajan et al.
            </text>
            <text x={32} y={366} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.body} fontSize={28} opacity={clue4}>
              + 60-Second Cheat Sheet
            </text>
          </g>
        </svg>
      </WhiteboardStage>
    );
  }

  if (beat.sceneId === '05-learning-promise') {
    const left = springAtSec(absFrame, fps, 89.8);
    const right = springAtSec(absFrame, fps, 93.0);
    const bridge = progressSec(absSec, 97.5, 104.0);

    return (
      <WhiteboardStage chapterLabel="How to Read This Walkthrough">
        <WhiteboardQuestion
          text="From Wire Mechanics to Production Follow-Ups"
          localFrame={Math.max(0, absFrame - beat.startFrame)}
          top={112}
          fontSize={74}
          highlight="Production Follow-Ups"
        />

        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g transform="translate(180, 320)" opacity={left}>
            <rect x={0} y={0} width={620} height={380} rx={20} fill={GRPC_COLORS.ivorySurface} stroke={GRPC_COLORS.connBlueInk} strokeWidth={4} />
            <text x={40} y={70} fill={GRPC_COLORS.connBlueInk} fontFamily={GRPC_FONTS.mono} fontSize={28} fontWeight={700}>
              THEORETICAL ARCHITECTURE
            </text>
            <text x={40} y={145} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={36} fontWeight={600}>
              • HTTP/2 & Protobuf wire bytes
            </text>
            <text x={40} y={215} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={36} fontWeight={600}>
              • mTLS 2-way handshakes
            </text>
            <text x={40} y={285} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={36} fontWeight={600}>
              • Interceptors & status codes
            </text>
          </g>

          <g transform="translate(1120, 320)" opacity={right}>
            <rect x={0} y={0} width={620} height={380} rx={20} fill={GRPC_COLORS.ivorySurface} stroke={GRPC_COLORS.denyRedInk} strokeWidth={4} />
            <text x={40} y={70} fill={GRPC_COLORS.denyRedInk} fontFamily={GRPC_FONTS.mono} fontSize={28} fontWeight={700}>
              REAL-WORLD PAIN POINTS
            </text>
            <text x={40} y={145} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={36} fontWeight={600}>
              • Browser trailer & debug trap
            </text>
            <text x={40} y={215} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={36} fontWeight={600}>
              • Friday 5 PM SkipVerify bug
            </text>
            <text x={40} y={285} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.body} fontSize={36} fontWeight={600}>
              • Stream gap & connection hoarding
            </text>
          </g>

          <RpcCallArrow x1={812} y1={510} x2={1108} y2={510} progress={bridge} label="INTERVIEW DEPTH" ground="whiteboard" />
        </svg>
      </WhiteboardStage>
    );
  }

  if (beat.sceneId === '06-grpc-everywhere-trap') {
    const spread = progressSec(absSec, 116.5, 123.5);
    const redFlag = springAtSec(absFrame, fps, 123.9);
    const zones = progressSec(absSec, 131.0, 137.0);

    return (
      <WhiteboardStage chapterLabel="1. Where Does gRPC Belong?">
        <WhiteboardQuestion
          text='Mistake #1: "Use gRPC Everywhere"'
          localFrame={Math.max(0, absFrame - beat.startFrame)}
          top={100}
          fontSize={76}
          highlight="Everywhere"
          highlightColor={GRPC_COLORS.denyRedInk}
        />

        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Over-enthusiastic "gRPC everywhere" arrows */}
          <ServiceNode x={160} y={320} w={320} h={140} title="Web Browser" subtitle="Fetch / XHR" kind="browser" ground="whiteboard" opacity={spread} />
          <ServiceNode x={800} y={320} w={320} h={140} title="API Gateway" subtitle="Edge Ingress" kind="gateway" ground="whiteboard" opacity={spread} />
          <ServiceNode x={1440} y={320} w={320} h={140} title="Services" subtitle="Order -> Payment" kind="service" ground="whiteboard" opacity={spread} />

          <RpcCallArrow x1={485} y1={390} x2={792} y2={390} progress={spread} label="gRPC?" ground="whiteboard" />
          <RpcCallArrow x1={1125} y1={390} x2={1432} y2={390} progress={spread} label="gRPC" ground="whiteboard" />

          {/* Red marker circling the browser boundary */}
          <g opacity={redFlag}>
            <ellipse
              cx={545}
              cy={390}
              rx={420}
              ry={145}
              fill="none"
              stroke={GRPC_COLORS.denyRedInk}
              strokeWidth={7}
              strokeDasharray="18 10"
            />
            <OutcomeStamp
              x={335}
              y={565}
              allowed={false}
              code="RED FLAG"
              reason="Ignores web browser physics"
              ground="whiteboard"
            />
          </g>

          {/* Clean boundary partition appears at 131s */}
          <g opacity={zones} transform="translate(160, 685)">
            <rect x={0} y={0} width={540} height={96} rx={12} fill="#FEF2F2" stroke={GRPC_COLORS.denyRedInk} strokeWidth={2.5} />
            <text x={270} y={58} textAnchor="middle" fill={GRPC_COLORS.denyRedInk} fontFamily={GRPC_FONTS.mono} fontSize={28} fontWeight={700}>
              PUBLIC EDGE: REST / HTTPS
            </text>

            <rect x={600} y={0} width={1000} height={96} rx={12} fill="#ECFDF5" stroke={GRPC_COLORS.allowGreenInk} strokeWidth={2.5} />
            <text x={1100} y={58} textAnchor="middle" fill={GRPC_COLORS.allowGreenInk} fontFamily={GRPC_FONTS.mono} fontSize={28} fontWeight={700}>
              BEHIND GATEWAY: INTERNAL gRPC MESH
            </text>
          </g>
        </svg>
      </WhiteboardStage>
    );
  }

  // 07-stubby-to-grpc
  const stubbyIn = springAtSec(absFrame, fps, 139.8);
  const morphArrow = progressSec(absSec, 143.5, 148.0);
  const internalCall = progressSec(absSec, 148.0, 152.5);

  return (
    <WhiteboardStage chapterLabel="Google Stubby -> gRPC">
      <WhiteboardQuestion
        text="Built for Internal Service-to-Service Calls"
        localFrame={Math.max(0, absFrame - beat.startFrame)}
        top={100}
        fontSize={72}
        highlight="Internal Service-to-Service"
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Stubby lineage */}
        <g transform="translate(160, 310)" opacity={stubbyIn}>
          <rect x={0} y={0} width={360} height={160} rx={16} fill={GRPC_COLORS.ivorySurface} stroke={GRPC_COLORS.navyInk} strokeWidth={3} />
          <text x={28} y={52} fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.mono} fontSize={22} fontWeight={700}>
            GOOGLE PREDECESSOR
          </text>
          <text x={28} y={108} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.question} fontSize={48} fontWeight={800}>
            Stubby
          </text>
        </g>

        <RpcCallArrow x1={530} y1={390} x2={685} y2={390} progress={morphArrow} label="2015 Open" ground="whiteboard" />

        {/* Gateway + Order (left) -> Payment (right) */}
        <ServiceNode x={695} y={320} w={280} h={140} title="API Gateway" subtitle="Edge Boundary" kind="gateway" ground="whiteboard" opacity={morphArrow} />

        {/* Boundary dashed vertical line */}
        <line
          x1={1020}
          y1={250}
          x2={1020}
          y2={750}
          stroke={GRPC_COLORS.navyMuted}
          strokeWidth={3}
          strokeDasharray="12 10"
          opacity={morphArrow}
        />
        <text x={1044} y={276} fill={GRPC_COLORS.allowGreenInk} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={700} opacity={morphArrow}>
          INTERNAL BACKEND NETWORK
        </text>

        <ServiceNode x={1060} y={320} w={290} h={140} title="Order" subtitle="gRPC Client" kind="order" ground="whiteboard" opacity={internalCall} />
        <ServiceNode x={1480} y={320} w={290} h={140} title="Payment" subtitle="gRPC Server" kind="payment" ground="whiteboard" opacity={internalCall} />
        <ConnectionRail x1={1355} y1={390} x2={1475} y2={390} progress={internalCall} ground="whiteboard" />
        <RpcCallArrow x1={1355} y1={425} x2={1475} y2={425} progress={internalCall} label="gRPC" ground="whiteboard" />
      </svg>
    </WhiteboardStage>
  );
};

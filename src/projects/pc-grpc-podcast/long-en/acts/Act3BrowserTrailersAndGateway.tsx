import React from 'react';
import {
  ConnectionRail,
  OutcomeStamp,
  RpcCallArrow,
  ServiceNode,
} from '../DiagramPrimitives';
import { progressSec, springAtSec } from '../syncHelpers';
import { TechnicalStage } from '../TechnicalStage';
import { GRPC_COLORS, GRPC_FONTS } from '../theme';
import type { BeatRenderProps } from '../types';
import { WhiteboardQuestion, WhiteboardStage } from '../WhiteboardStage';

export const Act3BrowserTrailersAndGateway: React.FC<BeatRenderProps> = ({
  beat,
  localFrame,
  absFrame,
}) => {
  const absSec = absFrame / 30;
  const fps = 30;

  if (beat.sceneId === '12-browser-devils-advocate') {
    const browserIn = springAtSec(absFrame, fps, 260.4);
    const arrowTry = progressSec(absSec, 266.0, 275.0);
    const trapStamp = springAtSec(absFrame, fps, 280.6);

    return (
      <WhiteboardStage chapterLabel="Devil's Advocate">
        <WhiteboardQuestion
          text="Why not call gRPC directly from the browser?"
          localFrame={Math.max(0, absFrame - beat.startFrame)}
          top={106}
          fontSize={76}
          highlight="directly from the browser"
          highlightColor={GRPC_COLORS.denyRedInk}
        />

        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <ServiceNode
            x={200}
            y={360}
            w={360}
            h={165}
            title="Laptop Browser"
            subtitle="Fetch / XMLHttpRequest"
            kind="browser"
            ground="whiteboard"
            opacity={browserIn}
          />
          <ServiceNode
            x={1360}
            y={360}
            w={360}
            h={165}
            title="Backend gRPC"
            subtitle="Order / Payment"
            kind="payment"
            ground="whiteboard"
            opacity={browserIn}
          />

          <RpcCallArrow
            x1={570}
            y1={442}
            x2={1345}
            y2={442}
            progress={arrowTry}
            label="Direct gRPC?"
            ground="whiteboard"
          />

          <g opacity={trapStamp}>
            <rect
              x={805}
              y={330}
              width={310}
              height={220}
              rx={16}
              fill="#FEF2F2"
              stroke={GRPC_COLORS.denyRedInk}
              strokeWidth={4}
              strokeDasharray="12 8"
            />
            <text
              x={960}
              y={402}
              textAnchor="middle"
              fill={GRPC_COLORS.denyRedInk}
              fontFamily={GRPC_FONTS.question}
              fontSize={52}
              fontWeight={800}
            >
              TRAP!
            </text>
            <text
              x={960}
              y={456}
              textAnchor="middle"
              fill={GRPC_COLORS.navyInk}
              fontFamily={GRPC_FONTS.body}
              fontSize={26}
              fontWeight={600}
            >
              Browser JS sandbox
            </text>
            <text
              x={960}
              y={492}
              textAnchor="middle"
              fill={GRPC_COLORS.navyInk}
              fontFamily={GRPC_FONTS.body}
              fontSize={26}
              fontWeight={600}
            >
              blocks raw HTTP/2 trailers
            </text>
          </g>
        </svg>
      </WhiteboardStage>
    );
  }

  if (beat.sceneId === '13-http2-trailers-timeline') {
    const timelineDraw = progressSec(absSec, 291.5, 298.0);
    const headersIn = springAtSec(absFrame, fps, 297.0);
    const dataIn = springAtSec(absFrame, fps, 300.5);
    const trailerIn = springAtSec(absFrame, fps, 303.0);
    const trailerFocus = progressSec(absSec, 306.0, 314.0);
    const fetchStop = springAtSec(absFrame, fps, 317.8);
    const grpcWebPath = progressSec(absSec, 334.2, 341.0);

    return (
      <TechnicalStage
        chapterLabel="4. The Browser Boundary"
        sceneTitle="HTTP/2 Response Lifecycle: Headers -> Data -> Trailers"
        evidenceLabel="grpc.io/docs/platforms/web/basics"
        localFrame={localFrame}
        entryLineWipe
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Horizontal Time Axis cleanly below the 3 frame cards */}
          <line
            x1={150}
            y1={445}
            x2={150 + 1620 * timelineDraw}
            y2={445}
            stroke={GRPC_COLORS.connBlueLight}
            strokeWidth={4}
          />
          <text x={150} y={196} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
            TIME AXIS (ONE HTTP/2 RESPONSE STREAM)
          </text>

          {/* 1. Initial HEADERS */}
          <g transform="translate(150, 224)" opacity={headersIn}>
            <rect x={0} y={0} width={410} height={186} rx={14} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.connBlueLight} strokeWidth={3} />
            <text x={24} y={44} fill={GRPC_COLORS.connBlueLight} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
              1. HEADERS (START)
            </text>
            <text x={24} y={92} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={22}>
              :status: 200
            </text>
            <text x={24} y={132} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.mono} fontSize={19}>
              content-type: application/grpc
            </text>
            <line x1={205} y1={186} x2={205} y2={221} stroke={GRPC_COLORS.connBlueLight} strokeWidth={3} />
          </g>

          {/* 2. DATA Frames */}
          <g transform="translate(600, 224)" opacity={dataIn}>
            <rect x={0} y={0} width={520} height={186} rx={14} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.callCyan} strokeWidth={3} />
            <text x={24} y={44} fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
              2. DATA FRAMES (BODY)
            </text>
            <rect x={24} y={76} width={140} height={68} rx={8} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.callCyan} strokeWidth={2} />
            <text x={94} y={118} textAnchor="middle" fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={20}>
              Msg #1
            </text>
            <rect x={184} y={76} width={140} height={68} rx={8} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.callCyan} strokeWidth={2} />
            <text x={254} y={118} textAnchor="middle" fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={20}>
              Msg #2
            </text>
            <rect x={344} y={76} width={150} height={68} rx={8} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.callCyan} strokeWidth={2} />
            <text x={419} y={118} textAnchor="middle" fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={20}>
              Msg ... N
            </text>
            <line x1={260} y1={186} x2={260} y2={221} stroke={GRPC_COLORS.callCyan} strokeWidth={3} />
          </g>

          {/* 3. TRAILERS (moves into focus!) */}
          <g
            transform={`translate(${1175 - trailerFocus * 14}, ${224 - trailerFocus * 12}) scale(${1 + trailerFocus * 0.05})`}
            opacity={trailerIn}
          >
            <rect
              x={0}
              y={0}
              width={560}
              height={186}
              rx={16}
              fill={GRPC_COLORS.midnightElevated}
              stroke={GRPC_COLORS.credAmberLight}
              strokeWidth={4}
            />
            <text x={26} y={46} fill={GRPC_COLORS.credAmberLight} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={800}>
              3. TRAILERS (END_STREAM)
            </text>
            <text x={26} y={102} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={28} fontWeight={700}>
              grpc-status: 0 (OK)
            </text>
            <text x={26} y={146} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.mono} fontSize={21}>
              Sent AFTER response body closes
            </text>
          </g>

          {/* Fetch / XHR stops before trailers */}
          <g transform="translate(150, 480)" opacity={fetchStop}>
            <rect x={0} y={0} width={990} height={150} rx={14} fill="rgba(239, 68, 68, 0.10)" stroke={GRPC_COLORS.denyRed} strokeWidth={2.5} />
            <text x={28} y={46} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={700}>
              BROWSER FETCH / XHR BOUNDARY
            </text>
            <text x={28} y={92} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
              JS Fetch/XHR exposes headers + body, NOT trailing HEADERS frames.
            </text>
            <OutcomeStamp x={1025} y={42} w={565} allowed={false} code="NO TRAILER API" reason="Cannot read grpc-status" />
          </g>

          {/* Compatible browser option: gRPC-Web translation */}
          <g transform="translate(170, 676)" opacity={grpcWebPath}>
            <rect x={0} y={0} width={1560} height={126} rx={14} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.allowGreen} strokeWidth={2.5} />
            <text x={32} y={48} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={700}>
              BROWSER-COMPATIBLE OPTION: gRPC-WEB PROXY TRANSLATION
            </text>
            <text x={32} y={96} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={29} fontWeight={500}>
              Browser (gRPC-Web client)  →  Envoy / Proxy (encodes trailers into body frame)  →  Internal gRPC
            </text>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  // 14-devtools-and-gateway
  const devToolsIn = springAtSec(absFrame, fps, 344.2);
  const gatewayIn = progressSec(absSec, 360.0, 372.0);
  const packet = (localFrame * 0.018) % 1;

  return (
    <TechnicalStage
      chapterLabel="4. The Sweet Spot"
      sceneTitle="DevTools Readability & The API Gateway Translation Path"
      evidenceLabel="Official gRPC FAQ / Docs"
      localFrame={localFrame}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Top half: Chrome DevTools contrast */}
        <g transform="translate(150, 165)" opacity={devToolsIn}>
          <rect x={0} y={0} width={770} height={240} rx={16} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.denyRed} strokeWidth={2.5} />
          <text x={28} y={44} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
            CHROME DEVTOOLS · RAW PROTOBUF (NO .proto)
          </text>
          <text x={28} y={108} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={28}>
            0a 04 4a 6f 68 6e 12 03 44 6f 65 18 2a
          </text>
          <text x={28} y={168} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={26}>
            Opaque binary — unreadable without schema files.
          </text>

          <rect x={850} y={0} width={770} height={240} rx={16} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.allowGreen} strokeWidth={2.5} />
          <text x={878} y={44} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
            PUBLIC EDGE · HUMAN-READABLE REST / JSON
          </text>
          <text x={878} y={108} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={28}>
            {'{ "first_name": "John", "last_name": "Doe" }'}
          </text>
          <text x={878} y={168} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={26}>
            Easy browser inspection, standard Fetch/CORS/cache.
          </text>
        </g>

        {/* Bottom half: Hosts' REST Gateway -> Order (left) -> Payment (right) */}
        <g opacity={gatewayIn}>
          <text x={150} y={474} fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={25} fontWeight={700}>
            RECOMMENDED TOPOLOGY: REST AT THE EDGE · gRPC DEEP IN THE INTERNAL NETWORK
          </text>

          <ServiceNode x={150} y={515} w={280} h={150} title="Browser" subtitle="REST / JSON" kind="browser" />
          <ServiceNode x={555} y={515} w={300} h={150} title="API Gateway" subtitle="Translates REST->gRPC" kind="gateway" accent={GRPC_COLORS.allowGreen} />

          {/* Trust boundary line */}
          <line x1={910} y1={485} x2={910} y2={760} stroke={GRPC_COLORS.allowGreen} strokeWidth={3} strokeDasharray="10 8" />
          <text x={932} y={506} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={21} fontWeight={700}>
            INTERNAL MESH
          </text>

          <ServiceNode x={965} y={515} w={300} h={150} title="Order" subtitle="Internal gRPC" kind="order" />
          <ServiceNode x={1470} y={515} w={300} h={150} title="Payment" subtitle="Internal gRPC" kind="payment" />

          <RpcCallArrow x1={436} y1={590} x2={548} y2={590} label="HTTPS" packetProgress={packet} />
          <RpcCallArrow x1={862} y1={590} x2={958} y2={590} label="gRPC" packetProgress={packet} />
          <ConnectionRail x1={1272} y1={566} x2={1462} y2={566} />
          <RpcCallArrow x1={1272} y1={614} x2={1462} y2={614} label="Protobuf" packetProgress={packet} />
        </g>
      </svg>
    </TechnicalStage>
  );
};

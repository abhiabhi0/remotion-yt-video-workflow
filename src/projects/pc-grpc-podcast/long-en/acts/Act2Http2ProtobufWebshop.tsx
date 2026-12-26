import React from 'react';
import { Easing, interpolate } from 'remotion';
import { ConnectionRail, ServiceNode } from '../DiagramPrimitives';
import { progressSec, springAtSec } from '../syncHelpers';
import { TechnicalStage } from '../TechnicalStage';
import { GRPC_COLORS, GRPC_FONTS } from '../theme';
import type { BeatRenderProps } from '../types';

export const Act2Http2ProtobufWebshop: React.FC<BeatRenderProps> = ({
  beat,
  localFrame,
  absFrame,
}) => {
  const absSec = absFrame / 30;
  const fps = 30;

  if (beat.sceneId === '08-http2-multiplexing') {
    const connDraw = progressSec(absSec, 154.0, 157.5);
    const streamShow = progressSec(absSec, 158.7, 162.5);
    const flowPhase = (localFrame * 0.015) % 1;

    const streams = [
      { id: 'Stream #1', label: 'CreateOrder()', y: 392, phaseOffset: 0.0 },
      { id: 'Stream #3', label: 'ChargeCard()', y: 468, phaseOffset: 0.36 },
      { id: 'Stream #5', label: 'GetReceipt()', y: 544, phaseOffset: 0.68 },
    ];

    return (
      <TechnicalStage
        chapterLabel="3. Wire Transport"
        sceneTitle="HTTP/2 Multiplexing Over One Connection"
        evidenceLabel="gRPC Spec · PROTOCOL-HTTP2"
        localFrame={localFrame}
        entryLineWipe
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Order (left) and Payment (right) */}
          <ServiceNode x={140} y={370} w={280} h={190} title="Order" subtitle="HTTP/2 Client" kind="order" />
          <ServiceNode x={1500} y={370} w={280} h={190} title="Payment" subtitle="HTTP/2 Server" kind="payment" />

          {/* Outer paired-blue connection casing (explicitly distinct from streams) */}
          <g opacity={connDraw}>
            <rect
              x={445}
              y={325}
              width={1030}
              height={285}
              rx={22}
              fill={GRPC_COLORS.midnightSurface}
              stroke={GRPC_COLORS.connBlueLight}
              strokeWidth={3}
            />
            <ConnectionRail x1={445} y1={314} x2={1475} y2={314} progress={connDraw} label="1 LONG-LIVED TCP CONNECTION" />
            <ConnectionRail x1={445} y1={622} x2={1475} y2={622} progress={connDraw} />
          </g>

          {/* Interleaved cyan stream lanes inside the connection */}
          {streams.map((st, idx) => {
            const p = (flowPhase + st.phaseOffset) % 1;
            const frameX = interpolate(p, [0, 1], [485, 1340]);
            return (
              <g key={st.id} opacity={streamShow}>
                <line
                  x1={475}
                  y1={st.y}
                  x2={1445}
                  y2={st.y}
                  stroke={GRPC_COLORS.callCyan}
                  strokeWidth={2}
                  strokeDasharray="8 8"
                  opacity={0.45}
                />
                <rect
                  x={480}
                  y={st.y - 22}
                  width={150}
                  height={44}
                  rx={8}
                  fill={GRPC_COLORS.midnightElevated}
                  stroke={GRPC_COLORS.callCyan}
                  strokeWidth={2}
                />
                <text
                  x={555}
                  y={st.y + 7}
                  textAnchor="middle"
                  fill={GRPC_COLORS.callCyan}
                  fontFamily={GRPC_FONTS.mono}
                  fontSize={20}
                  fontWeight={700}
                >
                  {st.id}
                </text>

                {/* Traveling multiplexed frame */}
                <g transform={`translate(${Math.max(650, frameX)}, ${st.y - 22})`}>
                  <rect
                    x={0}
                    y={0}
                    width={190}
                    height={44}
                    rx={8}
                    fill={GRPC_COLORS.callCyan}
                  />
                  <text
                    x={95}
                    y={29}
                    textAnchor="middle"
                    fill={GRPC_COLORS.midnightBg}
                    fontFamily={GRPC_FONTS.mono}
                    fontSize={19}
                    fontWeight={800}
                  >
                    {idx === 1 ? 'DATA · #3' : st.label}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Explicit Connection vs Stream distinction card (callbacks at 20:50 & 22:19!) */}
          <g transform="translate(260, 685)" opacity={progressSec(absSec, 163.5, 167.0)}>
            <rect x={0} y={0} width={1400} height={110} rx={14} fill={GRPC_COLORS.midnightElevated} stroke={GRPC_COLORS.midnightBorder} strokeWidth={2} />
            <circle cx={48} cy={55} r={10} fill={GRPC_COLORS.connBlueLight} />
            <text x={74} y={63} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.body} fontSize={28} fontWeight={600}>
              Connection (Blue Rails) = 1 shared TCP/TLS socket
            </text>
            <circle cx={780} cy={55} r={10} fill={GRPC_COLORS.callCyan} />
            <text x={806} y={63} fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.body} fontSize={28} fontWeight={600}>
              Streams (Cyan Lanes) = concurrent RPCs inside
            </text>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '09-json-vs-proto') {
    const jsonIn = springAtSec(absFrame, fps, 175.0);
    const repeatHighlight = progressSec(absSec, 196.0, 203.0);
    const stackCount = Math.floor(interpolate(repeatHighlight, [0, 1], [1, 4]));

    return (
      <TechnicalStage
        chapterLabel="3. Payload Serialization"
        sceneTitle="Why Repeated JSON Keys Hurt at Scale"
        evidenceLabel="ASCII Text vs Binary Schema"
        localFrame={localFrame}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Left: Repeated verbose JSON text packets */}
          <g transform="translate(150, 200)" opacity={jsonIn}>
            <text x={0} y={0} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={700}>
              JSON OVER HTTP/1.1 (TEXTUAL KEYS EVERY CALL)
            </text>

            {[0, 1, 2, 3].map((row) => {
              const showRow = row < stackCount;
              return (
                <g key={row} transform={`translate(0, ${32 + row * 124})`} opacity={showRow ? 1 : 0.16}>
                  <rect
                    x={0}
                    y={0}
                    width={980}
                    height={102}
                    rx={14}
                    fill={GRPC_COLORS.midnightSurface}
                    stroke={row === 0 ? GRPC_COLORS.denyRed : GRPC_COLORS.midnightBorder}
                    strokeWidth={2.5}
                  />
                  <text x={28} y={62} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={30} fontWeight={700}>
                    {'{"first_name": '}
                  </text>
                  <text x={320} y={62} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={30} fontWeight={700}>
                    {'"John"'}
                  </text>
                  <text x={436} y={62} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={30} fontWeight={700}>
                    {', "last_name": '}
                  </text>
                  <text x={718} y={62} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={30} fontWeight={700}>
                    {'"Doe"}'}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Right: "John" stays fixed while keys repeat */}
          <g transform="translate(1210, 232)" opacity={jsonIn}>
            <rect
              x={0}
              y={0}
              width={560}
              height={470}
              rx={20}
              fill={GRPC_COLORS.midnightElevated}
              stroke={GRPC_COLORS.callCyan}
              strokeWidth={3}
            />
            <text x={40} y={62} fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={700}>
              ACTUAL DATA VALUE
            </text>
            <rect x={40} y={102} width={480} height={118} rx={14} fill={GRPC_COLORS.midnightBg} stroke={GRPC_COLORS.allowGreen} strokeWidth={2.5} />
            <text x={280} y={178} textAnchor="middle" fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={54} fontWeight={800}>
              "John"
            </text>

            <text x={40} y={295} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.question} fontSize={38} fontWeight={700}>
              Repeated field names
            </text>
            <text x={40} y={352} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={30}>
              Sent verbatim millions of
            </text>
            <text x={40} y={396} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={30}>
              times per second on the wire.
            </text>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  if (beat.sceneId === '10-protobuf-wire-encoding') {
    const schemaIn = springAtSec(absFrame, fps, 206.3);
    const bytesIn = progressSec(absSec, 217.5, 224.0);

    const byteCells = [
      { hex: '0A', title: 'TAG (VARINT)', sub: '(field 1 << 3) | type 2 (LEN)', color: GRPC_COLORS.protoViolet, x: 160, w: 340 },
      { hex: '04', title: 'LENGTH (VARINT)', sub: '4 UTF-8 bytes follow', color: GRPC_COLORS.credAmberLight, x: 540, w: 300 },
      { hex: '4A 6F 68 6E', title: 'UTF-8 BYTES', sub: 'J (4A)  o (6F)  h (68)  n (6E)', color: GRPC_COLORS.allowGreen, x: 880, w: 680 },
    ];

    return (
      <TechnicalStage
        chapterLabel="3. Protocol Buffers Wire Format"
        sceneTitle="Shared .proto Schema -> Binary Field Encoding"
        evidenceLabel="protobuf.dev/programming-guides/encoding"
        localFrame={localFrame}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Top: Shared .proto contract on both client & server */}
          <g transform="translate(160, 175)" opacity={schemaIn}>
            <rect x={0} y={0} width={1600} height={190} rx={16} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.protoViolet} strokeWidth={3} />
            <text x={40} y={50} fill={GRPC_COLORS.protoViolet} fontFamily={GRPC_FONTS.mono} fontSize={24} fontWeight={700}>
              SHARED CONTRACT · user.proto (CLIENT & SERVER BOTH KNOW FIELD #1)
            </text>
            <text x={40} y={114} fill={GRPC_COLORS.lightInk} fontFamily={GRPC_FONTS.mono} fontSize={38} fontWeight={700}>
              {'message User {  '}
              <tspan fill={GRPC_COLORS.callCyan}>string</tspan>
              {' first_name = '}
              <tspan fill={GRPC_COLORS.credAmberLight}>1</tspan>
              {';  }'}
            </text>
            <text x={40} y={160} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.body} fontSize={25}>
              Field name "first_name" stays in .proto — only field number 1 + wire type travels on the wire.
            </text>
          </g>

          {/* Bottom: Exact illustrative encoding of field 1 alone: 0A 04 4A 6F 68 6E */}
          <g opacity={bytesIn}>
            <text x={160} y={440} fill={GRPC_COLORS.callCyan} fontFamily={GRPC_FONTS.mono} fontSize={26} fontWeight={700}>
              EXACT ILLUSTRATIVE WIRE BYTES FOR FIELD 1 ("John") ALONE:
            </text>

            {byteCells.map((cell, i) => {
              const cellP = progressSec(absSec, 217.5 + i * 1.4, 219.2 + i * 1.4);
              return (
                <g key={cell.hex} transform={`translate(${cell.x}, 474)`} opacity={cellP}>
                  <rect
                    x={0}
                    y={0}
                    width={cell.w}
                    height={230}
                    rx={16}
                    fill={GRPC_COLORS.midnightElevated}
                    stroke={cell.color}
                    strokeWidth={3}
                  />
                  <text x={28} y={46} fill={cell.color} fontFamily={GRPC_FONTS.mono} fontSize={22} fontWeight={700}>
                    {cell.title}
                  </text>
                  <text
                    x={cell.w / 2}
                    y={136}
                    textAnchor="middle"
                    fill={GRPC_COLORS.lightInk}
                    fontFamily={GRPC_FONTS.mono}
                    fontSize={58}
                    fontWeight={800}
                  >
                    {cell.hex}
                  </text>
                  <text x={28} y={196} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.mono} fontSize={21}>
                    {cell.sub}
                  </text>
                </g>
              );
            })}

            <text x={160} y={770} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={24}>
              6 bytes total for field 1 vs. 18+ bytes for `"first_name":"John"` in JSON.
            </text>
          </g>
        </svg>
      </TechnicalStage>
    );
  }

  // 11-webshop-study
  const pathsIn = springAtSec(absFrame, fps, 232.0);
  const barsGrow = progressSec(absSec, 248.0, 256.5, Easing.out(Easing.cubic));

  return (
    <TechnicalStage
      chapterLabel="3. Empirical Study"
      sceneTitle="Go Webshop Microservices: REST/JSON vs gRPC"
      evidenceLabel="Kvancz & Forstner (BME-OMIKK, 2024)"
      localFrame={localFrame}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Two comparable request paths */}
        <g opacity={pathsIn}>
          {/* Path A: REST / JSON */}
          <rect x={150} y={175} width={1620} height={240} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.denyRed} strokeWidth={2.5} />
          <text x={190} y={222} fill={GRPC_COLORS.denyRed} fontFamily={GRPC_FONTS.mono} fontSize={25} fontWeight={700}>
            PATH A · GO MICROSERVICES OVER REST / JSON
          </text>
          <ServiceNode x={190} y={248} w={250} h={132} title="API Gateway" subtitle="Go HTTP" kind="gateway" />
          <ServiceNode x={550} y={248} w={260} h={132} title="Webshop Svc" subtitle="JSON Marshal" kind="service" accent={GRPC_COLORS.denyRed} />
          <line x1={444} y1={314} x2={546} y2={314} stroke={GRPC_COLORS.denyRed} strokeWidth={4} />

          {/* Relative payload & turnaround bars (qualitative study comparison) */}
          <text x={870} y={272} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
            Network Traffic / Payload Size
          </text>
          <rect x={870} y={288} width={820 * barsGrow} height={26} rx={6} fill={GRPC_COLORS.denyRed} opacity={0.85} />

          <text x={870} y={352} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
            Turnaround Time
          </text>
          <rect x={870} y={368} width={760 * barsGrow} height={26} rx={6} fill={GRPC_COLORS.credAmber} opacity={0.85} />

          {/* Path B: gRPC / Protobuf */}
          <rect x={150} y={450} width={1620} height={240} rx={18} fill={GRPC_COLORS.midnightSurface} stroke={GRPC_COLORS.allowGreen} strokeWidth={3} />
          <text x={190} y={497} fill={GRPC_COLORS.allowGreen} fontFamily={GRPC_FONTS.mono} fontSize={25} fontWeight={700}>
            PATH B · GO MICROSERVICES OVER gRPC / PROTOBUF
          </text>
          <ServiceNode x={190} y={523} w={250} h={132} title="API Gateway" subtitle="Go HTTP -> gRPC" kind="gateway" />
          <ServiceNode x={550} y={523} w={260} h={132} title="Webshop Svc" subtitle="Protobuf Bin" kind="payment" accent={GRPC_COLORS.allowGreen} />
          <ConnectionRail x1={444} y1={589} x2={546} y2={589} />

          <text x={870} y={547} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
            Network Traffic (Fraction of REST)
          </text>
          <rect x={870} y={563} width={220 * barsGrow} height={26} rx={6} fill={GRPC_COLORS.callCyan} />

          <text x={870} y={627} fill={GRPC_COLORS.bodyInk} fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
            Turnaround Time (Substantially Lower)
          </text>
          <rect x={870} y={643} width={260 * barsGrow} height={26} rx={6} fill={GRPC_COLORS.allowGreen} />
        </g>

        <text x={150} y={755} fill={GRPC_COLORS.mutedInk} fontFamily={GRPC_FONTS.mono} fontSize={24}>
          Results reflect the tested Go webshop workload (Kvancz & Forstner, BME-OMIKK 2024) — not a universal constant.
        </text>
      </svg>
    </TechnicalStage>
  );
};

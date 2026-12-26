import React from 'react';
import { interpolate } from 'remotion';
import { CredentialTicket, OutcomeStamp } from './DiagramPrimitives';
import { CLAMP, progressSec, springAtSec } from './syncHelpers';
import { GRPC_COLORS, GRPC_FONTS } from './theme';
import { WhiteboardQuestion, WhiteboardStage } from './WhiteboardStage';

export const ClubIllustration: React.FC<{
  mode: 'intro' | 'callback';
  absFrame: number;
  beatStartFrame: number;
}> = ({ mode, absFrame, beatStartFrame }) => {
  const absSec = absFrame / 30;
  const fps = 30;

  // Intro timings (Beat 25: 753.04 -> 795.72)
  const roomIn =
    mode === 'intro' ? springAtSec(absFrame, fps, 753.5) : 1;
  const checkId =
    mode === 'intro' ? progressSec(absSec, 774.0, 781.0) : 1;
  const validPass =
    mode === 'intro' ? progressSec(absSec, 784.5, 787.5) : 1;
  const badReject =
    mode === 'intro' ? progressSec(absSec, 787.5, 791.0) : 0;

  // Callback timings (Beat 35: 1339.79 -> 1377.31)
  const crowdFill =
    mode === 'callback' ? progressSec(absSec, 1340.5, 1346.5) : 0;
  const occupancySign =
    mode === 'callback' ? springAtSec(absFrame, fps, 1350.8) : 0;
  const clockLimit =
    mode === 'callback' ? springAtSec(absFrame, fps, 1354.5) : 0;
  const finalQuestion =
    mode === 'callback' ? progressSec(absSec, 1363.5, 1369.5) : 0;

  const patronWalkX =
    mode === 'intro' ? interpolate(validPass, [0, 1], [355, 1080], CLAMP) : 1040;

  // Lingering patrons inside for callback mode
  const lingeringCoords = [
    [760, 440], [875, 420], [990, 455], [1100, 425],
    [810, 545], [935, 530], [1055, 555], [1175, 515],
    [755, 635], [890, 625], [1025, 640], [1160, 620],
  ];

  return (
    <WhiteboardStage
      chapterLabel={
        mode === 'intro'
          ? 'Analogy · Server Interceptor'
          : 'Callback · Stream Limits Inside the Club'
      }
    >
      <WhiteboardQuestion
        text={
          mode === 'intro'
            ? 'Bouncer = Interceptor · Bartender = RPC Handler'
            : 'ID Checked at the Door — Yet the Room Stays Full'
        }
        localFrame={Math.max(0, absFrame - beatStartFrame)}
        top={98}
        fontSize={mode === 'intro' ? 72 : 70}
        highlight={mode === 'intro' ? 'Bouncer = Interceptor' : 'Room Stays Full'}
        highlightColor={mode === 'intro' ? GRPC_COLORS.callCyanInk : GRPC_COLORS.denyRedInk}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Club architectural outline (identical geometry in intro & callback) */}
        <g opacity={roomIn}>
          {/* Exterior sidewalk */}
          <rect x={140} y={280} width={380} height={470} rx={16} fill="#EFE9D8" stroke={GRPC_COLORS.ivoryLine} strokeWidth={3} />
          <text x={330} y={326} textAnchor="middle" fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
            OUTSIDE · UNTRUSTED CALL
          </text>

          {/* Club interior */}
          <rect x={580} y={280} width={1190} height={470} rx={18} fill={GRPC_COLORS.ivorySurface} stroke={GRPC_COLORS.navyInk} strokeWidth={5} />
          <text x={860} y={264} textAnchor="middle" fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.mono} fontSize={23} fontWeight={700}>
            INSIDE · PROTECTED BACKEND SERVICE
          </text>

          {/* Doorway opening */}
          <rect x={546} y={405} width={68} height={200} fill={GRPC_COLORS.ivoryBg} />
          <line x1={580} y1={280} x2={580} y2={405} stroke={GRPC_COLORS.navyInk} strokeWidth={6} />
          <line x1={580} y1={605} x2={580} y2={750} stroke={GRPC_COLORS.navyInk} strokeWidth={6} />

          {/* Bouncer (Server Interceptor) at the door */}
          <g transform="translate(580, 480)">
            <rect x={-46} y={-55} width={92} height={135} rx={14} fill={GRPC_COLORS.navyInk} />
            <circle cx={0} cy={-82} r={26} fill={GRPC_COLORS.navyInk} />
            <rect x={-76} y={96} width={152} height={42} rx={8} fill={GRPC_COLORS.callCyanInk} />
            <text x={0} y={124} textAnchor="middle" fill="#FFFFFF" fontFamily={GRPC_FONTS.mono} fontSize={19} fontWeight={800}>
              INTERCEPTOR
            </text>
          </g>

          {/* Bartender (RPC Handler + DB) at the right counter */}
          <g transform="translate(1540, 480)">
            <rect x={-160} y={24} width={280} height={150} rx={12} fill="#D4C7AD" stroke={GRPC_COLORS.navyInk} strokeWidth={3.5} />
            <text x={-20} y={76} textAnchor="middle" fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.question} fontSize={30} fontWeight={800}>
              RPC Handler
            </text>
            <text x={-20} y={114} textAnchor="middle" fill={GRPC_COLORS.navyMuted} fontFamily={GRPC_FONTS.mono} fontSize={21}>
              Business Logic + DB
            </text>
            <circle cx={-20} cy={-56} r={26} fill={GRPC_COLORS.connBlueInk} />
            <path d="M -68 24 C -68 -18 -40 -26 -20 -26 C 0 -26 28 -18 28 24 Z" fill={GRPC_COLORS.connBlueInk} />
          </g>
        </g>

        {/* INTRO MODE: ID Check, Valid Path & Rejected Path */}
        {mode === 'intro' && (
          <>
            {/* Valid Patron walking in */}
            <g transform={`translate(${patronWalkX}, 530)`} opacity={checkId}>
              <circle cx={0} cy={-44} r={22} fill={GRPC_COLORS.allowGreenInk} />
              <rect x={-24} y={-18} width={48} height={74} rx={10} fill={GRPC_COLORS.allowGreenInk} />
            </g>

            {/* Amber ID Ticket being checked at the door */}
            <CredentialTicket
              x={195}
              y={346}
              w={310}
              h={84}
              label="JWT ID Ticket"
              sublabel="Sig · Exp · Roles ✓"
              ground="whiteboard"
              opacity={checkId}
            />

            <OutcomeStamp
              x={740}
              y={652}
              allowed
              code="VALID TOKEN"
              reason="Passed down to RPC Handler"
              ground="whiteboard"
              opacity={validPass}
            />

            {/* Rejected patron at door */}
            <OutcomeStamp
              x={155}
              y={652}
              allowed={false}
              code="BAD TOKEN"
              reason="Kicked out at the door"
              ground="whiteboard"
              opacity={badReject}
            />
          </>
        )}

        {/* CALLBACK MODE: ID Passed, Room Full of Idle Long-Lived Streams */}
        {mode === 'callback' && (
          <>
            <OutcomeStamp
              x={155}
              y={648}
              allowed
              code="ID VALID AT DOOR"
              reason="Stream admitted once at t=0"
              ground="whiteboard"
            />

            {/* Packed patrons staying inside indefinitely */}
            {lingeringCoords.map(([px, py], idx) => {
              const showP = crowdFill > idx / lingeringCoords.length ? 1 : 0.15;
              const sway = Math.sin(absFrame * 0.05 + idx) * 2;
              return (
                <g key={idx} transform={`translate(${px}, ${py + sway})`} opacity={showP}>
                  <circle cx={0} cy={-26} r={16} fill={GRPC_COLORS.denyRedInk} />
                  <rect x={-18} y={-6} width={36} height={50} rx={8} fill={GRPC_COLORS.denyRedInk} opacity={0.85} />
                </g>
              );
            })}

            {/* Policy Plaque 1: Occupancy Sign (Concurrent Stream Limit) */}
            <g transform="translate(650, 295)" opacity={occupancySign}>
              <rect x={0} y={0} width={460} height={82} rx={12} fill="#FEF2F2" stroke={GRPC_COLORS.denyRedInk} strokeWidth={3} />
              <text x={24} y={33} fill={GRPC_COLORS.denyRedInk} fontFamily={GRPC_FONTS.mono} fontSize={20} fontWeight={800}>
                OCCUPANCY SIGN · ROOM FULL
              </text>
              <text x={24} y={64} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.mono} fontSize={21} fontWeight={700}>
                MAX CONCURRENT STREAMS / CLIENT
              </text>
            </g>

            {/* Policy Plaque 2: Wall Clock (Max Stream Duration) */}
            <g transform="translate(1160, 295)" opacity={clockLimit}>
              <rect x={0} y={0} width={520} height={82} rx={12} fill="#FFFBEB" stroke={GRPC_COLORS.credAmberInk} strokeWidth={3} />
              <circle cx={42} cy={41} r={22} fill="none" stroke={GRPC_COLORS.credAmberInk} strokeWidth={3} />
              <polyline points="42,27 42,41 53,47" fill="none" stroke={GRPC_COLORS.credAmberInk} strokeWidth={3} />
              <text x={80} y={33} fill={GRPC_COLORS.credAmberInk} fontFamily={GRPC_FONTS.mono} fontSize={20} fontWeight={800}>
                CLOSING TIME POLICY
              </text>
              <text x={80} y={64} fill={GRPC_COLORS.navyInk} fontFamily={GRPC_FONTS.mono} fontSize={21} fontWeight={700}>
                MAX STREAM DURATION → SEVER
              </text>
            </g>

            {/* Host's final challenge on gateway/mesh configuration */}
            <g transform="translate(620, 662)" opacity={finalQuestion}>
              <rect x={0} y={0} width={1110} height={74} rx={12} fill={GRPC_COLORS.navyInk} />
              <text x={555} y={47} textAnchor="middle" fill="#FFFFFF" fontFamily={GRPC_FONTS.body} fontSize={26} fontWeight={600}>
                Check your API Gateway or Service Mesh: are stream concurrency & max-age limits enforced?
              </text>
            </g>
          </>
        )}
      </svg>
    </WhiteboardStage>
  );
};

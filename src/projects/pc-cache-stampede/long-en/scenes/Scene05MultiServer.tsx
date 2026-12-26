import React from 'react';
import { getBeat } from '../beatHelper';
import {
  ConceptBanner,
  DatabaseNode,
  LockIcon,
  SvgArrow,
  SvgPacket,
  SystemBox,
  TakeawayPill,
  UserPill,
} from '../components/DiagramPrimitives';
import { loopProgress, ramp, settleIn } from '../syncUtils';
import { CS_COLORS, CS_FONTS, CS_SAFE } from '../theme';
import type { CsChapter } from '../timelineTypes';

/**
 * Chapter 05 — Multiple Servers & Two-Layer Coalescing (P12–P15)
 * 1) LB + 3 servers (A, B, C)
 * 2) Problem: in-memory only -> 3 independent DB queries
 * 3) Two-layer fix: L1 in-memory (protects Redis!) + L2 Redis lock
 * 4) Server A acquires lock atomically + double-checks cache before querying DB
 * 5) B & C wait briefly / listen for completion -> A writes & unlocks -> B & C read cache!
 */
export const Scene05MultiServer: React.FC<{ chapter: CsChapter; absFrame: number }> = ({
  chapter,
  absFrame,
}) => {
  const bSetup = getBeat(chapter, 'setup', 0, 0.14);
  const bProblem = getBeat(chapter, 'problem', 0.14, 0.30);
  const bTwoLayer = getBeat(chapter, 'two_layer', 0.30, 0.56);
  const bLockWin = getBeat(chapter, 'lock_win', 0.56, 0.78);
  const bWaitRead = getBeat(chapter, 'wait_read', 0.78, 1.0);

  const isProb = absFrame >= bProblem.startFrame && absFrame < bTwoLayer.startFrame;
  const isTwo = absFrame >= bTwoLayer.startFrame;
  const isWin = absFrame >= bLockWin.startFrame;
  const isRead = absFrame >= bWaitRead.startFrame;

  const srvYs = [245, 395, 545];
  const srvNames = ['Server A', 'Server B', 'Server C'];

  const pktT = loopProgress(absFrame, bSetup.startFrame, 75);
  const readT = ramp(absFrame, bWaitRead.startFrame + 24, bWaitRead.startFrame + 72);

  return (
    <div style={{ position: 'relative', width: CS_SAFE.contentWidth, height: CS_SAFE.stageHeight }}>
      <ConceptBanner
        tag={
          isRead
            ? 'STEP 3 · SERVE ALL'
            : isWin
              ? 'STEP 2 · ATOMIC LOCK'
              : isTwo
                ? 'TWO-LAYER SOLUTION'
                : isProb
                  ? 'THE PROBLEM'
                  : 'REAL-WORLD SCALE'
        }
        text={
          isRead
            ? 'A fills Redis & releases lock → B & C read from cache!'
            : isWin
              ? 'Server A wins atomic lock → re-checks cache → queries DB'
              : isTwo
                ? 'Layer 1: in-memory coalescing · Layer 2: Redis lock for Product 101'
                : isProb
                  ? 'In-memory only → all 3 servers hit the DB independently!'
                  : '3 backend servers behind a Load Balancer'
        }
        accent={
          isRead
            ? CS_COLORS.green
            : isWin || isTwo
              ? CS_COLORS.violet
              : isProb
                ? CS_COLORS.coral
                : CS_COLORS.cyan
        }
        y={18}
      />

      <svg
        width={CS_SAFE.contentWidth}
        height={CS_SAFE.stageHeight}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* Traffic -> LB */}
        <SvgArrow x1={210} y1={395} x2={300} y2={395} color={CS_COLORS.cyan} />

        {/* LB -> 3 Servers */}
        {srvYs.map((sy) => (
          <SvgArrow
            key={sy}
            x1={428}
            y1={395}
            x2={516}
            y2={sy}
            color={CS_COLORS.cyan}
            strokeWidth={3}
          />
        ))}

        {/* Problem beat: 3 duplicate arrows bypass coordination to DB! */}
        {isProb
          ? srvYs.map((sy) => (
              <g key={`dup-${sy}`} opacity={settleIn(absFrame, bProblem.startFrame, 14)}>
                <SvgArrow
                  x1={774}
                  y1={sy}
                  x2={1452}
                  y2={sy === 245 ? 340 : sy === 545 ? 450 : 395}
                  color={CS_COLORS.coral}
                  strokeWidth={4}
                  label={sy === 245 ? 'Query #1' : sy === 395 ? 'Query #2' : 'Query #3'}
                  labelOffsetY={-18}
                />
                <SvgPacket
                  x1={774}
                  y1={sy}
                  x2={1452}
                  y2={sy === 245 ? 340 : sy === 545 ? 450 : 395}
                  t={pktT}
                  color={CS_COLORS.coral}
                />
              </g>
            ))
          : null}

        {/* Two-layer beat: only 1 coalesced arrow per server -> Redis */}
        {isTwo ? (
          <>
            <SvgArrow
              x1={774}
              y1={245}
              x2={1015}
              y2={340}
              color={isRead ? CS_COLORS.green : isWin ? CS_COLORS.violet : CS_COLORS.cyan}
              strokeWidth={4.2}
              label={isRead ? 'Write + unlock ✓' : isWin ? 'LOCK WON ✓' : '1 lock req'}
              labelOffsetY={-24}
            />
            <SvgArrow
              x1={774}
              y1={395}
              x2={1015}
              y2={395}
              color={isRead ? CS_COLORS.green : CS_COLORS.amber}
              strokeWidth={3}
              dashed={!isRead}
              label={isRead ? 'Cache HIT ✓' : isWin ? 'wait + retry' : '1 lock req'}
              labelOffsetY={-22}
            />
            <SvgArrow
              x1={774}
              y1={545}
              x2={1015}
              y2={450}
              color={isRead ? CS_COLORS.green : CS_COLORS.amber}
              strokeWidth={3}
              dashed={!isRead}
              label={isRead ? 'Cache HIT ✓' : isWin ? 'wait + retry' : '1 lock req'}
              labelOffsetY={24}
            />

            {/* Single DB query arrow ONLY from Server A winner */}
            {isWin ? (
              <SvgArrow
                x1={1255}
                y1={370}
                x2={1452}
                y2={370}
                color={isRead ? CS_COLORS.green : CS_COLORS.cyan}
                strokeWidth={5}
                label={isRead ? 'Filled Redis ✓' : 'Re-check → DB'}
                labelOffsetY={-26}
              />
            ) : null}

            {/* Read packets back to B & C */}
            {isRead ? (
              <>
                <SvgPacket x1={1015} y1={395} x2={774} y2={395} t={readT} color={CS_COLORS.green} r={9} />
                <SvgPacket x1={1015} y1={450} x2={774} y2={545} t={readT} color={CS_COLORS.green} r={9} />
              </>
            ) : null}
          </>
        ) : null}
      </svg>

      {/* Left: Traffic & Load Balancer */}
      <UserPill cx={118} cy={395} label="Traffic" color={CS_COLORS.cyan} width={152} opacity={settleIn(absFrame, bSetup.startFrame, 12)} />

      <SystemBox
        cx={356}
        cy={395}
        w={144}
        h={230}
        title="Load"
        subtitle="Balancer"
        accent={CS_COLORS.cyan}
        opacity={settleIn(absFrame, bSetup.startFrame, 12)}
      />

      {/* 3 Backend Servers with L1 badge */}
      {srvYs.map((sy, idx) => {
        const isA = idx === 0;
        const accent = isProb
          ? CS_COLORS.coral
          : isRead
            ? CS_COLORS.green
            : isWin
              ? isA
                ? CS_COLORS.violet
                : CS_COLORS.amber
              : CS_COLORS.cyan;
        const status = isProb
          ? 'Hits DB directly ✗'
          : isRead
            ? isA
              ? 'Wrote cache & unlocked'
              : 'Read from Redis ✓'
            : isWin
              ? isA
                ? 'Winner · Double-check'
                : 'Waiting (jitter / event)'
              : isTwo
                ? 'L1: Coalesced locally'
                : 'In-memory only';
        return (
          <SystemBox
            key={srvNames[idx]}
            cx={645}
            cy={sy}
            w={258}
            h={126}
            title={srvNames[idx]}
            badge={isTwo ? 'L1 MEMORY COALESCER' : undefined}
            accent={accent}
            bg={
              isProb
                ? CS_COLORS.coralBg
                : isWin && isA && !isRead
                  ? CS_COLORS.violetBg
                  : isRead
                    ? CS_COLORS.greenBg
                    : CS_COLORS.surface
            }
            statusText={status}
            statusColor={accent}
          />
        );
      })}

      {/* Center-right: Redis Cache + Lock */}
      {isTwo ? (
        <SystemBox
          cx={1135}
          cy={395}
          w={240}
          h={244}
          title="Redis"
          subtitle="lock:product:101"
          badge="L2 DISTRIBUTED LOCK"
          accent={isRead ? CS_COLORS.green : CS_COLORS.violet}
          bg={isRead ? CS_COLORS.greenBg : CS_COLORS.violetBg}
          opacity={settleIn(absFrame, bTwoLayer.startFrame, 16)}
        >
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <LockIcon size={40} color={isRead ? CS_COLORS.green : CS_COLORS.violet} locked={!isRead} />
            <div style={{ fontFamily: CS_FONTS.mono, fontSize: 16, fontWeight: 700, color: CS_COLORS.white, textAlign: 'center' }}>
              {isRead
                ? 'Lock released · Cache full'
                : isWin
                  ? 'SET NX → Owner: A'
                  : 'Atomic lock gate'}
            </div>
          </div>
        </SystemBox>
      ) : null}

      {/* Right: Database */}
      <DatabaseNode
        cx={1555}
        cy={395}
        w={205}
        h={210}
        label="Database"
        accent={isProb ? CS_COLORS.coral : isTwo ? CS_COLORS.green : CS_COLORS.borderBright}
        load={isProb ? 0.85 : isTwo ? 0.16 : 0.1}
        loadLabel={isProb ? '3 duplicate queries!' : isTwo ? 'Only 1 query ✓' : 'Waiting'}
      />

      {/* Keep bottom clean — double-check is already labeled on the arrow & Server A */}
      {isWin && !isRead ? null : (
        <TakeawayPill
          label={
            isRead
              ? 'Two layers protect BOTH Redis (via L1) and the Database (via L2) ✓'
              : isTwo
                ? 'L1 stops 1M users from stampeding Redis with lock requests!'
                : 'Each server has its own memory — they cannot see each other’s in-flight calls'
          }
          accent={isRead ? CS_COLORS.green : isTwo ? CS_COLORS.violet : CS_COLORS.coral}
          bottom={18}
        />
      )}
    </div>
  );
};

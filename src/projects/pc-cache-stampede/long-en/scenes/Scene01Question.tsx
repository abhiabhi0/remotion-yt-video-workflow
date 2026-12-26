import React from 'react';
import { getBeat } from '../beatHelper';
import {
  ConceptBanner,
  DatabaseNode,
  SvgArrow,
  SvgPacket,
  SystemBox,
  TakeawayPill,
  UserPill,
} from '../components/DiagramPrimitives';
import { beatOpacity, loopProgress, ramp, settleIn } from '../syncUtils';
import { CS_COLORS, CS_FONTS, CS_SAFE } from '../theme';
import type { CsChapter } from '../timelineTypes';

/**
 * Chapter 01 — The Interview Question (P1–P3)
 * Sub-beat 1a: Opening hook ("I was asked this question in an interview.")
 * Sub-beat 1b: 1M users → Missing Product → Only 1 query reaches DB (goal)
 * Sub-beat 1c: "Adding Redis alone isn't enough — let's build from the beginning"
 */
export const Scene01Question: React.FC<{ chapter: CsChapter; absFrame: number }> = ({
  chapter,
  absFrame,
}) => {
  const bHook = getBeat(chapter, 'hook', 0, 0.08);
  const bProblem = getBeat(chapter, 'problem', 0.08, 0.62);
  const bGoal = getBeat(chapter, 'goal', 0.34, 0.62);
  const bRedisAlone = getBeat(chapter, 'redis_alone', 0.62, 1.0);

  const showHook = absFrame < bProblem.startFrame + 10;
  const hookOp = beatOpacity(absFrame, bHook.startFrame, bProblem.startFrame - 6, 12, 16);

  const showProblem = absFrame >= bProblem.startFrame - 6;
  const probOp = settleIn(absFrame, bProblem.startFrame, 18);
  const goalOp = settleIn(absFrame, bGoal.startFrame, 18);
  const redisOp = settleIn(absFrame, bRedisAlone.startFrame, 18);
  const isRedisBeat = absFrame >= bRedisAlone.startFrame;

  const pktT = loopProgress(absFrame, bGoal.startFrame, 72);

  return (
    <div style={{ position: 'relative', width: CS_SAFE.contentWidth, height: CS_SAFE.stageHeight }}>
      {/* Sub-beat 1a: Clean Interview Hook */}
      {showHook ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: hookOp,
          }}
        >
          <div
            style={{
              fontFamily: CS_FONTS.heading,
              fontSize: 84,
              fontWeight: 800,
              color: CS_COLORS.white,
              textAlign: 'center',
              lineHeight: 1.14,
              letterSpacing: '-0.03em',
              maxWidth: 1380,
            }}
          >
            1,000,000 Users.
            <br />
            <span style={{ color: CS_COLORS.green }}>1 Database Query.</span>
          </div>
        </div>
      ) : null}

      {/* Sub-beats 1b & 1c: The Challenge Diagram */}
      {showProblem ? (
        <div style={{ position: 'absolute', inset: 0, opacity: probOp }}>
          <ConceptBanner
            tag={isRedisBeat ? 'KEY INSIGHT' : 'THE GOAL'}
            text={
              isRedisBeat
                ? 'Adding Redis alone cannot stop duplicate DB queries'
                : 'Same product · Cache empty · Only 1 query may reach DB'
            }
            accent={isRedisBeat ? CS_COLORS.amber : CS_COLORS.cyan}
            y={18}
          />

          <svg
            width={CS_SAFE.contentWidth}
            height={CS_SAFE.stageHeight}
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            {/* Users -> Product/App */}
            <SvgArrow
              x1={315}
              y1={395}
              x2={570}
              y2={395}
              color={CS_COLORS.cyan}
              progress={ramp(absFrame, bProblem.startFrame + 8, bProblem.startFrame + 36)}
              label="same product"
              labelOffsetY={-26}
            />
            {/* App -> Redis */}
            <SvgArrow
              x1={840}
              y1={395}
              x2={980}
              y2={395}
              color={isRedisBeat ? CS_COLORS.amber : CS_COLORS.coral}
              dashed
              progress={ramp(absFrame, bProblem.startFrame + 28, bProblem.startFrame + 56)}
              label="MISS"
              labelOffsetY={-26}
            />
            {/* Single DB query goal */}
            <SvgArrow
              x1={1230}
              y1={395}
              x2={1410}
              y2={395}
              color={CS_COLORS.green}
              strokeWidth={4.5}
              progress={ramp(absFrame, bGoal.startFrame, bGoal.startFrame + 30)}
              label="1 query?"
              labelOffsetY={-26}
              opacity={goalOp}
            />

            {/* Animated traveling packet on the goal path */}
            {goalOp > 0.2 ? (
              <SvgPacket
                x1={315}
                y1={395}
                x2={570}
                y2={395}
                t={pktT}
                color={CS_COLORS.cyan}
              />
            ) : null}
            {goalOp > 0.2 && pktT > 0.5 ? (
              <SvgPacket
                x1={1230}
                y1={395}
                x2={1410}
                y2={395}
                t={(pktT - 0.5) * 2}
                color={CS_COLORS.green}
              />
            ) : null}
          </svg>

          {/* Left: 1 Million Users */}
          <div style={{ opacity: probOp }}>
            <UserPill cx={190} cy={315} label="User 1" color={CS_COLORS.cyan} width={190} />
            <UserPill cx={190} cy={395} label="User 2" color={CS_COLORS.cyan} width={190} />
            <UserPill cx={190} cy={475} label="... 1,000,000" color={CS_COLORS.amber} width={220} />
            <div
              style={{
                position: 'absolute',
                left: 60,
                top: 530,
                width: 260,
                textAlign: 'center',
                fontFamily: CS_FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: CS_COLORS.amber,
              }}
            >
              All at the same moment
            </div>
          </div>

          {/* Center-left: Shopping App */}
          <SystemBox
            cx={705}
            cy={395}
            w={265}
            h={195}
            title="Shopping App"
            subtitle="GET /product/101"
            badge="BACKEND"
            accent={CS_COLORS.cyan}
            statusText="Everyone gets data"
            statusColor={CS_COLORS.green}
            opacity={probOp}
          />

          {/* Center-right: Redis Cache (empty) */}
          <SystemBox
            cx={1105}
            cy={395}
            w={245}
            h={195}
            title="Redis Cache"
            subtitle="product:101"
            badge={isRedisBeat ? 'NOT ENOUGH ALONE' : 'CACHE'}
            accent={isRedisBeat ? CS_COLORS.amber : CS_COLORS.coral}
            bg={isRedisBeat ? CS_COLORS.amberBg : CS_COLORS.coralBg}
            statusText={isRedisBeat ? 'No coordination ?' : 'EMPTY (missing)'}
            statusColor={isRedisBeat ? CS_COLORS.amber : CS_COLORS.coral}
            opacity={probOp}
          />

          {/* Right: Database */}
          <DatabaseNode
            cx={1525}
            cy={395}
            w={215}
            h={205}
            label="Database"
            accent={CS_COLORS.green}
            load={0.14}
            loadLabel="Goal: 1 query"
            opacity={probOp}
          />

          {/* Step-by-step promise pill on beat 1c */}
          <TakeawayPill
            label={
              isRedisBeat
                ? "Let's build the solution step by step from the beginning →"
                : 'Every user still receives the product details'
            }
            accent={isRedisBeat ? CS_COLORS.amber : CS_COLORS.green}
            opacity={isRedisBeat ? redisOp : goalOp}
            bottom={22}
          />
        </div>
      ) : null}
    </div>
  );
};

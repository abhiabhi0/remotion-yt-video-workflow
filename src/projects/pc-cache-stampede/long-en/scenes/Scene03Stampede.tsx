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
import { clamp01, lerp, loopProgress, ramp, settleIn } from '../syncUtils';
import { CS_COLORS, CS_FONTS, CS_SAFE } from '../theme';
import type { CsChapter } from '../timelineTypes';

/**
 * Chapter 03 — The Cache Stampede (P5–P8)
 * 1) Smartphone goes on sale (1M users arrive, cache is empty)
 * 2) Req 1 checks Redis, finds nothing, starts a slow DB query
 * 3) While Req 1 is still waiting, thousands of others also miss -> EVERY ONE hits the DB!
 * 4) Feedback loop: slower DB -> slower refill -> more requests pile in
 * 5) Name reveal: CACHE STAMPEDE (Thundering Herd Problem)
 */
export const Scene03Stampede: React.FC<{ chapter: CsChapter; absFrame: number }> = ({
  chapter,
  absFrame,
}) => {
  const bSale = getBeat(chapter, 'sale', 0, 0.30);
  const bFirst = getBeat(chapter, 'first_req', 0.30, 0.50);
  const bFlood = getBeat(chapter, 'flood', 0.50, 0.80);
  const bLoop = getBeat(chapter, 'loop', 0.80, 0.90);
  const bName = getBeat(chapter, 'name', 0.90, 1.0);

  const isFlood = absFrame >= bFlood.startFrame;
  const isLoop = absFrame >= bLoop.startFrame;
  const isName = absFrame >= bName.startFrame;

  const firstQueryProgress = clamp01(
    ramp(absFrame, bFirst.startFrame + 12, bFlood.endFrame + 20),
  );
  const floodStrength = ramp(absFrame, bFlood.startFrame, bFlood.startFrame + 90);
  const dbLoad = isFlood ? lerp(0.28, 0.99, floodStrength) : lerp(0.08, 0.28, firstQueryProgress);

  const floodRows = [225, 285, 345, 405, 465, 525, 585];

  return (
    <div style={{ position: 'relative', width: CS_SAFE.contentWidth, height: CS_SAFE.stageHeight }}>
      {!isName ? (
        <ConceptBanner
          tag={
            isLoop
              ? 'VICIOUS CYCLE'
              : isFlood
                ? 'WHAT GOES WRONG'
                : 'FLASH SALE'
          }
          text={
            isLoop
              ? 'Slower DB → slower cache refill → even more requests pile in'
              : isFlood
                ? 'Cache is still empty → thousands fire identical DB queries'
                : absFrame >= bFirst.startFrame
                  ? 'First request misses and starts a slow database query...'
                  : 'Major online sale: 1,000,000 users open the smartphone page'
          }
          accent={isFlood ? CS_COLORS.coral : CS_COLORS.amber}
          y={18}
        />
      ) : null}

      {/* Name reveal card centered clearly at the end of the chapter */}
      {isName ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(6, 10, 20, 0.96)',
            opacity: settleIn(absFrame, bName.startFrame, 16),
            zIndex: 30,
          }}
        >
          <div
            style={{
              fontFamily: CS_FONTS.heading,
              fontSize: 88,
              fontWeight: 800,
              color: CS_COLORS.white,
              letterSpacing: '-0.03em',
            }}
          >
            Cache Stampede
          </div>
          <div
            style={{
              fontFamily: CS_FONTS.heading,
              fontSize: 40,
              fontWeight: 600,
              color: CS_COLORS.amber,
              marginTop: 14,
            }}
          >
            Thundering Herd Problem
          </div>
        </div>
      ) : null}

      {/* Main Stampede Diagram */}
      <svg
        width={CS_SAFE.contentWidth}
        height={CS_SAFE.stageHeight}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* First request path */}
        {absFrame >= bFirst.startFrame && !isFlood ? (
          <>
            <SvgArrow
              x1={275}
              y1={390}
              x2={870}
              y2={390}
              color={CS_COLORS.amber}
              progress={ramp(absFrame, bFirst.startFrame, bFirst.startFrame + 32)}
              label="Req 1: MISS"
              labelOffsetY={-26}
            />
            <SvgArrow
              x1={1135}
              y1={390}
              x2={1405}
              y2={390}
              color={CS_COLORS.coral}
              strokeWidth={4.5}
              progress={ramp(absFrame, bFirst.startFrame + 28, bFirst.startFrame + 60)}
              label="slow query..."
              labelOffsetY={-26}
            />
            <SvgPacket
              x1={1135}
              y1={390}
              x2={1405}
              y2={390}
              t={loopProgress(absFrame, bFirst.startFrame + 30, 120)}
              color={CS_COLORS.amber}
            />
          </>
        ) : null}

        {/* Stampede flood: many parallel arrows hitting the DB */}
        {isFlood
          ? floodRows.map((ry, i) => {
              const delay = i * 8;
              const arrowP = ramp(absFrame, bFlood.startFrame + delay, bFlood.startFrame + delay + 28);
              const pktT = loopProgress(absFrame, bFlood.startFrame + delay, 52 + (i % 3) * 11);
              return (
                <g key={ry} opacity={arrowP}>
                  <path
                    d={`M 275 ${ry} L 870 ${lerp(ry, 390, 0.52)}`}
                    fill="none"
                    stroke={CS_COLORS.coral}
                    strokeWidth={3}
                    opacity={0.78}
                  />
                  <path
                    d={`M 1135 ${lerp(ry, 390, 0.52)} L 1405 ${lerp(ry, 390, 0.25)}`}
                    fill="none"
                    stroke={CS_COLORS.coral}
                    strokeWidth={3.5}
                    opacity={0.9}
                  />
                  <SvgPacket
                    x1={275}
                    y1={ry}
                    x2={870}
                    y2={lerp(ry, 390, 0.52)}
                    t={pktT}
                    color={CS_COLORS.coral}
                    r={7}
                  />
                  <SvgPacket
                    x1={1135}
                    y1={lerp(ry, 390, 0.52)}
                    x2={1405}
                    y2={lerp(ry, 390, 0.25)}
                    t={pktT}
                    color={CS_COLORS.coral}
                    r={7}
                  />
                </g>
              );
            })
          : null}
      </svg>

      {/* Left: Users / Flash sale */}
      {!isFlood ? (
        <div style={{ opacity: settleIn(absFrame, bSale.startFrame, 16) }}>
          <div
            style={{
              position: 'absolute',
              left: 70,
              top: 230,
              width: 225,
              padding: '22px 16px',
              backgroundColor: CS_COLORS.surface,
              border: `2.5px solid ${CS_COLORS.amber}`,
              borderRadius: 20,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 6 }}>📱</div>
            <div style={{ fontFamily: CS_FONTS.heading, fontSize: 24, fontWeight: 700, color: CS_COLORS.white }}>
              Flash Sale
            </div>
            <div style={{ fontFamily: CS_FONTS.mono, fontSize: 18, color: CS_COLORS.amber, marginTop: 6 }}>
              product:101
            </div>
          </div>
          <UserPill cx={182} cy={465} label="1M Users" color={CS_COLORS.cyan} width={215} />
        </div>
      ) : (
        floodRows.map((ry, i) => (
          <UserPill
            key={ry}
            cx={182}
            cy={ry}
            label={`Req ${i + 1}`}
            color={CS_COLORS.coral}
            width={175}
            opacity={settleIn(absFrame, bFlood.startFrame + i * 6, 12)}
          />
        ))
      )}

      {/* Center: Redis still EMPTY */}
      <SystemBox
        cx={1002}
        cy={390}
        w={265}
        h={215}
        title="Redis Cache"
        subtitle="product:101"
        badge="STILL EMPTY"
        accent={CS_COLORS.coral}
        bg={CS_COLORS.coralBg}
        statusText={isFlood ? 'MISS × thousands!' : 'Waiting for Req 1...'}
        statusColor={CS_COLORS.coral}
      >
        {absFrame >= bFirst.startFrame ? (
          <div style={{ width: '88%', marginTop: 14 }}>
            <div
              style={{
                fontFamily: CS_FONTS.mono,
                fontSize: 14,
                color: CS_COLORS.muted,
                marginBottom: 5,
                textAlign: 'center',
              }}
            >
              Req 1 DB Query Progress
            </div>
            <div
              style={{
                height: 12,
                backgroundColor: '#060A14',
                borderRadius: 99,
                border: `1px solid ${CS_COLORS.amber}`,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${Math.round(firstQueryProgress * 72)}%`,
                  height: '100%',
                  backgroundColor: CS_COLORS.amber,
                }}
              />
            </div>
          </div>
        ) : null}
      </SystemBox>

      {/* Right: Database getting hammered */}
      <DatabaseNode
        cx={1525}
        cy={390}
        w={220}
        h={220}
        label="Database"
        accent={isFlood ? CS_COLORS.coral : CS_COLORS.amber}
        load={dbLoad}
        loadLabel={
          isFlood
            ? dbLoad > 0.8
              ? 'OVERLOADED!'
              : 'Hammered!'
            : absFrame >= bFirst.startFrame
              ? 'Busy (Req 1)...'
              : 'Calm'
        }
      />

      {/* Feedback loop callout */}
      {isLoop && !isName ? (
        <div
          style={{
            position: 'absolute',
            left: 520,
            top: 618,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            backgroundColor: 'rgba(136, 19, 55, 0.72)',
            border: `2px solid ${CS_COLORS.coral}`,
            borderRadius: 16,
            padding: '14px 30px',
            opacity: settleIn(absFrame, bLoop.startFrame, 14),
          }}
        >
          <span style={{ fontFamily: CS_FONTS.mono, fontSize: 20, fontWeight: 700, color: CS_COLORS.white }}>
            DB slows down
          </span>
          <span style={{ color: CS_COLORS.coral, fontSize: 24, fontWeight: 800 }}>→</span>
          <span style={{ fontFamily: CS_FONTS.mono, fontSize: 20, fontWeight: 700, color: CS_COLORS.white }}>
            Cache refills slower
          </span>
          <span style={{ color: CS_COLORS.coral, fontSize: 24, fontWeight: 800 }}>→</span>
          <span style={{ fontFamily: CS_FONTS.mono, fontSize: 20, fontWeight: 700, color: CS_COLORS.amber }}>
            More requests pile in!
          </span>
        </div>
      ) : (
        <TakeawayPill
          label={
            isFlood
              ? 'Every user wants the SAME product — yet the DB runs thousands of identical queries'
              : 'Databases take time to respond — and Redis stays empty until Req 1 finishes'
          }
          accent={isFlood ? CS_COLORS.coral : CS_COLORS.amber}
          bottom={20}
        />
      )}
    </div>
  );
};

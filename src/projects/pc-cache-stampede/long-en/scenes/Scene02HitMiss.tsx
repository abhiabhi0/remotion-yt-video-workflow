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
import { loopProgress, ramp, settleIn } from '../syncUtils';
import { CS_COLORS, CS_FONTS, CS_SAFE } from '../theme';
import type { CsChapter } from '../timelineTypes';

/**
 * Chapter 02 — Cache Hit vs Cache Miss (P4)
 * Shows ONE path at a time so beginners immediately grasp Cache-Aside:
 * 1) Setup: User -> Backend -> Redis -> DB
 * 2) Cache HIT (green): Found in Redis -> return immediately, DB untouched!
 * 3) Cache MISS (coral): Missing -> query DB -> save in Redis -> return to user.
 */
export const Scene02HitMiss: React.FC<{ chapter: CsChapter; absFrame: number }> = ({
  chapter,
  absFrame,
}) => {
  const bIntro = getBeat(chapter, 'intro', 0, 0.25);
  const bHit = getBeat(chapter, 'hit', 0.25, 0.56);
  const bMiss = getBeat(chapter, 'miss', 0.56, 1.0);

  const isHit = absFrame >= bHit.startFrame && absFrame < bMiss.startFrame;
  const isMiss = absFrame >= bMiss.startFrame;

  const hitOp = settleIn(absFrame, bHit.startFrame, 14);
  const missOp = settleIn(absFrame, bMiss.startFrame, 14);
  const baseOp = settleIn(absFrame, bIntro.startFrame, 16);

  const hitT = loopProgress(absFrame, bHit.startFrame, 75);
  const missT = loopProgress(absFrame, bMiss.startFrame, 120);

  return (
    <div style={{ position: 'relative', width: CS_SAFE.contentWidth, height: CS_SAFE.stageHeight }}>
      <ConceptBanner
        tag={isMiss ? 'CONCEPT 2 · MISS' : isHit ? 'CONCEPT 1 · HIT' : 'CACHE-ASIDE BASICS'}
        text={
          isMiss
            ? 'Cache Miss: query DB → save in Redis → return'
            : isHit
              ? 'Cache Hit: found in Redis → return immediately'
              : 'Normal flow: always check Redis before the database'
        }
        accent={isMiss ? CS_COLORS.coral : isHit ? CS_COLORS.green : CS_COLORS.cyan}
        y={18}
      />

      <svg
        width={CS_SAFE.contentWidth}
        height={CS_SAFE.stageHeight}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* Step 1: User -> Backend (always visible) */}
        <SvgArrow
          x1={270}
          y1={370}
          x2={455}
          y2={370}
          color={CS_COLORS.cyan}
          progress={ramp(absFrame, bIntro.startFrame + 10, bIntro.startFrame + 36)}
          label="1. Open page"
          labelOffsetY={-26}
        />

        {/* Step 2: Backend -> Redis */}
        <SvgArrow
          x1={735}
          y1={370}
          x2={935}
          y2={370}
          color={isMiss ? CS_COLORS.coral : isHit ? CS_COLORS.green : CS_COLORS.cyan}
          progress={ramp(absFrame, bIntro.startFrame + 34, bIntro.startFrame + 60)}
          label="2. Check cache"
          labelOffsetY={-26}
        />

        {/* CACHE HIT return curve (green, clears Backend box cleanly) */}
        {isHit ? (
          <g opacity={hitOp}>
            <SvgArrow
              x1={935}
              y1={460}
              x2={270}
              y2={422}
              curveY={240}
              color={CS_COLORS.green}
              strokeWidth={4.5}
              label="3. FOUND! Return immediately"
              labelOffsetY={26}
            />
            <SvgPacket x1={270} y1={370} x2={455} y2={370} t={Math.min(1, hitT * 3)} color={CS_COLORS.cyan} />
            {hitT > 0.33 && hitT < 0.66 ? (
              <SvgPacket x1={735} y1={370} x2={935} y2={370} t={(hitT - 0.33) * 3} color={CS_COLORS.green} />
            ) : null}
            {hitT >= 0.66 ? (
              <SvgPacket
                x1={935}
                y1={460}
                x2={270}
                y2={422}
                curveY={240}
                t={(hitT - 0.66) * 3}
                color={CS_COLORS.green}
              />
            ) : null}
          </g>
        ) : null}

        {/* CACHE MISS sequence (coral -> DB -> save in Redis -> return) */}
        {isMiss ? (
          <g opacity={missOp}>
            <SvgArrow
              x1={1195}
              y1={370}
              x2={1405}
              y2={370}
              color={CS_COLORS.coral}
              strokeWidth={4.5}
              progress={ramp(absFrame, bMiss.startFrame, bMiss.startFrame + 26)}
              label="3. Query DB"
              labelOffsetY={-26}
            />
            <SvgArrow
              x1={1405}
              y1={435}
              x2={1195}
              y2={435}
              curveY={120}
              color={CS_COLORS.amber}
              strokeWidth={4}
              progress={ramp(absFrame, bMiss.startFrame + 40, bMiss.startFrame + 70)}
              label="4. Save in Redis"
              labelOffsetY={24}
            />
            <SvgArrow
              x1={935}
              y1={460}
              x2={270}
              y2={422}
              curveY={240}
              color={CS_COLORS.green}
              strokeWidth={4}
              progress={ramp(absFrame, bMiss.startFrame + 76, bMiss.startFrame + 106)}
              label="5. Return to user"
              labelOffsetY={26}
            />

            {/* Traveling dot across miss steps */}
            {missT < 0.25 ? (
              <SvgPacket x1={270} y1={370} x2={455} y2={370} t={missT * 4} color={CS_COLORS.cyan} />
            ) : missT < 0.48 ? (
              <SvgPacket x1={735} y1={370} x2={935} y2={370} t={(missT - 0.25) / 0.23} color={CS_COLORS.coral} />
            ) : missT < 0.68 ? (
              <SvgPacket x1={1195} y1={370} x2={1405} y2={370} t={(missT - 0.48) / 0.2} color={CS_COLORS.coral} />
            ) : missT < 0.84 ? (
              <SvgPacket x1={1405} y1={435} x2={1195} y2={435} curveY={120} t={(missT - 0.68) / 0.16} color={CS_COLORS.amber} />
            ) : (
              <SvgPacket x1={935} y1={460} x2={270} y2={422} curveY={240} t={(missT - 0.84) / 0.16} color={CS_COLORS.green} />
            )}
          </g>
        ) : null}
      </svg>

      {/* Consistent actor positions */}
      <UserPill cx={180} cy={385} label="User" color={CS_COLORS.cyan} width={170} opacity={baseOp} />

      <SystemBox
        cx={595}
        cy={385}
        w={275}
        h={190}
        title="Backend"
        subtitle="Product Service"
        badge="APP SERVER"
        accent={CS_COLORS.cyan}
        opacity={baseOp}
      />

      <SystemBox
        cx={1065}
        cy={385}
        w={255}
        h={190}
        title="Redis Cache"
        subtitle="product:101"
        badge={isMiss ? 'CACHE MISS ✗' : isHit ? 'CACHE HIT ✓' : 'FAST MEMORY'}
        accent={isMiss ? CS_COLORS.coral : isHit ? CS_COLORS.green : CS_COLORS.cyan}
        bg={isMiss ? CS_COLORS.coralBg : isHit ? CS_COLORS.greenBg : CS_COLORS.surface}
        statusText={
          isMiss ? 'Not found → refill' : isHit ? 'Found! Fast return' : 'Check here first'
        }
        statusColor={isMiss ? CS_COLORS.coral : isHit ? CS_COLORS.green : CS_COLORS.cyan}
        opacity={baseOp}
      />

      <DatabaseNode
        cx={1520}
        cy={385}
        w={215}
        h={205}
        label="Database"
        accent={isMiss ? CS_COLORS.coral : CS_COLORS.borderBright}
        load={isMiss ? 0.28 : 0.05}
        loadLabel={isMiss ? 'Queried once' : isHit ? 'Untouched ✓' : 'Waiting'}
        opacity={isHit ? 0.35 : baseOp}
      />

      {/* Quiet label explaining DB untouched during HIT */}
      {isHit ? (
        <div
          style={{
            position: 'absolute',
            left: 1410,
            top: 235,
            width: 220,
            textAlign: 'center',
            fontFamily: CS_FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            color: CS_COLORS.green,
            opacity: hitOp,
          }}
        >
          DB not touched!
        </div>
      ) : null}

      <TakeawayPill
        label={
          isMiss
            ? 'For everyday traffic, cache-aside works great ✓'
            : isHit
              ? 'Fastest path: database does zero work'
              : 'Redis stores hot product details in fast memory'
        }
        accent={isMiss ? CS_COLORS.amber : CS_COLORS.green}
        bottom={20}
      />
    </div>
  );
};

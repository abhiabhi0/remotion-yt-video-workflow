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
import { ramp, settleIn } from '../syncUtils';
import { CS_COLORS, CS_FONTS, CS_SAFE } from '../theme';
import type { CsChapter } from '../timelineTypes';

/**
 * Chapter 04 — Request Coalescing (P9–P11)
 * 1) Big idea: 1 request loads from DB, others wait and share the result
 * 2) Worked example: 5 requests for Product 101
 *    - Req 1 registers as LOADER (in-flight promise / singleflight)
 *    - Reqs 2–5 wait on that same in-flight call
 *    - DB responds ONCE -> saves to Redis -> fans out to ALL 5!
 * 3) Per-product isolation: Product 202 runs independently in its own lane!
 */
export const Scene04Coalescing: React.FC<{ chapter: CsChapter; absFrame: number }> = ({
  chapter,
  absFrame,
}) => {
  const bIdea = getBeat(chapter, 'idea', 0, 0.24);
  const bLoader = getBeat(chapter, 'loader', 0.24, 0.44);
  const bWaiters = getBeat(chapter, 'waiters', 0.44, 0.62);
  const bFanout = getBeat(chapter, 'fanout', 0.62, 0.80);
  const bIsolation = getBeat(chapter, 'isolation', 0.80, 1.0);

  const isIso = absFrame >= bIsolation.startFrame;
  const isFanout = absFrame >= bFanout.startFrame;
  const isWaiters = absFrame >= bWaiters.startFrame;
  const isLoader = absFrame >= bLoader.startFrame;

  const reqYs = [205, 285, 365, 445, 525];
  const loaderP = ramp(absFrame, bLoader.startFrame, bLoader.startFrame + 36);
  const dbQueryP = ramp(absFrame, bLoader.startFrame + 28, bFanout.startFrame);
  const fanoutP = ramp(absFrame, bFanout.startFrame, bFanout.startFrame + 42);
  const isoP = settleIn(absFrame, bIsolation.startFrame, 18);

  return (
    <div style={{ position: 'relative', width: CS_SAFE.contentWidth, height: CS_SAFE.stageHeight }}>
      <ConceptBanner
        tag={
          isIso
            ? 'PER-PRODUCT ISOLATION'
            : isFanout
              ? 'RESULT SHARED'
              : isWaiters
                ? 'OTHERS WAIT'
                : 'REQUEST COALESCING'
        }
        text={
          isIso
            ? 'Product 202 loads independently — never blocked by Product 101'
            : isFanout
              ? '1 DB response → written to cache → shared with all 5 users!'
              : isWaiters
                ? 'Requests 2–5 share Req 1’s in-flight promise (singleflight)'
                : isLoader
                  ? 'Req 1 misses cache and registers as the Loader for Product 101'
                  : 'Rule: 1 request loads from DB · all duplicates wait for it'
        }
        accent={isIso ? CS_COLORS.violet : isFanout ? CS_COLORS.green : CS_COLORS.cyan}
        y={18}
      />

      <svg
        width={CS_SAFE.contentWidth}
        height={CS_SAFE.stageHeight}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* 5 request arrows into the coalescer box */}
        {reqYs.map((ry, i) => {
          const isFirst = i === 0;
          const visible = isFirst ? settleIn(absFrame, bIdea.startFrame, 16) : settleIn(absFrame, bWaiters.startFrame + (i - 1) * 8, 12);
          if (visible <= 0.01 && !isFirst) return null;
          const color = isFanout
            ? CS_COLORS.green
            : isFirst
              ? CS_COLORS.cyan
              : CS_COLORS.amber;
          return (
            <g key={ry} opacity={isFirst ? 1 : visible}>
              <SvgArrow
                x1={255}
                y1={ry}
                x2={505}
                y2={isFirst ? 285 : 375}
                color={color}
                strokeWidth={isFirst ? 4 : 2.8}
                dashed={!isFirst && !isFanout}
              />
              {isFanout ? (
                <SvgPacket
                  x1={505}
                  y1={isFirst ? 285 : 375}
                  x2={255}
                  y2={ry}
                  t={fanoutP}
                  color={CS_COLORS.green}
                  r={8}
                />
              ) : null}
            </g>
          );
        })}

        {/* Singleflight -> Redis / DB (ONLY ONE query arrow!) */}
        <SvgArrow
          x1={925}
          y1={355}
          x2={1405}
          y2={355}
          color={isFanout ? CS_COLORS.green : CS_COLORS.cyan}
          strokeWidth={5}
          progress={loaderP}
          label="ONLY 1 DB QUERY"
          labelOffsetY={-28}
        />
        {isLoader && !isFanout ? (
          <SvgPacket
            x1={925}
            y1={355}
            x2={1405}
            y2={355}
            t={dbQueryP}
            color={CS_COLORS.cyan}
            r={10}
          />
        ) : null}
        {isFanout ? (
          <SvgPacket
            x1={1405}
            y1={355}
            x2={925}
            y2={355}
            t={fanoutP}
            color={CS_COLORS.green}
            r={11}
          />
        ) : null}

        {/* Independent lane for Product 202 */}
        {isIso ? (
          <g opacity={isoP}>
            <SvgArrow
              x1={275}
              y1={648}
              x2={505}
              y2={648}
              color={CS_COLORS.violet}
              strokeWidth={4}
            />
            <SvgArrow
              x1={925}
              y1={648}
              x2={1405}
              y2={530}
              color={CS_COLORS.violet}
              strokeWidth={4}
              label="runs independently"
              labelOffsetY={-22}
            />
          </g>
        ) : null}
      </svg>

      {/* Left: 5 Requests for Product 101 */}
      {reqYs.map((ry, i) => {
        const isFirst = i === 0;
        const opacity = isFirst
          ? settleIn(absFrame, bIdea.startFrame, 16)
          : isWaiters
            ? settleIn(absFrame, bWaiters.startFrame + (i - 1) * 8, 12)
            : 0.25;
        return (
          <UserPill
            key={ry}
            cx={165}
            cy={ry}
            label={isFirst ? 'Req 1 · 101' : `Req ${i + 1} · 101`}
            status={isFanout ? '✓' : isFirst ? '★' : isWaiters ? '⏳' : ''}
            color={
              isFanout
                ? CS_COLORS.green
                : isFirst
                  ? CS_COLORS.cyan
                  : CS_COLORS.amber
            }
            width={195}
            opacity={opacity}
          />
        );
      })}

      {/* Center: In-Memory Coalescer Box */}
      <SystemBox
        cx={715}
        cy={355}
        w={420}
        h={330}
        title="Product 101 Loader"
        subtitle="in-flight promise / singleflight"
        badge="IN-MEMORY COALESCER"
        accent={isFanout ? CS_COLORS.green : CS_COLORS.cyan}
        bg={isFanout ? CS_COLORS.greenBg : CS_COLORS.surface}
      >
        <div style={{ width: '92%', marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              backgroundColor: 'rgba(8, 51, 68, 0.72)',
              border: `1.5px solid ${CS_COLORS.cyan}`,
              borderRadius: 10,
              padding: '8px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: CS_FONTS.mono,
              fontSize: 17,
              color: CS_COLORS.white,
            }}
          >
            <span>Leader:</span>
            <strong style={{ color: CS_COLORS.cyan }}>Req 1 (querying DB)</strong>
          </div>
          <div
            style={{
              backgroundColor: 'rgba(120, 53, 15, 0.52)',
              border: `1.5px solid ${isFanout ? CS_COLORS.green : CS_COLORS.amber}`,
              borderRadius: 10,
              padding: '8px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: CS_FONTS.mono,
              fontSize: 17,
              color: CS_COLORS.white,
              opacity: isWaiters ? 1 : 0.25,
            }}
          >
            <span>Waiting:</span>
            <strong style={{ color: isFanout ? CS_COLORS.green : CS_COLORS.amber }}>
              {isFanout ? 'Req 2–5 served ✓' : 'Req 2, 3, 4, 5'}
            </strong>
          </div>
          {isFanout ? (
            <div
              style={{
                backgroundColor: CS_COLORS.greenBg,
                border: `1.5px solid ${CS_COLORS.green}`,
                borderRadius: 10,
                padding: '7px 14px',
                textAlign: 'center',
                fontFamily: CS_FONTS.mono,
                fontSize: 17,
                fontWeight: 700,
                color: CS_COLORS.green,
              }}
            >
              Written to Redis ✓
            </div>
          ) : null}
        </div>
      </SystemBox>

      {/* Independent lane: Product 202 */}
      {isIso ? (
        <div style={{ opacity: isoP }}>
          <UserPill
            cx={165}
            cy={648}
            label="Req · 202"
            color={CS_COLORS.violet}
            width={195}
          />
          <SystemBox
            cx={715}
            cy={648}
            w={420}
            h={98}
            title="Product 202 Loader"
            subtitle="Separate key → no waiting on 101"
            accent={CS_COLORS.violet}
            bg={CS_COLORS.violetBg}
          />
        </div>
      ) : null}

      {/* Right: Calm Database */}
      <DatabaseNode
        cx={1525}
        cy={395}
        w={220}
        h={215}
        label="Database"
        accent={CS_COLORS.green}
        load={isIso ? 0.28 : 0.16}
        loadLabel={isIso ? '2 keys · 1 query each' : 'Just 1 query!'}
      />

      <TakeawayPill
        label={
          isIso
            ? 'Coalescing is per product key — Product 202 never waits on Product 101'
            : isFanout
              ? '5 users got their data · Only 1 database query ran ✓'
              : 'One loader fetches from the DB; duplicate requests wait for that exact result'
        }
        accent={isIso ? CS_COLORS.violet : CS_COLORS.green}
        bottom={isIso ? 12 : 20}
      />
    </div>
  );
};

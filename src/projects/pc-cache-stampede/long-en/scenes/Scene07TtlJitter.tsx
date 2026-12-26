import React from 'react';
import { getBeat } from '../beatHelper';
import { ConceptBanner, TakeawayPill } from '../components/DiagramPrimitives';
import { lerp, ramp, seeded, settleIn } from '../syncUtils';
import { CS_COLORS, CS_FONTS, CS_SAFE } from '../theme';
import type { CsChapter } from '../timelineTypes';

/**
 * Chapter 07 — Mass Expiration & TTL Jitter (P20–P21)
 * Visual timeline (illustrative, no fake benchmarks):
 * 1) Thousands of different products all expire at 10:00 sharp -> SPIKE!
 * 2) Add TTL Jitter (9:50 .. 10:10) -> load smoothly spreads flat!
 * 3) Bonus badge for ultra-popular products: background refresh before expiry.
 */
export const Scene07TtlJitter: React.FC<{ chapter: CsChapter; absFrame: number }> = ({
  chapter,
  absFrame,
}) => {
  const bSpike = getBeat(chapter, 'spike', 0, 0.36);
  const bJitter = getBeat(chapter, 'jitter', 0.36, 0.78);
  const bRefresh = getBeat(chapter, 'refresh', 0.78, 1.0);

  const isJitter = absFrame >= bJitter.startFrame;
  const isRefresh = absFrame >= bRefresh.startFrame;
  const morph = ramp(absFrame, bJitter.startFrame, bJitter.startFrame + 56);

  // 25 illustrative expiration slots from 9:48 to 10:12 (center = 10:00)
  const bars = Array.from({ length: 25 }, (_, i) => {
    const spikeH = i === 12 ? 320 : Math.abs(i - 12) === 1 ? 45 : 8;
    const jitterH = i >= 2 && i <= 22 ? 42 + seeded(i + 17) * 34 : 8;
    const h = lerp(spikeH, jitterH, morph);
    return { i, h };
  });

  return (
    <div style={{ position: 'relative', width: CS_SAFE.contentWidth, height: CS_SAFE.stageHeight }}>
      <ConceptBanner
        tag={isRefresh ? 'PRO TIP' : isJitter ? 'SOLUTION · TTL JITTER' : 'ONE LAST SCENARIO'}
        text={
          isRefresh
            ? 'Ultra-popular products: refresh in background before TTL hits zero'
            : isJitter
              ? 'Add small random variation so keys expire between 9:50 and 10:10'
              : 'Thousands of different products all expire at 10:00 sharp!'
        }
        accent={isRefresh ? CS_COLORS.cyan : isJitter ? CS_COLORS.green : CS_COLORS.coral}
        y={18}
      />

      {/* Timeline chart container */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          right: 110,
          top: 128,
          height: 455,
          backgroundColor: CS_COLORS.surface,
          border: `2px solid ${isJitter ? CS_COLORS.green : CS_COLORS.coral}`,
          borderRadius: 22,
          padding: '30px 48px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <div style={{ fontFamily: CS_FONTS.heading, fontSize: 26, fontWeight: 700, color: CS_COLORS.white }}>
            Expirations Over Time (Illustrative)
          </div>
          <div
            style={{
              fontFamily: CS_FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              color: isJitter ? CS_COLORS.green : CS_COLORS.coral,
              backgroundColor: isJitter ? CS_COLORS.greenBg : CS_COLORS.coralBg,
              border: `1.5px solid ${isJitter ? CS_COLORS.green : CS_COLORS.coral}`,
              borderRadius: 8,
              padding: '5px 14px',
            }}
          >
            {isJitter ? 'TTL = 10 min ± 10s (Jitter)' : 'TTL = 10 min (Exact)'}
          </div>
        </div>

        {/* Bars */}
        <div
          style={{
            position: 'absolute',
            left: 58,
            right: 58,
            bottom: 72,
            height: 330,
            display: 'flex',
            alignItems: 'flex-end',
            gap: 10,
            borderBottom: `2px solid ${CS_COLORS.borderBright}`,
            paddingBottom: 2,
          }}
        >
          {bars.map(({ i, h }) => {
            const isCenter = i === 12;
            const color = isJitter ? CS_COLORS.green : isCenter ? CS_COLORS.coral : CS_COLORS.borderBright;
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: h,
                  backgroundColor: color,
                  borderRadius: '6px 6px 0 0',
                  opacity: settleIn(absFrame, bSpike.startFrame + 8, 16),
                }}
              />
            );
          })}
        </div>

        {/* X-axis labels */}
        <div
          style={{
            position: 'absolute',
            left: 58,
            right: 58,
            bottom: 24,
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: CS_FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            color: CS_COLORS.muted,
          }}
        >
          <span>9:50</span>
          <span style={{ color: isJitter ? CS_COLORS.green : CS_COLORS.coral }}>10:00</span>
          <span>10:10</span>
        </div>
      </div>

      {/* Minimal hot-key background refresh visual chip */}
      {isRefresh ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 626,
            display: 'flex',
            justifyContent: 'center',
            opacity: settleIn(absFrame, bRefresh.startFrame, 16),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: CS_COLORS.cyanBg,
              border: `2px solid ${CS_COLORS.cyan}`,
              borderRadius: 999,
              padding: '12px 28px',
              fontFamily: CS_FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              color: CS_COLORS.cyan,
            }}
          >
            ↻ Background Refresh (hot keys)
          </div>
        </div>
      ) : (
        <TakeawayPill
          label={
            isJitter
              ? 'Same total expirations — smoothly spread out instead of hitting the DB all at once ✓'
              : 'Even with 1 loader per product, thousands of different products expiring together still spikes the DB'
          }
          accent={isJitter ? CS_COLORS.green : CS_COLORS.coral}
          bottom={22}
        />
      )}
    </div>
  );
};

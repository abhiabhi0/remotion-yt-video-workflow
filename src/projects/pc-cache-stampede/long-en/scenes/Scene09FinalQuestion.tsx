import React from 'react';
import { settleIn } from '../syncUtils';
import { CS_COLORS, CS_FONTS, CS_SAFE } from '../theme';
import type { CsChapter } from '../timelineTypes';

/**
 * Chapter 09 — One Final Question (P23)
 * Contrasts 1M users x 1 product (solved) vs 1M users x 1M different products (open question).
 */
export const Scene09FinalQuestion: React.FC<{ chapter: CsChapter; absFrame: number }> = ({
  chapter,
  absFrame,
}) => {
  const opLeft = settleIn(absFrame, chapter.startFrame + 6, 18);
  const opRight = settleIn(absFrame, chapter.startFrame + 48, 20);
  const opCta = settleIn(absFrame, chapter.startFrame + 160, 20);

  return (
    <div style={{ position: 'relative', width: CS_SAFE.contentWidth, height: CS_SAFE.stageHeight }}>
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 196,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 44,
        }}
      >
        {/* Left: Today's scenario */}
        <div
          style={{
            backgroundColor: CS_COLORS.greenBg,
            border: `2.5px solid ${CS_COLORS.green}`,
            borderRadius: 24,
            padding: '44px 38px',
            textAlign: 'center',
            opacity: opLeft,
          }}
        >
          <div style={{ fontFamily: CS_FONTS.mono, fontSize: 19, fontWeight: 700, color: CS_COLORS.green, marginBottom: 18 }}>
            TODAY’S PROBLEM
          </div>
          <div style={{ fontFamily: CS_FONTS.heading, fontSize: 40, fontWeight: 800, color: CS_COLORS.white, lineHeight: 1.2 }}>
            1,000,000 Users
            <br />
            1 Same Product
          </div>
          <div style={{ fontFamily: CS_FONTS.mono, fontSize: 22, color: CS_COLORS.muted, marginTop: 22 }}>
            product:101 · product:101 · ...
          </div>
          <div
            style={{
              display: 'inline-block',
              marginTop: 34,
              fontFamily: CS_FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              color: CS_COLORS.green,
              backgroundColor: 'rgba(6, 10, 20, 0.72)',
              border: `2px solid ${CS_COLORS.green}`,
              borderRadius: 999,
              padding: '10px 26px',
            }}
          >
            Request Coalescing Solves It ✓
          </div>
        </div>

        {/* Right: New question */}
        <div
          style={{
            backgroundColor: CS_COLORS.violetBg,
            border: `2.5px solid ${CS_COLORS.violet}`,
            borderRadius: 24,
            padding: '44px 38px',
            textAlign: 'center',
            opacity: opRight,
          }}
        >
          <div style={{ fontFamily: CS_FONTS.mono, fontSize: 19, fontWeight: 700, color: CS_COLORS.violet, marginBottom: 18 }}>
            NEW SCENARIO
          </div>
          <div style={{ fontFamily: CS_FONTS.heading, fontSize: 40, fontWeight: 800, color: CS_COLORS.white, lineHeight: 1.2 }}>
            1,000,000 Users
            <br />
            1,000,000 Products
          </div>
          <div style={{ fontFamily: CS_FONTS.mono, fontSize: 22, color: CS_COLORS.muted, marginTop: 22 }}>
            product:1 · product:2 · ... · 1M
          </div>
          <div
            style={{
              display: 'inline-block',
              marginTop: 34,
              fontFamily: CS_FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              color: CS_COLORS.amber,
              backgroundColor: 'rgba(6, 10, 20, 0.72)',
              border: `2px solid ${CS_COLORS.amber}`,
              borderRadius: 999,
              padding: '10px 26px',
            }}
          >
            Does Coalescing Still Solve It?
          </div>
        </div>
      </div>

      {/* CTA */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 42,
          display: 'flex',
          justifyContent: 'center',
          opacity: opCta,
        }}
      >
        <div
          style={{
            fontFamily: CS_FONTS.heading,
            fontSize: 30,
            fontWeight: 700,
            color: CS_COLORS.white,
            backgroundColor: CS_COLORS.surfaceElevated,
            border: `2px solid ${CS_COLORS.cyan}`,
            borderRadius: 999,
            padding: '14px 40px',
          }}
        >
          Share your answer in the comments ↓
        </div>
      </div>
    </div>
  );
};

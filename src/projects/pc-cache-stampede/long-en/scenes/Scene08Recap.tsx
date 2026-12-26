import React from 'react';
import { ConceptBanner, TakeawayPill } from '../components/DiagramPrimitives';
import { settleIn } from '../syncUtils';
import { CS_COLORS, CS_FONTS, CS_SAFE } from '../theme';
import type { CsChapter } from '../timelineTypes';

/**
 * Chapter 08 — Complete Interview Answer Recap (P22)
 * Reveals each layer of the architecture one by one in calm, clear order.
 */
export const Scene08Recap: React.FC<{ chapter: CsChapter; absFrame: number }> = ({
  chapter,
  absFrame,
}) => {
  const span = Math.max(1, chapter.endFrame - chapter.startFrame);
  const items = [
    { num: '1', title: 'Cache-Aside', desc: 'Check Redis first; populate on miss', color: CS_COLORS.cyan },
    { num: '2', title: 'L1 In-Memory Coalescing', desc: 'One loader per server; protects Redis', color: CS_COLORS.green },
    { num: '3', title: 'L2 Redis Distributed Lock', desc: 'Coordinate across multiple servers', color: CS_COLORS.violet },
    { num: '4', title: 'TTL + Double-Checked Lock', desc: 'Auto-expire crashes; re-check cache', color: CS_COLORS.amber },
    { num: '5', title: 'Safe Owner ID Unlock', desc: 'Verify token before deleting lock', color: CS_COLORS.green },
    { num: '6', title: 'TTL Jitter & Fallbacks', desc: 'Spread expirations, max wait, stale/fail-fast', color: CS_COLORS.cyan },
  ];

  return (
    <div style={{ position: 'relative', width: CS_SAFE.contentWidth, height: CS_SAFE.stageHeight }}>
      <ConceptBanner
        tag="INTERVIEW SUMMARY"
        text="Your complete, structured answer in 6 building blocks"
        accent={CS_COLORS.green}
        y={18}
      />

      <div
        style={{
          position: 'absolute',
          left: 40,
          right: 40,
          top: 122,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
        }}
      >
        {items.map((item, idx) => {
          const trigger = chapter.startFrame + Math.round((span * idx) / (items.length + 1));
          const op = settleIn(absFrame, trigger, 16);
          return (
            <div
              key={item.num}
              style={{
                backgroundColor: CS_COLORS.surface,
                border: `2.5px solid ${item.color}`,
                borderRadius: 20,
                padding: '28px 30px',
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                opacity: op,
                transform: `translateY(${(1 - op) * 14}px)`,
                boxShadow: '0 10px 26px rgba(0,0,0,0.35)',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  backgroundColor: item.color,
                  color: '#060A14',
                  fontFamily: CS_FONTS.mono,
                  fontSize: 28,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {item.num}
              </div>
              <div>
                <div style={{ fontFamily: CS_FONTS.heading, fontSize: 29, fontWeight: 700, color: CS_COLORS.white }}>
                  {item.title}
                </div>
                <div style={{ fontFamily: CS_FONTS.body, fontSize: 22, color: CS_COLORS.muted, marginTop: 4 }}>
                  {item.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <TakeawayPill
        label="Simple foundation → two-layer coordination → real-world failure safety"
        accent={CS_COLORS.green}
        bottom={20}
      />
    </div>
  );
};

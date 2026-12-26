import React from 'react';
import { LRU_COLORS, LRU_FONTS } from '../theme';
import type { ChapterTiming } from '../timelineTypes';
import { ramp, settleIn } from '../syncUtils';
import { ComplexityChart } from '../components/ComplexityChart';
import { WhiteboardStage } from '../components/WhiteboardStage';

interface Props {
  chapter: ChapterTiming;
  absFrame: number;
}

function cueFrame(chapter: ChapterTiming, id: string, fallbackOffset: number): number {
  const found = chapter.cues.find((c) => c.id === id);
  return found ? found.startFrame : chapter.startFrame + fallbackOffset;
}

export const Scene08Complexity: React.FC<Props> = ({ chapter, absFrame }) => {
  const fTable = cueFrame(chapter, 'c8_table', 126);
  const fSpace = cueFrame(chapter, 'c8_space', 866);

  const fRecap = fSpace + 215; // 31762: combined overview after space/chart full-width beats
  const viewMode = absFrame < fSpace ? 'table' : absFrame < fRecap ? 'chart' : 'combined';

  // Sync active highlighted rows directly with narration cues (30807..31547)
  const highlightGetRow = absFrame >= fTable && absFrame < fTable + 150;
  const highlightEvictRow = absFrame >= fTable + 150 && absFrame < fTable + 259;
  const highlightOptAll = absFrame >= fTable + 259 && absFrame < fSpace;

  const rows = [
    { op: 'Get(key)', shortOp: 'Get(key)', map: 'O(1) avg', dll: 'O(1) avg', active: highlightGetRow || highlightOptAll },
    { op: 'Put (update existing)', shortOp: 'Put (update)', map: 'O(1) avg', dll: 'O(1) avg', active: highlightOptAll },
    { op: 'Put (insert w/ space)', shortOp: 'Put (space)', map: 'O(1) avg', dll: 'O(1) avg', active: highlightOptAll },
    { op: 'Put (insert w/ eviction)', shortOp: 'Put (evict)', map: 'O(N) scan', dll: 'O(1) ✓', active: highlightEvictRow || highlightOptAll },
    { op: 'Space Complexity', shortOp: 'Space', map: 'O(N) + cnt', dll: 'O(N) + ptrs', active: viewMode === 'combined' },
  ];

  const chartP = ramp(absFrame, fSpace, fSpace + 115);

  return (
    <WhiteboardStage
      absFrame={absFrame}
      chapterNumber={8}
      chapterTitle="Complexity & Memory Tradeoff"
      mode="COMPLEXITY"
      subtitle="Scan elimination & pointer overhead"
    >
      {viewMode === 'table' && (
        /* Full-width close-up of all 4 time-complexity rows with active spoken row spotlight */
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
          <div
            style={{
              width: 1680,
              backgroundColor: LRU_COLORS.surface,
              border: `2.5px solid ${LRU_COLORS.borderBright}`,
              borderRadius: 20,
              padding: '28px 36px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.45fr 1fr 1fr',
                padding: '10px 22px',
                borderBottom: `2px solid ${LRU_COLORS.borderBright}`,
                fontFamily: LRU_FONTS.mono,
                fontSize: 28,
                fontWeight: 800,
                color: LRU_COLORS.muted,
              }}
            >
              <span>Operation</span>
              <span style={{ color: LRU_COLORS.amber }}>Map + Counter</span>
              <span style={{ color: LRU_COLORS.check }}>Map + DLL</span>
            </div>

            {rows.slice(0, 4).map((r, idx) => {
              const op = settleIn(absFrame, Math.min(fTable + idx * 35, chapter.startFrame + 240), 16);
              return (
                <div
                  key={r.op}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1.45fr 1fr 1fr',
                    alignItems: 'center',
                    padding: '22px 24px',
                    borderRadius: 14,
                    backgroundColor: r.active ? LRU_COLORS.cyanDim : LRU_COLORS.surfaceElevated,
                    border: `2.5px solid ${r.active ? LRU_COLORS.cyan : LRU_COLORS.border}`,
                    opacity: op,
                    fontFamily: LRU_FONTS.mono,
                  }}
                >
                  <span style={{ fontSize: 33, fontWeight: 800, color: LRU_COLORS.offWhite }}>
                    {r.op}
                  </span>
                  <span
                    style={{
                      fontSize: 33,
                      fontWeight: 800,
                      color: r.map.includes('O(N)') ? LRU_COLORS.coral : LRU_COLORS.bodyInk,
                    }}
                  >
                    {r.map}
                  </span>
                  <span
                    style={{
                      fontSize: 33,
                      fontWeight: 800,
                      color: r.dll.includes('✓') ? LRU_COLORS.check : LRU_COLORS.cyan,
                    }}
                  >
                    {r.dll}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {viewMode === 'chart' && (
        /* Full-width asymptotic chart + full-width Space banner during fSpace narration */
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
            height: '100%',
            opacity: settleIn(absFrame, fSpace, 16),
          }}
        >
          <ComplexityChart width={1660} height={560} progress={chartP} />

          <div
            style={{
              width: 1660,
              backgroundColor: LRU_COLORS.surface,
              border: `2px solid ${LRU_COLORS.cyan}`,
              borderRadius: 16,
              padding: '20px 34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontFamily: LRU_FONTS.mono,
            }}
          >
            <span style={{ fontSize: 30, fontWeight: 800, color: LRU_COLORS.cyan }}>
              Space Complexity: O(N) both
            </span>
            <span style={{ fontSize: 28, fontWeight: 700, color: LRU_COLORS.offWhite }}>
              Map + Counter: +uint64 • Map + DLL: +2 pointers/node
            </span>
          </div>
        </div>
      )}

      {viewMode === 'combined' && (
        /* Combined overview brought back for chapter recap */
        <div style={{ display: 'flex', gap: 28, alignItems: 'center', height: '100%' }}>
          <div
            style={{
              width: 860,
              backgroundColor: LRU_COLORS.surface,
              border: `2px solid ${LRU_COLORS.borderBright}`,
              borderRadius: 18,
              padding: 22,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.15fr 1fr 1fr',
                padding: '8px 14px',
                borderBottom: `2px solid ${LRU_COLORS.borderBright}`,
                fontFamily: LRU_FONTS.mono,
                fontSize: 24,
                fontWeight: 800,
                color: LRU_COLORS.muted,
              }}
            >
              <span>Operation</span>
              <span style={{ color: LRU_COLORS.amber }}>Map+Cnt</span>
              <span style={{ color: LRU_COLORS.check }}>Map+DLL</span>
            </div>

            {rows.map((r) => (
              <div
                key={r.op}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.15fr 1fr 1fr',
                  alignItems: 'center',
                  padding: '15px 16px',
                  borderRadius: 12,
                  backgroundColor: r.active ? LRU_COLORS.amberDim : r.op.includes('eviction') ? LRU_COLORS.cyanDim : LRU_COLORS.surfaceElevated,
                  border: `2px solid ${r.active ? LRU_COLORS.amber : r.op.includes('eviction') ? LRU_COLORS.cyan : LRU_COLORS.border}`,
                  fontFamily: LRU_FONTS.mono,
                }}
              >
                <span style={{ fontSize: 26, fontWeight: 800, color: LRU_COLORS.offWhite }}>
                  {r.shortOp}
                </span>
                <span
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: r.map.includes('O(N)') ? LRU_COLORS.coral : LRU_COLORS.bodyInk,
                  }}
                >
                  {r.map}
                </span>
                <span
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: r.dll.includes('✓') ? LRU_COLORS.check : LRU_COLORS.cyan,
                  }}
                >
                  {r.dll}
                </span>
              </div>
            ))}

            <div
              style={{
                marginTop: 4,
                padding: '12px 16px',
                borderRadius: 10,
                backgroundColor: LRU_COLORS.coralDim,
                border: `1.5px solid ${LRU_COLORS.coral}`,
                fontFamily: LRU_FONTS.mono,
                fontSize: 24,
                fontWeight: 700,
                color: LRU_COLORS.coral,
              }}
            >
              Neither implementation is synchronized yet.
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <ComplexityChart width={864} height={540} progress={1} />
          </div>
        </div>
      )}
    </WhiteboardStage>
  );
};

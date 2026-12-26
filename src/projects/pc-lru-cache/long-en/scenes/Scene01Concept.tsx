import React from 'react';
import { interpolate } from 'remotion';
import { PSEUDO_MAP_GET, PSEUDO_MAP_INIT, PSEUDO_MAP_PUT } from '../codeMasters';
import { KEY_COLORS, LRU_COLORS, LRU_FONTS } from '../theme';
import type { ChapterTiming } from '../timelineTypes';
import { lerp, ramp, settleIn } from '../syncUtils';
import { WhiteboardStage } from '../components/WhiteboardStage';

interface Props {
  chapter: ChapterTiming;
  absFrame: number;
}

function cueFrame(chapter: ChapterTiming, id: string, fallbackOffset: number): number {
  const found = chapter.cues.find((c) => c.id === id);
  return found ? found.startFrame : chapter.startFrame + fallbackOffset;
}

/** Persistent letter card used in Ch1 so nodes keep their identity as they move */
const SlotCard: React.FC<{
  letter: string;
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  statusText?: string;
  statusColor?: string;
  tag?: string;
  neutral?: boolean;
}> = ({ letter, x, y, scale = 1, opacity = 1, statusText, statusColor, tag, neutral = false }) => {
  const accent = neutral ? LRU_COLORS.offWhite : (KEY_COLORS[letter] ?? LRU_COLORS.cyan);
  const borderColor = statusColor ?? (neutral ? LRU_COLORS.borderBright : accent);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 214,
        height: 152,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        backgroundColor: LRU_COLORS.surfaceElevated,
        border: `3px solid ${borderColor}`,
        borderRadius: 18,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
      }}
    >
      {tag && (
        <div
          style={{
            position: 'absolute',
            top: -20,
            backgroundColor: LRU_COLORS.bgInk,
            border: `2px solid ${borderColor}`,
            color: neutral ? LRU_COLORS.offWhite : borderColor,
            fontFamily: LRU_FONTS.mono,
            fontSize: 19,
            fontWeight: 800,
            padding: '3px 13px',
            borderRadius: 8,
            whiteSpace: 'nowrap',
          }}
        >
          {tag}
        </div>
      )}
      <div
        style={{
          fontFamily: LRU_FONTS.mono,
          fontSize: 68,
          fontWeight: 800,
          color: accent,
          lineHeight: 1,
        }}
      >
        {letter}
      </div>
      {statusText && (
        <div
          style={{
            marginTop: 8,
            fontFamily: LRU_FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            color: statusColor ?? LRU_COLORS.bodyInk,
          }}
        >
          {statusText}
        </div>
      )}
    </div>
  );
};

export const Scene01Concept: React.FC<Props> = ({ chapter, absFrame }) => {
  const fOpen = cueFrame(chapter, 'c1_open', 0);
  const fHook = cueFrame(chapter, 'c1_hook', 140);
  const fRoadmap = cueFrame(chapter, 'c1_roadmap', 480);
  const fDefine = cueFrame(chapter, 'c1_define', 820);
  const fDb = cueFrame(chapter, 'c1_db', 1020);
  const fCap3 = cueFrame(chapter, 'c1_cap3', 1380);
  const fInsA = cueFrame(chapter, 'c1_ins_a', 1520);
  const fInsB = cueFrame(chapter, 'c1_ins_b', 1620);
  const fInsC = cueFrame(chapter, 'c1_ins_c', 1720);
  const fGetA = cueFrame(chapter, 'c1_get_a', 1900);
  const fInsDAsk = cueFrame(chapter, 'c1_ins_d_ask', 2220);
  const fRevealB = cueFrame(chapter, 'c1_reveal_b', 2520);
  const fFifo = cueFrame(chapter, 'c1_fifo', 2740);
  const fReqs = cueFrame(chapter, 'c1_reqs', 3020);
  const fGetSpec = cueFrame(chapter, 'c1_get_spec', 3160);
  const fPutSpec = cueFrame(chapter, 'c1_put_spec', 3450);

  // Keep reference to pseudo masters unused check clean — Ch2 uses them
  void PSEUDO_MAP_INIT;
  void PSEUDO_MAP_GET;
  void PSEUDO_MAP_PUT;

  const phase =
    absFrame < fDefine
      ? 'opening'
      : absFrame < fCap3
        ? 'define'
        : absFrame < fFifo
          ? 'cap3'
          : absFrame < fReqs
            ? 'fifo-vs-lru'
            : 'requirements';

  // Slot coordinates for Cap 3 (MRU left -> LRU right)
  const slotX = [470, 876, 1282];
  const slotY = 415;

  // Compute positions of A, B, C, D across cap3 sub-beats
  const getMove = ramp(absFrame, fGetA + 28, fGetA + 65);
  const evictMove = ramp(absFrame, fRevealB + 16, fRevealB + 54);

  const posA = {
    x:
      absFrame < fInsB
        ? slotX[0]
        : absFrame < fInsC
          ? lerp(slotX[0], slotX[1], ramp(absFrame, fInsB, fInsB + 22))
          : absFrame < fGetA
            ? lerp(slotX[1], slotX[2], ramp(absFrame, fInsC, fInsC + 22))
            : absFrame < fRevealB
              ? lerp(slotX[2], slotX[0], getMove)
              : lerp(slotX[0], slotX[1], evictMove),
    y:
      absFrame >= fGetA + 10 && absFrame < fGetA + 65
        ? slotY - Math.sin(getMove * Math.PI) * 90
        : slotY,
    op: settleIn(absFrame, fInsA, 14),
  };

  const posB = {
    x:
      absFrame < fInsC
        ? slotX[0]
        : absFrame < fGetA
          ? lerp(slotX[0], slotX[1], ramp(absFrame, fInsC, fInsC + 22))
          : lerp(slotX[1], slotX[2], getMove),
    y:
      absFrame >= fRevealB + 16
        ? slotY + evictMove * 240
        : slotY,
    op:
      absFrame < fInsB
        ? 0
        : absFrame >= fRevealB + 16
          ? Math.max(0, 1 - evictMove * 1.15) * settleIn(absFrame, fInsB, 14)
          : settleIn(absFrame, fInsB, 14),
  };

  const posC = {
    x:
      absFrame < fGetA
        ? slotX[0]
        : absFrame < fRevealB
          ? lerp(slotX[0], slotX[1], getMove)
          : lerp(slotX[1], slotX[2], evictMove),
    y: slotY,
    op: absFrame < fInsC ? 0 : settleIn(absFrame, fInsC, 14),
  };

  const dEnter = settleIn(absFrame, fInsDAsk, 18);
  const posD = {
    x: absFrame < fRevealB ? lerp(190, slotX[0], dEnter * 0.45) : lerp(slotX[0] - 120, slotX[0], evictMove),
    y: absFrame < fRevealB ? lerp(175, 225, dEnter) : lerp(225, slotY, evictMove),
    op: absFrame < fInsDAsk ? 0 : dEnter,
  };

  // Opening puzzle geometry (matches later Capacity = 3 worked example: A, B, C -> Get(A) -> D waiting outside)
  const openSlotX = [668, 1010, 1352];
  const openSlotY = 416;
  const fOpenPuzzle = fHook + 14;
  const fOpenGetA = fHook + 120;
  const fOpenApproachD = fHook + 225;
  const fOpenQuestion = fHook + 288; // exact frame 434 ("evicts") after access history + D arrival settle
  const openGetMove = ramp(absFrame, fOpenGetA, fOpenGetA + 48);
  const openDApproach = settleIn(absFrame, fOpenApproachD, 26);

  const openPosA = {
    x: lerp(openSlotX[2], openSlotX[0], openGetMove),
    y: openSlotY - Math.sin(openGetMove * Math.PI) * 76,
    op: settleIn(absFrame, fOpenPuzzle, 16),
  };
  const openPosC = {
    x: lerp(openSlotX[0], openSlotX[1], openGetMove),
    y: openSlotY,
    op: settleIn(absFrame, fOpenPuzzle, 16),
  };
  const openPosB = {
    x: lerp(openSlotX[1], openSlotX[2], openGetMove),
    y: openSlotY,
    op: settleIn(absFrame, fOpenPuzzle, 16),
  };
  const openPosD = {
    x: lerp(60, 226, openDApproach),
    y: openSlotY,
    op: absFrame < fOpenApproachD ? 0 : openDApproach,
  };

  return (
    <WhiteboardStage
      absFrame={absFrame}
      chapterNumber={1}
      chapterTitle="Design an LRU Cache"
      mode="CONCEPT"
      subtitle="Problem, Eviction Rule & API Contract"
    >
      {/* PHASE 1: Simplified opening cards + live Cap-3 eviction puzzle */}
      {phase === 'opening' && (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {/* Compact Hero Title */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: interpolate(settleIn(absFrame, fOpen, 18), [0, 1], [34, 14]),
              textAlign: 'center',
              opacity: settleIn(absFrame, fOpen, 14),
            }}
          >
            <div
              style={{
                fontFamily: LRU_FONTS.mono,
                fontSize: 21,
                fontWeight: 800,
                color: LRU_COLORS.amber,
                letterSpacing: '0.08em',
                marginBottom: 4,
              }}
            >
              INTERVIEW QUESTION
            </div>
            <div
              style={{
                fontFamily: LRU_FONTS.heading,
                fontSize: 58,
                fontWeight: 800,
                color: LRU_COLORS.offWhite,
                letterSpacing: '-0.03em',
                lineHeight: 1.08,
              }}
            >
              Design an LRU Cache
            </div>
          </div>

          {/* Simplified single-row O(1) requirements strip */}
          <div
            style={{
              position: 'absolute',
              top: 122,
              left: 160,
              right: 160,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 22,
              opacity: settleIn(absFrame, fHook, 16),
            }}
          >
            {[
              { label: 'Get(key)', color: LRU_COLORS.cyan, bg: LRU_COLORS.cyanDim },
              { label: 'Put(key, val)', color: LRU_COLORS.amber, bg: LRU_COLORS.amberDim },
              { label: 'Evict · O(1)', color: LRU_COLORS.coral, bg: LRU_COLORS.coralDim, dashed: true },
            ].map((pill) => (
              <div
                key={pill.label}
                style={{
                  fontFamily: LRU_FONTS.mono,
                  fontSize: 23,
                  fontWeight: 800,
                  color: pill.color,
                  backgroundColor: pill.bg,
                  border: `2px ${pill.dashed ? 'dashed' : 'solid'} ${pill.color}`,
                  borderRadius: 12,
                  padding: '9px 22px',
                  whiteSpace: 'nowrap',
                }}
              >
                {pill.label}
              </div>
            ))}
          </div>

          {/* Occupied Cache Boundary wraps ONLY the 3 occupied slots — D waits clearly outside! */}
          <div
            style={{
              position: 'absolute',
              top: 202,
              left: 495,
              width: 1030,
              height: 358,
              backgroundColor: 'rgba(8, 13, 27, 0.76)',
              border: `2.5px solid ${LRU_COLORS.borderBright}`,
              borderRadius: 22,
              opacity: settleIn(absFrame, fOpenPuzzle, 16),
            }}
          />

          {/* Puzzle status header inside occupied cache box */}
          <div
            style={{
              position: 'absolute',
              top: 220,
              left: 495,
              width: 1030,
              display: 'flex',
              justifyContent: 'center',
              opacity: settleIn(absFrame, fOpenPuzzle, 16),
            }}
          >
            <div
              style={{
                fontFamily: LRU_FONTS.mono,
                fontSize: 25,
                fontWeight: 800,
                color: LRU_COLORS.offWhite,
                backgroundColor: LRU_COLORS.surface,
                border: `2px solid ${LRU_COLORS.borderBright}`,
                borderRadius: 10,
                padding: '6px 22px',
              }}
            >
              {absFrame < fOpenGetA
                ? 'OCCUPIED CACHE (CAPACITY = 3): A, B, C'
                : absFrame < fOpenApproachD
                  ? 'Get(A) → A was just accessed'
                  : 'CAPACITY = 3 FULL • 3 OCCUPIED SLOTS'}
            </div>
          </div>

          {/* Neutral Capacity-3 dashed slots */}
          {openSlotX.map((sx, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: sx,
                top: openSlotY,
                width: 230,
                height: 168,
                transform: 'translate(-50%, -50%)',
                border: `2px dashed ${LRU_COLORS.borderBright}`,
                borderRadius: 20,
                backgroundColor: 'rgba(17, 25, 46, 0.35)',
                opacity: settleIn(absFrame, fOpenPuzzle, 16),
              }}
            />
          ))}

          {/* Approaching D waiting indicator OUTSIDE the occupied cache wall */}
          {absFrame >= fOpenApproachD && (
            <div
              style={{
                position: 'absolute',
                left: 414,
                top: openSlotY,
                transform: 'translate(-50%, -50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                fontFamily: LRU_FONTS.mono,
                opacity: openDApproach,
              }}
            >
              <span style={{ fontSize: 38, fontWeight: 800, color: LRU_COLORS.offWhite }}>⇢</span>
              <span
                style={{
                  fontSize: 19,
                  fontWeight: 800,
                  color: LRU_COLORS.amber,
                  backgroundColor: LRU_COLORS.bgInk,
                  border: `1.5px solid ${LRU_COLORS.amber}`,
                  borderRadius: 7,
                  padding: '2px 8px',
                }}
              >
                FULL
              </span>
            </div>
          )}

          {/* Neutral candidate cards A, B, C inside cache + D waiting OUTSIDE boundary */}
          <SlotCard
            letter="A"
            x={openPosA.x}
            y={openPosA.y}
            opacity={openPosA.op}
            neutral
            tag={absFrame >= fOpenGetA + 20 ? 'JUST ACCESSED' : undefined}
          />
          <SlotCard
            letter="C"
            x={openPosC.x}
            y={openPosC.y}
            opacity={openPosC.op}
            neutral
          />
          <SlotCard
            letter="B"
            x={openPosB.x}
            y={openPosB.y}
            opacity={openPosB.op}
            neutral
          />
          <SlotCard
            letter="D"
            x={openPosD.x}
            y={openPosD.y}
            opacity={openPosD.op}
            neutral
            tag="Put(D) · WAITING"
          />

          {/* Open puzzle question prompt — held until access history & D arrival are visible */}
          {absFrame >= fOpenQuestion && (
            <div
              style={{
                position: 'absolute',
                top: 582,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                opacity: settleIn(absFrame, fOpenQuestion, 16),
              }}
            >
              <div
                style={{
                  fontFamily: LRU_FONTS.heading,
                  fontSize: 44,
                  fontWeight: 800,
                  color: LRU_COLORS.amber,
                  backgroundColor: LRU_COLORS.bgInk,
                  border: `2.5px solid ${LRU_COLORS.amber}`,
                  borderRadius: 14,
                  padding: '10px 36px',
                }}
              >
                Which key gets evicted?
              </div>
            </div>
          )}

          {/* Derivation roadmap strip */}
          <div
            style={{
              position: 'absolute',
              bottom: 18,
              left: 90,
              right: 90,
              opacity: settleIn(absFrame, fRoadmap, 20),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
            }}
          >
            {[
              { step: '1. Hashmap Only', color: LRU_COLORS.amber },
              { step: '2. Hashmap + Doubly Linked List', color: LRU_COLORS.cyan },
              { step: '3. Go Implementation', color: LRU_COLORS.check },
            ].map((r, i) => (
              <React.Fragment key={r.step}>
                <div
                  style={{
                    fontFamily: LRU_FONTS.mono,
                    fontSize: 23,
                    fontWeight: 700,
                    color: r.color,
                    backgroundColor: LRU_COLORS.surface,
                    border: `2px solid ${r.color}`,
                    borderRadius: 12,
                    padding: '10px 20px',
                  }}
                >
                  {r.step}
                </div>
                {i < 2 && (
                  <span
                    style={{
                      fontFamily: LRU_FONTS.mono,
                      fontSize: 28,
                      color: LRU_COLORS.muted,
                    }}
                  >
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* PHASE 2: Define LRU & Cache vs Database */}
      {phase === 'define' && (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <span
              style={{
                fontFamily: LRU_FONTS.mono,
                fontSize: 56,
                fontWeight: 800,
                color: LRU_COLORS.cyan,
                opacity: settleIn(absFrame, fDefine, 14),
              }}
            >
              LRU = Least Recently Used
            </span>
          </div>

          <div
            style={{
              marginTop: 72,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 48,
              opacity: settleIn(absFrame, fDb, 16),
            }}
          >
            <div
              style={{
                width: 340,
                height: 230,
                backgroundColor: LRU_COLORS.surface,
                border: `2.5px solid ${LRU_COLORS.cyan}`,
                borderRadius: 20,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 34, fontWeight: 800, color: LRU_COLORS.cyan }}>
                App Request
              </div>
              <div style={{ fontFamily: LRU_FONTS.body, fontSize: 26, color: LRU_COLORS.bodyInk, textAlign: 'center' }}>
                Needs hot data fast
              </div>
            </div>

            <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 44, color: LRU_COLORS.check }}>
              ⇄
            </div>

            <div
              style={{
                width: 440,
                height: 260,
                backgroundColor: LRU_COLORS.checkDim,
                border: `3px solid ${LRU_COLORS.check}`,
                borderRadius: 20,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 36, fontWeight: 800, color: LRU_COLORS.check }}>
                Cache (Fast RAM)
              </div>
              <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 26, fontWeight: 700, color: LRU_COLORS.amber }}>
                Limited Capacity!
              </div>
              <div style={{ fontFamily: LRU_FONTS.body, fontSize: 24, color: LRU_COLORS.offWhite, textAlign: 'center' }}>
                Full? Evict least recently used
              </div>
            </div>

            <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 36, color: LRU_COLORS.coral }}>
              ⇢ miss
            </div>

            <div
              style={{
                width: 340,
                height: 230,
                backgroundColor: LRU_COLORS.coralDim,
                border: `2.5px solid ${LRU_COLORS.coral}`,
                borderRadius: 20,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 34, fontWeight: 800, color: LRU_COLORS.coral }}>
                Database
              </div>
              <div style={{ fontFamily: LRU_FONTS.body, fontSize: 26, color: LRU_COLORS.bodyInk, textAlign: 'center' }}>
                Slower source of truth
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: Capacity-3 Concrete Trace (A -> B A -> C B A -> A C B -> D) */}
      {phase === 'cap3' && (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {/* Top operation status pill */}
          <div
            style={{
              position: 'absolute',
              top: 18,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                fontFamily: LRU_FONTS.mono,
                fontSize: 34,
                fontWeight: 800,
                padding: '12px 30px',
                borderRadius: 14,
                backgroundColor: LRU_COLORS.surface,
                border: `2.5px solid ${
                  absFrame >= fRevealB
                    ? LRU_COLORS.check
                    : absFrame >= fInsDAsk
                      ? LRU_COLORS.coral
                      : absFrame >= fGetA
                        ? LRU_COLORS.cyan
                        : LRU_COLORS.amber
                }`,
                color: LRU_COLORS.offWhite,
              }}
            >
              {absFrame < fInsA && 'Capacity = 3  (Empty Cache)'}
              {absFrame >= fInsA && absFrame < fInsB && 'Insert A  →  [ A ]'}
              {absFrame >= fInsB && absFrame < fInsC && 'Insert B  →  [ B, A ]'}
              {absFrame >= fInsC && absFrame < fGetA && 'Insert C  →  [ C, B, A ]'}
              {absFrame >= fGetA && absFrame < fInsDAsk && 'Get(A)  →  A moves to MRU  [ A, C, B ]'}
              {absFrame >= fInsDAsk && absFrame < fRevealB && 'Put(D) arrives — Cache Full (Capacity = 3)'}
              {absFrame >= fRevealB && 'Not A! Evict B (LRU)  →  [ D, A, C ]'}
            </div>
          </div>

          {/* Slot outlines */}
          {slotX.map((sx, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: sx,
                top: slotY,
                width: 224,
                height: 164,
                transform: 'translate(-50%, -50%)',
                border: `2px dashed ${LRU_COLORS.borderBright}`,
                borderRadius: 20,
                backgroundColor: 'rgba(17, 25, 46, 0.35)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  bottom: -40,
                  left: 0,
                  right: 0,
                  textAlign: 'center',
                  fontFamily: LRU_FONTS.mono,
                  fontSize: 23,
                  fontWeight: 700,
                  color: idx === 0 ? LRU_COLORS.cyan : idx === 2 ? LRU_COLORS.coral : LRU_COLORS.muted,
                }}
              >
                {idx === 0 ? 'MRU' : idx === 1 ? 'Middle' : 'LRU'}
              </div>
            </div>
          ))}

          {/* Persistent cards A, B, C, D */}
          <SlotCard
            letter="A"
            x={posA.x}
            y={posA.y}
            opacity={posA.op}
            tag={absFrame >= fRevealB && absFrame < fRevealB + 90 ? 'NOT A (accessed!)' : undefined}
            statusColor={
              absFrame >= fGetA && absFrame < fInsDAsk
                ? LRU_COLORS.cyan
                : absFrame >= fRevealB
                  ? LRU_COLORS.check
                  : undefined
            }
          />
          <SlotCard
            letter="B"
            x={posB.x}
            y={posB.y}
            opacity={posB.op}
            tag={absFrame >= fRevealB ? 'EVICTED (LRU)' : undefined}
            statusColor={absFrame >= fRevealB ? LRU_COLORS.coral : undefined}
          />
          <SlotCard
            letter="C"
            x={posC.x}
            y={posC.y}
            opacity={posC.op}
          />
          <SlotCard
            letter="D"
            x={posD.x}
            y={posD.y}
            opacity={posD.op}
            tag={absFrame >= fRevealB ? 'NEW MRU ✓' : 'INCOMING'}
            statusColor={absFrame >= fRevealB ? LRU_COLORS.check : LRU_COLORS.amber}
          />

          {/* Pause question banner before reveal */}
          {absFrame >= fInsDAsk && absFrame < fRevealB && (
            <div
              style={{
                position: 'absolute',
                bottom: 44,
                left: 0,
                right: 0,
                textAlign: 'center',
                fontFamily: LRU_FONTS.heading,
                fontSize: 44,
                fontWeight: 800,
                color: LRU_COLORS.amber,
              }}
            >
              Which element should we remove?
            </div>
          )}
        </div>
      )}

      {/* PHASE 4: FIFO vs LRU side by side */}
      {phase === 'fifo-vs-lru' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 36,
            paddingTop: 28,
            opacity: settleIn(absFrame, fFifo, 16),
          }}
        >
          <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 30, color: LRU_COLORS.bodyInk }}>
            Same history: Put(A), Put(B), Put(C), <span style={{ color: LRU_COLORS.cyan, fontWeight: 800 }}>Get(A)</span>, Put(D)
          </div>

          <div style={{ display: 'flex', gap: 48, width: '100%', padding: '0 40px' }}>
            {/* FIFO Card */}
            <div
              style={{
                flex: 1,
                backgroundColor: LRU_COLORS.surface,
                border: `2.5px solid ${LRU_COLORS.coral}`,
                borderRadius: 20,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 22,
              }}
            >
              <div style={{ fontFamily: LRU_FONTS.heading, fontSize: 38, fontWeight: 800, color: LRU_COLORS.coral }}>
                FIFO (First-In, First-Out)
              </div>
              <div style={{ fontFamily: LRU_FONTS.body, fontSize: 27, color: LRU_COLORS.bodyInk }}>
                Ignores Get(A) — evicts oldest inserted:
              </div>
              <div style={{ display: 'flex', gap: 18, alignItems: 'center', fontFamily: LRU_FONTS.mono, fontSize: 36, fontWeight: 800 }}>
                <span style={{ padding: '14px 24px', borderRadius: 12, backgroundColor: LRU_COLORS.surfaceElevated, border: `2px solid ${KEY_COLORS.D}`, color: KEY_COLORS.D }}>D</span>
                <span style={{ padding: '14px 24px', borderRadius: 12, backgroundColor: LRU_COLORS.surfaceElevated, border: `2px solid ${KEY_COLORS.C}`, color: KEY_COLORS.C }}>C</span>
                <span style={{ padding: '14px 24px', borderRadius: 12, backgroundColor: LRU_COLORS.surfaceElevated, border: `2px solid ${KEY_COLORS.B}`, color: KEY_COLORS.B }}>B</span>
                <span style={{ marginLeft: 'auto', color: LRU_COLORS.coral, fontSize: 29 }}>Evicts A ×</span>
              </div>
            </div>

            {/* LRU Card */}
            <div
              style={{
                flex: 1,
                backgroundColor: LRU_COLORS.surface,
                border: `2.5px solid ${LRU_COLORS.check}`,
                borderRadius: 20,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 22,
              }}
            >
              <div style={{ fontFamily: LRU_FONTS.heading, fontSize: 38, fontWeight: 800, color: LRU_COLORS.check }}>
                LRU (Least Recently Used)
              </div>
              <div style={{ fontFamily: LRU_FONTS.body, fontSize: 27, color: LRU_COLORS.bodyInk }}>
                Get(A) refreshed A — evicts least recently used:
              </div>
              <div style={{ display: 'flex', gap: 18, alignItems: 'center', fontFamily: LRU_FONTS.mono, fontSize: 36, fontWeight: 800 }}>
                <span style={{ padding: '14px 24px', borderRadius: 12, backgroundColor: LRU_COLORS.surfaceElevated, border: `2px solid ${KEY_COLORS.D}`, color: KEY_COLORS.D }}>D</span>
                <span style={{ padding: '14px 24px', borderRadius: 12, backgroundColor: LRU_COLORS.surfaceElevated, border: `2px solid ${KEY_COLORS.A}`, color: KEY_COLORS.A }}>A</span>
                <span style={{ padding: '14px 24px', borderRadius: 12, backgroundColor: LRU_COLORS.surfaceElevated, border: `2px solid ${KEY_COLORS.C}`, color: KEY_COLORS.C }}>C</span>
                <span style={{ marginLeft: 'auto', color: LRU_COLORS.check, fontSize: 29 }}>Evicts B ✓</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 5: Get & Put Requirements + O(1) Target */}
      {phase === 'requirements' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 30,
            paddingTop: 18,
          }}
        >
          <div style={{ display: 'flex', gap: 36 }}>
            {/* Get Spec */}
            <div
              style={{
                flex: 1,
                backgroundColor: LRU_COLORS.surface,
                border: `2.5px solid ${LRU_COLORS.cyan}`,
                borderRadius: 20,
                padding: 30,
                opacity: settleIn(absFrame, fGetSpec, 16),
              }}
            >
              <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 36, fontWeight: 800, color: LRU_COLORS.cyan, marginBottom: 20 }}>
                Get(key) → int
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ padding: '14px 18px', borderRadius: 12, backgroundColor: LRU_COLORS.checkDim, border: `1.5px solid ${LRU_COLORS.check}`, fontFamily: LRU_FONTS.mono, fontSize: 26 }}>
                  <span style={{ color: LRU_COLORS.check, fontWeight: 800 }}>HIT ✓ </span>
                  <span style={{ color: LRU_COLORS.offWhite }}>Return val + move to MRU</span>
                </div>
                <div style={{ padding: '14px 18px', borderRadius: 12, backgroundColor: LRU_COLORS.coralDim, border: `1.5px solid ${LRU_COLORS.coral}`, fontFamily: LRU_FONTS.mono, fontSize: 26 }}>
                  <span style={{ color: LRU_COLORS.coral, fontWeight: 800 }}>MISS × </span>
                  <span style={{ color: LRU_COLORS.offWhite }}>Return -1</span>
                </div>
              </div>
            </div>

            {/* Put Spec */}
            <div
              style={{
                flex: 1,
                backgroundColor: LRU_COLORS.surface,
                border: `2.5px solid ${LRU_COLORS.amber}`,
                borderRadius: 20,
                padding: 30,
                opacity: settleIn(absFrame, fPutSpec, 16),
              }}
            >
              <div style={{ fontFamily: LRU_FONTS.mono, fontSize: 36, fontWeight: 800, color: LRU_COLORS.amber, marginBottom: 20 }}>
                Put(key, value)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ padding: '14px 18px', borderRadius: 12, backgroundColor: LRU_COLORS.cyanDim, border: `1.5px solid ${LRU_COLORS.cyan}`, fontFamily: LRU_FONTS.mono, fontSize: 26 }}>
                  <span style={{ color: LRU_COLORS.cyan, fontWeight: 800 }}>UPDATE </span>
                  <span style={{ color: LRU_COLORS.offWhite }}>Refresh recency</span>
                </div>
                <div style={{ padding: '14px 18px', borderRadius: 12, backgroundColor: LRU_COLORS.coralDim, border: `1.5px solid ${LRU_COLORS.coral}`, fontFamily: LRU_FONTS.mono, fontSize: 26 }}>
                  <span style={{ color: LRU_COLORS.coral, fontWeight: 800 }}>INSERT </span>
                  <span style={{ color: LRU_COLORS.offWhite }}>If full, evict LRU first</span>
                </div>
              </div>
            </div>
          </div>

          {/* Target complexity bar */}
          <div
            style={{
              alignSelf: 'center',
              fontFamily: LRU_FONTS.mono,
              fontSize: 32,
              fontWeight: 800,
              color: LRU_COLORS.check,
              backgroundColor: LRU_COLORS.checkDim,
              border: `2.5px solid ${LRU_COLORS.check}`,
              borderRadius: 14,
              padding: '16px 38px',
              opacity: settleIn(absFrame, fPutSpec + 45, 16),
            }}
          >
            GOAL: Both Get and Put in O(1) time
          </div>
        </div>
      )}
    </WhiteboardStage>
  );
};

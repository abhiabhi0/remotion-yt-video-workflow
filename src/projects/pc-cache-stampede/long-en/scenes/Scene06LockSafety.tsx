import React from 'react';
import { getBeat } from '../beatHelper';
import {
  ConceptBanner,
  LockIcon,
  SystemBox,
  TakeawayPill,
} from '../components/DiagramPrimitives';
import { lerp, ramp, settleIn } from '../syncUtils';
import { CS_COLORS, CS_FONTS, CS_SAFE } from '../theme';
import type { CsChapter } from '../timelineTypes';

/**
 * Chapter 06 — Lock Failures, TTL & Safe Ownership (P16–P19)
 * Clean one-concept-at-a-time progression:
 * 1) Crash + Deadlock without expiry -> Add TTL countdown!
 * 2) Why unique Owner ID matters (4 clear step cards: A stalls -> TTL expires & B locks -> A wakes -> Check blocks wrong delete!)
 * 3) Honest tradeoff + safety nets (Slow DB > TTL, bounded wait, stale / fail-fast fallback)
 */
export const Scene06LockSafety: React.FC<{ chapter: CsChapter; absFrame: number }> = ({
  chapter,
  absFrame,
}) => {
  const bCrash = getBeat(chapter, 'crash', 0, 0.22);
  const bTtl = getBeat(chapter, 'ttl', 0.22, 0.42);
  const bOwner = getBeat(chapter, 'owner_id', 0.42, 0.72);
  const bTradeoff = getBeat(chapter, 'tradeoff', 0.72, 1.0);

  const isTtl = absFrame >= bTtl.startFrame && absFrame < bOwner.startFrame;
  const isOwner = absFrame >= bOwner.startFrame && absFrame < bTradeoff.startFrame;
  const isTrade = absFrame >= bTradeoff.startFrame;

  const ttlFrac = isTtl ? 1 - ramp(absFrame, bTtl.startFrame + 16, bTtl.endFrame - 16) : 1;
  const ttlExpired = isTtl && ttlFrac <= 0.05;

  const ownerSpan = Math.max(1, bTradeoff.startFrame - bOwner.startFrame);
  const step1 = bOwner.startFrame;
  const step2 = bOwner.startFrame + ownerSpan * 0.22;
  const step3 = bOwner.startFrame + ownerSpan * 0.46;
  const step4 = bOwner.startFrame + ownerSpan * 0.70;

  return (
    <div style={{ position: 'relative', width: CS_SAFE.contentWidth, height: CS_SAFE.stageHeight }}>
      <ConceptBanner
        tag={
          isTrade
            ? 'TRADEOFF & FALLBACKS'
            : isOwner
              ? 'SAFE UNLOCK'
              : isTtl
                ? 'LOCK EXPIRATION (TTL)'
                : 'FAILURE SCENARIO'
        }
        text={
          isTrade
            ? 'TTL cuts duplicate queries drastically — add wait limits & outage fallbacks'
            : isOwner
              ? 'Always check your unique Owner ID before deleting a lock'
              : isTtl
                ? 'Give every lock a Time-To-Live (TTL) so crashed locks expire'
                : 'What if Server A acquires the lock and crashes before finishing?'
        }
        accent={
          isTrade
            ? CS_COLORS.amber
            : isOwner
              ? CS_COLORS.violet
              : isTtl
                ? CS_COLORS.green
                : CS_COLORS.coral
        }
        y={18}
      />

      {/* Beat 1 & 2: Crash -> Deadlock -> TTL Recovery */}
      {!isOwner && !isTrade ? (
        <div style={{ position: 'absolute', inset: 0 }}>
          {/* Server A crashed */}
          <SystemBox
            cx={340}
            cy={395}
            w={290}
            h={220}
            title="Server A"
            subtitle="Held lock:101"
            badge="CRASHED ✗"
            accent={CS_COLORS.coral}
            bg={CS_COLORS.coralBg}
            statusText="Never released lock"
            statusColor={CS_COLORS.coral}
            opacity={settleIn(absFrame, bCrash.startFrame, 14)}
          />

          {/* Center: Redis Lock with TTL ring */}
          <SystemBox
            cx={875}
            cy={395}
            w={340}
            h={270}
            title="lock:product:101"
            badge={isTtl ? (ttlExpired ? 'EXPIRED · FREE' : 'TTL COUNTDOWN') : 'NO EXPIRY'}
            accent={isTtl ? (ttlExpired ? CS_COLORS.green : CS_COLORS.amber) : CS_COLORS.coral}
            bg={isTtl ? (ttlExpired ? CS_COLORS.greenBg : CS_COLORS.amberBg) : CS_COLORS.coralBg}
          >
            <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <LockIcon
                size={48}
                color={ttlExpired ? CS_COLORS.green : isTtl ? CS_COLORS.amber : CS_COLORS.coral}
                locked={!ttlExpired}
              />
              {isTtl ? (
                <div style={{ width: 220 }}>
                  <div
                    style={{
                      height: 16,
                      backgroundColor: '#060A14',
                      borderRadius: 99,
                      border: `1.5px solid ${ttlExpired ? CS_COLORS.green : CS_COLORS.amber}`,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.round(lerp(0, 100, ttlFrac))}%`,
                        height: '100%',
                        backgroundColor: ttlExpired ? CS_COLORS.green : CS_COLORS.amber,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      textAlign: 'center',
                      fontFamily: CS_FONTS.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: ttlExpired ? CS_COLORS.green : CS_COLORS.amber,
                    }}
                  >
                    {ttlExpired ? 'TTL = 0 → Lock freed!' : 'Expiring automatically...'}
                  </div>
                </div>
              ) : (
                <div style={{ fontFamily: CS_FONTS.mono, fontSize: 19, fontWeight: 700, color: CS_COLORS.coral }}>
                  Held FOREVER ∞
                </div>
              )}
            </div>
          </SystemBox>

          {/* Server B waiting / taking over */}
          <SystemBox
            cx={1410}
            cy={395}
            w={290}
            h={220}
            title="Server B"
            subtitle="Requests waiting"
            badge={ttlExpired ? 'TAKES OVER ✓' : 'STUCK WAITING'}
            accent={ttlExpired ? CS_COLORS.green : CS_COLORS.amber}
            bg={ttlExpired ? CS_COLORS.greenBg : CS_COLORS.surface}
            statusText={ttlExpired ? 'Acquires fresh lock!' : isTtl ? 'Waiting for TTL...' : 'Deadlock forever'}
            statusColor={ttlExpired ? CS_COLORS.green : CS_COLORS.amber}
          />

          <TakeawayPill
            label={
              isTtl
                ? 'With a TTL, a crashed server can never trap the system forever ✓'
                : 'Without an expiration time, every other server waits forever'
            }
            accent={isTtl ? CS_COLORS.green : CS_COLORS.coral}
            bottom={22}
          />
        </div>
      ) : null}

      {/* Beat 3: Why Unique Owner ID Matters (4 crystal-clear steps) */}
      {isOwner ? (
        <div style={{ position: 'absolute', inset: 0 }}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 135,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr 1fr',
              gap: 26,
            }}
          >
            {[
              {
                n: '1',
                title: 'Server A Stalls',
                body: 'Holds lock with\ntoken = "owner-A"',
                accent: CS_COLORS.amber,
                t: step1,
              },
              {
                n: '2',
                title: 'A Expires · B Locks',
                body: 'TTL expires!\nRedis sets token = "owner-B"',
                accent: CS_COLORS.violet,
                t: step2,
              },
              {
                n: '3',
                title: 'A Wakes Up',
                body: 'Blind DEL would\nwipe out Server B’s lock! ✗',
                accent: CS_COLORS.coral,
                t: step3,
              },
              {
                n: '4',
                title: 'Owner Check Saves B',
                body: '"owner-A" != "owner-B"\nDelete blocked safely! ✓',
                accent: CS_COLORS.green,
                t: step4,
              },
            ].map((card) => (
              <div
                key={card.n}
                style={{
                  backgroundColor: CS_COLORS.surface,
                  border: `2.5px solid ${card.accent}`,
                  borderRadius: 20,
                  padding: '28px 24px',
                  opacity: settleIn(absFrame, card.t, 16),
                  boxShadow: '0 14px 32px rgba(0,0,0,0.38)',
                  minHeight: 280,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'inline-block',
                      fontFamily: CS_FONTS.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: '#060A14',
                      backgroundColor: card.accent,
                      borderRadius: 8,
                      padding: '4px 12px',
                      marginBottom: 18,
                    }}
                  >
                    STEP {card.n}
                  </div>
                  <div style={{ fontFamily: CS_FONTS.heading, fontSize: 29, fontWeight: 700, color: CS_COLORS.white, marginBottom: 14 }}>
                    {card.title}
                  </div>
                  <div
                    style={{
                      fontFamily: CS_FONTS.mono,
                      fontSize: 20,
                      lineHeight: 1.5,
                      color: CS_COLORS.muted,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {card.body}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Minimal atomic compare-and-delete bar */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 478,
              display: 'flex',
              justifyContent: 'center',
              gap: 32,
              opacity: settleIn(absFrame, step4, 16),
            }}
          >
            <div
              style={{
                backgroundColor: CS_COLORS.coralBg,
                border: `2px solid ${CS_COLORS.coral}`,
                borderRadius: 16,
                padding: '20px 30px',
                fontFamily: CS_FONTS.mono,
                fontSize: 22,
                color: CS_COLORS.white,
              }}
            >
              <span style={{ color: CS_COLORS.coral, fontWeight: 700 }}>✗ Unsafe:</span>{' '}
              DEL lock:101
            </div>
            <div
              style={{
                backgroundColor: CS_COLORS.greenBg,
                border: `2px solid ${CS_COLORS.green}`,
                borderRadius: 16,
                padding: '20px 30px',
                fontFamily: CS_FONTS.mono,
                fontSize: 22,
                color: CS_COLORS.white,
              }}
            >
              <span style={{ color: CS_COLORS.green, fontWeight: 700 }}>✓ Safe (atomic):</span>{' '}
              if GET == myToken → DEL
            </div>
          </div>

          <TakeawayPill
            label="Only the server that owns the lock is allowed to delete it"
            accent={CS_COLORS.green}
            bottom={22}
          />
        </div>
      ) : null}

      {/* Beat 4: Honest Tradeoff + Safety Nets */}
      {isTrade ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 132,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 32,
            opacity: settleIn(absFrame, bTradeoff.startFrame, 16),
          }}
        >
          {[
            {
              tag: 'THE TRADEOFF',
              title: 'Slow DB > TTL',
              body: 'If a slow query finishes after the lock expires, a 2nd server may start another query.\n\nResult: far fewer duplicates, not strictly 1 under every failure.',
              accent: CS_COLORS.amber,
              bg: CS_COLORS.amberBg,
            },
            {
              tag: 'BOUNDED WAIT',
              title: 'Max Wait Timeout',
              body: 'Never let waiting users hang forever.\n\nSet a clear maximum wait time before returning a timeout or fallback response.',
              accent: CS_COLORS.cyan,
              bg: CS_COLORS.cyanBg,
            },
            {
              tag: 'IF REDIS IS DOWN',
              title: 'Protect the DB',
              body: 'Don’t let a cache outage dump all traffic onto the database.\n\nServe slightly stale data or fail fast cleanly.',
              accent: CS_COLORS.coral,
              bg: CS_COLORS.coralBg,
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                backgroundColor: item.bg,
                border: `2.5px solid ${item.accent}`,
                borderRadius: 22,
                padding: '34px 30px',
                minHeight: 420,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  fontFamily: CS_FONTS.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: item.accent,
                  letterSpacing: '0.06em',
                  marginBottom: 14,
                }}
              >
                {item.tag}
              </div>
              <div
                style={{
                  fontFamily: CS_FONTS.heading,
                  fontSize: 34,
                  fontWeight: 700,
                  color: CS_COLORS.white,
                  marginBottom: 20,
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  fontFamily: CS_FONTS.body,
                  fontSize: 24,
                  lineHeight: 1.5,
                  color: CS_COLORS.ink,
                  whiteSpace: 'pre-line',
                }}
              >
                {item.body}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

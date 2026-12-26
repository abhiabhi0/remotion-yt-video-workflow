# Visual Style — Cache Stampede (PC-YT-Long-en)

## Core Aesthetic
Deep-ink technical whiteboard matching the `PC-YT-Long-en` channel look, redesigned specifically for **calm, beginner-friendly, one-concept-at-a-time clarity**:
- Background: Deep navy-ink `#060A14` with subtle radial spotlight and crisp 48px architectural grid (`rgba(148, 163, 184, 0.06)`).
- High-contrast surfaces: `#0B1224` cards with `#2B4066` borders so elements read effortlessly on mobile and desktop.
- Typography:
  - Headings: `Plus Jakarta Sans` (700/800)
  - Body / Labels / Captions: `Inter` (500/600/700)
  - Keys / Commands / Code badges: `JetBrains Mono` (500/600/700)
- Color semantics (consistent across ALL 9 chapters — always paired with icon/text labels for accessibility):
  - **Cyan `#22D3EE`**: Normal request, lookup path, active step
  - **Green `#34D399`**: Cache hit, success, safe lock check, flat/healthy DB load
  - **Amber `#F59E0B`**: Waiting/coalesced, in-flight query, TTL countdown, warning/tradeoff
  - **Coral `#FB7185`**: Cache miss, stampede flood, server crash, unsafe `DEL`, overloaded DB
  - **Violet `#A78BFA`**: Distributed lock, Owner ID token, per-product isolation lane

## Beginner-Friendly Rules
1. **One concept per visual focus**: when switching from Hit to Miss, or L1 to L2, old paths dim or exit so only the concept currently being spoken holds attention.
2. **Spatial consistency**: Users always sit on the **left** → Backend Server(s) **center-left** → Redis Cache/Lock **center-right** → Database **right**.
3. **Zero clutter**: crisp labels (20–36px on 1080p canvas), generous breathing room, max 1 short takeaway pill per beat.
4. **Captions safe zone**: bottom rail (`y: 918..1056`) reserved strictly for readable 1–2 line subtitles synchronized to WhisperX word timestamps. Main stage lives cleanly inside `y: 112..904`.
5. **Deterministic frame motion**: every position, opacity, pulse, and packet uses `useCurrentFrame()` + pure easing/interpolation. No random jitter (even "random jitter" visuals use deterministic seeded offsets!).

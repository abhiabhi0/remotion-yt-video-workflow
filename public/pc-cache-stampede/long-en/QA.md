# QA Report — Cache Stampede & Two-Layer Request Coalescing

Slot: `PC-YT-Long-en` (`GolangInterviewVideo`, episode `cache-stampede`)
Audio: `public/audio/PC-YT-Long-en/voiceover.wav` (preserved unchanged)
Script: `public/data/PC-YT-Long-en/script.txt` (preserved unchanged)
Duration: `411.490333 s` (`12,345` frames at `30 fps`, `1920x1080`)

## Status Summary
- **Content & Claims**: PASS — see `claims.md`. All illustrative numbers come directly from the narration; qualitative load bars avoid fabricated benchmarks; technical invariants (`SET NX PX`, double-checked locking, owner-ID compare-and-delete, TTL tradeoffs, TTL jitter) verified against standard Redis/distributed-systems behavior.
- **Audio & Alignment**: PASS (automated analysis + forced alignment; manual human listening still recommended during preview)
  - `ffprobe`: PCM s16le, 24 kHz, mono, `411.490333 s` (updated file, 5.08 s shorter than original `416.566958 s`).
  - `ffmpeg volumedetect`: mean `-21.5 dB`, peak `-0.0 dB` (hits 0 dBFS full scale — recommend listening briefly for any peak distortion/limiting).
  - `whisperx` (local CPU, `small`, wav2vec2): 1,030 words aligned across 9 contiguous chapters with zero gaps (`0..12345`) and 120 non-overlapping caption cues (`youtube.srt` exported). Chapter boundaries landed within `10–100 ms` of acoustic paragraph silences.
  - Corrected minor STT quirks in caption display (`Reddit from the cache` → `read it from the cache`, `we could combine two layers` → `we combine two layers`, `single-flight` → `singleflight`, `in-memory.` → `in memory.`, `Redis` / `Server A` casing).
- **Assets & Rights**: PASS — see `asset-manifest.json`. 100% original native SVG/React/Remotion graphics + SIL OFL Google Fonts. No paid APIs, no BGM, no copyrighted external media.
- **TypeScript (`npx tsc --noEmit`)**:
  - New/edited files (`src/videos/PC-YT-Long-en/CacheStampede/**`, `src/videos/PC-YT-Long-en/PcLongRouter.tsx`, `src/Root.tsx`): **0 errors**.
  - Pre-existing unrelated errors (untouched): `src/videos/PC-YT-Long-en/TechLongComposition.tsx` and `src/videos/PC-YT-Long-en/scenes/constants.ts` still fail to find legacy `public/data/PC-YT-Long-en/script.json`.
- **Visual Frame QA (Remotion stills at 0.5x scale)**: PASS after 1 polish pass
  - Initial pass rendered 19 frames across all 9 chapters (`40, 580, 1400, 1700, 2750, 3380, 4400, 5200, 5750, 6250, 6950, 7600, 8250, 9000, 9800, 10350, 10950, 11850, 12350`).
  - Fixes applied after inspection:
    1. Tightened `SvgArrow` label pill width (`DiagramPrimitives.tsx`).
    2. Lowered Cache Hit / Miss green return curve to clear Backend box (`Scene02HitMiss.tsx`).
    3. Hid top banner during Stampede name-reveal card and increased backdrop opacity to `0.96` (`Scene03Stampede.tsx`).
    4. Widened Server/Redis/DB horizontal spacing, updated unlocked arrow label to `Write + unlock ✓`, and centered Double-Check note pill (`Scene05MultiServer.tsx`).
  - Re-rendered and inspected `1400, 1700, 3380, 6950, 7600` — all clean and legible.
  - Tiny optional polish note: in `Scene05MultiServer`, the `statusText` pill inside the 3 server boxes (`h=126`) sits very close to the bottom border line (still legible).
- **Full Motion / Audio Playback Listening**: NOT RUN (stopped at preview gate per workflow).
- **Full 1080p MP4 Render**: NOT RUN (requires explicit user approval after Studio preview).

## Preview Command
```powershell
npm run dev -- --force-new --port=3005
```
Select composition **`GolangInterviewVideo`** (default episode: `cache-stampede`).

## Approved Render Command (run ONLY after user approves preview)
```powershell
npx remotion render GolangInterviewVideo out/cache-stampede-1080p.mp4 --crf=18 --scale=1 --concurrency=2
```

# QA Report — « साक्षी · The Inverted Mind » (`AV-YT-Short-hi` / `BookShort`)

## 1. Content & Source Honesty (`research-and-verification`)
- Authoritative script `public/data/AV-YT-Short-hi/script.txt` preserved untouched; verbatim Devanagari match verified programmatically (`EXACT MATCH: True`, 111 words).
- Metaphors (*attention as food*, *empire collapse*, *silence as true home*) presented faithfully as contemplative philosophy/visual analogy in `claims.md` — zero fabricated scripture citations, zero pseudo-scientific Hz/EEG claims.

## 2. Audio & Timeline (`whisperx` + RMS verification)
- Preserved `public/audio/AV-YT-Short-hi/voiceover.wav` untouched (`40.102268s`, 44.1 kHz stereo, `-14.0 LUFS`, `LRA 3.0 LU`, peak `-4.82 dBFS`).
- Aligned with local WhisperX (`small`, `hi`) + 50ms/100ms RMS envelope audit for reverb-heavy mid-segment (`15.1s–30.2s`).
- Added subtle frame-locked procedural stereo foley stem `public/audio/AV-YT-Short-hi/sakshi-sfx.wav` (synthesized deterministically via Python/numpy; zero external samples; peak `-13.2 dBFS`, mixed at `volume={0.58}`). Pure zero silence from `21.50s` to `31.85s` for the *mauna* contrast reset.
- Contiguous composition length: `1204` frames at `30 fps` (`1080×1920`).

## 3. Assets & Rights
- Zero external stock, zero paid API calls, zero unverified downloads.
- Fonts: Google Fonts `Mukta` + `Noto Sans Devanagari` via `@remotion/google-fonts`.
- Note: Frame 125 preview logged a transient `net::ERR_SOCKET_NOT_CONNECTED` for Mukta woff2 during still capture; Studio/final render loads fonts normally when network is available.
- Existing drafts (`legacy`, `vbt63-short`, `ThreeGuna`) preserved untouched; no duplicate registration in `src/Root.tsx`.

## 4. Visual & Motion Inspection (Actual Rendered Stills)
- Rendered & visually inspected 12 v1 stills (`f_0015, 0072, 0125, 0240, 0420, 0505, 0600, 0715, 0825, 0990, 1105, 1198`) and 7 polished v2 stills (`f_0125, 0240, 0505, 0825, 0990, 1105, 1198`) at `--scale=0.5`.
- Fixed issues caught in v1:
  - Centered caption rail on exact `505px` axis matching eye/conduit/doorway/tunnel.
  - Stepped Witness Eye cleanly out beneath the shrinking paper poster on `f_0125` with accurate corner sight-lines.
  - Hid ghosted eye overlap during `f_0240` monoliths and raised floor framing above caption rail.
  - Delayed `"शक्तिहीन"` label on sever moment (`17.05s`) so `f_0505` does not spoil the cut.
  - Spaced ghost noise sheets cleanly on `f_0825`, added architectural steps on `f_0990`, staggered blueprint house labels and brightened dark-mode vermilion accent on `f_1105`.
  - Matched Frame-0 architectural grid on `f_1198` loop seam.
- Safe areas verified visually: captions sit inside `y=1290–1500px`, `x=70–940px`, clearing YouTube Shorts right rail and bottom UI.

## 5. Build Checks
- `npx eslint src/videos/AV-YT-Short-hi/Sakshi`: **PASS** (0 errors, 0 warnings).
- `npx tsc --noEmit`: 0 errors in `Sakshi/`, `BookShort.tsx`, and `Root.tsx` (5 pre-existing errors remain in unrelated `src/videos/PC-YT-Long-en/` due to missing ignored `public/data/PC-YT-Long-en/script.json`).

## 6. Not Run / Release Gate
- Audio listening check on the mixed `voiceover.wav + sakshi-sfx.wav` output: **NOT RUN** (preview in Remotion Studio first).
- Full 1080×1920 MP4 render: **HELD** pending explicit user approval after Studio preview.

# Production Context — `AV-YT-Short-hi` (`anger-hi`)

**Title / Topic:** अगर गुस्सा आता है, तो क्या आप आध्यात्मिक नहीं हैं?  
**Source:** Sri Aurobindo, *Elements of Yoga*, Chapter 1, *The Call and Fitness* (adapted from completed `AV-YT-Long-en` episode `anger`)  
**Status:** Stage 1 complete (analysis, Hindi forced alignment, asset audit, 9:16 crop contact sheet). **No scenes edited, no new footage downloaded, no music added, no render run.**

## 1. Slot, Composition & Isolation

| Field | Value |
| :--- | :--- |
| Channel / Slot | `AV-YT-Short-hi` |
| Composition ID (`src/Root.tsx`) | **`BookShort`** |
| Proposed Episode ID | **`anger-hi`** (to add to `ShortEpisodeId` union in Stage 2; do **not** alter default `'shiva-spiral'` or existing `'sakshi'`, `'vbt63-short'`, `'legacy'`) |
| Dimensions | **`1080 × 1920`** (9:16 vertical) |
| FPS | **`30 fps`** (`SHORT_FPS` — matches `AV-YT-Long-en` selects cleanly; do not use `SPIRAL_FPS = 60` unless justified) |
| Duration | **`39.760000 s`** → **`1,193` frames** (`Math.ceil(39.76 * 30)`) |
| Isolated Data Folder | `public/data/AV-YT-Short-hi/anger-hi/` |
| Source Script (untouched) | `public/data/AV-YT-Short-hi/script.txt` (`147` words, `9` sentences) |
| Source Voiceover (untouched) | `public/audio/AV-YT-Short-hi/voiceover.wav` (`48 kHz`, dual-mono `pcm_s16le`) |
| Preserved Existing Episodes | `shiva-spiral` (default), `sakshi`, `vbt63-short`, `ThreeGuna`, legacy `scenes/`, and entire `AV-YT-Long-en` (`LongBookVideo`) |

### `src/Root.tsx` Routing Guard
When `typedProps.episode` does not match `'shiva-spiral'`, `'sakshi'`, or `'vbt63-short'`, `BookShort`'s `calculateMetadata` falls through to legacy `data/AV-YT-Short-hi/script.json`, `transcript.txt`, and `word-timestamps.json` (which are **not** present at the slot root — only `script.txt` is). In Stage 2, add an explicit `if (typedProps.episode === 'anger-hi')` branch **before** the legacy fallback and point it to `data/AV-YT-Short-hi/anger-hi/` and `audio/AV-YT-Short-hi/voiceover.wav`.

## 2. Spiritual Editorial Six-Point Check (`docs/workflows/common/spiritual-editorial.md`)

*(Verified against the approved narration; no rewrite requested.)*

| Check | Grounding in Approved Script |
| :--- | :--- |
| Audience | A sincere everyday seeker who meditates, prays, and reads spiritual books yet feels discouraged after snapping at someone's harsh words. |
| Click / First Frame | Visual of daily spiritual practice transitioning immediately on muted playback to readable Hindi tension (`ध्यान / पूजा / किताबें` → sudden harsh-word sting → fist). No Sanskrit jargon needed. |
| Promise | `0.10–4.46 s` establishes relatable practice; `4.56–7.92 s` names the anger rupture; `10.81–13.63 s` asks `"इतना सब करने के बाद भी, आखिर मुझमें क्या बदला?"`. First insight lands cleanly at `18.99–21.11 s` (`"उन्होंने कहा कि ऐसा कहना ही बेतुका है।"`). |
| Progression | S1 Practice (`0.10–4.46 s`) → S2 Anger (`4.56–7.92 s`) → S3 Quiet after (`8.00–10.79 s`) → S4 Self-doubt (`10.81–13.63 s`) → S5 Question to Sri Aurobindo (`13.65–18.89 s`) → S6 `"बेतुका है।"` (`18.99–21.11 s`) → S7 Threefold discipline (`21.17–31.00 s`: aspiration, non-yielding, asking Divine help) → S8 Permission to begin (`31.14–36.24 s`) → S9 Payoff (`36.36–39.40 s`). |
| Experience | Concrete familiar trigger (hearing two harsh words) + three actionable inner steps in S7 (`परिवर्तन की इच्छा`, `आवेगों के वश में आने से बचना`, `ईश्वर से सहायता माँगना`). |
| Payoff | Closes directly on the opening doubt: removing imperfections is not a prerequisite — it **is** the spiritual journey (`36.36–39.40 s`). |

## 3. Existing Code, Fonts, Captions & Components Available to Reuse

### Caption Components
- **`src/videos/AV-YT-Short-hi/ShortCaptions.tsx`**: Uses `DEVANAGARI_FONT_FAMILY` (`Mukta` + `Noto Sans Devanagari`), `SAFE_ZONE` (`left: 80, right: 150, top: 1120..1480, maxWidth: 850`).
  - **Schema detail:** `TimedWord` expects `{ text, start, end }`. Our `anger-hi/word-timestamps.json` stores **both** `"word"` and `"text"` keys so it works seamlessly with `ShortCaptions.tsx` and matches `AV-YT-Long-en` conventions.
  - **Caveat:** `PRIORITY_KEYWORDS` in `ShortCaptions.tsx` is hardcoded for Shiva/VBT terms (`अनालोचन`, `महादेव`, `विज्ञान`, etc.). For `anger-hi` in Stage 2, either build an episode-scoped caption rail using `phrase-timestamps.json` (recommended — respects natural Hindi phrase boundaries and highlights `गुस्सा`, `क्रोध`, `श्री अरविंदो`, `बेतुका`, `परिवर्तन`, `आवेगों`, `सहायता`, `कमियों`, `यात्रा`) or parameterize keywords without altering prior Shorts.
- **`src/videos/AV-YT-Short-hi/Sakshi/SakshiCaptions.tsx`**: Semantic kinetic Devanagari caption rail (`stamp` / `focus` / `slip` / `still` / `home` modes, `y = 1290`, safe margins `left >= 64, width <= 860`) — strong motion reference for emotional contrast (`बुरे बोल दे`, `गुस्सा`, `बेतुका है।`, `याद रखिए`).
- **`src/videos/AV-YT-Short-hi/Vbt63Short/Vbt63ShortCaptions.tsx`**: Protected `nowrap` phrase grouping pattern so compounds like `श्री अरविंदो` or `आध्यात्मिक यात्रा` never split awkwardly across wrapped lines.

### Devanagari Fonts (already bundled via `@remotion/google-fonts`)
- **`Mukta`** (`500, 600, 700`, `devanagari` + `latin`) — via `DEVANAGARI_FONT_FAMILY` in `scenes/constants.ts`.
- **`Noto Sans Devanagari`** (`500, 600, 700`, `devanagari` + `latin`) — fallback in `DEVANAGARI_FONT_FAMILY`.
- **`Tiro Devanagari Hindi`** (`400`, `devanagari`) — loaded in `ShivaSpiral/index.tsx`; good literary serif option for the Sri Aurobindo quotation/editorial card (`"ऐसा कहना ही बेतुका है।"`).

### Reusable Visual & Motion Components
- `src/videos/AV-YT-Short-hi/scenes/constants.ts`: `COLORS` warm chiaroscuro palette (`#17100D` espresso, `#C6A15B` gold, `#D69B54` amber, `#F4E9D8` ivory), `SAFE_ZONE`, `CLAMP`.
- `src/videos/AV-YT-Short-hi/scenes/Shared.tsx`: reusable background/photo/video/diya/title helpers (`CameraStage`, `ChiaroscuroBackdrop`, `GradedPhotoLayer`, `AtmosphericVideoLayer`, `DiyaLamp`, `PhilosophicalTitle` — inspect exact props before importing in Stage 2).
- `src/videos/AV-YT-Long-en/Anger/transitions.tsx`: reusable `KenBurnsImage` and `ShotTransition` helpers created in Stage 4C.

## 4. Existing Audio & BGM Library (Stage 2 Only — Nothing Added Yet)

| File | Notes / Licensing |
| :--- | :--- |
| `public/audio/AV-YT-Short-hi/bgm.mp3` | `2,835,692` bytes (existing Short BGM bed — verify rights & fit before reuse) |
| `public/audio/AV-YT-Short-hi/tanpura-drone.mp3` | `1,067,965` bytes (~49 s warm drone; natural Indian meditative bed) |
| `public/audio/AV-YT-Short-hi/temple-bowl.mp3` | `129,216` bytes (~5.75 s bell/bowl accent; check prior credits) |
| `public/audio/AV-YT-Long-en/anger/score.wav` | Original locally generated instrumental bed for the English episode |
| `public/audio/AV-YT-Long-en/bgm/fs-854874.mp3` | *Void Monolith Subharmonic Drone* by bassimat — **CC0-1.0** (`FREESOUND-CREDITS.md`) |
| `public/audio/AV-YT-Long-en/bgm/fs-860432.mp3` | *Drone Loop – Ambient Background Texture* by kkenny101 — **CC0-1.0** |
| `public/audio/AV-YT-Long-en/bgm/fs-867409.mp3` | *Drone Loop* by kkenny101 — **CC0-1.0** |

**Playback Reliability Lesson (from `AV-YT-Long-en` Studio diagnosis):** Prefer one continuous voiceover `<Html5Audio useWebAudioApi allowAmplificationDuringRender pauseWhenBuffering={false} acceptableTimeShiftInSeconds={0.4} />` mounted across the entire Short, outside individual scene `<Sequence>` transitions, so heavy `<Video>` decodes never cause audio stalls or restarts. Mute every stock `<Video>` clip.

## 5. Stock Asset Sourcing Tools Ready (For Stage 2 Missing Asset)

- **`.agents/skills/cinetic/kit/scripts/assets.mjs`** (Pixabay and Unsplash API credentials configured in repository root `.env`; keyless Coverr, Mixkit, Wikimedia Commons, and Openverse also supported). Never log or expose `.env` values. Always run `assets.mjs get --from <results.json>`.
- **`.agents/skills/video-asset-sources/SKILL.md`** & `record_asset.py` ledger workflow (`CREDITS.json`).
- **Rule:** Zero AI-generated humans (faces, hands, bodies, silhouettes, historical portraits). Use real stock video/photo first for the **missing** `plant-growing-through-cracked-stone` visual; non-human symbolic AI generation is fallback only.

## 6. Reusable Asset Summary & 9:16 Technical Findings

Full details live in `reusable-assets.json` and visual proofs in `shortlist-9x16-contact-sheet.png` (`1680 × 1740`, 22 inspected items + 1 missing placeholder).

- **11 of 12 requested concepts** are covered by **21 unique existing real files** (all verified free for commercial YouTube use in `AV-YT-Long-en/production/CREDITS.json` & `asset-manifest.json`; `0` AI humans).
- **1 concept is MISSING:** **`plant-growing-through-cracked-stone`** (not in `AV-YT-Long-en` or `public/images/shared/` — `devotion/unfolding.mp4` shows a sprout in dark soil with no stone).
- **1 candidate REJECTED after frame inspection:** `public/videos/AV-YT-Long-en/anger/s3b/s17-shelter-flame.mp4` shows a man in a formal black tuxedo, bow tie, gold chain bracelet, and dark face paint raising a clenched fist (`8.0 s`, `9.5 s`). Do not use; replaced by `s3b/s07-wick-light.mp4` (stunning vertical candle flame on pure black) and `rep-07-diya-flame.mp4`.
- **Mandatory focal-point overrides** (do NOT blind center-crop):
  - `devotion/joined-palms.mp4` → `fx = 0.76` (center crop cuts off hands!)
  - `rep/rep-05-regret.mp4` → `fx = 0.66` (keeps face + hand on forehead inside frame)
  - `devotion/brass-wick.mp4` → `fx = 0.56` (keeps right flame tip clear)
  - `rep/rep-03-phone-tension.mp4` → `fx = 0.51`, trim `>= 10.5 s` (skip faint smile near `2.3 s`)
  - `devotion/unfolding.mp4` → `fx = 0.58` (centers sprout)
  - `rep/rep-07-diya-flame.mp4` → `fx = 0.28` (centers flame instead of kissing left edge)
  - `s3b/s21-open-hands.mp4` → `fx = 0.53` (wrist margin)
  - `devotion/petals.mp4` → `fx = 0.46` (flame margin)
  - `s3b/s18-phone-flatlay.jpg` → `fx = 0.36` (shows phone body cleanly)
  - `rep/rep-01-meditation.mp4` → `fx = 0.48` (note wide lotus knee sits near edge)
- **Landscape → 9:16 upscale & resolution notes:**
  - `1920 × 1080` video/photo → **`608 × 1080`** vertical crop (**`1.78×`** upscale to `1080 × 1920`). Keep any extra Ken Burns zoom restrained (`<= 1.08×`) so clips stay crisp on mobile.
  - `2400 × 1600` photos (`rep-04-anger-fist.jpg`, `s18-phone-flatlay.jpg`) → **`900 × 1600`** (**`1.20×`** upscale — very sharp).
  - **Archival Sri Aurobindo portraits** (`rep-06-sri-aurobindo.jpg` `1143 × 729` → `410 × 729`, `s11-sri-aurobindo-write.jpg` `857 × 570` → `321 × 570`): **too soft for full-bleed 9:16 crop** — render inside framed dark editorial matte cards with full portrait aspect preserved.
- **Large raw video performance:** `rep-02-reading.mp4` is `37.7 MB` (prefer existing `astra/rep-02-reading-30.mp4`, `5.7 MB`, `30 fps` CFR, `4.33 s`), and `rep-01-meditation.mp4` has `astra/rep-01-meditation-30.mp4` (`6.4 MB`, `30 fps`, `3.90 s`). `rep-05-regret.mp4` is `52.7 MB` — consider creating a trimmed `30 fps` CFR working copy in Stage 2 if Studio seeks lag.

## 7. Known Pre-Existing Repository Issues (Unrelated — Do Not Touch)

- `PC-YT-Long-en/script.json` missing causes pre-existing `tsc` exit code 2 outside `AV-YT-Short-hi`.
- Existing repo-wide `npm run lint` reports unrelated warnings/errors in older files (e.g. `BookShort.tsx:235` redundant `from` prop / `Stage.tsx` unused props).
- `voiceover.wav` loudness is `-21.9 LUFS` — raise non-destructively (~`+6.5 to +7.0 dB` with `-1 dBTP` limiter) during Stage 2 mix.
- `10` words scored `< 0.45` in Wav2Vec2 forced alignment (notably `W50 श्री` `0.189` and `W116 रखिए,` `0.200`); visually confirm caption timing during Stage 2 preview.

## 8. Stage 2 Recommendations

1. Fetch one real stock video/photo for **`plant-growing-through-cracked-stone`** (vertical or crop-safe `>= 1080p`, zero AI humans) and record it in `CREDITS.json`.
2. Reuse `rep-01-meditation-30.mp4` + `joined-palms.mp4` (`fx=0.76`) + `rep-02-reading-30.mp4` inside the brisk `0.10–4.46 s` opening hook so S1 hits all three verbs visually (`ध्यान`, `पूजा`, `किताबें`).
3. Use an **episode-scoped kinetic Hindi caption rail** driven by `phrase-timestamps.json` (`46` phrases, 2–5 words, protected `nowrap` compounds) with `Tiro Devanagari Hindi` reserved for `"बेतुका है।"` / Sri Aurobindo emphasis and `Mukta` for body captions.
4. Place Sri Aurobindo portraits inside a **framed archival matte card** over moody parchment/dark chiaroscuro texture (never hard center-crop, never add source labels like `"Wikimedia Commons"` or `"Public Domain"` on screen).
5. Build `anger-hi` inside `src/videos/AV-YT-Short-hi/AngerHi/` and wire `episode === 'anger-hi'` cleanly in `src/Root.tsx` and `BookShort.tsx` with continuous `<Html5Audio>` narration and gentle ducked tanpura/CC0 drone bed — then stop at Remotion Studio preview for approval.

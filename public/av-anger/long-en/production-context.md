# Production Context — `AV-YT-Long-en`

- **Working Title**: Can You Be Spiritual If You Still Get Angry? | Sri Aurobindo
- **Slot**: `AV-YT-Long-en` (`AV` spiritual · `YT` YouTube · `Long` 16:9 · `en` English)
- **Composition ID**: `LongBookVideo` (registered in `src/Root.tsx`, do not create duplicate registrations)
- **Resolution & FPS**: `1920 × 1080` (16:9), `30 fps` (default from `LONG_COMPOSITION_FPS` in `src/videos/AV-YT-Long-en/LongComposition.tsx`)
- **Total Frames (at 30 fps)**: `Math.ceil(334.152 * 30)` = `10,025` frames (`5m 34.152s`)
- **Prepared Date**: 2026-12-24

---

## 1. Input Files & Exact Audio Metadata

| File | Exists | Size | Details |
| --- | --- | --- | --- |
| `public/data/AV-YT-Long-en/script.txt` | Yes | 4,024 bytes | 662 words, 45 paragraphs, 52 sentences/segments (UTF-8) |
| `public/audio/AV-YT-Long-en/voiceover.mp3` | Yes | 13,366,080 bytes | MP3, 48,000 Hz, 2 channels (stereo), 320 kbps |
| `public/data/AV-YT-Long-en/word-timestamps.json` | Yes | 49,677 bytes | 662 aligned words (`[{"word", "start", "end"}]`) |
| `public/data/AV-YT-Long-en/sentence-timestamps.json` | Yes (newly created) | 11,771 bytes | 52 sentences/segments grouped by `script.txt` boundaries |

- **Actual Audio Duration (`ffprobe`)**: `334.152000` seconds (`5m 34.152s`), stream duration `334.152000` s
- **Leading Silence**: `1.738 s` (first word `"You"` starts at `1.738 s`)
- **Trailing Silence**: `2.082 s` (last word `"itself."` ends at `332.070 s`)

> Note: Existing `public/data/AV-YT-Long-en/` contains `script.txt`, `word-timestamps.json`, `sentence-timestamps.json`, and the preserved `one-consciousness/` subfolder. There is **no** root `public/data/AV-YT-Long-en/script.json` or `public/data/AV-YT-Long-en/timestamps.json` currently on disk.

---

## 2. Timestamp Validation Results

Validated `public/data/AV-YT-Long-en/word-timestamps.json` against `script.txt`, `voiceover.mp3` (`334.152 s`), and the raw WhisperX output (`small`, CPU, `int8`, `batch_size=1`, wav2vec2 forced alignment):

| Check | Result |
| --- | --- |
| Script word count | `662` |
| `word-timestamps.json` word count | `662` |
| Raw WhisperX `word_segments` count | `663` (1 extra split token from `"Shri or Robindo"`) |
| Exact token sequence match vs `script.txt` | **Pass** (`True`) |
| JSON validity & schema (`word`, `start`, `end`) | **Pass** (`0` errors) |
| Chronological ordering (`start >= prev.start`) | **Pass** (`0` errors) |
| Overlapping word timestamps (`start < prev.end`) | **Pass** (`0` overlaps) |
| Zero or negative durations (`start >= end`) | **Pass** (`0` errors) |
| Range check (`0 <= start < end <= 334.152`) | **Pass** (`0` out-of-range) |
| Words shorter than `0.03 s` | `4` unstressed 1-letter words, all `0.02 s`: `a` (#19, `12.534–12.554`), `a` (#36, `21.072–21.092`), `I` (#55, `29.705–29.725`), `a` (#302, `157.939–157.959`) |
| Words longer than `1.5 s` | `0` |
| Low WhisperX alignment score (`< 0.4`) | `1`: `"I"` (#55, `29.705–29.725`, score `0.0`) — common forced-alignment artifact on brief unstressed vowels; listen check recommended at preview |
| Significant natural pauses (`>= 0.6 s`) | `75` pauses preserved (no averaging/even distribution) |
| Consecutive repeated words | `2` intentional sentence boundaries in `script.txt`: `you. You` (#233) and `you. You` (#396); `0` accidental repeats |

### Pronunciation / Transcription Differences (Raw WhisperX vs `script.txt`)

All 7 differences were resolved back to the exact spelling in `script.txt` without fabricating timestamps:

1. `practised,` → WhisperX heard `practiced,` (`25.499–26.060 s`) — UK/US spelling
2. `realisation.` → WhisperX heard `realization.` (`72.845–73.725 s`) — UK/US spelling
3. `recognise` → WhisperX heard `recognize` (`106.949–107.669 s`) — UK/US spelling
4. `Sri Aurobindo` → WhisperX heard `Shri or Robindo` (`109.291–110.672 s`) — phonetic split (merged `"or"` + `"Robindo"` → `"Aurobindo"`)
5. `behaviour` → WhisperX heard `behavior,` (`139.806–140.427 s`) — UK/US spelling
6. `recognising` → WhisperX heard `recognizing` (`212.086–212.907 s`) — UK/US spelling
7. `Sri` → WhisperX heard `Shri` (`258.474–258.695 s`) — phonetic spelling

### Key Spiritual Terminology Timestamps

- **Elements of Yoga**: `35.523–36.604 s` (1 occurrence)
- **Sri Aurobindo** (6 occurrences): `37.285–38.466 s`, `66.623–67.703 s`, `109.291–110.672 s`, `159.800–160.821 s`, `224.799–225.940 s`, `258.474–259.315 s`
- **Divine Grace**: `221.616–222.456 s` (1 occurrence)
- **Integral Yoga**: `266.317–267.277 s` (1 occurrence)

### `sentence-timestamps.json` Summary

- **Schema**: Array of `{ id, paragraph, text, start, end, duration, wordCount }`
- **Count**: `52` sentences/segments across `45` paragraphs covering `662 / 662` words
- **Validation**: All entries satisfy `0 <= start < end <= 334.152` with zero inter-sentence overlaps; natural pauses are preserved between entries.
- Note: Two introductory quote lead-ins ending in commas (`"When a similar question was put to Sri Aurobindo, he replied,"` and `"Sri Aurobindo answers,"`) are kept as standalone segments because they occupy separate paragraphs in `script.txt`.

---

## 3. Existing `script.json` & Episode Data Contracts

### A. Legacy `LongComposition` Contract (`public/data/AV-YT-Long-en/script.json`)

Defined in `src/videos/AV-YT-Long-en/LongComposition.tsx` and documented in `README.md`:

```ts
interface ScriptData {
  title: string;
  slug: string;
  style: string;
  bookTitle: string;
  reference: string;
  fps: number;
  totalDurationSec: number;
  totalDurationFrames?: number;
  audioSrc?: string; // defaults to 'audio/AV-YT-Long-en/voiceover.wav'
  palette: {
    background: string;
    backgroundGlow: string;
    gold: string;
    saffron: string;
    ivory?: string;
    mist: string;
  };
  scenes: Array<{
    id: number;
    phase: string;
    type: string;
    startSec: number;
    endSec: number;
    durationSec?: number;
    narration: string;
    onScreenHighlight: string;
    sanskritText?: string | null;
    quoteText: string | null;
    visualDescription: string;
    animationCue: string;
    sfxCue: string;
    lineCues?: Array<{
      line: number;
      startSec: number;
      endSec: number;
      relStartSec: number;
      relEndSec: number;
      text: string;
    }>;
  }>;
}
```

- Companion `timestamps.json` contract for `DocumentarySubtitles`: `Array<{ sceneId: number; sceneType: string; text: string; start: number; end: number }>`.
- **Important**: `LongComposition.tsx` statically imports `../../../public/data/AV-YT-Long-en/script.json` and `../../../public/data/AV-YT-Long-en/timestamps.json`, which do **not** currently exist at those root paths. Preserve the newer episode-subfolder pattern (like `OneConsciousness`) when adding this new Sri Aurobindo episode so existing episodes stay intact.

### B. Active Default Episode Contract (`public/data/AV-YT-Long-en/one-consciousness/timeline.json`)

Defined in `src/videos/AV-YT-Long-en/OneConsciousness/types.ts`:

```ts
interface OneTimeline {
  duration: number;
  fps: number;
  audioSha256: string;
  scriptSha256: string;
  beats: Array<{
    id: number;
    start: number;
    end: number;
    text: string;
    words: Array<{ word: string; start: number; end: number }>;
  }>;
}
```

- Existing `one-consciousness/script.json` follows the same `ScriptData` shape as above (397 lines, `224.179048 s`, `6726` frames, `Living etching` style, `audioSrc: "audio/AV-YT-Long-en/voiceover.wav"`).

---

## 4. Existing Composition Architecture (`AV-YT-Long-en`)

- `src/Root.tsx` registers 4 roots total, including **one** `AV-YT-Long-en` composition: `LongBookVideo` (`1920 × 1080`, `30 fps`).
- `LongBookVideo` renders `AvLongSlot` (`src/videos/AV-YT-Long-en/OneConsciousness/Slot.tsx`):
  - Default `episode`: `'one-consciousness'` → `OneConsciousnessEpisode` (`src/videos/AV-YT-Long-en/OneConsciousness/Episode.tsx`, `art.tsx`, `types.ts`).
  - Alternate `episode`: `'legacy'` → `LongComposition` (`src/videos/AV-YT-Long-en/LongComposition.tsx`, `scenes/Scene1.tsx`–`Scene21.tsx`, `scenes/Shared.tsx`, `scenes/CinematicPrimitives.tsx`, `DocumentarySubtitles.tsx`, `SoundscapeLayer.tsx`, `fonts.ts`).
  - `src/Root.tsx` `calculateMetadata` checks `Math.abs(duration - oneTimeline.duration) > 0.1` for `one-consciousness` and **throws** if `voiceover.wav` duration diverges — meaning this new episode's `voiceover.mp3` (`334.152 s`) must be routed cleanly under its own `episode` ID (e.g. a new branch in `AvLongSlot` / `calculateMetadata`) without disturbing `one-consciousness` or `legacy`.
- Additional reusable episodes/modules inside `src/videos/AV-YT-Long-en/`:
  - `LongBookRouter.tsx` (routes `'gunas' | 'vasishtha' | 'vbt63'`)
  - `Gunas/` (`GunasEpisode.tsx`, `acts/Act1Opening.tsx`–`Act7Detachment.tsx`, `NeoVedantaDefs.tsx`, `NeoVedantaScenesSVG.tsx`, `PaperStage.tsx`, `ProtagonistSVG.tsx`, `StyleFramesSVG.tsx`, `TypographyOverlay.tsx`, `ApartmentProps.tsx`, `theme.ts`, `types.ts`)
  - `Vbt63/` (multiple visual modules including `Attention.tsx`, `Cathedral.tsx`, `Dialogue.tsx`, etc.)
  - Shared episode helpers: `ConceptFigure.tsx`, `DocumentarySubtitles.tsx`, `EditorialInsert.tsx`, `Illustration.tsx`, `LivingPainting.tsx`, `MetaphorMotion.tsx`, `NarratedPainting.tsx`, `PhilosophyFigures.tsx`, `PuppetStage.tsx`, `SoundscapeLayer.tsx`, `SpokenEmphasis.tsx`, `VasishthaEpisode.tsx`, `fonts.ts`.

---

## 5. Available Visual & Audio Assets

### Shared Image Library (`public/images/shared/`, 57 files total, Git-trackable)

Catalog: `public/images/shared/CATALOG.md` · Manifest: `public/images/shared/manifest.json`

- `cinema/` (3): `film.png`, `hall.png`, `viewer.png`
- `gunas/` (14): `character-sheet.{png,svg}`, `frame-1-awakening-eye.{png,svg}`, `frame-2-dreamless-sleep.{png,svg}`, `frame-3-restless-mind.{png,svg}`, `frame-4-three-gunas.{png,svg}`, `frame-5-silent-witness.{png,svg}`, `frame-6-liberation.{png,svg}`
- `shorts-art/` (16): `01-shaiva.png`, `01.png`, `02.png`, `04.png`–`13.png`, `14-eye.png`, `14-observer.png`, `parvati.png`
- `temples/` (1): `shaiva_temple_sanctum.jpg`
- `yoga-vasishtha/` (19): `bracelet.jpg`, `court.jpg`, `earth.jpg`, `ember.jpg`, `fire.jpg`, `gem.jpg`, `lamp.jpg`, `leaf.jpg`, `mirage.jpg`, `ocean.jpg`, `pilgrim.jpg`, `rope.jpg`, `sage.jpg`, `sky.jpg`, `stone.jpg`, `water.jpg`, `wave.jpg`, `whirlpool.jpg`, `wind.jpg`

### Slot-Specific Images (`public/images/AV-YT-Long-en/`, 29 files, ignored by Git)

- Root photos (9): `autumn_leaf_water.jpg`, `full_moon_india.jpg`, `himalayas_misty_lake.jpg`, `kashmir_birch_bark_ms.jpg`, `martand_temple_kashmir.jpg`, `moon_halo_clouds.jpg`, `night_railway_station.jpg`, `shaiva_temple_sanctum.jpg`, `temple_oil_lamp.jpg`
- `gunas-style/` (14 + 6 in `eye-qa/`): character sheet, frames 1–6 (`.png` + `.svg`), and eye QA frames.
- Other image dirs present in `public/images/`: `AV-YT-Short-en/` (16), `AV-YT-Short-hi/` (3), `yoga-vasishtha/` (19).

### Existing Audio Beds & SFX (`public/audio/AV-YT-Long-en/`, ignored by Git)

- `bgm/` (3 Freesound tracks + `audio-manifest.json`, `FREESOUND-CREDITS.md`): `fs-854874.mp3`, `fs-860432.mp3`, `fs-867409.mp3`
- `sfx/` (11 Freesound tracks + `audio-manifest.json`, `FREESOUND-CREDITS.md`): `fs-148850.mp3`, `fs-196365.mp3`, `fs-337692.mp3`, `fs-502935.mp3`, `fs-533532.mp3`, `fs-548373.mp3`, `fs-618409.mp3`, `fs-649442.mp3`, `fs-810426.mp3`, `fs-849795.mp3`, `fs-852826.mp3`
- `gunas/morning-river.wav` (57 MB)
- `yoga-vasishtha/drone.mp3`, `yoga-vasishtha/philosophy-score.mp3`

Verify license/attribution in the respective `FREESOUND-CREDITS.md` and `audio-manifest.json` before reusing any track, and confirm no generic/off-topic imagery contradicts Sri Aurobindo's Integral Yoga context.

---

## 6. Available Generation & Local Tooling Capabilities

### Local Tools & Python Environments (Zero-Cost / Offline)

- `ffmpeg` & `ffprobe`: installed on PATH (`C:\Program Files (x86)\ffmpeg-master-latest-win64-gpl-shared\bin\`)
- `node`: `C:\Program Files\nodejs\node.exe` (Remotion `4.0.548`, React `19.3.1`, TypeScript `5.9.3`, `@remotion/captions`, `@remotion/three`, `three`, `@remotion/google-fonts`, `@remotion/media`, `@remotion/media-utils`, `mediabunny`, `@huggingface/transformers`)
- `python`: `C:\Python313\python.exe`
- Python venvs: `.venv-tts`, `.venv-tts-misaki`, `.venv-video-tools` (contains `whisperx`, used for this alignment), `.venv-whisper`
- Not on PATH: `blender`, `manim`
- Native Remotion vector/SVG/canvas/CSS motion and `@remotion/three` / `three` are available locally at zero cost.

### External API Keys (Presence Check Only — No Values Read)

- **`GEMINI_API_KEY`**: SET (in process environment) — supports `gemini-api-dev` / `gemini-omni` / `gemini-omni-flash-api` if explicitly authorized (do not make paid calls without approval).
- **`ELEVENLABS_API_KEY`**: SET (in `.env`) — narration is already supplied and preserved, so TTS is not needed for this video.
- **Unset**: `GOOGLE_API_KEY`, `OPENAI_API_KEY`, `FAL_KEY`, `BFL_API_KEY`, `HEYGEN_API_KEY`, `PEXELS_API_KEY`, `PIXABAY_API_KEY`, `ATLASCLOUD_API_KEY`, `KLING_API_KEY`, `MINIMAX_API_KEY`, `DASHSCOPE_API_KEY`, `REPLICATE_API_TOKEN`, `RUNWAY_API_KEY`.

---

## 7. Relevant Installed Creative & Production Skills

Total installed skill directories in `.agents/skills/`: `161`. Key skills relevant to `AV-YT-Long-en` (Sri Aurobindo documentary):

- **Orchestration & Gates**: `video-production`, `research-and-verification` (verify *Elements of Yoga* quotes & attribution), `production-quality-gates`
- **Editorial & Packaging**: `desire-hook` (mandatory if packaging/revising hooks; narration is already supplied so preserve it), `instructional-storytelling`, `yt-package`, `youtube-thumbnail`, `yt-chapters`
- **Visual Direction & Motion**: `visual-explanation-design`, `bang-motion` (continuous-camera / anti-slideshow direction adapted to Remotion), `cinetic` (shot progression & camera moves), `video-shotcraft` (pacing & shot rhythm), `visual-style`, `color-motion`, `motion-graphics`, `motionmaxxing`, `seam-craft`, `shot-composition`
- **Remotion Implementation**: `remotion-best-practices`, `remotion-captions`, `remotion-elements`, `remotion-multimedia`, `remotion-studio`, `svg-character-animation`
- **Audio & Alignment**: `whisperx`, `speech-to-text`, `ffmpeg`, `sound-effects`, `music`
- **Media Sourcing / Optional Gen**: `video-asset-sources` (free/CC0 stock with provenance), `gemini-api-dev` / `gemini-omni-flash-api` (only if explicitly approved)

---

## 8. Key Editorial & Technical Guardrails for Next Stage

1. **Preserve approved narration & audio**: Do not modify `script.txt` or `voiceover.mp3` (`334.152 s`). Verify exact *Elements of Yoga* quotations and Sri Aurobindo attributions via `research-and-verification` before creating citation cards.
2. **Slot isolation**: Add the new episode under its own subfolder (`public/data/AV-YT-Long-en/<slug>/` and `src/videos/AV-YT-Long-en/<Component>/`) and wire a new `episode` key in `AvLongSlot` / `src/Root.tsx` `calculateMetadata`. Do not overwrite `one-consciousness` or create a duplicate `<Composition>` ID.
3. **Spiritual editorial checks**: Apply the 6 checks from `docs/workflows/common/spiritual-editorial.md` (Audience, Click, Promise, Progression, Experience, Payoff) and plan the opening 30 seconds alongside title/thumbnail. Note: the core hook (*"Can I really call myself spiritual if I still get angry?"*) lands at `29.445–33.371 s`, and the first direct Sri Aurobindo answer (*"It is absurd to say that."*) lands at `49.436–51.017 s` — plan strong opening visual tension to carry viewers through `0–33 s`.
4. **Hard stop before render**: Build to Remotion Studio preview (`npm run dev -- --force-new --port=3005`), run `npx tsc --noEmit` and QA checks, and await explicit approval before any full MP4 render (`--concurrency=2` on 8 GB RAM machines).

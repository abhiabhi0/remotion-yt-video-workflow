# Spiritual Shorts & Long-Form Video Engine (Remotion + AI Workflow)

A programmatic motion-graphics video pipeline built with **Remotion (React + TypeScript)**, **ElevenLabs / Edge-TTS**, **Kdenlive**, and **AI assistants (Google Antigravity / Gemini / ChatGPT / DeepSeek)** to produce high-retention spirituality YouTube Shorts (9:16, Hindi/English) and 5–10 minute long-form videos (16:9, English/Hindi) from book excerpts.

---

## 1. Initial One-Time Project Setup

### Prerequisites
* **Node.js (v18+)**
* **FFmpeg** (bundled automatically by Remotion, or install globally via `winget install Gyan.FFmpeg` if using local Whisper)
* **VS Code** / **Google Antigravity IDE**
* **Kdenlive** (optional, for 4K timeline upscaling, audio mixing, or final assembly)

### Scaffolding & Installing Skills
Run these commands once to create the workspace and install Remotion's official integrations and Agent Skills:

```bash
# 1. Initialize a blank Remotion TypeScript project
npx create-video@latest --yes --blank spiritual-shorts
cd spiritual-shorts

# 2. Install ElevenLabs transcript parser, captions engine, media utils, and Google Fonts
npx remotion add @remotion/elevenlabs @remotion/captions @remotion/media-utils @remotion/google-fonts

# 3. Install Remotion Agent Skills into .agents/skills/
npx skills add remotion-dev/skills
# Select: remotion-best-practices, remotion-captions, remotion-create, remotion-multimedia, remotion-render

```

### Scalable Multi-Video Folder Structure

Each video project is isolated by a dedicated slug folder (e.g., `VBT58-Short-hi`, `VBT58-Long-en`) under `public/audio/`, `public/data/`, and `src/scenes/` so you can produce unlimited Shorts and long-form videos without breaking or overwriting earlier projects:

```text
spiritual-shorts/
├── .agents/
│   └── skills/                        # Auto-loaded Remotion Agent Skills
│       ├── remotion-best-practices/
│       ├── remotion-captions/
│       ├── remotion-create/
│       ├── remotion-multimedia/
│       └── remotion-render/
├── public/
│   ├── audio/
│   │   ├── VBT58-Short-hi/
│   │   │   └── voiceover.mp3          # Hindi Short narration
│   │   └── VBT58-Long-en/
│   │       └── voiceover.mp3          # English Long-form narration
│   └── data/
│       ├── VBT58-Short-hi/
│       │   ├── script.json            # Short structured scene breakdown
│       │   └── timestamps.json        # Word-level timestamps (for Shorts captions)
│       └── VBT58-Long-en/
│           └── script.json            # Long-form structured scene breakdown
├── src/
│   ├── components/                    # Shared UI across all videos
│   │   ├── GlobalBackground.tsx
│   │   ├── SyncedCaptions.tsx
│   │   └── TopHighlightBadge.tsx
│   ├── lib/
│   │   ├── fonts.ts                   # Noto Sans Devanagari & Latin typography loaders
│   │   └── timing.ts                  # Timestamp & word-count frame calculators
│   ├── scenes/
│   │   ├── VBT58-Short-hi/            # 9:16 scenes for Hindi Short
│   │   │   ├── Scene1Hook.tsx
│   │   │   ├── Scene2BookQuote.tsx
│   │   │   ├── Scene3CosmicVoid.tsx
│   │   │   ├── Scene4UntanglingMind.tsx
│   │   │   ├── Scene5CosmicBindu.tsx
│   │   │   └── Scene6MeditatingYogi.tsx
│   │   └── VBT58-Long-en/             # 16:9 scenes for English Long Video
│   │       └── Scene1.tsx ... SceneN.tsx
│   ├── types/
│   │   └── short.ts
│   ├── BookShort.tsx                  # 9:16 Shorts composition (with word captions)
│   ├── LongComposition.tsx            # 16:9 Long-form composition (caption-free, word-count timed)
│   ├── Root.tsx                       # Registers BookShort & LongBookVideo compositions
│   └── index.ts
├── out/                               # Rendered MP4 exports
├── package.json
└── remotion.config.ts

```

---

## 2. Workflow A: Creating YouTube Shorts (9:16 Hindi with Synced Captions)

### Step 1: Generate the Short Script (`public/data/<slug>/script.json`)

Paste your book excerpt into Gemini, ChatGPT, or DeepSeek using this prompt:

```text
You are an expert Hindi YouTube Shorts scriptwriter and visual director specializing in Indian spirituality, Vedanta, Gita, and classical spiritual literature.

Transform the provided book excerpt into a high-retention, 45-to-55 second YouTube Short script (95 to 115 words total) designed for programmatic vector/motion-graphic animation (Remotion).

### STRICT SCRIPTING STRATEGY:
1. Language & Tone: Write narration in natural, conversational, soul-stirring Hindi (clean Devanagari script, avoiding overly archaic academic words unless quoting a specific Sanskrit term—which you must immediately explain simply).
2. Scene 1 — Pattern-Interrupt Hook (0–4s): DO NOT mention the book title or author here. Start with an immediate emotional tension, paradox, or relatable human struggle hidden inside the excerpt.
3. Scene 2 — Book Anchor (5–11s): Introduce the book and author as the source of the answer, creating authority and curiosity.
4. Scenes 3 to 5 — Core Insight / Parable (12–40s): Extract ONLY ONE core metaphor, incident, or philosophical shift from the passage. Keep sentences short (8–14 words per scene) so each scene triggers a distinct visual change every 5–7 seconds.
5. Scene 6 — Loop-Ready Takeaway (41–50s): End with a punchy, memorable 1-line truth engineered to flow naturally back into Scene 1's opening line.

### OUTPUT FORMAT:
Return ONLY a valid JSON object matching this exact schema:
{
  "title": "Catchy Hindi/Hinglish YouTube Shorts Title with 2 relevant hashtags",
  "bookTitle": "Exact Name of the Book",
  "estimatedDurationSec": 50,
  "scenes": [
    {
      "id": 1,
      "type": "hook | book_quote | metaphor | takeaway",
      "narration": "Exact Hindi narration line in Devanagari for voiceover",
      "onScreenHighlight": "2 to 4 punchy words in Devanagari to highlight on screen",
      "quoteText": "If type is book_quote, include the short original quote from the excerpt; otherwise null",
      "visualPrompt": "Detailed flat minimalist vector illustration prompt (deep indigo #0F0E17 background, warm saffron #FF9933 and gold #D4AF37 accents, clean geometric Indian spiritual aesthetic, no text)"
    }
  ]
}

### BOOK EXCERPT:
[PASTE BOOK EXCERPT HERE]

```

### Step 2: Generate Voiceover & Word Timestamps

1. **Voiceover (`voiceover.mp3`):** Generate the Hindi audio from the combined `narration` lines in **ElevenLabs** (or free `edge-tts --voice hi-IN-MadhurNeural`).
2. **Word Timestamps (`timestamps.json`):**
* In **ElevenLabs → Speech to Text (Scribe)**, open the transcript editor and click **Export (top right) → JSON**. *(Note: ElevenLabs nests words inside `segments[0].words` with `start_time` and `end_time` in seconds.)*
* **Free Offline Alternative (`faster-whisper`):**
```bash
pip install faster-whisper

```


Run a Python script with `WhisperModel("medium")` and `word_timestamps=True` to output `{"segments": [{"words": [...]}]}`.



### Step 3: Initial Antigravity Build Prompt (Used to Scaffold `BookShort`)

```text
Using the `remotion-best-practices`, `remotion-captions`, and `remotion-multimedia` skills, build a 1080x1920 (9:16), 30fps Remotion composition named `BookShort` in `src/Root.tsx` (and modular scene components in `src/scenes/`).

### 1. PACKAGES & DATA PARSING:
- Read `public/data/VBT58-Short-hi/script.json` and `public/data/VBT58-Short-hi/timestamps.json` using `staticFile()`.
- Flatten `segments.flatMap(s => s.words)` from `timestamps.json` and filter out `" "` whitespace entries.
- Map each scene (`id: 1` to `6`) in `script.json` to its exact start and end frames by matching spoken Hindi words to each scene's `narration` text, and set `durationInFrames` dynamically from `voiceover.mp3`.

### 2. VISUAL DIRECTION (PURE INLINE SVG MOTION GRAPHICS):
Render custom inline SVG vector animations on a deep indigo `#0F0E17` background with warm saffron `#FF9933` and gold `#D4AF37` accents, a slowly rotating sacred geometry mandala watermark at 6% opacity, and a 4px `#D4AF37` top progress bar.

### 3. HINDI TYPOGRAPHY & SAFE-ZONE CAPTIONS:
- Load `Noto Sans Devanagari` (weights 600 and 800).
- Display `onScreenHighlight` in a gold-bordered pill badge at `y: 220px`.
- Render dynamic 3–4 word grouped captions at `y: 1380px`, highlighting the active spoken word in `#FF9933` at `1.08x` scale.

```

---

## 3. Workflow B: Creating 5–10 Minute Long Videos (16:9 English, Zero Agent Credits)

For 5–10 minute videos (`1920×1080`, `30fps`), we skip `timestamps.json` and word-by-word captions entirely. Instead, `LongComposition.tsx` automatically calculates each scene's duration proportionally from `scene.narration` word count against the exact length of `voiceover.mp3`, displaying only the chapter badge (`onScreenHighlight`) and custom inline SVG animations.

### Step 1: Generate the 5–10 Min English Script (`script.json` + Narration Paragraph)

Paste your book excerpt into Gemini, ChatGPT, or DeepSeek using this evergreen prompt:

```text
You are an expert YouTube long-form scriptwriter, philosophical storyteller, and visual director specializing in Indian spirituality, Vedanta, Tantra, and classical wisdom literature.

Transform the provided book excerpt (or spiritual concept) into an engaging, deeply immersive **5-to-10 minute YouTube video script** (target **850 to 1,250 words** of narration, broken into **18 to 26 distinct visual scenes** averaging 18–25 seconds each) designed for programmatic SVG motion graphics in **Remotion (1920x1080, 16:9, 30fps)**.

### 1. LONG-FORM RETENTION & NARRATIVE STRATEGY:
- **Language & Tone:** Write in clear, evocative, conversational English—calm, authoritative, and soul-stirring (like a thoughtful documentary narrator). When introducing Sanskrit terms (e.g., *Shunya*, *Dharana*, *Vairagya*), spell them clearly and immediately unpack their practical meaning.
- **Act 1 — The Relatable Hook & Paradox (0:00–1:15 | Scenes 1–3):** Do NOT start with the book title. Open with a vivid, relatable modern human struggle (restlessness, overthinking, chasing external validation) and pose the central paradox hidden inside the passage.
- **Act 2 — The Book & Sacred Context (1:15–2:45 | Scenes 4–6):** Introduce the book, sage/tradition, and the exact original verse or quote (`quoteText`) as a time-tested map rather than dry theory.
- **Act 3 — Deep Philosophical Unpacking (2:45–5:30 | Scenes 7–14):** Break down the core teaching into 2–3 crystal-clear mental models using concrete everyday metaphors (mirages, untangling threads, ripples on water, space inside a vessel). Shift scenes every 15–25 seconds to maintain visual momentum.
- **Act 4 — Guided Practical Application / Dharana (5:30–7:30 | Scenes 15–20):** Walk the viewer step-by-step through how to experience or practice this insight directly in real life, pacing the sentences slightly slower so the viewer can breathe and reflect.
- **Act 5 — Integration & Resonant Closing (7:30–8:30 | Scenes 21–24):** Tie the insight back to the opening paradox and end with a memorable, grounded closing reflection (no generic "like and subscribe" begging).

### 2. VISUAL DIRECTION PER SCENE:
For every scene, describe the exact minimalist vector metaphor and motion choreography (using deep indigo `#0F0E17` aesthetic with warm saffron `#FF9933` and gold `#D4AF37` accents) so a developer or AI can easily code a custom SVG scene for it.

### 3. STRICT TWO-PART OUTPUT FORMAT:
Output ONLY the following two sections in exact order—no introductory chatter before Part 1 and no commentary after Part 2:

#### PART 1: COMPLETE JSON (`script.json`)
Output a valid JSON code block (` ```json ... ``` `) matching this exact schema:
{
  "title": "Compelling English YouTube Title (under 65 chars)",
  "descriptionHook": "First 2 lines of YouTube description with 3 relevant hashtags",
  "bookTitle": "Exact Name of the Book or Text",
  "author": "Author or Tradition",
  "targetDurationSec": 480,
  "totalWordCount": 1050,
  "scenes": [
    {
      "id": 1,
      "act": "Act 1: Hook",
      "type": "hook | book_quote | metaphor | practice | takeaway",
      "estimatedDurationSec": 20,
      "narration": "Exact English narration text for this scene.",
      "onScreenHighlight": "2 to 5 word widescreen header badge",
      "quoteText": "Original Sanskrit/English book quote if type is book_quote, otherwise null",
      "visualDescription": "Detailed flat minimalist vector scene description (shapes, silhouettes, sacred geometry, symbols—no text).",
      "animationCue": "Exact motion choreography (e.g., slow camera zoom, elements dissolving, particles drifting, waves calming over the scene duration).",
      "sfxCue": "soft-whoosh | page-flip | singing-bowl | none",
      "pacingNote": "Voice delivery guidance for ElevenLabs (tone, pauses, emphasis)."
    }
  ]
}

#### PART 2: FULL NARRATION TEXT ONLY (ELEVENLABS READY)
Immediately after the JSON block, output the heading `### FULL NARRATION SCRIPT` followed by the complete, unbroken narration text from all scenes combined into clean, natural paragraphs—with zero scene numbers, zero stage directions, zero brackets, and zero timestamps so it can be pasted directly into ElevenLabs Text-to-Speech.

### BOOK EXCERPT / TOPIC:
[PASTE YOUR BOOK EXCERPT OR TOPIC HERE]

```

Save **Part 1** as `public/data/<slug>/script.json`.

### Step 2: Generate Voiceover (`public/audio/<slug>/voiceover.mp3`)

* **Option A (ElevenLabs):** Paste **Part 2 (`FULL NARRATION SCRIPT`)** into ElevenLabs and download the MP3 to `public/audio/<slug>/voiceover.mp3`.
* **Option B (100% Free Unlimited via `edge-tts`):**
```bash
pip install edge-tts
edge-tts --voice en-US-AndrewMultilingualNeural --file narration.txt --write-media public/audio/VBT58-Long-en/voiceover.mp3

```



### Step 3: Generate Widescreen Wrapper (`LongComposition.tsx` & `Root.tsx`)

If setting up a new long-video slug, use this prompt in any Web LLM to wire `LongComposition.tsx` and `Root.tsx`:

```text
Create two files (`src/LongComposition.tsx` and an updated `src/Root.tsx`) for a `1920x1080` (16:9), `30fps` Remotion composition named `LongBookVideo` alongside my existing `BookShort` composition.

### REQUIREMENTS (NO `timestamps.json`, NO CAPTIONS):
1. **Dynamic Audio Duration:** In `src/Root.tsx`, use `calculateMetadata` with `getAudioDurationInSeconds(staticFile('audio/VBT58-Long-en/voiceover.mp3'))` (from `@remotion/media-utils`) so `durationInFrames` automatically equals the exact length of `voiceover.mp3` at 30fps.
2. **Automatic Scene Timing (Word-Count Weighted):** Read `public/data/VBT58-Long-en/script.json`. Calculate each scene's duration in frames proportionally based on the word count of `scene.narration` relative to the total word count of all scenes, ensuring the sum of all scene frames equals the exact total `durationInFrames` with zero gaps.
3. **Dynamic Scene Registry:** Import `Scene1` through `SceneN` from `./scenes/VBT58-Long-en/...` into a lookup map and render each scene inside `<Series.Sequence durationInFrames={sceneFrames}>`, passing `{ durationInFrames: sceneFrames, scene }` as props.
4. **Widescreen Layout & Audio:**
   - Play `staticFile('audio/VBT58-Long-en/voiceover.mp3')` at 100% volume (and optionally loop `bgm.mp3` at 10% volume if present).
   - Render a deep indigo `#0F0E17` background with a slowly rotating `#D4AF37` sacred geometry mandala watermark (5% opacity) and a 4px `#D4AF37` progress bar at the top edge.
   - Display `scene.onScreenHighlight` as an elegant widescreen pill badge in the top-left safe zone (`top: 64px, left: 80px`, font `#D4AF37`).
   - Do NOT render any subtitles or captions.

Output the complete, ready-to-paste code for `src/LongComposition.tsx` and `src/Root.tsx`.

```

### Step 4: Generate `Scene{id}.tsx` Files in Batches Using Reference `.tsx` (Web LLMs)

Attach **1 or 2 existing `.tsx` scene files** as a structural reference in ChatGPT, Gemini, or DeepSeek, paste **4 scene objects** at a time from `script.json`, and run:

```text
Using the attached Remotion `.tsx` file(s) strictly as a structural, TypeScript interface, and styling reference, write brand-new Remotion scene component file(s) for the scene(s) provided below.

### STRICT REQUIREMENTS:
1. **Match Reference Architecture:** Keep the exact same component prop types (`export const Scene{id}: React.FC<{ durationInFrames: number; scene: any }>`), imports (`remotion`, etc.), color palette (`#FF9933` warm saffron, `#D4AF37` gold, `#F5F3EE` off-white), and transparent background layering used in the attached reference `.tsx` file.
2. **Widescreen 16:9 Framing (`1920x1080`, `30fps`):** Center and scale the inline SVG artwork cleanly for a `1920x1080` canvas, keeping important visual elements inside `x: 160..1760` and `y: 160..960`.
3. **Custom Inline SVG Animation:** Build completely new inline SVG vector illustrations and smooth `useCurrentFrame()`, `spring()`, and `interpolate()` animations driven by each scene's `visualDescription` and `animationCue` (do NOT copy the illustration from the reference file; create the new visual described in the JSON). If `scene.quoteText` is non-null, render an ornate centered dark-parchment card displaying `scene.quoteText` with an animated `#FF9933` highlighter sweep.
4. **No External Assets:** Use 100% inline SVG and CSS/React—no external PNGs, SVGs, or URLs.
5. **Clean Output:** Output each component in its own labeled TypeScript code block (`// src/scenes/VBT58-Long-en/Scene{id}.tsx`) with complete, ready-to-paste code and zero placeholders or `// ...` omissions.

### SCENES TO BUILD:
[PASTE 4 SCENE JSON OBJECTS HERE]

```

*(Repeat in batches of 4 scenes until all `Scene1.tsx` .. `SceneN.tsx` files are saved in `src/scenes/<slug>/`.)*

---

## 4. Previewing & Rendering (Remotion CLI + Kdenlive 4K Workflow)

### Essential Terminal Commands

```bash
# 1. Check for TypeScript errors across all scenes before previewing/rendering
npx tsc --noEmit

# 2. Launch Remotion Studio on a fresh port (note the `--` required by npm)
npm run dev -- --force-new --port=3005

# 3. Test-render the first 15 seconds (450 frames) of LongBookVideo to verify sync
npx remotion render LongBookVideo out/VBT58-Long-en-test.mp4 --frames=0-450 --crf=18

# 4. Render Full 1080p MP4 (low RAM usage with --concurrency=2 for 8GB RAM laptops)
npx remotion render LongBookVideo out/VBT58-Long-en-1080p.mp4 --crf=18 --scale=1 --concurrency=2

# 5. Render Native 4K (3840x2160) directly from Remotion (close browser first to save RAM)
npx remotion render LongBookVideo out/VBT58-Long-en-4K.mp4 --crf=18 --scale=2 --concurrency=2

```

### Rendering / Upscaling to 4K in Kdenlive (8 GB RAM Friendly)

If you render at **1080p** in Remotion (via browser or CLI) to conserve RAM and want to export in **4K (`3840×2160`)** via Kdenlive (so YouTube assigns its higher-bitrate **VP9** codec to protect dark `#0F0E17` gradients):

1. **Set Project Profile First:** Open Kdenlive → **Project → Project Settings (`Shift + ,`)** → **4K / UHD** → select **4K UHD 2160p 30 fps** (`3840×2160`, `16:9`, `30.00 fps`, `Progressive`, `ITU-R 709`).
2. **Add Clip & Optional Subtle Sharpen:** Drag your 1080p `.mp4` onto Video Track `V1` (keep the project profile at `3840×2160 30fps`). Optionally apply a light **Sharpen** effect (`Amount: 0.15–0.20`) to keep thin gold SVG lines crisp.
3. **Export Settings (`Ctrl + Enter`):**
* **Preset:** `MP4-H264/AAC`
* **More Options → Quality:** `18` (visually lossless)
* **Encoder Speed:** `Medium` or `Fast`
* **Audio:** `AAC` at `256k` or `320k`
* **Rescale:** Unchecked (exports at full `3840×2160`)
* **Parallel processing:** Checked (use `2–3` threads on 8 GB RAM laptops)


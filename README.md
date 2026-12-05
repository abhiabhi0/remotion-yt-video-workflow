# Spiritual Shorts & Long-Form Video Engine (Remotion + AI Workflow)

A programmatic motion-graphics video pipeline built with **Remotion (React + TypeScript)**, **ElevenLabs**, and **AI coding assistants (Google Antigravity / Gemini / ChatGPT / DeepSeek)** to produce high-retention Hindi spirituality YouTube Shorts (9:16) and long-form videos (16:9) from book excerpts.

---

## 1. Initial One-Time Project Setup

### Prerequisites
* **Node.js (v18+)**
* **FFmpeg** (automatically bundled by Remotion, or installed globally via `winget install Gyan.FFmpeg` if running local Whisper)
* **VS Code** or **Google Antigravity IDE**

### Scaffolding & Installing Skills
Run these commands once to create the workspace and install Remotion's official caption/ElevenLabs integrations and Agent Skills:

```bash
# 1. Initialize a blank Remotion TypeScript project
npx create-video@latest --yes --blank spiritual-shorts
cd spiritual-shorts

# 2. Install ElevenLabs transcript parser, captions engine, and Google Fonts
npx remotion add @remotion/elevenlabs @remotion/captions @remotion/google-fonts

# 3. Install Remotion Agent Skills into .agents/skills/
npx skills add remotion-dev/skills
# Select: remotion-best-practices, remotion-captions, remotion-create, remotion-multimedia, remotion-render
```

### Project Directory Structure

```text
spiritual-shorts/
├── .agents/
│   └── skills/
│       ├── remotion-best-practices/
│       ├── remotion-captions/
│       ├── remotion-create/
│       ├── remotion-multimedia/
│       └── remotion-render/
├── public/
│   ├── audio/
│   │   ├── voiceover.mp3          # Hindi narration from ElevenLabs
│   │   └── bgm.mp3                # Optional low-volume tanpura/flute loop
│   └── data/
│       ├── script.json            # Structured scene breakdown (for Shorts)
│       └── timestamps.json        # Word-level transcript exported from ElevenLabs Scribe
├── src/
│   ├── scenes/                    # Modular inline-SVG scene animations (Scene1.tsx, etc.)
│   ├── Composition.tsx            # Master timeline, audio sync, background & captions
│   ├── Root.tsx                   # Registers compositions (BookShort 9:16, LongBookVideo 16:9)
│   └── index.ts
├── out/                           # Rendered MP4 exports
├── package.json
└── remotion.config.ts
```

---

## 2. How We Created the First Short (*Vijñānabhairava Tantra*)

### Step 1: Generate the High-Retention Script (`public/data/script.json`)
Paste your book excerpt into Gemini / ChatGPT / DeepSeek using this master scripting prompt:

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

Save the raw JSON output to `public/data/script.json`.

### Step 2: Generate Voiceover & Word Timestamps
1. **Voiceover (`public/audio/voiceover.mp3`):** Combine all `narration` lines from `script.json` into one paragraph, generate the Hindi audio in **ElevenLabs**, and save it as `public/audio/voiceover.mp3`.
2. **Word Timestamps (`public/data/timestamps.json`):**
   * Open **ElevenLabs → Speech to Text (Scribe)**, upload `voiceover.mp3`, open the completed transcript editor, and click **Export (top right) → JSON**.
   * Save it as `public/data/timestamps.json`. *(Note: ElevenLabs Scribe nests words inside `segments[0].words` with `start_time` and `end_time` in seconds.)*
   * **Offline Alternative (Free):** Run Whisper locally:
     ```bash
     whisper public/audio/voiceover.mp3 --language hi --model medium --word_timestamps True --output_format json --output_dir public/data/
     ```

### Step 3: Build the Remotion Video Composition (Antigravity Build Prompt)
This exact prompt was used in Google Antigravity to generate the React/SVG compositions from `script.json` and `timestamps.json`:

```text
Using the `remotion-best-practices`, `remotion-captions`, and `remotion-multimedia` skills, build a 1080x1920 (9:16), 30fps Remotion composition named `BookShort` in `src/Root.tsx` (and modular scene components in `src/scenes/`).

### 1. PACKAGES & DATA PARSING:
- First install `@remotion/elevenlabs`, `@remotion/captions`, and `@remotion/google-fonts` if they are not already in `package.json`.
- Read `public/data/script.json` and `public/data/timestamps.json` using `staticFile()`.
- Note on `timestamps.json`: The word list is nested inside `segments[0].words` with `start_time` and `end_time` in seconds. Flatten `segments.flatMap(s => s.words)` (or pass `segments[0]` into `elevenLabsTranscriptToCaptions()` from `@remotion/elevenlabs`) and filter out `" "` whitespace entries.
- Map each scene (`id: 1` to `6`) in `script.json` to its exact start and end frames by matching the spoken Hindi words in `timestamps.json` to each scene's `narration` text. Set the composition's total `durationInFrames` dynamically to match the exact audio duration (~45–46 seconds at 30fps).
- Play `public/audio/voiceover.mp3` at 100% volume.

### 2. VISUAL DIRECTION (PURE INLINE SVG MOTION GRAPHICS):
Do NOT use external PNG/JPG images. Build rich, smooth, custom inline SVG vector animations using `useCurrentFrame()`, `spring()`, and `interpolate()` on a deep indigo `#0F0E17` background with warm saffron `#FF9933` and gold `#D4AF37` accents:
- Global Background Layer (All Scenes): A slowly rotating sacred geometry lotus/mandala watermark at 6% opacity in the center, plus a thin 4px `#D4AF37` progress bar along the top edge.
- Scene 1 (`hook`): Silhouette of a running human figure moving toward a glowing `#D4AF37` geometric city mirage that dissolves into drifting `#FF9933` star particles.
- Scene 2 (`book_quote`): An ornate dark-parchment card displaying `bookTitle` and `quoteText` with an animated `#FF9933` brush-highlighter sweep across the Sanskrit text.
- Scene 3 (`metaphor`): Concentric `#D4AF37` golden planetary rings slowly contracting and fading into a serene dark void at the center with subtle `#FF9933` ripples.
- Scene 4 (`metaphor`): A minimal geometric head silhouette where tangled, chaotic `#FF9933` thought-lines smoothly untangle and morph into calm `#D4AF37` sine waves.
- Scene 5 (`metaphor`): A single luminous `#FF9933` drop descending into a pulsing `#D4AF37` cosmic bindu point framed by sacred geometry.
- Scene 6 (`takeaway`): A meditating yogi vector silhouette seated in stillness at the center of an expanding `#D4AF37` circular horizon with a soft `#FF9933` inner aura.

### 3. HINDI TYPOGRAPHY & SAFE-ZONE CAPTIONS:
- Load `Noto Sans Devanagari` (weights 600 and 800) via `@remotion/google-fonts/NotoSansDevanagari` so all Devanagari matras and conjuncts render cleanly.
- At the top-center safe zone (`y: 220px`), display each scene's `onScreenHighlight` text inside a subtle gold-bordered dark pill badge.
- In the lower-center safe zone (`y: 1380px`, safely above YouTube Shorts UI buttons), render dynamic word-by-word captions grouped 3–4 words at a time from the synced timestamps, highlighting the currently spoken word in `#FF9933` with a slight scale pulse (`1.08x`).

After writing the code, start the Remotion Studio dev server (`npm run dev`) so I can preview it.
```

### Step 4: High-Quality Render Settings (Remotion Studio or CLI)
For crisp vector lines and clean `#0F0E17` dark indigo gradients without YouTube compression banding:
* **Codec:** `H.264` (`.mp4`)
* **Picture → Scale:** `1.5` (`1620×2880`) or `2` (`2160×3840`) for Shorts *(triggers YouTube's higher-bitrate VP9 encoder)*; use `1` (`1920×1080`) for 8–10 minute videos to keep render times fast.
* **Picture → Image Format:** `PNG`
* **Encoding → CRF:** `18` (visually lossless) | **Pixel Format:** `yuv420p` | **x264 Preset:** `medium` or `slow`
* **Audio → Bitrate:** `320k` (AAC)

**CLI Command:**
```bash
npx remotion render BookShort out/BookShort.mp4 --crf=18 --scale=1.5 --image-format=png
```

---

## 3. Zero-Credit Scaling: Creating New Shorts & 8–10 Minute Videos (Using Web LLMs Only)

You do **not** need Antigravity credits to produce unlimited Shorts or 8–10 minute (16:9) YouTube videos. Your existing project acts as a local rendering engine driven by free/web LLMs (**Gemini Pro, ChatGPT, or DeepSeek**).

### Workflow A: Creating New Shorts (Data-Swap Method — Zero Code Edits)
If a new book excerpt fits the existing 6-scene visual flow:
1. Generate a new `script.json` (6 scenes) via Web LLM.
2. Generate `voiceover.mp3` and `timestamps.json` in ElevenLabs.
3. Overwrite `public/data/script.json`, `public/data/timestamps.json`, and `public/audio/voiceover.mp3`.
4. Run `npx remotion render BookShort out/short-02.mp4 --crf=18`.

### Workflow B: Creating 8–10 Minute Videos (Plain Script + Dynamic `manifest.ts` + Custom `SceneX.tsx`)
When producing a 1,100–1,350 word (8–10 minute) video from a plain Hindi script (without `scene_id`s in the script), use a **`SCENE_MANIFEST`** architecture so you can generate 20–30 `SceneX.tsx` components in batches using ChatGPT/Gemini/DeepSeek without editing the main timeline wrapper.

#### Step 1: Prepare the Manifest Architecture (One-Time Refactor via Web LLM)
Upload `src/Root.tsx`, `src/Composition.tsx`, and `src/scenes/Scene1.tsx` to Gemini/ChatGPT and ask it to add a 16:9 `LongBookVideo` (`1920×1080`, `30fps`) composition that reads from `src/scenes/manifest.ts`:

```tsx
// Example structure of src/scenes/manifest.ts
import { Scene1 } from './Scene1';
import { Scene2 } from './Scene2';
import { Scene3 } from './Scene3';

export interface ManifestEntry {
  startSec: number;
  component: React.FC<{ durationInFrames: number }>;
  highlight?: string;
}

export const SCENE_MANIFEST: ManifestEntry[] = [
  { startSec: 0.0, component: Scene1, highlight: 'भूमिका: मन की अशांति' },
  { startSec: 18.4, component: Scene2, highlight: 'विज्ञान भैरव तंत्र' },
  { startSec: 42.1, component: Scene3, highlight: 'शून्य ध्यान विधि' },
  // Add as many scenes as needed for 8–10 minutes
];
```

#### Step 2: Generate Audio & Timestamps for the Full Script
1. Write your 8–10 minute Hindi script in plain text (organized into 5 acts: *Hook → Scriptural Context → Philosophical Breakdown → Step-by-Step Meditation Practice → Closing Reflection*).
2. Generate `public/audio/voiceover.mp3` in ElevenLabs and export `public/data/timestamps.json` from ElevenLabs Scribe (or local Whisper).

#### Step 3: Generate `manifest.ts` & `SceneX.tsx` Files in Batches (Web LLM Prompt)
Paste your plain Hindi script + `timestamps.json` into Gemini / ChatGPT / DeepSeek using this prompt:

```text
I am building an 8–10 minute (1920x1080, 30fps) Hindi spirituality YouTube video in Remotion.
Based on the attached Hindi script and `timestamps.json`, break the video into 20–25 logical visual scenes (each ~20–30 seconds long).

### PART 1 — GENERATE `src/scenes/manifest.ts`:
Match the exact `start_time` (in seconds) from `timestamps.json` where each new scene begins, and output the complete `SCENE_MANIFEST` array mapping `startSec`, `component` (`Scene1` to `SceneN`), and a short Hindi `highlight` title.

### PART 2 — GENERATE `SceneX.tsx` FILES (IN BATCHES OF 5):
First write `Scene1.tsx` through `Scene5.tsx`. Every file MUST follow these strict rules so it compiles cleanly:
1. Export signature: `export const SceneX: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => { ... }`
2. Use ONLY `remotion` (`useCurrentFrame`, `useVideoConfig`, `spring`, `interpolate`, `AbsoluteFill`) and inline SVG vector animations.
3. Render on a transparent background (the master `Composition.tsx` already provides the `#0F0E17` deep indigo background, subtle mandala watermark, top highlight badge, and bottom Hindi captions).
4. Use warm saffron (`#FF9933`), gold (`#D4AF37`), and soft off-white (`#F5F3EE`) strokes/fills with smooth continuous motion (slow orbital rotations, breathing pulses, morphing waves, sacred geometry) suitable for a 1920x1080 widescreen stage.
```

*(After receiving `Scene1.tsx`–`Scene5.tsx`, reply `"Now write Scene6.tsx through Scene10.tsx"` until all scenes are generated, or reuse earlier scenes like `Scene3` for recurring meditation beats.)*

#### Step 4: Preview & Render Locally
1. Save `manifest.ts` and `Scene1.tsx`...`SceneN.tsx` inside `src/scenes/`.
2. Preview in Remotion Studio (`npm run dev`) to verify transitions and captions.
3. Render the final 1080p widescreen MP4 from terminal:
   ```bash
   npx remotion render LongBookVideo out/long-video-01.mp4 --crf=18 --scale=1
   ```

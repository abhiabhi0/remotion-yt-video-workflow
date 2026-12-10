# Multi-Channel Remotion Video Engine

A programmatic motion-graphics video pipeline built with **Remotion (React + TypeScript)** to produce high-retention **YouTube Shorts (9:16)** and **long-form videos (16:9)** across multiple channels and languages using reusable composition templates.

---

## 1. Repository Structure

```text
spiritual-shorts/
├── .agents/
│   └── skills/                        # Auto-loaded Remotion Agent Skills
├── public/
│   ├── audio/
│   │   └── <slug>/                    # e.g., AV-YT-Short-hi/
│   │       ├── voiceover.m4a          # Narration audio (mp3 / wav / m4a)
│   │       └── bgm.mp3                # Optional background music
│   └── data/
│       └── <slug>/                    # e.g., AV-YT-Short-hi/
│           ├── script.json            # Structured scene breakdown & metadata
│           └── transcript.txt         # Plain-text transcript for timing/captions
├── src/
│   ├── components/                    # Shared UI components across compositions
│   │   ├── GlobalBackground.tsx
│   │   ├── SyncedCaptions.tsx
│   │   └── TopHighlightBadge.tsx
│   ├── design/                        # Shared theme tokens and styling configs
│   │   └── techTheme.ts
│   ├── lib/                           # Font loaders and frame-timing helpers
│   │   ├── fonts.ts
│   │   └── timing.ts
│   ├── types/                         # Shared TypeScript interfaces
│   │   └── short.ts
│   ├── videos/                        # Reusable format templates & active scenes
│   │   ├── AV-YT-Long-en/
│   │   │   ├── LongComposition.tsx
│   │   │   └── scenes/                # Scene1.tsx ... Scene24.tsx
│   │   ├── AV-YT-Short-hi/
│   │   │   ├── BookShort.tsx
│   │   │   ├── ShortCaptions.tsx
│   │   │   └── scenes/                # constants.ts, Shared.tsx, Scene01.tsx ... Scene14.tsx
│   │   └── PC-YT-Long-en/
│   │       ├── TechLongComposition.tsx
│   │       └── scenes/                # Scene1.tsx ... Scene24.tsx
│   ├── Root.tsx                       # Registers all Remotion compositions
│   └── index.ts                       # Remotion entry point
├── out/                               # Rendered MP4 exports
├── package.json
└── remotion.config.ts
```

### Folder Roles
* **`src/videos/`**: Holds reusable channel/format templates (`LongComposition.tsx`, `BookShort.tsx`, `TechLongComposition.tsx`) and their active `scenes/` components.
* **`src/components/`, `src/design/`, `src/lib/`, `src/types/`**: Shared UI primitives, theme definitions, font/timing utilities, and TypeScript types reused across templates.
* **`public/data/<slug>/`**: Holds `script.json` (scene breakdown, narration, visual cues) and `transcript.txt` (spoken text used for caption/timing alignment).
* **`public/audio/<slug>/`**: Holds the `voiceover` audio (`mp3`, `wav`, or `m4a`) and an optional `bgm` track.

---

## 2. Slug & Folder Naming Convention

Every video slot follows the naming pattern:

`<Channel>-<Platform>-<Format>-<Language>`

Examples: `AV-YT-Long-en`, `AV-YT-Short-hi`, `PC-YT-Long-en`

### Token Reference

| Token | Meaning |
| :--- | :--- |
| `AV` | Spiritual channel |
| `PC` | Programming channel |
| `YT` | YouTube platform |
| `Long` | Long-form video (16:9, `1920x1080`) |
| `Short` | Short-form vertical video (9:16, `1080x1920`) |
| `hi` | Hindi language |
| `en` | English language |

### Active Template Slots (`src/Root.tsx`)

| Folder Slug | Channel | Format | Aspect Ratio | Language | Remotion Composition ID |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `AV-YT-Long-en` | Spiritual (`AV`) | Long-form (`1920x1080`) | 16:9 | English (`en`) | `LongBookVideo` |
| `AV-YT-Short-hi` | Spiritual (`AV`) | Short-form (`1080x1920`) | 9:16 | Hindi (`hi`) | `BookShort` |
| `PC-YT-Long-en` | Programming (`PC`) | Long-form (`1920x1080`) | 16:9 | English (`en`) | `GolangInterviewVideo` |

---

## 3. Creating a New Video (Reusable Slot Workflow)

Produce a new video by reusing the matching template slot:

1. **Add Media & Data:** Place `voiceover` (`mp3`/`wav`/`m4a`), optional `bgm`, `script.json`, and `transcript.txt` in the matching `public/audio/<slug>/` and `public/data/<slug>/` folders.
2. **Update Scenes:** Update the scene components inside `src/videos/<slug>/scenes/` to match the new script.
3. **Preview & Render:** Preview the composition in Remotion Studio, verify audio/visual sync, and render the final MP4.
4. **Tag the Commit:** Tag the finished commit in Git (e.g., `git tag video/<slug>-<date>-<topic>`) before replacing assets for the next video.

---

## 4. Setup, Previewing & Rendering

### Prerequisites
* **Node.js (v18+)**
* **FFmpeg** (bundled automatically by Remotion)
* Install dependencies with `npm install`

### Common Commands

```bash
# 1. Type-check all compositions and scenes
npx tsc --noEmit

# 2. Launch Remotion Studio
npm run dev -- --force-new --port=3005

# 3. Test-render the first 15 seconds (450 frames at 30fps)
npx remotion render <CompositionId> out/<slug>-test.mp4 --frames=0-450 --crf=18

# 4. Render full 1080p MP4 (use --concurrency=2 on 8 GB RAM machines)
npx remotion render <CompositionId> out/<slug>-1080p.mp4 --crf=18 --scale=1 --concurrency=2

# 5. Render native 4K (3840x2160) from a 16:9 composition
npx remotion render <CompositionId> out/<slug>-4K.mp4 --crf=18 --scale=2 --concurrency=2
```


---

## 5. AI Agent Skills & Prompting Guide

### Installed Skills

| Skill Pack | Target Stage | When to Use |
| :--- | :--- | :--- |
| `remotion-dev/skills` | Remotion Composition & Rendering | Building/updating React/TSX scenes in `src/videos/<slug>/`, captions, multimedia, and rendering. |
| `video-shotcraft` | Shot Design & Motion Pacing | Planning camera movement, visual rhythm, transitions, and shot-by-shot composition for `AV-*` / `PC-*` videos. |
| `hyperframes` | Standalone HTML/CSS/UI Demos | Rapidly prototyping standalone web/UI motion demos (output to `experiments/hyperframes/<topic>/`, never inside `src/`). |
| `OpenMontage` | External Clips & Multi-Asset Assembly | Downloading B-roll, assembling external video clips, or multi-asset timelines (output to `experiments/openmontage/<topic>/`). |
| `social-media-skills` | Hooks, Retention & Scripting | Generating scroll-stopping hooks (`hook-generator`), content matrices (`content-matrix`), and drafting `script.json`. |
| `elevenlabs/skills` | Voiceover & Dubbing | Synthesizing narration (`text-to-speech`) or multi-language dubbing (`dubbing`) into `public/audio/<slug>/`. |
| `ffmpeg-skill` | Audio/Video Post-Processing | Audio normalization, trimming, format conversion, or local caption burn-in (provided via `OpenMontage`'s `ffmpeg` skill). |
| `google-gemini/gemini-skills` | AI Images & Video (`GEMINI_API_KEY`) | Official `google-genai` SDK image generation/editing (`gemini-api-dev`) and `gemini-omni-1.2-flash` video/I2V (`gemini-omni-flash-api`). |
| `vargHQ/video-asset-sources` | Stock Footage & Commercial Licensing | Sourcing CC0/royalty-free B-roll, music, and SFX across 97 databases (Pexels, Pixabay, Wikimedia, Freesound) with `record_asset.py` license tracking. |
| `youtube-agent-skill` | YouTube Hooks, Retention & Packaging | Long-form YouTube hook scoring (`yt-script`), Studio retention audits (`yt-retention`), title+thumbnail pairing (`yt-package`), chapters (`yt-chapters`), and transcript cuts (`yt-edit`). |

### Multi-Agent Setup (`Antigravity` & `Claude Code`)

- **Shared Skills:** All project skills live in `.agents/skills/` and are symlinked into `.claude/skills/`, so both **Antigravity** and **Claude Code** see the exact same skill set.
- **Shared Routing Rules:** `AGENTS.md` defines the canonical slot-reuse, path, type-safety, and skill-routing rules. `CLAUDE.md` imports `@AGENTS.md` so both agents follow identical conventions.

### Auto-Selection Routing Rules

When you ask an agent to *"use whichever skill is best"*, it evaluates the task against `AGENTS.md`, states the selected skill(s) and reason before editing files, and isolates non-Remotion experiments:
- **Standard Channel Videos (`AV-*`, `PC-*`):** Routed to `remotion-dev/skills` + `video-shotcraft` inside `src/videos/<slug>/`.
- **Hooks & Scripts:** Routed to `social-media-skills` (`hook-generator`, `content-matrix`) -> `public/data/<slug>/script.json`.
- **Voiceover & Dubbing:** Routed to `elevenlabs` skills -> `public/audio/<slug>/`.
- **Audio/Format Utilities:** Routed to `ffmpeg` skill.
- **Standalone UI Demos / External B-Roll:** Isolated inside `experiments/hyperframes/<topic>/` or `experiments/openmontage/<topic>/` (git-ignored via `.gitignore`).

### Prompt Templates for External AI Tools

Paste this `README.md` into any external AI tool (ChatGPT, Claude, Gemini, etc.) and use one of the templates below:

#### Template A: Generate a Full Production Prompt for Antigravity / Claude Code

```text
Using the repository structure, slot conventions, and AI agent skill stack described in the README above, generate a complete, step-by-step production prompt I can paste into Antigravity or Claude Code.

Target Slot: <AV-YT-Short-hi | AV-YT-Long-en | PC-YT-Long-en>
Topic / Title: <Your video topic>
Language & Tone: <e.g., Hindi, calm spiritual storytelling | English, crisp technical deep-dive>
Duration Target: <e.g., 45 seconds | 8 minutes>

Requirements for the generated prompt:
1. Reuse the existing slot in `src/Root.tsx` (do not create a duplicate composition).
2. Explicitly instruct the agent to pick the best skills from `AGENTS.md` and state its selection before editing.
3. Include steps to generate/update `public/data/<slug>/script.json`, `public/data/<slug>/transcript.txt`, `public/audio/<slug>/`, and `src/videos/<slug>/scenes/`.
4. End with `npx tsc --noEmit` and a `npx remotion render ... --concurrency=2` verification command.
```

#### Template B: Generate `script.json` + Visual Cue Sheet Matched to Installed Skills

```text
Using the slot conventions and installed skills in the README above, generate:
1. A structured `script.json` for `public/data/<slug>/script.json` with scene numbers, narration text, estimated duration, and retention hooks (aligned with `social-media-skills`).
2. A shot-by-shot visual cue sheet (aligned with `video-shotcraft` and `remotion-dev/skills`) specifying motion, typography, and transitions for each scene.
3. Voiceover direction notes (aligned with `elevenlabs/skills`) for `public/audio/<slug>/voiceover.m4a`.

Target Slot: <AV-YT-Short-hi | AV-YT-Long-en | PC-YT-Long-en>
Topic: <Your video topic>
```

## Modular production workflows

Start at [Video production guide](docs/workflows/README.md). Use the shared `video-production` skill with the requested slot, narration and voiceover. AV and PC workflows share one skill library. Default to zero-cost resources and stop at Studio preview before full rendering. The PC workflow is proposed, not yet validated. Preserve approved video snapshots using annotated tags after asset and playback verification.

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
3. **Preview & Render:** Preview the composition in Remotion Studio, verify audio/visual sync, and wait for explicit approval before rendering the final MP4.
4. **Tag the Commit:** Tag the finished commit in Git (e.g., `git tag video/<slug>-<date>-<topic>`) before replacing assets for the next video.

---

## 4. Setup, Previewing & Rendering

### Prerequisites
* **Node.js** (see package.json engines)
* **FFmpeg and FFprobe** (install on PATH for standalone audio analysis; Remotion also supplies its own rendering binaries)
* Install dependencies with `npm ci`

### Common Commands

```bash
# 1. Type-check all compositions and scenes
npx tsc --noEmit

# 2. Launch Remotion Studio
npm run dev -- --force-new --port=3005

# 3. Optional QA test-render the first 15 seconds (450 frames at 30fps)
npx remotion render <CompositionId> out/<slug>-test.mp4 --frames=0-449 --crf=18

# 4. After approval: render full 1080p MP4 (use --concurrency=2 on 8 GB RAM machines)
npx remotion render <CompositionId> out/<slug>-1080p.mp4 --crf=18 --scale=1 --concurrency=2

# 5. After approval: render 4K (3840x2160) from a 16:9 composition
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

### Universal shared skills (technical + spiritual)

Every video uses the **same** skill catalog, regardless of `AV-*` or `PC-*` channel. `video-production` is the master orchestration skill. Four complementary shared skills have been added: `research-and-verification` (primary sources and claim checking), `instructional-storytelling` (viewer-first teaching), `visual-explanation-design` (diagram/sequence/timeline/cinematic choices), and `production-quality-gates` (accuracy, rights, timing, visuals and audio). All installed visual, Remotion, audio and publishing skills remain available to either channel; only the slot workflow changes creative direction. See [installation & validation](docs/workflows/common/INSTALLATION.md) and [capability routing](docs/workflows/common/skill-selection.md).

### Agent entry point and workflow routing

**If you are an external LLM reading only this README:** you have enough context to recommend a production approach and generate an execution prompt. You do not have the contents of linked files unless supplied or fetched. Do not invent their schemas, skill instructions, asset availability or test results. Tell the repository-aware agent to inspect them before editing.

**If you are an agent with repository access:** read the following in order, before changing files.

| Order | File | Purpose |
|---|---|---|
| 1 | `AGENTS.md` | Mandatory repository rules |
| 2 | `.agents/skills/video-production/SKILL.md` | Shared orchestration entry point |
| 3 | `docs/workflows/README.md` | Workflow index |
| 4 | `docs/workflows/common/production-pipeline.md` | Shared production stages and QA |
| 5 | `docs/workflows/common/skill-selection.md` | Capability-to-skill routing |
| 6 | `docs/workflows/<slug>/WORKFLOW.md` | Slot-specific creative direction; all three active slots documented |
| 7 | `src/Root.tsx`, `src/videos/<slug>/`, `public/data/<slug>/`, `public/audio/<slug>/` | Actual composition, schema, narration and assets |
| 8 | Selected `.agents/skills/<skill>/SKILL.md` files | Actual execution instructions |

For Claude Code also inspect CLAUDE.md and confirm the shared skill links resolve. If a skill is not automatically discovered, read its canonical file directly. For an undocumented slot, follow existing slot conventions and common rules; report missing specialization.

### Video-specific direction

| Slot | Recommended approach | Additional reading |
|---|---|---|
| AV-YT-Long-en | Cinematic spiritual documentary: curiosity hook, scripture context, metaphors, hybrid cinematic footage and native diagrams, contemplative pacing, restrained sound, accurate Sanskrit | [AV workflow](docs/workflows/AV-YT-Long-en/WORKFLOW.md), [VBT reference](docs/references/AV-YT-Long-en/VBT-Verses-61-62.md) |
| PC-YT-Long-en | Technical educational video: first principles, interview framing, animated system behavior, code, algorithms, architecture, tradeoffs, failure/recovery; verify technical claims | [PC workflow](docs/workflows/PC-YT-Long-en/WORKFLOW.md), [visualization recipes](docs/workflows/PC-YT-Long-en/technical-visualization.md). Proposed, not yet end-to-end validated. |
| AV-YT-Short-hi | Hindi vertical spiritual storytelling, accurate sources, mobile-readable captions and purposeful beats | [Hindi Shorts workflow](docs/workflows/AV-YT-Short-hi/WORKFLOW.md) |

### Shared skill capability summary

The following are shared skill directory names or local workflow capabilities, not a requirement to install everything. Verify current inventory and read relevant SKILL.md files. Select only what the content needs.

| Need | Candidate skills / methods |
|---|---|
| Research and accuracy | Official technical sources, executable examples, primary scripture; slot workflow |
| Script, hooks, retention | yt-script, hook-generator, yt-retention, content-matrix |
| Storyboard, visual direction | video-shotcraft, visual-style, motion-doctrine |
| Architecture, sequences, state machines, databases, concurrency, networking, timelines | beautiful-mermaid, remotion-best-practices, PC visualization recipes |
| Algorithms, memory, mathematics | manim-composer, manimce-best-practices, native SVG |
| Code, terminal, UI | remotion-best-practices, synthetic-screen-recording, hyperframes, playwright-recording |
| Charts and data | d3-viz |
| Animation, typography, compositing | motion-graphics, remotion-elements, remotion-multimedia, seam-craft |
| 3D | threejs-animation, threejs-fundamentals |
| Images, video and stock | gemini-api-dev, bfl-api, comfyui, ai-video-gen, video-asset-sources |
| Audio, transcription, captions | speech-to-text, local Whisper, ffmpeg, remotion-captions, text-to-speech |
| Music and effects | music, sound-effects, acestep |
| QA and performance | video-understand, video-toolkit, web-design-guidelines, remotion-best-practices |
| YouTube packaging | youtube-thumbnail, yt-package, yt-chapters, yt-edit |

### End-to-end production contract

1. Identify slot, topic, audience and supplied inputs. Preserve approved narration and voiceover. If audio is supplied, do not synthesize it again.
2. Inspect actual script schema and audio duration; transcribe locally and align sentence/word timestamps to real speech. Estimated timings are provisional.
3. Choose relevant skills and creative direction; state reasons before editing. Create shot-level storyboard with narration timing, visual purpose, motion, assets, sound and fallback.
4. Source or generate assets, record license/attribution and retrieval information. Prefer native diagrams for technical accuracy; cinematic assets when useful for spiritual storytelling.
5. Implement only target slot, reuse components, synchronize deterministic frame-driven motion, mix optional licensed music/SFX with ducking, preserve silence.
6. Run TypeScript check, inspect representative frames and short QA clips as needed, verify content, timing, readability, asset rights and audio. Report actual results and limitations.
7. Stop at Remotion Studio preview. Full render only after explicit approval. Then package title, description, chapters and thumbnail; archive approved reference with an annotated Git tag.

### Zero-cost-first policy

Use existing local tools and supplied media first. External APIs are optional: GEMINI_API_KEY, FAL_KEY, BFL_API_KEY, ELEVENLABS_API_KEY, HEYGEN_API_KEY, PEXELS_API_KEY may be required by specific providers; verify actual skill configuration and free-tier terms. Missing credentials or HTTP 503 must trigger a fallback, not repeated retries or paid calls. Prefer licensed stock, Wikimedia/public-domain assets, local generation and native Remotion graphics. Never expose credentials or commit restricted raw media. No paid services without explicit approval. Do not promise view counts.

### Prompt templates for external AI tools

Paste this README into Gemini, DeepSeek, ChatGPT or another LLM. Give the topic, slot, available narration/audio, desired tone and any constraints. Ask it to generate a concise content-specific prompt for the repository-aware agent, using the following contract.

```text
Target slot: <AV-YT-Long-en | PC-YT-Long-en | AV-YT-Short-hi>
Topic: <topic>
Inputs: <narration path, voiceover path, or missing inputs>
Goal: <new video | enhance existing video | storyboard only | packaging>

Use the shared video-production skill.
Read AGENTS.md, .agents/skills/video-production/SKILL.md,
docs/workflows/README.md, docs/workflows/common/production-pipeline.md,
docs/workflows/common/skill-selection.md, and the target slot's WORKFLOW.md
if present. Inspect actual composition, data schema and selected SKILL.md files.
Choose content-appropriate visual direction and skills. Preserve supplied audio,
align to actual timestamps, reuse target slot, use zero-cost resources and
verify asset rights. Perform QA and stop at preview; do not render full MP4.
Report selected skills, files changed, validation and blockers.
```

For storyboard-only requests, return narration beats, visual purpose, suggested assets, motion and sound; do not claim exact JSON compatibility without the actual schema or exact timings without audio. For enhancement, preserve approved narration, duration and working fallbacks. For packaging, use actual transcript/timestamps and avoid invented analytics.

### Git and extensibility

Keep main shared across channels. Use temporary feature branches and annotated tags for approved snapshots (e.g. video/<slug>-<date>-<topic>). Add a new slot workflow by creating docs/workflows/<slug>/WORKFLOW.md and linking it from the index; reuse common skills and pipeline. Do not create permanent channel-specific skill copies. Review licensing, secrets, media sizes and reproducibility before committing or tagging.

## Local-only production data (fresh clone)

All `public/` production files are intentionally ignored, including scripts, transcripts, timestamps, voiceovers, stock footage and audio. Source components, skills, workflows and tooling remain tracked. Before pulling the cleanup into an existing workspace, copy the entire `public/` directory outside the repository; Git may remove previously tracked files. Restore the backup after pulling.

From the repository root run `npm ci` and `node scripts/init-local-video-data.mjs`. The initializer creates synthetic schema starter files and directories without overwriting existing data. These are not a playable sample video. Existing scenes are reference code and may require local media and topic-specific timing. Supply actual narration and voiceover and have the agent generate real data and update the target scenes before preview/render. Run `npx tsc --noEmit` after initialization and implementation. Keep private production backups outside Git; public tags alone cannot reproduce videos without local assets. Historical commits may still contain previously tracked data.

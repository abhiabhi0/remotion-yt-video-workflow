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

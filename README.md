# Spiritual & Technical Video Production (Remotion)

Project-based Remotion video production workspace for **Atmanam Viddhi (`av-*`)** and **Programming Channel (`pc-*`)**.

Each video lives in its own isolated directory under `public/<project>/<video>/` and `src/projects/<project>/<video>/`, so multiple long-form videos and derived shorts can be developed simultaneously without overwriting scripts, voiceovers, timestamps, or assets.

---

## 1. Directory Structure

```text
public/
├── <project>/                  # e.g. av-anger, av-aim-of-yoga, pc-cache-stampede
│   ├── long-en/
│   │   ├── config.json         # Video metadata, dimensions, fps, TTS defaults
│   │   ├── script.txt          # Narration script
│   │   ├── voiceover.wav       # Generated or supplied narration
│   │   ├── timestamps.json     # Word/sentence alignment data
│   │   ├── scenes.json         # Optional scene timing
│   │   ├── CREDITS.json        # Asset attribution
│   │   └── assets/             # Video-specific images, clips, BGM/SFX
│   └── short-hi-01/            # Derived short under the same project
└── shared/
    ├── images/                 # Reusable committed artwork & manifest
    ├── fonts/
    ├── music/
    ├── sfx/
    └── logos/

src/
├── components/
│   ├── animations/             # Reusable background & motion layers
│   ├── captions/               # SyncedCaptions, DocumentarySubtitles, ShortCaptions
│   └── transitions/            # Shared transition primitives
├── templates/                  # SpiritualLong, SpiritualShort, TechnicalLong, TechnicalShort
├── projects/
│   └── <project>/<video>/      # Custom TSX scenes, animations, index.tsx
├── generated/
│   └── registry.ts             # Auto-generated composition registry (npm run registry)
├── types/
├── utils/
└── Root.tsx                    # Automatic folder-grouped Remotion registration
```

---

## 2. Naming Conventions

- **Channel prefix:** `av-` (Atmanam Viddhi) or `pc-` (Programming Channel)
- **Format:** lowercase `kebab-case`, no `YT` in folder or composition names
- **Video folders:** `long-en`, `long-hi`, `short-en-01`, `short-hi-01`, `short-en-02`, ...
- **Derived shorts:** Place shorts derived from a long video under the **same** `<project>/` (e.g. `av-anger/long-en` and `av-anger/short-hi-01`).
- **Standalone shorts:** Give standalone shorts their own `<project>/` (e.g. `av-aim-of-yoga/short-hi-01`).

---

## 3. Daily Commands (Windows PowerShell)

### List all projects and videos
```powershell
npm run projects
```

### Create a new long-form video or standalone short
```powershell
npm run new -- av-gita-02/long-en
npm run new -- av-aim-of-yoga/short-hi-01
```
`npm run new` scaffolds only `config.json`, `script.txt`, and `assets/`, and never overwrites an existing project.

### Create multiple shorts from an existing long video
```powershell
npm run new -- av-gita-02/short-en-01
npm run new -- av-gita-02/short-hi-01
```

### Generate voiceover
Reads `config.json` defaults and resolves `script.txt` and `voiceover.wav` (or `.mp3` for ElevenLabs) inside `public/<project>/<video>/`:
```powershell
npm run voiceover -- av-gita-02/long-en
npm run voiceover -- av-gita-02/long-en --model supertonic --voice M5 --speed 1.10
npm run voiceover -- av-gita-02/short-hi-01 --model kokoro --voice hf_alpha --phonemizer misaki
npm run voiceover -- av-gita-02/long-en --model elevenlabs --voice-id <VOICE_ID> --dry-run
```

### Generate word timestamps
```powershell
npm run timestamps -- av-gita-02/long-en
npm run timestamps -- av-gita-02/short-hi-01 --model small
```

### Preview & Remotion Studio
```powershell
npm run preview -- av-gita-02/long-en
npm run studio
```
Compositions are automatically discovered from `public/<project>/<video>/config.json` and grouped in Remotion Studio by **Channel → Project → Video**. No manual `src/Root.tsx` edits are needed.

### Render a video
```powershell
npm run render -- av-gita-02/long-en
npm run render -- av-gita-02/short-hi-01 --concurrency=2
```
Outputs are written to `out/<project>/<video>.mp4`.

---

## 4. Custom TSX Animations & Templates

- By default, a newly created video uses the matching template from `src/templates/` (`SpiritualLong`, `SpiritualShort`, `TechnicalLong`, `TechnicalShort`).
- To build a completely custom visual implementation, create `src/projects/<project>/<video>/index.tsx` exporting:
  - `VideoComponent`: `React.FC<Record<string, unknown>>`
  - `calculateVideoMetadata` (optional): `CalculateMetadataFunction<Record<string, unknown>>`
- Then run `npm run registry` (also run automatically by `preview`, `studio`, `render`, and `build`).
- Place shared reusable artwork under `public/shared/images/` and reference via `staticFile('shared/images/...')`.

---

## 5. TTS Models & Supported Arguments

All existing local Python and ElevenLabs TTS features remain supported both via `npm run voiceover` and direct Python CLI:

- **Models:** `kokoro` (EN/HI, ONNX), `supertonic` (EN/HI, voices `M1`–`M5`, `F1`–`F5`), `elevenlabs` (API via `.env` `ELEVENLABS_API_KEY`)
- **M5 v10 sound profile:** pass `--m5-v10` to `npm run voiceover`, or run `.venv-tts\Scripts\python.exe scripts/generate_m5_v10.py --input ... --output ...` directly
- **Pronunciation:** `--phonemizer misaki` (uses `.venv-tts-misaki`), custom dictionaries (`config/english-pronunciation.json`, `config/hindi-pronunciation.json`), inline `[word](/phonemes/)` and `[word](say:spelling)`
- **Pacing & silence:** `--speed`, `--silence-duration`, `--paragraph-pause`, `--sentence-pause`, `[pause:0.6]`
- **Audio processing:** `--pitch`, `--highpass`, `--bass-hz`, `--bass-db`, `--presence-hz`, `--presence-db`, `--treble-hz`, `--treble-db`, `--lufs`, `--v10-processing`, `--steps`, `--max-chunk-length`

Direct Python usage still works unchanged:
```powershell
.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model supertonic --voice M5 --language en --speed 1.0 --input public/av-gita-02/long-en/script.txt --output public/av-gita-02/long-en/voiceover.wav
.venv-whisper\Scripts\python.exe scripts/generate_timestamps.py av-gita-02/long-en
```

---

## 6. Validation, Repo Size & Git Tracking

- **TypeScript & lint:** `npx tsc --noEmit` and `npm run lint`
- **Repository size check:** `npm run repo:size` (verifies tracked file count `<= 5,000` and uncompressed size `<= 100 MB` for Gemini GitHub import)
- **Git-tracked:** reusable framework code (`src/components/`, `src/templates/`, `src/types/`, `src/utils/`, `src/Root.tsx`), canonical AI skills (`.agents/skills/`), workflows (`docs/workflows/`), CLI & TTS scripts (`scripts/`), and configuration templates.
- **Git-ignored (local-only):** `public/`, `src/projects/`, `src/generated/`, `.claude/skills/` (junctions), `out/`, `.venv-*`, `models/`, `.env`, and heavy media/font binaries.
- **Fresh clone setup:**
  ```powershell
  npm ci
  npm run skills:link   # Recreates .claude/skills/* -> .agents/skills/* junctions
  npm run new -- av-gita-02/long-en
  ```
  Back up `public/` and `src/projects/` locally outside Git if moving between machines.

# Remotion video handbook for creators and AI agents

This repository builds English and Hindi videos for **Atmanam Viddhi** (`av`, spiritual philosophy) and the **Programming Channel** (`pc`, engineering and interviews). It includes reusable React/TypeScript components, Remotion 4 templates, production workflows, speech tools and a shared skill library. **Each video stays on the creator's machine.** A GitHub import gives a web LLM the framework. To work with a specific episode, supply its approved material or ask the local agent to inspect it.

[Web LLM brief](#web-llm-brief) · [Quick start](#quick-start) · [Voiceover shortcuts](#voiceover-shortcuts) · [Timing and captions](#timing-and-captions) · [Custom animation](#custom-animation) · [Preview and QA](#preview-and-qa) · [Git policy](#git-policy) · [Skill catalog](#skill-catalog) · [Visual examples](#content-to-visual-decision-matrix) · [TTS installation and tuning](#tts-installation-and-tuning) · [Misaki](#misaki) · [M5 v10](#m5-v10)

## Web LLM brief

When asked for an Antigravity or Codex prompt, return one executable brief. Replace the brackets below with concrete decisions. If only this README is available, mark local files, provider availability and durations as unverified. When the request covers a single stage, do only that stage.

```text
Create [format, language, topic] for [audience] at [project/video].
The viewer should leave able to [specific takeaway]. Open with [question or
tension] and deliver [payoff]. Use [source material and verification needs].
Inspect AGENTS.md, the production pipeline, relevant workflow and selected
SKILL.md files. Explain the skill choices briefly. Check npm run projects,
the target config, local files and any existing work before editing.
Preserve [approved inputs]. Scaffold only if absent. Work within this target.
Plan [specific visual beats, camera, type, captions and audio] around the
actual narration. Show [what changes on screen and why]. Use [fallback] if
an asset is unavailable. Record credits. No paid services without approval.
Implement in frame-driven TSX. Refresh the registry, type-check, preview
the opening, hardest transition and ending, and check speech sync and phone
legibility. Report issues and the preview command. Stop before full render.
```

### How to choose skills

1. Start with [AGENTS.md](AGENTS.md), [video-production](.agents/skills/video-production/SKILL.md), the [pipeline](docs/workflows/common/production-pipeline.md) and [skill selection](docs/workflows/common/skill-selection.md). Read each selected `.agents/skills/<name>/SKILL.md`. Use `research-and-verification`, `instructional-storytelling`, `visual-explanation-design` and `production-quality-gates` across both channels.
2. Before writing or revising narration, apply [desire-hook](.agents/skills/desire-hook/SKILL.md). Identify the viewer's desired outcome, compare possible openings, choose a relatable situation and pay off the opening question. Add `yt-script` for long form or `reels-scripting` for shorts. For narration-only requests return just the finished narration. Preserve supplied narration and audio unless revision is requested.
3. For **AV**, follow the [spiritual editorial guide](docs/workflows/common/spiritual-editorial.md). Explain one idea through a lived question. Separate source text, translation and interpretation. Verify quotations and transliterations. For example, use a moving point of light and a human silhouette to illustrate attention, then return to the opening experience.
4. For **PC**, verify technical claims against code and primary sources. Show state changing in a concrete example. For a cache stampede, animate parallel misses, a single in-flight fetch and waiting requests sharing the result. Explain where coordination applies across servers. Choose `beautiful-mermaid`, `motion-graphics` and `remotion-best-practices`.
5. Choose shot, sound and publishing specialists from the [catalog](#skill-catalog). Prefer local resources. Check licenses and availability before using providers. For every external asset record source URL, creator, license, attribution and edits in the local `CREDITS.json`.

**Channel guides** — [AV long English](docs/workflows/AV-YT-Long-en/WORKFLOW.md) · [AV short English](docs/workflows/AV-YT-Short-en/WORKFLOW.md) · [AV short Hindi](docs/workflows/AV-YT-Short-hi/WORKFLOW.md) · [PC long English](docs/workflows/PC-YT-Long-en/WORKFLOW.md) · [Technical visuals](docs/workflows/PC-YT-Long-en/technical-visualization.md). For other combinations apply the shared rules and closest relevant guide. Historical examples may mention slots like `AV-YT-Long-en`. Always use the project paths below for new work.

## Quick start

Use Windows PowerShell at the repository root. Install Git and Node.js 22.13+ on the 22.x line or Node 24 with npm. See [package.json](package.json) for supported versions. Python is optional if narration and timing already exist.

```powershell
npm ci
npm run projects
npm run studio
```

Installation generates the local registry. An empty library shows `Starter-Spiritual-Long`. Close Studio with Ctrl+C. Run `npm run skills:link` if using Claude Code to create missing local links to the shared skills. Existing folders are preserved.

### Create independent videos

```powershell
npm run new -- av-gita-02/long-en
npm run new -- av-gita-02/short-en-01
npm run new -- av-gita-02/short-en-02
npm run new -- av-gita-02/short-hi-01
npm run new -- av-aim-of-yoga/short-hi-01
npm run new -- pc-cache/long-en
npm run projects
```

Run only the lines you need. Use lowercase `av-` or `pc-` plus a topic slug, then `long` or `short`, language `en` or `hi`, and an optional two-digit suffix. Each command creates `config.json`, an empty UTF-8 `script.txt` and `assets/`. It refuses an existing directory. Missing audio and timestamp warnings are expected until those files exist.

For two pending shorts, read the long script as source material, extract a different self-contained question for each short and work in its own sibling folder. Scaffolding does not copy narration or extract audio. A standalone short gets its own topic. Start the next long video with a new topic slug.

| Location | Purpose |
|---|---|
| `public/<project>/<video>/` | Local script, config, WAV/MP3, timestamps, optional scenes, credits, thumbnail and assets |
| `public/shared/` | Local fonts, images, music, logos and sound effects |
| `src/projects/<project>/<video>/index.tsx` | Optional local animation and scene entry |
| `src/components/`, `src/utils/`, `src/templates/`, `src/types/` | Shared components, timing, fonts, templates and contracts |
| `scripts/`, `config/` | CLI, speech and timing tools, pronunciation dictionaries |
| `src/generated/registry.ts` | Rebuilt from local configs and TSX entries |
| `out/<project>/<video>.mp4` | Local render |

### Example config

Edit the generated file in the selected video folder. Keep IDs unique. Here is an example for `av-gita-02/long-en` using Supertonic instead of the scaffold's Kokoro default.

```json
{
  "id": "av-gita-02-long-en",
  "title": "Gita 02",
  "channel": "av",
  "format": "long",
  "language": "en",
  "width": 1920,
  "height": 1080,
  "fps": 30,
  "script": "script.txt",
  "voiceover": "voiceover.wav",
  "timestamps": "timestamps.json",
  "tts": { "model": "supertonic", "voice": "M5", "speed": 1.1 }
}
```

Shorts default to 1080 × 1920 at 30 fps. [VideoConfig](src/types/project.ts) also supports `bgm`, `durationSec`, `durationInFrames`, `scenes`, `timeline`, `thumbnail` and `credits`. File names are relative to the target video. A field alone does not implement scene loading or animation.

## Voiceover shortcuts

If the audio is approved, set `voiceover` to its actual name and skip synthesis. Otherwise [install local TTS](#tts-installation-and-tuning), write the script and try a short sample. Use an unused filename per take.

```powershell
npm run voiceover -- av-gita-02/long-en --dry-run
npm run voiceover -- av-gita-02/long-en --model supertonic --voice M5 --speed 1.10 --silence-duration 0.05 --sentence-pause 0 --output take-m5.wav
npm run voiceover -- pc-cache/long-en --model kokoro --voice am_fenrir --speed 0.90 --output take-fenrir.wav
npm run voiceover -- av-gita-02/short-hi-01 --model kokoro --voice hm_omega --phonemizer misaki --output take-omega.wav
npm run voiceover -- av-gita-02/short-hi-01 --model supertonic --m5-v10 --speed 1.10 --output take-v10.wav
npm run voiceover -- pc-cache/long-en --model elevenlabs --voice-id nPczCjzI2devNBz1zQrb --dry-run
```

- [CLI](scripts/cli.mjs) flags override `tts.model`, `voice`, `language`, `speed`, `phonemizer` and `voiceId`. Set both model and voice when switching engines. The default voices are `af_heart` (EN) and `hf_alpha` (HI).
- With npm, pass `--input` and `--output` relative to the video folder. Direct Python commands use paths from the working directory. Dictionary paths are relative to the repo root when running there.
- The regular local generator forwards extra flags. Pass steps, processing and pauses explicitly. The `--m5-v10` shortcut forwards language, input, output, speed and dry-run only. Use [direct M5 v10](#m5-v10) for silence and pause controls. A configured speed overrides the standalone preset's 0.94.
- **After selecting a take**, update `config.json` → `voiceover` yourself, including the MP3 extension for ElevenLabs. CLI overrides do not persist. Regenerate timing for the selected recording.

## Timing and captions

Install FFmpeg and put `ffmpeg` and `ffprobe` on PATH for media checks and processed audio. Use a separate Python environment for faster-whisper. The first transcription can download a model.

```powershell
py -3.12 -m venv .venv-whisper
.\.venv-whisper\Scripts\python.exe -m pip install faster-whisper
npm run timestamps -- av-gita-02/long-en
npm run timestamps -- av-gita-02/short-hi-01 --model small
npm run timestamps -- pc-cache/long-en --audio take-fenrir.wav --output timestamps-fenrir.json
```

The [timestamp generator](scripts/generate_timestamps.py) uses CPU int8, defaults to `tiny.en` for English and multilingual `small` for Hindi, and **replaces the selected JSON file**. Use a new output for comparison. For nondefault takes update both file names in config. Direct invocation with explicit paths also works.

```powershell
.\.venv-whisper\Scripts\python.exe scripts/generate_timestamps.py --audio public/av-gita-02/short-hi-01/take-v10.wav --output public/av-gita-02/short-hi-01/words-v10.json --language hi --model small
```

The output uses seconds. A minimal example is `{"duration":1.2,"words":[{"word":"Hello","start":0.1,"end":0.6}]}`. Compare the transcription with the approved script. Correct Sanskrit, names and technical terms, preserve the spoken timing and strip TTS markup from captions. Check that times increase and end within the audio.

For template captions map each word or grouped phrase to `{text, start, end}`. A custom component or metadata function must load and pass this array. The registry does not automatically turn a timestamps file into captions. Use `Math.round(seconds * fps)` for cue positions and `Math.ceil(duration * fps)` for total length.

## Custom animation

[Discovery](scripts/lib/projects.mjs) scans local video folders. The [registry generator](scripts/generate-registry.mjs) chooses `SpiritualLong`, `SpiritualShort`, `TechnicalLong` or `TechnicalShort` by channel and format. These templates provide a starting layout, audio and optional captions. [Root.tsx](src/Root.tsx) groups compositions by channel and topic. Missing media can still register, so verify files before playback.

For custom visuals, create `src/projects/av-gita-02/long-en/index.tsx`. This minimal entry fades in a title and plays the configured narration. Add it once the audio exists. Extend it with timed scenes, background audio and captions as needed.

```tsx
import React from 'react';
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import type { TemplateVideoProps } from '../../../types/project';

export const VideoComponent: React.FC<TemplateVideoProps> = ({config, voiceoverSrc}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = interpolate(frame, [0, fps * 0.6], [0, 1], {
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{backgroundColor: '#141922', color: '#F4F4F0',
      alignItems: 'center', justifyContent: 'center'}}>
      {voiceoverSrc && <Audio src={staticFile(voiceoverSrc)} />}
      <h1 style={{opacity, fontSize: 72}}>{config.title}</h1>
    </AbsoluteFill>
  );
};
```

- Use the named export `VideoComponent`. The optional named `export const calculateVideoMetadata` or `export function calculateVideoMetadata` should be declared directly in the entry. Use Remotion's `CalculateMetadataFunction<Record<string, unknown>>` and preserve existing props. With no override, readable audio duration takes priority, followed by `durationInFrames`, `durationSec` and finally 30 seconds.
- Resolve assets using `staticFile(project + '/' + video + '/assets/illustration.svg')` with project and video from props, or `staticFile('shared/images/example.png')` for a local shared asset. Omit the `public/` prefix. Avoid filesystem calls in browser components.
- Derive motion from the frame and fps, use deterministic randomness, and time transitions to speech. Extract reusable code such as camera motion, particle fields or caption layouts with configurable props. Keep episode text, scene sequences and file paths local.
- Run `npm run registry` after changing configs or adding entries. Do not hand-edit the generated registry or add episode branches to Root.

## Preview and QA

```powershell
npm run projects
npm run registry
npx tsc --noEmit
npm run lint
npm run preview -- av-gita-02/long-en
```

The Windows preview wrapper prints the composition ID and opens Studio. Select that ID in the sidebar. `npm run studio` opens the same library. On macOS/Linux use `npm run registry` then `npx remotion studio` because the wrappers invoke `npx.cmd`.

Review the opening, caption boundaries, fastest scene, longest text and final frame. Listen for clipped words, music masking speech and drift. Check contrast, phone safe areas, correct fonts, missing assets, factual accuracy and rights. Record what was actually checked. **Stop at preview unless the creator approves the full render.**

```powershell
npm run render -- av-gita-02/long-en --concurrency=2
```

The Windows wrapper uses concurrency 2 by default. Check the output path before rendering. Publishing and overwriting approved material need separate approval.

## Git policy

Commit reusable tools, tests, skills, workflow guides, templates, configuration examples, dependency locks and reusable animation code. Keep all of `public/` (including scripts and shared media), `src/projects/`, `src/generated/`, `out/`, local Claude links, secrets, environments, models and heavy media out of Git. Check [ignore rules](.gitignore) before adding a new cache or model location. Back up `public/` and `src/projects/` together outside Git. Restore both and regenerate the registry on another computer.

```powershell
git status --short
git diff --cached --name-status
git ls-files -- public/ src/projects/ src/generated/ out/ .claude/skills/
npm run repo:size
```

The file listing should be empty. The size tool counts tracked paths and sums their working-copy sizes. Keep below 100 MB and 5,000 files for Gemini. Review the staged diff separately. A size check cannot detect private text or one-off episode code.

**Existing exceptions to watch** — Some older helpers under `scripts/` and episode notes under `docs/` refer to obsolete paths. Use [the project CLI](scripts/cli.mjs) for new work. `DocumentarySubtitles.tsx` and `ShortCaptions.tsx` currently import styles from ignored legacy projects. On a fresh clone, the type checker can report missing modules even when the starter opens. Use the template caption interface above until those styles are shared.

## Skill catalog

The canonical library contains **161 skill guides**. Each name corresponds to `.agents/skills/<name>/SKILL.md`. Read only the relevant guides and references. A guide does not guarantee that a provider account, dependencies, model weights or sample assets are available. Check local prerequisites and usage rights.

### Hooks, research and visual direction (5)

| Skill | Use it for |
|---|---|
| [desire-hook](.agents/skills/desire-hook/SKILL.md) | Audience motivation, hook selection and payoff before scripting |
| [content-format-radar](.agents/skills/content-format-radar/SKILL.md) | Compare how similar videos present ideas. Cite examples and avoid inferring performance from format alone. |
| [bang-motion](.agents/skills/bang-motion/SKILL.md) | Continuous camera motion, kinetic type and cinematic openings. Translate browser animation ideas into frame-driven TSX. Keep standalone HTML prototypes in `experiments/`. |
| [color-motion](.agents/skills/color-motion/SKILL.md) | Use color to guide attention through a sequence |
| [shot-composition](.agents/skills/shot-composition/SKILL.md) | Plan framing, hierarchy and the focal point of each shot |

### Motion direction and narration timing (4)

Choose the tools that fit the shot or audio track. Preserve unrendered Shorts, approved narration and existing timing files. Use a fresh output path for analysis and wait for approval after preview before rendering a full video.

| Capability | When to use it |
|---|---|
| [Cinetic](.agents/skills/cinetic/SKILL.md) | Plan Remotion shots, camera moves, kinetic type and transitions. |
| [Reanimate](.agents/skills/reanimate/SKILL.md) | Measure timing, easing and staging in an authorized reference and compare preview frames. |
| [Motionmaxxing](.agents/skills/motionmaxxing/SKILL.md) | Review typography, depth and pacing. Adapt techniques to Remotion and check the bundled NOTICE before using assets. |
| [WhisperX](.agents/skills/whisperx/SKILL.md) | Recover missing word timestamps from narration. Check Hindi, Sanskrit and technical terms against the approved script. |
| [Librosa via music-to-video](.agents/skills/music-to-video/scripts/analyze-beatgrid.py) | Analyze beats and energy in music. Librosa is a Python dependency of an existing skill, so it adds no skill directory. |

See the [shared routing guide](docs/workflows/common/skill-selection.md) for pinned upstream sources. Keep example kits outside production compositions.

For local audio analysis, install FFmpeg and make sure `ffmpeg` and `ffprobe` are on PATH. The following commands use a separate Python environment. WhisperX may download models on first use.

```powershell
python -m venv .venv-video-tools
.venv-video-tools/Scripts/python.exe -m pip install librosa whisperx
.venv-video-tools/Scripts/python.exe -m pip check
.venv-video-tools/Scripts/whisperx.exe --help
```

### Universal production (5)

Core planning, verification, teaching, visual direction and QA.

`instructional-storytelling`, `production-quality-gates`, `research-and-verification`, `video-production`, `visual-explanation-design`.

### Remotion (16)

React composition, frame animation, captions, media, Studio, rendering, documentation and migration.

`remotion-best-practices`, `remotion-captions`, `remotion-create`, `remotion-docs`, `remotion-elements`, `remotion-interactivity`, `remotion-license`, `remotion-maps`, `remotion-markup`, `remotion-multimedia`, `remotion-render`, `remotion-saas`, `remotion-studio`, `remotion-to-hyperframes`, `remotion-upgrade`, `remotion`.

### Motion and design (26)

Shot grammar, layout, typography, transitions, character movement and UI motion.

`character-animation-qa`, `figma`, `framer-motion`, `graphic-designer`, `gsap-core`, `gsap-frameworks`, `gsap-performance`, `gsap-plugins`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-utils`, `lottie-bodymovin`, `motion-doctrine`, `motion-graphics`, `oversized-cursor`, `pose-library-design`, `seam-craft`, `style-sampling`, `svg-character-animation`, `tailwind-design-system`, `vercel-composition-patterns`, `vercel-react-best-practices`, `video-shotcraft`, `visual-style`, `web-design-guidelines`.

### Diagrams, math, data and 3D (19)

Architecture, sequences, charts, algorithm traces, math and spatial models.

`3d-asset-generation`, `analytics-dashboard`, `beautiful-mermaid`, `d3-viz`, `gemini-infographic`, `manim-composer`, `manimce-best-practices`, `manimgl-best-practices`, `threejs-animation`, `threejs-fundamentals`, `threejs-geometry`, `threejs-interaction`, `threejs-lighting`, `threejs-loaders`, `threejs-materials`, `threejs-postprocessing`, `threejs-shaders`, `threejs-textures`, `threejs-world-generation`.

### HTML and screen demonstrations (10)

Standalone HTML motion and screen capture; isolate experiments.

`hyperframes-animation`, `hyperframes-cli`, `hyperframes-core`, `hyperframes-creative`, `hyperframes-media`, `hyperframes-registry`, `hyperframes`, `playwright-recording`, `synthetic-screen-recording`, `website-to-video`.

### Audio, speech and music (18)

Optional TTS, transcription, dubbing, sound design and captions.

`acestep`, `azure-speech-to-text`, `azure-text-to-speech`, `captions-overlay`, `doubao-tts`, `dubbing`, `elevenlabs`, `fish-audio-tts`, `lyria`, `music-to-video`, `music`, `sound-effects`, `speech-engine`, `speech-to-text`, `text-to-speech`, `voice-builder`, `voice-changer`, `voice-isolator`.

### Generated media and provider integrations (20)

Optional image/video generation and provider workflows; verify credentials, costs and rights.

`ai-video-gen`, `atlas-cloud`, `avatar-video`, `bfl-api`, `comfyui`, `dashscope`, `faceswap`, `flux-best-practices`, `gemini-api-dev`, `gemini-omni-flash-api`, `gemini-omni`, `grok-media`, `heygen`, `kling-official`, `ltx2`, `minimax-h3`, `pika-h3-flex`, `realtime`, `seedance-2-0`, `seedance-2-5`.

### Editing and assets (12)

Media sourcing, inspection, editing, conversion and assembly.

`create-video`, `cut-the-curve`, `ffmpeg`, `media-use`, `reverse-any-video`, `slideshow`, `video-asset-sources`, `video-download`, `video-edit`, `video-toolkit`, `video-translate`, `video-understand`.

### Audience and publishing (19)

Research, hooks, scripts, retention, packaging, chapters and repurposing.

`changelog-video`, `content-matrix`, `gemini-carousel`, `hook-generator`, `newsletter-voice`, `niche-research`, `pinned-comment`, `post-formatter`, `post-scorer`, `post-writer`, `profile-optimizer`, `quote-post`, `reels-scripting`, `youtube-thumbnail`, `yt-chapters`, `yt-edit`, `yt-package`, `yt-retention`, `yt-script`.

### Agent maintenance (7)

Agent setup and provider maintenance, not routine scene creation.

`agents`, `migration`, `onboarding`, `provider-model-refresh`, `provider-refresh-oct23`, `setup-api-key`, `update-skills-from-changelog`.

## Content-to-visual decision matrix

| Content | Recommended style and visual grammar | Specialist skills (in addition to universal orchestration) |
|---|---|---|
| Distributed systems, API migration | Animated architecture, request lifelines, overlapping rollout timeline, failure/rollback | beautiful-mermaid, motion-graphics, remotion-best-practices, video-shotcraft |
| Caching, circuit breakers, concurrency | Moving request tokens, state transitions, parallel lanes, clear hit/miss and recovery | beautiful-mermaid, motion-graphics, remotion-best-practices |
| Algorithms, DSA, math | Stepwise state mutation, highlighted code, small worked examples | manim-composer, manimce-best-practices, remotion-best-practices |
| Programming tutorial | Syntax-highlighted code, terminal output, UI demonstrations | synthetic-screen-recording, playwright-recording, remotion-best-practices |
| Data or benchmarks | Labeled charts with real units, source and scale | d3-viz, motion-graphics |
| Networking, infrastructure | Packet flow, topology, deployment boundaries, optional spatial depth | beautiful-mermaid, threejs-animation, remotion-best-practices |
| Scripture and philosophy | Cinematic documentary, primary-source cards, metaphor, conceptual diagrams | video-shotcraft, visual-style, video-asset-sources, remotion-best-practices |
| Guided meditation | Restrained slow motion, natural textures, silence and minimal typography | visual-style, video-shotcraft, ffmpeg, sound-effects |
| Mythology/history | Narrative chronology, maps, clearly labeled illustration, licensed archival media | video-shotcraft, video-asset-sources, remotion-maps, motion-graphics |
| Hindi Shorts | Vertical visual hierarchy, fast meaningful hook, readable Devanagari captions | hook-generator, video-shotcraft, remotion-captions, yt-package |
| Abstract concepts | Symbolic transformations, before/after, annotated metaphors | motion-graphics, visual-style, remotion-best-practices |

Choose style per topic, not a fixed channel aesthetic. Technical default: crisp editorial motion graphics, navy/neutral background, consistent semantic colors, readable code and labels. Spiritual default: cinematic editorial documentary, subject-appropriate palette, restrained motion, verified quotations. Mix methods when useful; no repetitive SVG-only slides or decorative B-roll for its own sake. Optional 3D, AI imagery and external tools require justification and availability. Do not make a diagram imply false scientific evidence.

## TTS installation and tuning

The examples use `pc-cache/long-en`, `av-gita-02/long-en` and `av-gita-02/short-hi-01`. Replace those paths with your target. Use a new output name for each run. For `voiceover-script.txt` examples, create a separate speech-only copy of `script.txt` for pronunciation markup.

### ElevenLabs

Set `ELEVENLABS_API_KEY` in your environment or in the repository's local `.env`. Save your narration as UTF-8 plain text, then run this command from the repository root to generate the English voiceover with a sample voice ID. This example validates paths only. Remove `--dry-run` only after approving API use and cost.

```powershell
node scripts/generate-voiceover.mjs --input "public/pc-cache/long-en/script.txt" --voice-id "nPczCjzI2devNBz1zQrb" --language en --output "public/pc-cache/long-en/voiceover-brian.mp3" --dry-run
```

The script requests `eleven_v4_turbo`. Check availability for your account. For Hindi narration, pass `--language hi` and the matching input and output paths. Choose a new output filename for each take if the previous file still exists.

### Local setup for Kokoro ONNX and Supertonic 3

Both models run on the CPU. The initial setup needs internet access. After the downloads, you can generate WAV files offline without an API key or credits.

### 1. Set up a new Windows computer

Install [64-bit Python 3.13](https://www.python.org/downloads/windows/) with the Windows Python launcher. Open PowerShell in the repository root, where you can see [the local generator](scripts/generate_local_voiceover.py). If you're copying the project manually, include that file and [the M5 v10 generator](scripts/generate_m5_v10.py). Recreate the environment on each computer.

```powershell
py -3.13 -m venv .venv-tts
.\.venv-tts\Scripts\python.exe -m pip install kokoro-onnx==0.6.1 supertonic==1.3.1 soundfile==0.14.0 onnxruntime==1.32.0 scipy==1.18.1
.\.venv-tts\Scripts\python.exe -m pip check
New-Item -ItemType Directory -Force -Path models/kokoro,out/voice-samples | Out-Null
```

### 2. Download both models once

Kokoro reads two files from `models/kokoro`. Supertonic downloads its model and voice styles into the current Windows user's cache. Run the Supertonic setup under the same account you'll use for narration. The generator expects these files to be present when it starts.

```powershell
$kokoroRelease = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1'
curl.exe -fL --retry 2 "$kokoroRelease/kokoro-v1.0.onnx" -o models/kokoro/kokoro-v1.0.onnx
curl.exe -fL --retry 2 "$kokoroRelease/voices-v1.0.bin" -o models/kokoro/voices-v1.0.bin
.\.venv-tts\Scripts\python.exe -c "from supertonic import TTS; TTS(model='supertonic-3', auto_download=True)"
```

Model sources and voice documentation are available from [Kokoro ONNX](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1), the [Kokoro voice catalog](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) and [Supertonic 3](https://huggingface.co/Supertone/supertonic-3).

### 3. Check the installation and compare voices

Create a short test script so you can try both engines even on a fresh clone. The first two generator commands load the models and check the inputs without generating audio.

```powershell
'I was asked this in an interview. How do you migrate a database while users are still sending requests?' | Set-Content -Encoding utf8 out/voice-samples/sample.txt
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model kokoro --voice am_michael --input out/voice-samples/sample.txt --output out/voice-samples/michael.wav --dry-run
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model supertonic --voice M1 --input out/voice-samples/sample.txt --output out/voice-samples/supertonic-M1-preview.wav --dry-run
```

Expect a `Loaded` message for each model. Remove `--dry-run` to generate the samples. Open `out/voice-samples` to listen. Change both `--voice` and the output filename for each new take.

| Model | Male voice IDs |
|---|---|
| Kokoro, American English | `am_michael`, `am_fenrir`, `am_puck`, `am_onyx`, `am_eric`, `am_liam`, `am_adam`, `am_echo`, `am_santa` |
| Supertonic 3, English | `M1`, `M2`, `M3`, `M4`, `M5`. Preview these to check the accent. |

### 4. Generate a full narration

Pass `--language en` (or `english`) for English and `--language hi` (or `hindi`) for Hindi. English is the default for backward compatibility. Kokoro uses `en-us` or `hi` internally; Supertonic uses `en` or `hi`. Save Hindi narration in UTF-8 Devanagari.

Save the spoken text as a UTF-8 `script.txt`. The `public/` folder is local, so copy your scripts separately when moving computers. Run either example from the repository root. Both engines accept either script. Use `--speed 1.0` for normal pacing or try `0.90` for a slower reading.

```powershell
# Programming video with Kokoro Michael
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model kokoro --voice am_michael --language en --speed 1.0 --input "public/pc-cache/long-en/script.txt" --output "public/pc-cache/long-en/voiceover-michael.wav"

# Spiritual video with Supertonic M1
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model supertonic --voice M1 --language en --speed 0.90 --input "public/av-gita-02/long-en/script.txt" --output "public/av-gita-02/long-en/voiceover-M1.wav"
```

The generator creates the output folder and requires an unused `.wav` filename. To use a take in Remotion, set `config.json` → `voiceover` at the chosen file and update the timing against that recording.

### 5. Generate and compare Hindi voiceovers

| Model | Male voice IDs | Female voice IDs |
|---|---|---|
| Kokoro | `hm_omega`, `hm_psi` | `hf_alpha`, `hf_beta` |
| Supertonic 3 | `M1`, `M2`, `M3`, `M4`, `M5` | `F1`, `F2`, `F3`, `F4`, `F5` |

Supertonic voice styles are multilingual, not Hindi-specific. Audition the voices for pronunciation, pacing and tone before production. Kokoro requires the Hindi voices in the installed voice bundle and a working Hindi phonemizer.

```powershell
# Hindi spiritual short with Kokoro
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model kokoro --voice hm_omega --language hi --speed 0.90 --input "public/av-gita-02/short-hi-01/script.txt" --output "public/av-gita-02/short-hi-01/voiceover-omega.wav"

# Hindi spiritual short with Supertonic
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model supertonic --voice M1 --language hi --speed 0.90 --input "public/av-gita-02/short-hi-01/script.txt" --output "public/av-gita-02/short-hi-01/voiceover-M1.wav"
```

To compare all Hindi male voices using a short sample:

```powershell
New-Item -ItemType Directory -Force -Path out/voice-samples | Out-Null
'क्या आपने कभी सोचा है कि एक छोटा सा संकल्प आपके जीवन की दिशा बदल सकता है?' | Set-Content -Encoding utf8 out/voice-samples/hindi.txt
foreach ($voice in 'hm_omega','hm_psi') {
    .\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model kokoro --voice $voice --language hi --speed 0.90 --input out/voice-samples/hindi.txt --output "out/voice-samples/kokoro-$voice-hi.wav"
}
foreach ($voice in 'M1','M2','M3','M4','M5') {
    .\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model supertonic --voice $voice --language hi --speed 0.90 --input out/voice-samples/hindi.txt --output "out/voice-samples/supertonic-$voice-hi.wav"
}
```

Use new output filenames for subsequent takes. For Hindi timing use `--language hi --model small` with the timestamp generator.

### Control pauses for either engine

Use these options with `scripts/generate_local_voiceover.py` for English or Hindi, Kokoro or Supertonic:

| Option | Default | What it controls |
|---|---:|---|
| `--paragraph-pause SECONDS` | `0` | Extra silence between paragraphs separated by a blank line. |
| `--sentence-pause SECONDS` | `0` | Extra silence between sentences within a paragraph. Sentence detection is heuristic; leave it disabled for the most natural delivery. |
| `[pause:0.6]` in the input text | — | Insert 0.6 seconds of digital silence at that specific location instead of the automatic pause there. |
| `--silence-duration SECONDS` | `0.3` | Supertonic only: internal chunk silence; independent of the shared pause options. |
| `--speed` | `1.0` | Speaking speed, not the duration of the inserted silence. |

Both shared pause options and explicit markers accept durations from 0 to 60 seconds. Omitting both options preserves the existing behavior for ordinary text. A single newline is not a paragraph break; leave a blank line between paragraphs. With both options enabled, the paragraph pause takes precedence over a sentence pause at the same boundary.

**Kokoro Fenrir (technical narration):**

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model kokoro `
  --voice am_fenrir `
  --language en `
  --speed 0.90 `
  --paragraph-pause 0.8 `
  --sentence-pause 0.2 `
  --input "public/pc-cache/long-en/voiceover-script.txt" `
  --output "public/pc-cache/long-en/voiceover-fenrir-redis-pauses.wav"
```

**Supertonic M5 (spiritual narration):**

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model supertonic `
  --voice M5 `
  --language en `
  --speed 0.90 `
  --steps 12 `
  --silence-duration 0.15 `
  --max-chunk-length 300 `
  --paragraph-pause 1.2 `
  --sentence-pause 0 `
  --input "public/av-gita-02/long-en/script.txt" `
  --output "public/av-gita-02/long-en/voiceover-M5-pauses.wav"
```

For Hindi, use `--language hi`, an appropriate voice (for example `hm_omega` or `M5`) and the `av-gita-02/short-hi-01` paths from the Hindi examples above. Use a new WAV output filename for every take.

**Custom pauses in `script.txt` or `voiceover-script.txt`:**

```text
Imagine a million requests arriving at the same time. Each request wants the same product.

[pause:0.6]

But the cache is empty. [pause:1.5] What happens next?

Now let's walk through the solution.
```

The Python generator removes pause markers before passing speech to either TTS engine. They can appear on their own line or inline. `[pause:0]` suppresses the automatically added pause at that boundary; it cannot remove natural pauses already generated by a model. Consecutive explicit markers add together. Malformed or out-of-range markers are rejected. Keep markers in the TTS input only, not in spoken captions.

With `--paragraph-pause 0.8 --sentence-pause 0.2` in this example, the automatic sentence gap is 0.2 seconds, the explicit gaps are 0.6 and 1.5 seconds (not added to the paragraph or sentence gap), and the final paragraph gap is 0.8 seconds. These are extra zero samples inserted before optional audio processing; the audible gap can be longer due to natural model padding. Independent segment synthesis may also slightly alter intonation. Sentence detection handles common English punctuation and Hindi danda (`।`, `॥`), but cannot identify every abbreviation or sentence reliably.

| Suggested starting point | Speed | Paragraph pause | Sentence pause |
|---|---:|---:|---:|
| Technical tutorials | 0.95 | 0.5 | 0 |
| System design interviews | 0.90 | 0.8 | 0.2 |
| Complex technical explanations | 0.90 | 1.0 | 0.2 |
| Spiritual English videos | 0.85 | 1.2 | 0 |
| Spiritual Hindi Shorts | 0.95 | 0.4 | 0 |
| Guided meditation | 0.80 | 2.5 | 0 |

These are starting values to audition, not model-tested presets. Generate a short sample first and regenerate Remotion timing for the chosen WAV.

Append `--dry-run` to validate the script and pause arguments without generating audio. To run the offline pause regression tests (no model downloads required):

```powershell
.\.venv-tts\Scripts\python.exe -m unittest discover -s scripts -p test_generate_local_voiceover.py -v
```

### Misaki

Use Misaki to control the pronunciation of names, Sanskrit terms, acronyms and technical words. It is opt-in: `--phonemizer espeak` is the default and preserves the existing Kokoro behavior. `--phonemizer misaki` supports Kokoro English (`en`/`english`) with English Misaki and Kokoro Hindi (`hi`/`hindi`) with the Misaki package's Hindi eSpeak G2P plus our inline-phoneme parser. Supertonic does not accept raw phonemes; use spelling overrides or text dictionaries instead.

#### Install Misaki once (Windows PowerShell)

The published [Misaki fork](https://pypi.org/project/misaki-fork/0.9.6/) requires Python below 3.13. To keep the existing Python 3.13 `.venv-tts` unchanged, install [64-bit Python 3.12](https://www.python.org/downloads/) alongside it and create a separate, Kokoro-only environment. The fork is the one recommended by the [Kokoro ONNX examples](https://github.com/thewh1teagle/kokoro-onnx/tree/main/examples). Do not install both `misaki` and `misaki-fork` in the same environment: both provide the `misaki` module.

```powershell
py -3.12 -m venv .venv-tts-misaki
.\.venv-tts-misaki\Scripts\python.exe -m pip install kokoro-onnx==0.6.1 soundfile==0.14.0 "misaki-fork[en]==0.9.6"
.\.venv-tts-misaki\Scripts\python.exe -m pip uninstall -y spacy-curated-transformers
.\.venv-tts-misaki\Scripts\python.exe -m spacy download en_core_web_sm
.\.venv-tts-misaki\Scripts\python.exe -m pip check
```

Install Python 3.12 first if `py -3.12` is unavailable: `winget install --id Python.Python.3.12 --exact`, reopen PowerShell, and run `py -0p` to verify. Do not uninstall Python 3.13.

**Windows compatibility fix (confirmed on the existing setup):** the English extra installs the unused `spacy-curated-transformers` plugin. With newer PyTorch, running `python -m spacy download` can fail with `AttributeError: module 'torch.jit' has no attribute 'script'`. The uninstall command above removes that optional plugin before downloading the small English spaCy model. Our English G2P uses `trf=False`; Hindi G2P uses eSpeak, so neither requires this plugin. `pip check` checks metadata, not this runtime incompatibility. If you have already installed the packages, run just the uninstall, spaCy download and check commands. The full extra can still download large packages; the verified fix does not require reinstalling or downgrading PyTorch.

Verify English phonemization after setup:

```powershell
.\.venv-tts-misaki\Scripts\python.exe -c "from misaki import en, espeak; g2p = en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False)); print(g2p('[Redis](/ɹˈɛdɪs/) is a database.')[0])"
```

The setup requires internet once for packages and the lightweight English spaCy model. Existing Kokoro model and voice files under `models/kokoro` are reused; no extra Kokoro weights or GPU are required. The generator uses American English Misaki without a transformer and an eSpeak fallback for out-of-dictionary words. After setup, the generation path runs locally.

#### Add pronunciation overrides to the UTF-8 voiceover input

```text
[Redis](/ɹˈɛdɪs/) is an in-memory data store. It helps reduce database load.

[pause:0.8]

Now let's see what happens when the cache is empty.
```

`[word](/phonemes/)` tells Misaki which Kokoro-compatible phoneme sequence to use for that word. The surrounding plain text is phonemized automatically. See the [Misaki English phoneme reference](https://github.com/hexgrad/misaki/blob/main/EN_PHONES.md); phonemes use Kokoro's conventions, which are not identical to generic IPA. Do not add a phoneme tag to every word; reserve it for pronunciation corrections and audition the result. Keep these annotations in the TTS input, not in the displayed captions.

#### Generate Kokoro Fenrir with Misaki and pauses

```powershell
.\.venv-tts-misaki\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model kokoro `
  --voice am_fenrir `
  --language en `
  --phonemizer misaki `
  --speed 0.90 `
  --paragraph-pause 0.8 `
  --sentence-pause 0.2 `
  --input "public/pc-cache/long-en/voiceover-script.txt" `
  --output "public/pc-cache/long-en/voiceover-fenrir-redis-misaki.wav"
```

Use the same command for spiritual English narration with the `av-gita-02/long-en` input/output paths and chosen English Kokoro voice. A plain English script without pronunciation overrides is also supported. Add `--dry-run` to validate the model, voice, markup, pause durations and Misaki phonemization without writing audio. `--sentence-pause 0` keeps the natural delivery within paragraphs; explicit pause markers still override automatic pauses. Use a new output filename for each take.

To return to the original pipeline, omit `--phonemizer misaki` (or use `--phonemizer espeak`) and remove raw phoneme overrides from the input. The generator rejects raw phoneme markup when Misaki is not enabled instead of letting another phonemizer read it aloud. Text-based `say:` overrides remain available.

#### Hindi Kokoro: inline phonemes and pronunciation inspection

Use the same `.venv-tts-misaki` environment above. No additional Hindi weights or spaCy model are needed if you already have the Kokoro Hindi voice in the voice bundle. Kokoro's [language routing](https://github.com/hexgrad/kokoro/blob/main/kokoro/pipeline.py) uses eSpeak for Hindi; our parser handles `[word](/phonemes/)` explicitly and sends the complete phoneme sequence for a speech segment to Kokoro.

To inspect the Hindi phonemes before deciding on a correction, run:

```powershell
.\.venv-tts-misaki\Scripts\python.exe -c "from misaki.espeak import EspeakG2P; g2p = EspeakG2P(language='hi'); print(g2p('शिव शक्ति')[0])"
```

Copy a Kokoro-compatible phoneme sequence, adjust it if needed, and audition it. Hindi eSpeak output and Kokoro's vocabulary are not identical; not every IPA sound is supported by Kokoro. The generator checks explicit phoneme symbols against the tokenizer vocabulary when available. Plain Hindi text is automatically phonemized, and `[word](/phonemes/)` bypasses that conversion for the specified word. Do not use the literal placeholder `phonemes` in production. For a smoke test, start with unannotated Hindi text, or use a text-based spelling override as shown next.

```powershell
.\.venv-tts-misaki\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model kokoro `
  --voice hm_omega `
  --language hi `
  --phonemizer misaki `
  --speed 0.90 `
  --paragraph-pause 0.6 `
  --sentence-pause 0 `
  --pronunciation-dictionary "config/hindi-pronunciation.json" `
  --input "public/av-gita-02/short-hi-01/script.txt" `
  --output "public/av-gita-02/short-hi-01/voiceover-omega-misaki.wav"
```

Use `hm_psi`, `hf_alpha`, or `hf_beta` instead if available in the downloaded voice bundle. Append `--dry-run` to check phonemization, or use a short sample and listen before generating the whole narration.

### Pronunciation spelling overrides and reusable dictionaries (both engines)

Text-based pronunciation overrides work with the default eSpeak route, Misaki English/Hindi Kokoro and Supertonic. They change only the text submitted for synthesis, not the source file or captions.

```text
यह [API](say:ए पी आई) का उदाहरण है।

[pause:0.6]

अब आगे बढ़ते हैं।
```

Use `[original](say:pronunciation-friendly spelling)` for acronyms, alternative spellings or deliberate word-by-word pronunciation. Use raw `[original](/phonemes/)` only with Kokoro `--phonemizer misaki`. Both inline types can coexist with pause markers and automatic paragraph/sentence pauses. Avoid nested tags and line breaks inside a marker.

To correct recurring words once, use `--pronunciation-dictionary PATH`. The repository includes editable starter dictionaries [config/hindi-pronunciation.json](config/hindi-pronunciation.json) and [config/english-pronunciation.json](config/english-pronunciation.json); their initial entries are spelling examples, not required pronunciation changes. Save any personal copy in UTF-8 JSON, for example:

```json
{
  "API": {"say": "ए पी आई"},
  "AI": {"say": "ए आई"}
}
```

For a Kokoro-only English phoneme dictionary entry:

```json
{
  "Redis": {"phonemes": "ɹˈɛdɪs"}
}
```

Each key is an exact, case-sensitive word or phrase, and each entry contains precisely one `say` or `phonemes` field. The phoneme value must omit surrounding slashes. Inline overrides win over dictionary entries, longer matching phrases take precedence, and substitutions happen once (no cascading replacements or matching inside a longer word). Use `say` entries for a dictionary shared with Supertonic. If a matching `phonemes` entry is used without Kokoro Misaki, the generator stops with an error rather than speaking phoneme symbols aloud. Pronunciation replacements are applied after pause segmentation, so they do not introduce additional automatic pauses.

**Hindi Supertonic M5 using the same text dictionary:**

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model supertonic `
  --voice M5 `
  --language hi `
  --speed 0.90 `
  --silence-duration 0.15 `
  --paragraph-pause 0.6 `
  --sentence-pause 0 `
  --pronunciation-dictionary "config/hindi-pronunciation.json" `
  --input "public/av-gita-02/short-hi-01/script.txt" `
  --output "public/av-gita-02/short-hi-01/voiceover-M5-pronunciation.wav"
```

Supertonic does not require the Misaki environment. For English, use the English dictionary and the appropriate English voice and input/output paths. Add the dictionary option to the Fenrir command above if needed. For scripts that contain pronunciation markup, use the shared `generate_local_voiceover.py` command rather than the standalone M5 v10 auto-pacing wrapper.

Audition corrections: spelling substitutions may change accent or timing, and phoneme overrides cannot add unsupported sounds or fix underlying model expressiveness. Update Remotion captions/timing against the chosen recording. The offline regression tests cover dictionary parsing, Hindi word boundaries, pronunciation routing, inline precedence and pauses; model audio quality must be verified locally.

### Optional voice tuning (M5 natural narration)

Supertonic-only options: `--steps` (8), `--silence-duration` (0.3 seconds), `--max-chunk-length` (300). Both engines support optional FFmpeg post-processing: `--pitch` (semitones), `--highpass` (Hz), `--bass-hz` (180), `--bass-db`, `--presence-hz` (3500), `--presence-db`, `--treble-hz` (8000), `--treble-db`, `--lufs`. Effects are disabled by default; FFmpeg must be on PATH when enabled. Pitch shifting uses resampling and tempo compensation and may introduce artifacts. Loudness normalization is single-pass.

#### Hindi spiritual narration

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model supertonic `
  --voice M5 `
  --language hi `
  --speed 0.95 `
  --steps 16 `
  --silence-duration 0.4 `
  --max-chunk-length 200 `
  --pitch -0.5 `
  --highpass 70 `
  --bass-hz 180 `
  --bass-db 2 `
  --presence-hz 3500 `
  --presence-db -2.5 `
  --treble-hz 8000 `
  --treble-db -1.5 `
  --lufs -16 `
  --input "public/av-gita-02/short-hi-01/script.txt" `
  --output "public/av-gita-02/short-hi-01/voiceover-M5-natural.wav"
```

### M5 v10

For a quick Hindi read with short gaps, try the following. Adjust by ear. Each pause setting adds time on top of the model’s natural delivery.

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_m5_v10.py --language hi --speed 1.10 --silence-duration 0.05 --paragraph-pause 0.1 --sentence-pause 0 --input public/av-gita-02/short-hi-01/script.txt --output public/av-gita-02/short-hi-01/take-fast.wav
```

#### Full preset examples

Run this from the repository root with FFmpeg on PATH. For an existing TTS environment, install the extra dependency once with `.\.venv-tts\Scripts\python.exe -m pip install scipy==1.18.1`.

English is the default. Use `--language en` or `--language english` to select it explicitly.

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_m5_v10.py `
  --language en `
  --speed 0.94 `
  --silence-duration 0.15 `
  --input "public/av-gita-02/long-en/script.txt" `
  --output "public/av-gita-02/long-en/voiceover-M5-v10-shorter-pauses.wav"
```

For Hindi Shorts, use `--language hi` or `--language hindi`. Both languages use the same M5 v10 settings. Hindi sentence grouping recognizes । and ॥.

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_m5_v10.py `
  --language hi `
  --speed 0.94 `
  --silence-duration 0.15 `
  --input "public/av-gita-02/short-hi-01/script.txt" `
  --output "public/av-gita-02/short-hi-01/voiceover-M5-v10-hi.wav"
```

For another narration, change both paths and choose an unused WAV filename. Add `--dry-run` to check the input and load M5 without generating audio.

The generator automatically groups sentences into short spoken paragraphs, keeping existing blank-line breaks and adding pauses after questions and at transitions. It prefers clause boundaries for sentences over 300 characters. Only whitespace can change. It checks every word and punctuation mark before synthesis and uses a temporary copy, leaving your input untouched.

Manual pacing is optional. A matching `script-M5.txt` beside `script.txt` takes priority. If the words, case or punctuation differ, the generator ignores the stale copy and automatically paces the current script. Passing a file ending in `-M5.txt` directly keeps its existing pacing.

Speed and silence are adjustable for Hindi and English. For a faster read with shorter gaps, try `--speed 1.10 --silence-duration 0.05`. Speed must be positive and defaults to `0.94`.

The default `--silence-duration 0.15` adds 150 ms between speech chunks. Use `0` for no added silence or `0.4` for the previous v10 setting. M5 also produces natural pauses within and around phrases, so the audible gap can be longer.

The M5 v10 wrapper also accepts `--paragraph-pause` and `--sentence-pause`, and forwards them to the shared generator. For example, add `--paragraph-pause 1.0 --sentence-pause 0` to the v10 command above. Explicit `[pause:0.6]` markers also work. Automatic paragraph pauses apply to the paced text (including any paragraph breaks introduced by v10); use `0` to retain the preset's original timing behavior.

The preset uses Supertonic 3 M5 at a default speed of 0.94, 12 steps and a 300-character chunk target. It applies a 50 Hz high-pass, −0.75 dB at 180 Hz, gentle bass reduction below 265 Hz, adaptive 125–390 Hz resonance control and −15 dB at 8 kHz (Q 1). It preserves the model's pitch and skips loudness normalization.

Keep approved WAVs because timing varies across takes.

#### Prompt for natural M5 narration

Use this optional prompt when you want to choose pauses by meaning. Replace the placeholder with the full contents of `script.txt`. Save the response as UTF-8 plain text in `script-M5.txt` beside the original. Keep `script.txt` unchanged.

```text
Format the English narration below for Supertonic M5. Aim for a calm,
conversational reading with a natural rhythm.

Change only whitespace between existing words. Preserve every word in
order, including repetitions, spelling, capitalization, names, numbers,
quotes, dashes and punctuation. Never split or join words.

Keep related sentences together. Put one blank line between spoken
paragraphs. Add a break where a listener would naturally pause after a
question, before a shift in thought, or after a key insight. Avoid a
break at every comma or after every short sentence.

Aim for one to three sentences per paragraph, usually under 210
characters. Keep a complete sentence together up to 300 characters.
For longer sentences, prefer a break at an existing clause boundary.
Keep names, numbers with units and technical terms together.

Before replying, compare the input and output after replacing each run
of whitespace with one space and trimming both ends. Correct any other
differences. Return only the complete narration as plain text. Add no
headings, notes, pause markers, SSML or Markdown fences.

[Paste the full script here]
```

Keep `--input` pointed at `script.txt` with either `generate_m5_v10.py` or `generate_local_voiceover.py --v10-processing`. Append `--dry-run` to the command and look for `Using manual pacing from`. If the generator reports `Ignoring`, the text differs and automatic pacing will be used. Passing `script-M5.txt` directly skips this comparison.

#### Manual M5 tuning with the original generator

Use these **original v10 settings** with [generate_local_voiceover.py](scripts/generate_local_voiceover.py). Run from the repository root with FFmpeg and SciPy installed as described above. Choose a fresh output name for each take.

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --v10-processing `
  --model supertonic `
  --voice M5 `
  --language en `
  --speed 0.94 `
  --steps 12 `
  --silence-duration 0.4 `
  --max-chunk-length 300 `
  --pitch 0 `
  --highpass 50 `
  --bass-hz 180 `
  --bass-db -0.75 `
  --presence-hz 3500 `
  --presence-db 0 `
  --treble-hz 8000 `
  --treble-db -15 `
  --input "public/av-gita-02/long-en/script.txt" `
  --output "public/av-gita-02/long-en/voiceover-M5-v10-manual-01.wav"
```

This manual example uses **0.4 seconds** of added silence. To match the **current v10 generator** instead, change only `--silence-duration` to `0.15`. Leave `--lufs` out in both cases. Loudness normalization was disabled.

`--v10-processing` uses the same pacing and filters as `generate_m5_v10.py`. It selects a matching `script-M5.txt` when available, otherwise it automatically groups the input. After the 50 Hz high-pass and −0.75 dB cut at 180 Hz, the shared processing reduces the bass below 265 Hz by 1.25 dB and adaptively cuts 125–390 Hz by up to 2.2 dB. The −15 dB EQ at 8 kHz (Q 1) runs last. The flag leaves the explicit synthesis and EQ controls above adjustable.


| To adjust | What to change |
|---|---|
| Delivery | Try `--speed 0.90` or `1.0`. Change `--steps` (alias `--total-steps`) to compare synthesis quality and time. |
| Pauses | `--silence-duration` adds seconds between chunks. Try `0`, `0.15` or `0.4`. `--max-chunk-length` is a character target. |
| Pitch and rumble | `--pitch` shifts by semitones from −6 to +6. `--highpass` sets a cutoff in Hz. Zero disables either effect. |
| Tone | Each `-hz` value selects a center frequency. Each `-db` value boosts or cuts that band. Zero gain disables it. Try `--treble-db -10` for less attenuation. |
| Loudness | `--lufs` sets the normalization target. A more negative target gives quieter audio. |

Append `--dry-run` to the last line to load the model and check arguments without writing audio. Run `.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --help` to list all options.

#### English technical narration

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model supertonic `
  --voice M5 `
  --language en `
  --speed 0.95 `
  --steps 16 `
  --silence-duration 0.4 `
  --max-chunk-length 200 `
  --pitch -0.5 `
  --highpass 70 `
  --bass-hz 180 `
  --bass-db 2 `
  --presence-hz 3500 `
  --presence-db -2.5 `
  --treble-hz 8000 `
  --treble-db -1.5 `
  --lufs -16 `
  --input "public/pc-cache/long-en/script.txt" `
  --output "public/pc-cache/long-en/voiceover-M5-natural.wav"
```

The Hindi and technical examples show manual tuning options. `--dry-run` is optional and intentionally omitted from production commands because it skips audio generation. Compare against a synthesis-only take (omit all FFmpeg options); effects cannot restore missing expressive prosody. These are audition settings, not guaranteed improvements. Use `--help` for arguments and a fresh output filename for every take.

### Offline regression checks

Run in PowerShell from the repository root with the local TTS Python packages installed. The second command adds the scripts directory for the M5 wrapper's sibling import.

```powershell
.\.venv-tts\Scripts\python.exe -m unittest discover -s scripts -p test_generate_local_voiceover.py
.\.venv-tts\Scripts\python.exe -c "import sys, unittest; sys.path.insert(0, 'scripts'); unittest.main(module=None, argv=['unittest','discover','-s','tests','-p','test_m5_pacing.py'])"
```

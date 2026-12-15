# Shared capability-to-skill routing

**Mandatory Desire Hook:** Before creating or revising any narration/script, read `.agents/skills/desire-hook/SKILL.md` and apply its audience-outcome, relatable-character, candidate selection, curiosity and payoff rules in the requested language. Apply to every slot and standalone script request. Preserve approved narration or supplied voiceover; enhance visual hooks only unless rewriting is authorized. For narration-only/TTS requests output only the finished narration.

All channels, formats and languages share **one agent skill library** in `.agents/skills/`. Names below are existing installed skill directories or locally authored skills. An agent must read a chosen `SKILL.md` before following it. **Do not install separate AV/PC duplicates or invoke all skills.** Most visual capabilities already exist among the repository's preinstalled skills; a capability does not require its own duplicate skill directory.

## Optional direction and timing tools

| Need | Shared route |
|---|---|
| Create a continuous-camera explainer, opener, or kinetic typography sequence | [Bang Motion](../../../.agents/skills/bang-motion/SKILL.md) for anti-slideshow motion direction; port concepts to native Remotion and keep optional HTML prototypes separate |\n| Plan a Remotion sequence | [Cinetic](https://github.com/Leonxlnx/cinetic/tree/95252313ff821e8c450455e13bdf013acb557369/skills/cinetic) for shot progression, camera movement and transitions |
| Study a reference | [Reanimate](https://github.com/NiazMorshed2007/reanimate/tree/3f7a55a2986a84ca2173e86ee9127eefe31d046d/skills/reanimate) for timing, easing and frame comparison. Use original or rights-cleared material. |
| Review motion and typography | [Motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing/tree/8c8ec0f2a6f6c9a0da15cd24f7b1298ab298368c) for critique and polish. Adapt techniques to frame-based Remotion. Check NOTICE before using bundled assets. |
| Music beats | Use Librosa through the existing `music-to-video/scripts/analyze-beatgrid.py` analyzer with a fresh output path. |
| Missing word timings | Use `whisperx` locally on approved narration. Review uncertain words before adopting timestamps. |
| Reframe a shot for Shorts | Use [shot-composition](../../../.agents/skills/shot-composition/SKILL.md) to place the focal subject, restack captions for portrait, and choose a camera move that follows the narration. Check the first frame at phone size with space for player controls. |
| Grade a sequence or troubleshoot a color shift | Use [color-motion](../../../.agents/skills/color-motion/SKILL.md) to check gradient midpoints, shadow detail and consistency between shots. For a dark-and-gold scene, check whether the highlighted object stays distinct as it moves. |

Both skills come from the [pinned MIT-licensed iart.ai release tree](https://github.com/iart-ai/motion-design-skills/tree/1af52293e16d104cf95e2f56f8b13b73a1e5d476/skills). Use their design references in the target Remotion composition. Drive motion from the frame and inspect representative frames in the existing preview tooling. The standalone HTML capture examples in `color-motion` refer to upstream shell helpers outside the installed skill.

The links pin the installed skill sources. Keep kits separate from production code. Use `.venv-video-tools/Scripts/python.exe` for audio analysis. Recreate with `python -m venv .venv-video-tools` then `.venv-video-tools/Scripts/python.exe -m pip install librosa whisperx`. Keep the existing Whisper environment intact.

## Universal orchestrated skills

| Stage | Canonical entry | Existing specialized skills / techniques |
|---|---|---|
| Whole pipeline | `video-production` | Reads workflow, orchestrates selective skills |
| Claims and attribution | `research-and-verification` | `niche-research`, official/primary sources, runnable examples |
| Narration and teaching | `desire-hook`, `instructional-storytelling` | `yt-script`, `hook-generator`, `content-matrix`, `yt-retention` |
| Visual grammar and storyboard | `visual-explanation-design` | `video-shotcraft`, `visual-style`, `motion-doctrine` |
| Layout/design systems | `graphic-designer` | `tailwind-design-system`, `web-design-guidelines`, `vercel-react-best-practices` |
| Animation implementation | `remotion-best-practices` | `motion-graphics`, `remotion-elements`, `remotion-multimedia`, `seam-craft` |
| Audio | `speech-to-text`, `ffmpeg` | `text-to-speech`, `speech-engine`, `remotion-captions`, `sound-effects`, `music`, `acestep` |
| Media/stock | `video-asset-sources` | `video-download`, `gemini-api-dev`, `bfl-api`, `comfyui` (optional prerequisites) |
| Review | `production-quality-gates` | `video-understand`, `video-toolkit`, `playwright-recording` |
| Publication | `yt-package` | `youtube-thumbnail`, `yt-chapters`, `yt-edit`, `yt-retention`, `analytics-dashboard` |

## Visual methods (usable in both spiritual and technical videos)

| Storytelling requirement | Installed skill(s) | Examples |
|---|---|---|
| Architecture / relationships / lineage | `beautiful-mermaid`, `remotion-best-practices` | microservices architecture, philosophical relationships |
| Sequences / interactions | `beautiful-mermaid`, `motion-graphics` | request flow, ritual steps, historical narration |
| States / changes / transformations | `remotion-best-practices`, `motion-graphics` | circuit breaker, thought experiment |
| Data and measurable comparisons | `d3-viz`, `analytics-dashboard` | performance data; date/quantity based history only with sourced numbers |
| Algorithms / math / spatial models | `manim-composer`, `manimce-best-practices` | algorithm traces, mathematical exposition |
| Code, terminal and UI demonstrations | `synthetic-screen-recording`, `playwright-recording`, `remotion-best-practices` | code execution, app tutorial, document navigation |
| Timelines | `motion-graphics`, `beautiful-mermaid` | rollout stages, historical chronology |
| Memory, concurrency, databases and networking | `remotion-best-practices`, `beautiful-mermaid`, technical recipes | GC, locking, transactions, packet order |
| Maps / depth / 3D | `threejs-animation`, `threejs-fundamentals`, `remotion-maps` | geography, infrastructure, dimensional concepts |
| Kinetic text / montage / transitions | `motion-graphics`, `video-shotcraft` | key quotations, definitions, pacing |
| Illustrations, cinematography, images | `visual-style`, `video-shotcraft`, `video-asset-sources` | atmosphere, source portraits, landscapes |

**Do not treat an optional npm library as an installed agent skill.** React Flow, D3, Shiki, Mermaid, Three.js, and Manim are tools/libraries; confirm dependencies and local availability before use.

## Slot direction, not skill duplication

| Slot | Optional domain reference |
|---|---|
| `AV-YT-Long-en` | `docs/workflows/AV-YT-Long-en/WORKFLOW.md` |
| `AV-YT-Short-hi` | `docs/workflows/AV-YT-Short-hi/WORKFLOW.md` |
| `PC-YT-Long-en` | `docs/workflows/PC-YT-Long-en/WORKFLOW.md`, `technical-visualization.md` |

If a brand-new channel or format is created, add only a slot-specific workflow guide and composition as necessary. The skill catalog stays common.

## Cost and quality contract

Existing audio is authoritative unless user asks for a new recording. Use local assets, SVG, Remotion, tested snippets, free sources and licensed footage first; no paid API without approval. Do not retry unavailable providers indefinitely. Match all diagrams to the factual claim and mark dramatizations. QA all source claims, timing, rights, accessibility, content, code and audio. Stop before full render until explicit approval.

# Shared video production pipeline

Applies to all slots. Use the slot-specific WORKFLOW.md for creative direction. One shared skill library lives in .agents/skills; do not install per-slot copies.

## Execution stages
| Stage | Inputs and actions | Outputs / gate |
|---|---|---|
| 1. Research | Verify source claims, official docs or primary scripture; identify audience and promise | Source notes, verified narration |
| 2. Audio | Preserve supplied voiceover; ffprobe duration; local Whisper word timestamps; align transcript to actual speech, manually review uncertain terms | transcript.txt, timestamps.json, word-timestamps.json |
| 3. Direction | Select skills, style, pacing, palette and typography appropriate to slot | Production plan |
| 4. Storyboard | Map actual narration to scenes and internal shots; specify visual purpose, camera, animation, sound, assets and fallback | script.json compatible with existing slot; storyboard |
| 5. Assets | Prefer local diagrams and animation, free generation or licensed media as appropriate; record source and rights | asset manifest and optimized local assets |
| 6. Implementation | Reuse slot and shared components; deterministic frame-driven animation; preserve narration and unrelated slots | Preview-ready composition |
| 7. Audio mix | Optional licensed music/SFX, fades and ducking; preserve speech clarity and intentional silence | Audio mix and listening checklist |
| 8. QA | Check timing, clipping, blank frames, text, technical/spiritual accuracy, licensing, asset availability; inspect representative stills and short clips | QA report, unresolved issues |
| 9. Preview | User reviews Remotion Studio, especially opening and audio | Explicit approval before full render |
| 10. Publish/archive | Render approved composition; verify output; title, thumbnail, description, chapters; commit and tag approved reference | MP4 outside Git, reproducibility record |

## Commands
From repository root:
```sh
npm ci
ffprobe -v error -show_format -show_streams public/audio/<slug>/voiceover.wav
npx tsc --noEmit
npm run dev -- --force-new --port=3005
# Only after approval:
npx remotion render <CompositionId> out/<slug>-1080p.mp4 --crf=18 --scale=1 --concurrency=2
```
Use actual audio extension. Derive duration from audio, ceil(seconds × fps); use contiguous frame ranges with no gaps. Inspect existing schema before editing. Do not assume every slot has identical fields.

## Zero-cost and licensing
Use existing supplied audio, local Whisper/FFmpeg, native SVG/CSS/Remotion, and existing dependencies first. Free external generation is optional; check quota, terms and credentials. On unavailable service, stop repeated retries and use licensed stock, Wikimedia/public-domain assets or native graphics. Never buy credits without approval. Record asset source URL, creator, license, attribution, redistribution permission, local path, checksum and fallback. Commercial video use does not imply redistribution rights. Exclude secrets, caches, renders and restricted raw media from Git; retain retrieval instructions. Do not claim reproducibility until assets are restored and preview tested.

## Skill routing
See [capability map](skill-selection.md). Read actual SKILL.md before using a skill; state selection and reasons. Missing provider keys are not missing skills. Keep Hyperframes/OpenMontage experiments isolated per AGENTS.md.

## QA and handoff
Check opening, all transitions, representative shots, longest scenes and ending at mobile size; listen to dialogue and ducking in real time. Verify captions and asset licenses. Report actual tests, failures, costs and pending checks. Never promise views. Do not render full video or tag a final reference before approval.

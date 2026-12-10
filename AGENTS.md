# Agent Routing & Project Rules

## 1. Slot Reuse
- Always reuse existing template slots (`AV-YT-Long-en`, `AV-YT-Short-hi`, `PC-YT-Long-en`) following `<Channel>-<Platform>-<Format>-<Language>` rather than creating duplicate compositions in `src/Root.tsx`.

## 2. Slot Paths
- Store script and timing inputs in `public/data/<slug>/` (`script.json`, `transcript.txt`).
- Store audio in `public/audio/<slug>/` (`voiceover.*`, `bgm.mp3`).

## 3. Resource & Type Safety
- Always pass `--concurrency=2` to `npx remotion render` (for 8 GB RAM machines).
- Always run `npx tsc --noEmit` after editing any `.ts` or `.tsx` files.

## 4. Auto-Selection Policy ("Use Whichever Skill Is Best")
Whenever a prompt asks to pick the best skill(s) for the content, evaluate the task against the routing table below and **briefly state which skill(s) you selected and why before editing any files**:

| Task / Content Type | Selected Skill(s) | Output / Scope |
| :--- | :--- | :--- |
| **Hooks, Retention Beats & Script Drafting (`script.json`)** | `social-media-skills` (`hook-generator`, `content-matrix`) | `public/data/<slug>/script.json` |
| **Standard Channel Videos (`AV-*`, `PC-*`)** | `remotion-dev/skills` + `video-shotcraft` | `src/videos/<slug>/` |
| **Standalone HTML/CSS/UI Demos** | `hyperframes` | `experiments/hyperframes/<topic>/` (never inside `src/`) |
| **External Video Clips, B-Roll Downloading, or Multi-Asset Assembly** | `OpenMontage` | `experiments/openmontage/<topic>/` |
| **Voiceover Synthesis or Multi-Language Dubbing** | `elevenlabs` skills (`text-to-speech`, `dubbing`) | `public/audio/<slug>/` |
| **Audio Normalization, Trimming, Format Conversion, or Local Captions** | `ffmpeg` skill | `public/audio/<slug>/` or `experiments/` |

## 5. Shared production workflow
- For video production, read `docs/workflows/README.md`, `docs/workflows/common/production-pipeline.md` and the requested slot's `WORKFLOW.md` if present.
- Use `.agents/skills/video-production/SKILL.md` to orchestrate existing shared skills. Never install separate copies per slot.
- Prefer local/free resources; verify licenses and provider terms; no paid calls without approval.
- Preserve supplied narration, unrelated slots and user changes. Stop at preview unless full render is explicitly approved.

- All public/ production inputs and outputs are local-only. On a fresh clone run `node scripts/init-local-video-data.mjs` before type checking; never overwrite existing local data. Replace starter placeholders with real inputs before preview/render. Never force-add private production files.

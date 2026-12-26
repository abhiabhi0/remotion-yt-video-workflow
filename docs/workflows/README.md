# Universal video production workflow

All AV formats follow the [spiritual editorial guide](common/spiritual-editorial.md), including [English Shorts](AV-YT-Short-en/WORKFLOW.md).

**Mandatory Desire Hook:** Before creating or revising any narration/script, read `.agents/skills/desire-hook/SKILL.md` and apply its audience-outcome, relatable-character, candidate selection, curiosity and payoff rules in the requested language. Apply to every slot and standalone script request. Preserve approved narration or supplied voiceover; enhance visual hooks only unless rewriting is authorized. For narration-only/TTS requests output only the finished narration.

Start with `.agents/skills/video-production/SKILL.md`, [shared pipeline](common/production-pipeline.md) and [skill selection](common/skill-selection.md). Universal skills serve every channel, subject, format and language; the slot guide changes direction, not tool availability.

| Slot | Workflow | Direction |
|---|---|---|
| AV-YT-Long-en | [Spiritual documentary](AV-YT-Long-en/WORKFLOW.md) | Cinematic English long-form |
| AV-YT-Short-hi | [Hindi spiritual short](AV-YT-Short-hi/WORKFLOW.md) | Vertical Hindi |
| PC-YT-Long-en | [Technical education](PC-YT-Long-en/WORKFLOW.md) | Verified technical concepts and animations |

## Shared skill entry points

- `video-production`: whole process
- `research-and-verification`: trusted claims, cited sources, technical tests and scripture accuracy
- `instructional-storytelling`: narration strategy and viewer comprehension
- `visual-explanation-design`: reusable diagrams, cinematic language, time-based visual teaching
- `production-quality-gates`: content, rights, audio, visual and build QA

These five orchestrate existing skill packages including `remotion-best-practices`, `video-shotcraft`, `motion-graphics`, `beautiful-mermaid`, `manim-composer`, `d3-viz`, `threejs-animation`, `ffmpeg`, `yt-package` and others. No duplicate copies are required.

For any project (`<project>/<video>`, e.g. `av-gita-02/long-en`, `av-gita-02/short-hi-01`, `pc-lru-cache/long-en`), supply topic, audience, approved narration/voiceover (if available), expected format and any cost limits. Scaffold new videos with `npm run new -- <project>/<video>` (never overwrites existing projects), and ask for preview-ready scenes (`npm run preview -- <project>/<video>`), not final render.

Keep main shared; develop on branches, archive approved videos using tags and a reproducible local asset inventory. An annotated tag on a code-only commit cannot restore ignored private media.

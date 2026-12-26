---
name: video-production
description: "Universal zero-cost-first orchestration for AV and PC videos, Shorts and long-form: verified storytelling, accurate visualization, synchronized Remotion scenes, QA and preview approval."
---

**Mandatory Desire Hook:** Before creating or revising any narration/script, read `.agents/skills/desire-hook/SKILL.md` and apply its audience-outcome, relatable-character, candidate selection, curiosity and payoff rules in the requested language. Apply to every slot and standalone script request. Preserve approved narration or supplied voiceover; enhance visual hooks only unless rewriting is authorized. For narration-only/TTS requests output only the finished narration.


# Universal video production

For spiritual content, follow the [spiritual editorial guide](../../../docs/workflows/common/spiritual-editorial.md). Apply the six checks before new production, then review the preview and use available results to plan the next test.

Invoke this skill for **any** video in the repository. All disciplines share the same skills and quality contract. Slots are configuration/creative direction, not separate skill installations.

1. Read `AGENTS.md`, `README.md`, `docs/workflows/README.md`, the shared pipeline and routing map.
2. Identify requested `<project>/<video>` path (e.g. `av-gita-02/long-en`, `av-gita-02/short-hi-01`, `pc-lru-cache/long-en`). If creating a new video, run `npm run new -- <project>/<video>`. Inspect `public/<project>/<video>/config.json`, `src/projects/<project>/<video>/`, and audio/asset availability. Work exclusively within the selected project's scope unless shared changes are explicitly required. Do not modify other projects.
3. Choose applicable skills; read their `SKILL.md` and state why they were chosen. Always use `research-and-verification` for new claims and `visual-explanation-design` for new scenes; use `instructional-storytelling` only when creating/revising narration.
4. If voiceover is supplied or previously approved, **preserve it**. Probe its exact duration and align actual transcript/word timestamps (`npm run timestamps -- <project>/<video>`), manually checking technical names, Hindi and Sanskrit.
5. Plan a beat-by-beat visual explanation: concept, evidence, readable labels, changing system/story states, shots, camera, timing, audio and zero-cost asset fallbacks. Use `video-shotcraft` and relevant installed visualization/motion skills. Every domain may use any visual skill when appropriate.
6. Implement in `src/projects/<project>/<video>/` (or via `src/templates/`) using existing shared React components (`src/components/`), deterministic frame-based Remotion animation and verified media. Run `npm run registry` if adding custom `index.tsx` entrypoints. Never copy skill folders per channel or modify unrelated project content.
7. Use `production-quality-gates`. Run real tests where possible; distinguish passed from not-run; report accuracy/rights/technical/visual/audio/timing issues.
8. Stop at **Remotion Studio preview** (`npm run preview -- <project>/<video>`). Full video render (`npm run render -- <project>/<video>`), publishing, and approved-video tags occur only after explicit user approval. Provide preview command, changed files, chosen skills and honest validation status.

**Priority:** existing local media and free native graphics -> licensed stock/public domain with provenance -> optional free provider when available -> user-approved paid API. Do not retry provider errors indefinitely. Preserve secrets and keep local production assets out of Git.

For slot direction read `docs/workflows/AV-YT-Long-en/WORKFLOW.md`, `docs/workflows/AV-YT-Short-hi/WORKFLOW.md` or `docs/workflows/PC-YT-Long-en/WORKFLOW.md`. The technical recipes are reference methods, not separate channel-scoped skills.

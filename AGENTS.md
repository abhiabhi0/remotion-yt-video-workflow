# Agent Routing & Project Rules

**All spiritual videos and Shorts, in every language**, must follow [the spiritual editorial guide](docs/workflows/common/spiritual-editorial.md). Check audience, click appeal, opening promise, progression, lived experience and payoff before new production. Verify mobile visuals and sound at preview. Use available analytics to inform the next brief. Apply only the relevant stages for partial requests.

**Mandatory Desire Hook:** Before creating or revising any narration/script, read `.agents/skills/desire-hook/SKILL.md` and apply its audience-outcome, relatable-character, candidate selection, curiosity and payoff rules in the requested language. Apply to every slot and standalone script request. Preserve approved narration or supplied voiceover; enhance visual hooks only unless rewriting is authorized. For narration-only/TTS requests output only the finished narration.

## 1. One shared skill library
- All video work begins with `.agents/skills/video-production/SKILL.md` and `docs/workflows/common/production-pipeline.md`.
- Universal skills `research-and-verification`, `instructional-storytelling`, `visual-explanation-design` and `production-quality-gates` apply to **both AV spiritual and PC technical** videos.
- Select existing specialist skills based on content from `docs/workflows/common/skill-selection.md`. Read selected `SKILL.md` files. **Do not duplicate skills by channel**, mass-install redundant aliases or assume an optional API/library is configured.
- Slot workflows provide direction, not exclusive capability access. State skill choices and reasons before editing.

## 2. Slot and data isolation
- Preserve unrendered Shorts, including untracked scene files, registrations and local assets. Never repurpose or overwrite an existing draft for a new video. Check the working tree first and keep new scenes separate.
- Reuse `AV-YT-Long-en`, `AV-YT-Short-hi`, `PC-YT-Long-en` following `<Channel>-<Platform>-<Format>-<Language>`. Never create duplicate registrations in `src/Root.tsx`.
- Store production data in `public/data/<slug>/` (`script.json`, `transcript.txt`, timestamps as supported); audio in `public/audio/<slug>/` (`voiceover.*`, optional `bgm.mp3`).
- Inspect actual script schema, composition, media availability and slot guide before changing anything. Preserve approved narration, unrelated slots and local changes.
- Source truth: official technical materials, checked code, original scripture/translation and qualified historical sources. Distinguish empirical fact, interpretation, fictional reconstruction and spiritual belief.

## 3. Capability routing
- For future videos consult the shared routing guide for Cinetic, Reanimate, Motionmaxxing, Librosa and WhisperX. Apply selectively. Example projects and upstream render instructions never override slot isolation or preview approval.
- Bang Motion (Codex + Antigravity): read `.agents/skills/bang-motion/SKILL.md` for continuous-camera explainers, opener motion, kinetic typography and anti-slideshow direction. Its upstream format is browser HTML; adapt the animation ideas into frame-driven Remotion. Keep HTML prototypes in `experiments/` and stop before render approval.\n- Hooks/scripts: `instructional-storytelling` + `yt-script`, `hook-generator`, `content-matrix`.
- Visual direction: `visual-explanation-design`, `video-shotcraft`, `visual-style`; implementation: `remotion-best-practices`, `motion-graphics`, optional visualizers from shared map.
- Audio: `speech-to-text`, `text-to-speech` only if needed, `ffmpeg`, `remotion-captions`; do not regenerate approved audio.
- Standalone Hyperframes/OpenMontage experiments stay in `experiments/`, never imported directly into `src/` without adapting/reviewing their code and rights.
- QA: `production-quality-gates` and existing tests/preview tooling.

## 4. Build, cost and release
- On a fresh clone run `node scripts/init-local-video-data.mjs`; it must not overwrite real production data.
- Run `npx tsc --noEmit` after TS/TSX changes; report exact results. For 8 GB RAM machines use `--concurrency=2` on renders.
- Prefer local/free materials; verify commercial licenses and provider availability; no paid calls without explicit approval.
- Full renders, publishing, archive tags and overwriting approved assets **require explicit approval after preview**.
- Keep ignored `public/` data, audio, renders, private media, provider keys and copyrighted downloads out of Git. Record asset retrieval for reproducibility.
- Exception: reusable generated artwork lives in `public/images/shared/`, with a visual catalog and provenance/checksum manifest, and may be committed. All workflows should search and reuse this common library first. Keep old draft paths working; `node scripts/shared-images.mjs --restore-legacy` restores missing compatibility copies without overwriting local assets.

---
name: production-quality-gates
description: Independently audit facts, copyright, timing, visual clarity, accessibility, and build health before preview and approved release.
---

**Mandatory Desire Hook:** Before creating or revising any narration/script, read `.agents/skills/desire-hook/SKILL.md` and apply its audience-outcome, relatable-character, candidate selection, curiosity and payoff rules in the requested language. Apply to every slot and standalone script request. Preserve approved narration or supplied voiceover; enhance visual hooks only unless rewriting is authorized. For narration-only/TTS requests output only the finished narration.


# Production quality gates

For spiritual content, follow the [spiritual editorial guide](../../../docs/workflows/common/spiritual-editorial.md). Report promise and payoff timestamps, mobile readability, listening checks and measured mix levels separately. Mark missing evidence untested.

Apply to spiritual, technical, Hindi, English, long-form and Shorts without different standards for factual honesty.

## Required gates
1. **Content**: inspect claim ledger, quotations, translations, attribution and sensitive claims. Check technical examples with tests when possible. Do not treat beliefs and interpretations as verified empirical results.
2. **Timeline**: inspect actual audio duration, word timestamps, gaps, scene offsets, caption overlaps, pacing, silent segments, transition boundaries and final frame. Never estimate exact word timings from script length.
3. **Assets and rights**: manifest `source URL, author, license, attribution, permission to redistribute, local path, fallback`; check that no restricted downloaded media or API credentials are committed.
4. **Visual**: inspect opening, longest scene, busiest overlay, extreme aspect-ratio crop, transitions, end card and representative frames; check legibility at phone scale and source labels.
5. **Motion**: motion must be deterministic in Remotion frames, reproducible, readable and non-distracting; no seizure-inducing strobe.
6. **Audio**: listen to opening, transitions, speech, music ducking, silence, peak clipping and ending; report listening checks separately from waveform/loudness checks.
7. **Build**: run `npx tsc --noEmit` after changing TS/TSX; report results exactly. Validate referenced paths before preview.
8. **Release gate**: stop at Studio preview. Full render, publish, video tagging or replacing production assets require approval. Report failed/incomplete checks truthfully.

Produce `QA.md` (kept with local production artifacts unless user requests publishing): tests run, actual commands, passed/failed/not-run, frames reviewed, citations checked, rights and blockers. Never claim a passing render if only static inspection was done. Use existing `video-understand`, `video-toolkit`, `ffmpeg`, `playwright-recording`, and `remotion-best-practices` as appropriate.

## Desire Hook QA
Verify the opening promise is truthful, relatable and fulfilled; check re-hooks for relevance, and confirm approved audio was preserved.

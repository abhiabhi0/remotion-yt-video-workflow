# AV-YT-Short-hi — Hindi spiritual short

Follow the [spiritual editorial guide](../common/spiritual-editorial.md). Use natural spoken Hindi for one familiar moment and one discovery. Check the first frame muted and verify Devanagari captions at phone size.

**Mandatory Desire Hook:** Before creating or revising any narration/script, read `.agents/skills/desire-hook/SKILL.md` and apply its audience-outcome, relatable-character, candidate selection, curiosity and payoff rules in the requested language. Apply to every slot and standalone script request. Preserve approved narration or supplied voiceover; enhance visual hooks only unless rewriting is authorized. For narration-only/TTS requests output only the finished narration.

Follow [shared pipeline](../common/production-pipeline.md) and use the **same shared skills** as any other slot. Reuse `BookShort` / `AV-YT-Short-hi`, vertical 1080x1920; inspect `src/Root.tsx` and the actual slot schema before implementation.

## Content and style

- Lead with one authentic question, verse, narrative moment or grounded insight. Avoid fear-based clickbait and unverifiable miracle claims.
- Verify scripture text, pronunciation, speaker, original source, translation and cultural context. Identify modern interpretation, storytelling or dramatization explicitly.
- Narration may be Hindi, Sanskrit and English terms; proofread Devanagari display and Hindi captions manually. Avoid on-screen transliteration that changes meaning.
- Design for phone viewing: visually readable captions, safe margins for platform UI, a single emphasis per beat and a purposeful opening.
- Use the visual grammar from `visual-explanation-design`: citation/verse cards, symbolic diagrams, temporal sequences, illustrative scenes or licensed human-scale footage, depending on what aids understanding.
- Avoid repetitive sparkles/particles, oversaturated deity images and rapid cuts during contemplative passages. Keep visuals respectful but not monotonous.
- Use approved narration/audio exactly, transcribe for precise timestamps, duck optional music and preserve deliberate pauses.

## Routing

Start at `video-production` -> `research-and-verification` -> `instructional-storytelling` when writing narration -> `visual-explanation-design` -> `video-shotcraft` / `visual-style` / `remotion-best-practices` -> `production-quality-gates`. For existing approved audio skip script rewriting. Use `video-asset-sources`, `ffmpeg`, `remotion-captions`, `yt-package`, `yt-chapters`, `youtube-thumbnail` as needed.

Stop at Remotion Studio preview and report QA. Do not render full video without explicit approval.

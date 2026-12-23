---
name: instructional-storytelling
description: Turn verified material into engaging, audience-aware narration with clear conceptual progression for both spiritual and software engineering videos.
---

# Instructional storytelling

For spiritual content, follow the [spiritual editorial guide](../../../docs/workflows/common/spiritual-editorial.md). Map each beat to a new discovery. Introduce a lived example early, explain the teaching in context and return to the example.

Use this skill before storyboarding when new narration, restructuring, analogies or viewer-retention improvements are requested.

1. Define audience prior knowledge, single core question, promised takeaway, and a one-sentence teaching thesis.
2. Select the narrative structure by subject:
   - Problem-solving: stakes -> intuitive failure -> mechanism -> worked example -> tradeoffs -> takeaway.
   - Spiritual/philosophical: lived experience -> question -> authentic source/context -> interpretation -> reflective application -> grounded close.
   - Tutorial: goal -> prerequisites -> demonstration -> why it works -> common mistakes -> summary.
3. Explain difficult ideas in layers: observation, intuition, precise model, small concrete example, edge cases. Never replace correctness with dramatic analogy.
4. Use hooks that accurately promise what the video delivers. Avoid misleading certainty or ungrounded claims.
5. Prefer narration-first: natural speech, short clear sentences, deliberate pauses, pronunciation notes and no stage directions spoken by TTS.
6. Make every scene answer a viewer question or change the viewer's model; remove repetition and filler. Do not enforce an arbitrary shot count.
7. For technical topics, specify failures, recovery, consistency and costs where relevant. For spiritual topics, give historical context and distinguish textual teaching from personal interpretation.
8. Emit a storyboard-ready beat outline: `beat ID | narration span | learning purpose | likely confusion | visual evidence | emotional/pacing note`. Do not invent accurate timings when no actual voiceover is available.
9. If voiceover is already approved, treat it as immutable; propose optional edits in a separate review, do not change its spoken content.

Use existing `yt-script`, `hook-generator`, `content-matrix` and `yt-retention` where applicable. Continue with `visual-explanation-design` and `video-shotcraft`.

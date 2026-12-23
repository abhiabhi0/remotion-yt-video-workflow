---
name: visual-explanation-design
description: Choose accurate, memorable visuals and animation techniques for any narrated educational, cultural or spiritual Remotion video.
---

# Visual explanation design

For spiritual content, follow the [spiritual editorial guide](../../../docs/workflows/common/spiritual-editorial.md). Carry the packaging motif into the opening. Test the first frame muted on a phone and identify what each visual change teaches.

Use after content verification and narration beats. Choose the visual *grammar* from the idea rather than the channel.

## Reusable visual grammar
- **Structure**: labeled node-and-edge diagrams for systems, lineages, philosophical schools, relationships or dependencies.
- **Sequence**: ordered lifelines for service calls, narrated historical sequences, ritual steps or causal processes; label reconstructions.
- **State**: state machines for software behavior, processes, changing perspectives or choices; avoid asserting that subjective mental states have objective mechanics.
- **Transformation**: before/after, migrations, algorithm mutations, reinterpretation of a metaphor.
- **Scale and comparison**: evidence-based charts for measurements and side-by-side cards for interpretations or architectural options. Do not fabricate numerical quantities.
- **Time**: timelines for request ordering, traditions, chronology and narrative progression.
- **Spatial**: maps, camera parallax, layered SVG and isometric views when location/space truly matters.
- **Textual evidence**: citation cards, syntax-highlighted code, original-language quotations, translations, citations and annotation.
- **Atmosphere**: licensed B-roll, textures, ambience and cinematic framing when it advances the meaning rather than filling time.

## Per-shot requirements
Record `beat, spoken start/end, key insight, medium, entities/labels, motion, framing, evidence/source, asset rights, fallback, QA check`. Use actual word-level timings when available and align animation to content beats.

## Selection and constraints
1. Prefer SVG/React/Remotion for precise diagrams, labels, code and data. Use existing skills `beautiful-mermaid`, `d3-viz`, `manim-composer`, `motion-graphics`, `remotion-best-practices`, `threejs-animation`, `synthetic-screen-recording` as needed.
2. Prefer human-scale cinematic photography or licensed footage for emotional and historical atmosphere, not fake documentary evidence. Generated art is illustrative, not a primary historical source.
3. Build visual continuity with reusable named entities, consistent layouts/colors and deliberate reveal order. Avoid static slide after slide and purposeless effects.
4. Ensure mobile legibility, accessible contrast, high-quality subtitles and motion restraint. Never overstate scientific validation of spiritual beliefs.
5. For technical implementations see `docs/workflows/PC-YT-Long-en/technical-visualization.md`; for contemplative scenes see the requested AV slot guide.
6. Record local zero-cost fallbacks before attempting optional paid or unavailable generators.
7. Output storyboard and asset plan compatible with the **inspected actual slot schema**; never guess `script.json` fields.

Continue with `video-shotcraft`, `remotion-best-practices`, `video-production` and QA.

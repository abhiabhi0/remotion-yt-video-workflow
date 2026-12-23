# Shared video production pipeline

For all spiritual projects use the [spiritual editorial guide](spiritual-editorial.md) at briefing, before asset creation, at preview and when reviewing published results.

**Mandatory Desire Hook:** Before creating or revising any narration/script, read `.agents/skills/desire-hook/SKILL.md` and apply its audience-outcome, relatable-character, candidate selection, curiosity and payoff rules in the requested language. Apply to every slot and standalone script request. Preserve approved narration or supplied voiceover; enhance visual hooks only unless rewriting is authorized. For narration-only/TTS requests output only the finished narration.

Use one universal process for **technical, spiritual, educational, historical and creative videos**, at any aspect ratio or language. Slot-specific guides specify creative direction only. The canonical shared skill library is `.agents/skills/`.

| Gate | What the agent does | Output |
|---|---|---|
| 1. Sources | Invoke `research-and-verification` to validate claims/quotes, official specifications or scripture and interpretation | Claim ledger and corrections |
| 2. Teaching | Invoke `desire-hook` and `instructional-storytelling` when creating or revising narration, before audio; structure the audience's learning journey | Narration + beat outline |
| 3. Audio | Preserve supplied voiceover. Probe real duration and transcribe/align words (Whisper/local where available); review uncertain terms and names | `transcript.txt`, word/sentence timestamps |
| 4. Direction | Invoke `visual-explanation-design` to select appropriate visual grammar, art direction and pacing | Visual direction and evidence-linked storyboard |
| 5. Shots | Use `video-shotcraft` and selected visualization/animation skills; plan assets, camera, motion, sound, timing and fallbacks | Shot plan compatible with inspected `script.json` |
| 6. Media | Prefer native SVG/React/Remotion, existing files, local media, licensed stock. Verify licenses and attribution | Asset manifest with provenance |
| 7. Implement | Reuse existing channel/format slot, shared components and frame-based animation. Preserve approved audio and unrelated changes | Preview-ready composition |
| 8. Review | Invoke `production-quality-gates` for sources, animation, audio, timings, licensing, accessibility, build and sample-frame inspection | Honest QA report |
| 9. Approval | Preview in Remotion Studio and ask for approval of final version | **Hard gate: stop before full render** |
| 10. Release | Only after explicit approval: render with reasonable concurrency, verify export, package metadata, archive approved reference | MP4 outside Git; title/chapters/thumbnail; tagged snapshot |

## Required operational rules

- Reuse generated artwork from [the shared image library](../../../public/images/shared/README.md) across all workflows. Its catalog and provenance manifest are Git-trackable; other production media remains local-only. Use `staticFile('images/shared/<collection>/<filename>')` for new scenes. Run `node scripts/shared-images.mjs --restore-legacy` on fresh clones when working with older image paths.

- For new work, consider WhisperX for speech and Librosa for music at gate 3, Cinetic and Reanimate at gates 4–5 and Motionmaxxing at gate 8. Follow the shared routing guide. Preserve existing drafts and their timings unless the user requests edits.

- Inspect `AGENTS.md`, `README.md`, the requested slot code and `script.json` before editing. The slot schemas can differ.
- Local-only production data is under `public/`. Never force-add that data, secrets, copyrighted media without redistribution rights, render outputs, or private inputs to Git.
- Run `npm ci` if required; for fresh clones run `node scripts/init-local-video-data.mjs` without overwriting actual assets. For TS/TSX edits run `npx tsc --noEmit`.
- Use `ffprobe` for actual audio duration, not word-count estimates; derive contiguous frame ranges with no gaps. Prefer word-level timestamps.
- Preview: `npm run dev -- --force-new --port=3005`. For approved 1080p output: `npx remotion render <CompositionId> out/<slug>-1080p.mp4 --crf=18 --scale=1 --concurrency=2`.
- Check opening, transitions, busy frames, longest scenes, end, captions, mobile legibility, pronunciation, audio ducking, silence and local fallback assets.
- After reviewing failed provider calls, use zero-cost alternatives rather than paid calls or repeated failed requests. Track source URL, author, license, attribution, redistribution rights, file path and fallback.
- If narration is already approved, preserve it. Propose content corrections separately; don't silently regenerate it.
- Report what actually passed, failed or was not run. Approval is required before final render, publishing or final-video tagging.
- Video tags alone cannot reproduce ignored local media; record the asset retrieval/backup instructions.

See [skill routing](skill-selection.md) and the common `video-production` skill for detailed orchestration.

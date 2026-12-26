# Preview QA — one consciousness

Status: Studio preview ready. Full video export and publication have not been performed.

## Content and preservation

- 29 supplied paragraphs / 451 words preserved in order. SHA-256 checks verify that script.txt and voiceover.wav still match the immutable inputs recorded during alignment.
- Original narration, audio, existing untracked drafts and unrelated source edits were not overwritten. The only existing source edited for this task is the long-form registration in src/Root.tsx. Episode code is isolated in OneConsciousness.
- The repository's non-overwriting initializer supplied missing JSON placeholders needed to compile existing imports. These placeholders do not reconstruct absent earlier production media and are not represented as finished videos.
- Source review is in claims.md. All imagery is illustrative. Existing shared artwork was searched; no painted asset was repurposed.

## Build and timing

- `npx tsc --noEmit`: final run passed, exit 0, no diagnostics. An intermediate unsupported audio prop was removed before this result.
- `node scripts/audit-one-consciousness.mjs`: passed input hashes, transcript identity, monotonic word/paragraph times and contiguous frame boundaries.
- ffprobe: 224.179048 seconds, 44.1 kHz mono PCM. Composition: 1920×1080, 30 fps, 6,726 frames. The last composition frame is 224.1667 seconds; no speech is trimmed.
- Local cached faster-whisper small.en produced the actual timestamps. One recognition substitution, “experiences” for “experience is” around 166.22 s, was mapped to the approved wording and explicitly flagged in alignment-review.json. The two words share the recognized span; their individual boundary is approximate.
- Supplied WAV and TXT remain outside Git. New local transcript, timeline, captions JSON/SRT, script.json, claims, shot plan and manifests are under the episode data folder.

## Visual and runtime checks

- Representative stills rendered at half resolution, including opening, object close-ups, folded contour, separation, the eye reveal, observer/flower, concealment, return and final frame. See out/one-consciousness-preview/contact-sheet.jpg.
- Fixed a dark texture overlay, mountain hatching outside its silhouette, camera-cropped labels and a stray ordinary-object mark in the eye reveal.
- Optional caption frame inspected at 150 seconds; readable within the frame. Captions default off to preserve the visual composition; an SRT is supplied separately.
- The actual Studio page was opened and sought to the reveal. A real click on Play advanced from frame 0 through frame 276, with no error overlay or console errors. Browser audio policy required the physical player click; the programmatic Play tool alone did not advance initially.
- Preview playback was observed around 25.5 fps in the embedded browser. This is not a measurement of final export cadence. Export is deterministic frame-by-frame; use concurrency 2 after approval.
- Studio uses the existing LongBookVideo registration; no duplicate slot was registered. A nonblocking “Can't save default props” notice remains in the inspector; source editing and preview playback work. Do not rely on the inspector to persist prop edits.

## Audio

- Original voiceover measured −27.59 LUFS integrated, −8.16 dBTP. Timeline gain of 2.2 (+6.85 dB) measured −20.73 LUFS and −1.31 dBTP in FFmpeg. No compressor, pitch shift, trim, rewrite or file replacement is applied.
- Optional existing drone is disabled by default and has not been newly auditioned. Its recorded CC0 provenance remains in the existing audio manifest.
- A 29-second listening-check WAV covers opening, pivot, the alignment correction and closing. The tool environment did not expose audible input to the reviewing model, so subjective listening/pronunciation QA remains for the creator. Waveform measurements and transcription are not claimed as listening.

## Approval and reproduction

Preview: http://localhost:3001/LongBookVideo (server left running). Press Play. Restart if needed with `npx remotion studio src/index.ts --port=3005`, then open /LongBookVideo on that port.

The video-production skill and repository rules require explicit approval after preview before a full MP4 render. No full render, publishing, tag, commit, push or paid provider call has occurred.

After approval: `npx remotion render src/index.ts LongBookVideo out/one-consciousness-1080p.mp4 --crf=18 --scale=1 --concurrency=2`. This path is an intended export, not an existing file.

---
name: whisperx
description: Align local voiceovers to word timestamps for captions or scene cues when existing timestamps are missing or unreliable. Supports English and Hindi narration with manual review for mixed languages and Sanskrit.
---

# Local narration alignment

1. Inspect the target slot, approved transcript, existing timings and audio duration. Reuse accepted timings. Keep all draft scenes, voiceovers and production files intact.
2. From the repository root check `.venv-video-tools/Scripts/whisperx.exe --help` and ffprobe. Models may need a first-use download. Check their licenses and disk space. Avoid diarization for solo narration.
3. Run in a fresh temporary directory. Use the actual audio path and spoken language. For English use en and for Hindi use hi.

```powershell
$review = New-Item -ItemType Directory -Path (Join-Path $env:TEMP ([guid]::NewGuid().ToString()))
.venv-video-tools/Scripts/whisperx.exe $audio --language hi --model small --device cpu --compute_type int8 --batch_size 1 --output_format json --output_dir $review.FullName
```

4. Check word_segments or segments[].words against the approved text and audio. Flag missing times, overlaps, out-of-range endpoints, names, code terms and Sanskrit. Preserve spelling and never substitute automatic transcription for approved narration. If alignment fails, report segment-level precision or use the existing local Whisper workflow.
5. Convert verified seconds to frame boundaries using the composition fps. Review in Studio before adopting new cues. Never overwrite accepted timing files or render as part of analysis.

Source [WhisperX](https://github.com/m-bain/whisperX). This project guide uses the local CLI.

# Music preview · anger-hi

[Open BookShort](http://localhost:3005/BookShort) · 1080 × 1920 · 30 fps · 1,193 frames

The current mix replaces the voice-only state described in the earlier QA. The original narration stays at unity with no processing. A separate, muted-by-toggle music track runs continuously outside the shot sequences. Set hasBgm to false to audition the voice alone. The cue is specific to anger-hi.

The quiet opening tone returns under the wildflower. The low register was softened around 98 Hz and the louder notes were reduced around the doubt, answer and final reminder. Music fades out before the WAV ends. Source, file hashes and local preparation instructions are in CREDITS.json.

| FFmpeg measurement | Result |
|---|---|
| Voice | −21.9 LUFS |
| Music | −36.9 LUFS |
| Combined at unity | −21.8 LUFS, −5.0 dBTP |

The full 1× Studio playback had both tracks running to 39.760 s with no mid-pass waiting, seeking or pause. Listened through the stereo bus capture and checked it against the expected sum. All 147 spoken words remained clear. All stock videos remained muted. The voiceover, script and both visual and caption plan hashes are unchanged. No physical phone or final encode was tested.

Episode TypeScript and ESLint passed. Repository TypeScript exited 2 with six existing PC-YT-Long-en diagnostics from missing script.json and implicit parameter types. Standalone BookShort lint reported the existing LegacyBookShort from-zero issue at line 254. No final render or commit.

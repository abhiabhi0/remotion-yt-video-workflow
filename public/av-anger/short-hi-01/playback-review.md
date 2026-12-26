# Independent Studio playback review · anger-hi

[Open BookShort](http://localhost:3005/BookShort) · 1080 × 1920 · 30 fps · 1,193 frames · 18 shots

This follows the original Stage 3 QA. The live shot and caption plans supersede earlier planning notes about crops, cue count, working clips and the closing flower. The approved script, voiceover and three original timing files retain their previous SHA-256 hashes.

## Editorial decisions

- **H01–H05.** The open hand above the clenched fist communicates the contradiction with sound off. The spoken line provides context without a second headline. Extended the shadow down to the split so the sunlit rug no longer forms a bright strip under the caption. Kept the cuts to joined palms, reading, phone and the full-frame fist on गुस्सा.
- **H06.** The simulated right-side controls overlapped the brow and palm. Moved the crop centre from 0.718 to 0.783. Kept the unbroken bow through मुझमें क्या बदला? After an intermittent delayed seek into the large 25 fps file, made a 6.55 MB muted 30 fps excerpt of the same take. Its 169 frames start at original 6.2 s. The ledger records the original hash and conversion. The English asset stays intact.
- **H07–H09.** Kept both full archival photographs, the page turn and the answer in indirect speech. श्री अरविंदो appears exactly once. The lead-in stays visible when बेतुका है। lands, directing the rejection at the premise that one must be perfect before beginning.
- **H10–H14.** Increased contrast above the bright amber lamp rim. Kept the wick, returning thumbs, resting phone on बचना and aarti. These show sustained aspiration, declining to act on the impulse and asking for help. Set C27 and C28 on one line each so the Hindi phrases read together. The text stays fixed across the phone cut.
- **H15–H18.** The returning meditation and fist give the open hands their meaning. Moved the wildflower clear of the engagement rail by shifting the crop centre from 0.38 to 0.407. Let उन कमियों को stay visible for 41 frames instead of 17 as दूर करना भी arrives at f1108. C38 absorbs C39 and the final cue keeps its original C40 identifier. The full last thought stays through f1192. The real flower remains in motion until the platform replay returns to meditation.

## Playback findings

Tested the running Studio composition in Chrome at 1×. Reviewed the opening muted, captured moving playback samples across all shots, rechecked selected frames by seeking and listened to the browser audio capture. Simulated top, bottom and right-side Shorts controls over portrait captures. The interface simulation does not cover every phone or app configuration.

The writing portrait and resting phone initially missed readiness on their first frames. Studio also kept previous videos decoding after they went off screen. The picture track now prepares stills 12 frames ahead and videos 24 frames ahead. It releases previous media while retaining timeline entries. The voice stays mounted independently at unity.

| Check | Result |
|---|---|
| Picture and caption timelines | Both contiguous over [0,1193). All 15 active files and the unused fallback matched their ledger hashes. |
| Browser text | All 147 words in exact order. 46 original phrases, 39 display cues, 50 rows and 15 planned accents. All sampled visible text matched the cue plan. No internal instructions, labels or broken Hindi clusters seen. |
| Type bounds | Measured x189–821 and y197–1471 in composition pixels, within x80–930 and y180–1480. |
| Loaded media | The peak number of concurrently playing stock videos fell from six to one. Every shot was ready at its observed entry, including H06 at f240. No video drops registered inside H06. |
| Live cadence | The final pass sampled 1,180 distinct positions out of 1,193. Browser counters increased by two dropped video frames within H04 and one within H17. No sustained freeze seen. The Studio audio element clock was about 57 ms ahead of the sampled timeline at the median. This includes browser scheduling and output buffering. Kept the approved frame timing. |
| Audio | The voice played to 39.760 s without mid-pass waiting, seeks or pauses. No lost syllables heard. All observed stock video elements were muted. The browser output matched the WAV at one fixed recording offset across all 382 complete 100 ms windows above −40 dB RMS, minimum normalized correlation 0.994. Source loudness −21.9 LUFS, true peak −5.0 dBTP. No level change, score or effects. |

## Engineering checks and limits

- Episode-only TypeScript with project options passed. ESLint for AngerHi and src/Root.tsx passed.
- npx tsc --noEmit exited 2. The unrelated PC-YT-Long-en slot has two TS2307 missing script.json errors and four TS7006 implicit parameter errors in scenes/constants.ts and TechLongComposition.tsx.
- npm run lint exited 1. Existing issues are BookShort.tsx line 253 in LegacyBookShort and unused title and subtitle in PC-YT-Long-en/CacheStampede/components/Stage.tsx lines 31–32.
- Physical phone speakers, the actual YouTube app, audience retention and final encoded playback were not tested. No final render, publishing, commit or push.

Changes are confined to AngerHiEpisode.tsx, AngerHiCaptions.tsx, the episode shot plan, caption plan, credits, muted regret working clip and this report. Studio remains the review point.

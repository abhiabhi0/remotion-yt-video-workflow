# Antigravity production prompt · AV-YT-Long-en

Implement a new English Remotion episode in this workspace through Studio preview. Working title **Why Can’t We Just Be?** The viewer is curious about Indian philosophy and knows the feeling of reaching for a phone before getting out of bed. Let that familiar impulse carry the whole argument. Give the film the intimacy of a contemporary Indian essay on nonduality, with a modern Neo-Vedanta design sensibility. Treat Neo-Vedanta as art direction. Avoid assigning Maharaj a historical category on that basis.

## Protect the project

1. Run `git status --short`. Read AGENTS.md, README.md, `.agents/skills/video-production/SKILL.md`, `docs/workflows/common/production-pipeline.md`, the common skill-selection guide and `docs/workflows/AV-YT-Long-en/WORKFLOW.md`. Inspect src/Root.tsx and the current episode before editing. State your skill choices and reasons. Then implement, test and preview.
2. Use `public/data/AV-YT-Long-en/script.txt` as the approved wording and `public/audio/AV-YT-Long-en/voiceover.wav` as the timing authority. Leave both untouched. No new speech, rewriting, time stretching, trimming or additional outro. The measured WAV is mono, 44.1 kHz, 323.605034 s. Reprobe it. At 30 fps use ceil(duration × fps), currently **9,709 frames**, 1920 × 1080.
3. Reuse the single `LongBookVideo` registration. It currently selects VasishthaEpisode and calculates metadata from yoga-vasishtha/timeline.json and AV1.wav. Preserve that entire path behind a reversible episode selection, defaulting to the new episode. Route both the component and its metadata together. Never load AV1, old music, timings or titles for this episode. Keep existing edits to Root.tsx, every untracked illustration and draft, unrelated slots and deleted-file states intact.
4. Build in `src/videos/AV-YT-Long-en/Gunas/`. Keep new local timing and asset data under `public/data/AV-YT-Long-en/gunas/`. No slot-level script.json was present at inspection. Inspect actual types, avoid inventing a legacy schema, and use an episode-specific typed timeline. Keep ignored media, production data and keys out of Git.

## Skills and evidence

Read the selected local files at `.agents/skills/<name>/SKILL.md`. Use research-and-verification for attribution, instructional-storytelling for the sequence of ideas with locked narration, visual-explanation-design for the three-part model, visual-style for art direction, video-shotcraft for camera and cuts, motion-graphics for bespoke diagrams, remotion-best-practices for deterministic animation and remotion-captions for word cues. Use ffmpeg for audio checks and production-quality-gates for review. Use video-asset-sources only for missing licensed material. Use the installed local faster-whisper for alignment. Do not send media to external services or assume paid tools. Reserve yt-retention for a real analytics export after release.

Check the book credit against the [publisher listing](https://www.motilalbanarsidass.com/products/the-ultimate-medicine-as-prescribed-by-sri-nisargadatta-maharaj). A listing establishes attribution only. Verify any verbatim quotation or page reference against an edition. Label the interpretation as a reading of Sri Nisargadatta Maharaj’s teaching in *The Ultimate Medicine*. The script’s reading of the gunas is specific to this talk. Avoid presenting it as a universal dictionary, neuroscience, or a claim about everyone’s sleep. Do not stage a purported historical conversation, invent quotes, or manufacture portraits. Flag uncertainties separately without changing the narration.

## Direct the film

- Set the action in one present-day Indian apartment. A blue-grey dawn, cotton folds, a terrazzo sill, a steel tumbler and a slowly turning fan establish place. Use editorial illustration with ink contours, subtle paper tooth, dimensional cutaways and believable directional light. Alternate intimate human action with clean graphic explanations. No stock meditation montage, cosmic tunnels, ornamental Sanskrit, random mandalas or repeated push-ins.
- Hold one visual rule throughout. A pale circle marks the sense of being. A moving vermilion stroke carries activity. A dark square impression arrives **after** the action to claim authorship. The surrounding paper remains visible before, during and after all three. It is the key to the final reveal. Never turn the witness into a fourth object.
- Use indigo #15243A, warm paper #F5EDDC, turmeric #E5AE42, vermilion #C44D32 and charcoal #302B30. Give each force a shape and behavior as well as a color. Choose a locally available literary serif for emphasis and clean sans for small labels. Aim for 88–116 px hero words, 52–64 px support and 44–52 px captions at 1080p. Check contrast on an actual phone-sized preview.
- Every spoken clause must change something meaningful. Animate a gesture, a consequence, a spatial relationship or a shift of attention. Detailed hand action needs jointed poses, contact and shadows. Use native SVG paths, masks, shape layers and frame-driven transforms. Anchor match cuts on the circular phone reflection, ceiling fan hub, tumbler rim and drawn circle. Reserve hard cuts for changes of thought. Keep the camera still when the drawing itself is moving.
- In the opening, introduce a new visual fact every 1.5–3 s. In the explanation, use 3–6 s shots, with a different scale, viewpoint or medium every 15–25 s. For reflection, allow 6–9 s compositions with internal changes. These are editorial targets. Follow the actual phrase boundaries. A longer row below contains multiple shots or actions. A short row can be a change inside a continuing shot.
- For spoken emphasis, use the exact contiguous words heard. Reveal at measured onset, allow about 1.3–3 s to read, and clear by the next competing idea. One emphasis at a time, usually 2–5 words. Use a short masked reveal or weight shift over 5–9 frames. Reserve line width so text never jumps. Keep 8% margins and the bottom 20% clear for optional accurate captions. Suppress duplicate text when captions are visible. No constant karaoke or bouncing labels. An empty emphasis cell means let the image speak.
- Use clean voice by default. Let recorded pauses breathe. Only add a rights-cleared subtle room tone if it improves the preview. No chimes on every text cue. Prefer original local artwork, with native vector fallbacks for every missing asset. Record source, creator, license, attribution, local path and fallback for anything sourced.

## Shot and typography score

Use this as a continuous edit plan. The first column is approximate mm:ss.ss from the supplied WAV. Each beat ends at the next start. The final column has an independent phrase onset and the exact text to display. A cut can precede its words. Check every reveal against the audio and give the last word enough time to settle, carrying text across a cut if necessary. The first and last frames are intentional pictures. No logo bumper or extra CTA.

| Start | Length | Action and change of view | Spoken emphasis |
|---|---:|---|---|
| 00:00.00 | 1.78s | Open mid-motion, overhead. A fan blade crosses a sleeper’s closed eye. Cut closer to the eye as the shadow returns. | — |
| 00:01.78 | 4.76s | The fan hub becomes a pale disc in deep indigo. The disc settles as the bedding rises with one breath. | 00:01.78 · **deep, dreamless sleep** |
| 00:06.54 | 2.96s | Cut on the second why. Eye opens, daylight slips through a grille. A small rectangular reflection appears in the pupil. | — |
| 00:09.50 | 3.92s | Rack focus from the eye to a phone. The reflection fractures into competing directions. | 00:11.76 · **a distraction** |
| 00:13.42 | 3.68s | At phone, thumb reaches. At replay, a reflected second face turns away. At yesterday’s arguments, a sentence shape unravels in reverse. | — |
| 00:17.10 | 2.28s | Tomorrow’s blank calendar squares multiply across the sheet. | — |
| 00:19.38 | 2.58s | Stop the hand a finger-width from the glass. Everything recedes except breath and the distance between skin and phone. | 00:19.88 · **just sit there and be** |
| 00:21.96 | 4.46s | Match the rectangle to the page of an original typeset edition title. A moving strip of sun exposes the title, then the author’s name on the spoken credit. | 00:22.38 · **The Ultimate Medicine** |
| 00:26.42 | 11.08s | Make two shots here. The page tilts, revealing the apartment drawn on its underside. On consciousness, effort, enlightenment, rotate three nested planes in sequence. Resolve upside down. | — |
| 00:37.50 | 5.88s | Follow the page edge into the window frame. A morning shadow travels across the sill. | — |
| 00:43.38 | 4.74s | Use the same lens and framing for waking and sleeping. Let a moving vertical seam compare the two states. | — |
| 00:48.12 | 3.40s | The waking figure sees a reflection in the tumbler. A pale circle forms in its rim. | 00:50.02 · **you know that you exist** |
| 00:51.52 | 4.46s | Move into the rim. A fine vibration contracts into two still words at the center. | 00:54.72 · **I am** |
| 00:55.98 | 3.28s | Close the eye. Remove the letters, then the circle, leaving the texture of the page. | — |
| 00:59.26 | 2.40s | Keep the empty field in view while the bed slowly emerges from shadow. | 00:59.26 · **You do not know** |
| 01:01.66 | 4.90s | Return to the sleeper. The hand releases its grip on a fold of cloth as the sense of identity drops away. | — |
| 01:06.56 | 5.32s | Travel across relaxing fingers into a wider dawn room. Let the final words rest. | 01:09.44 · **total peace** |
| 01:11.88 | 3.02s | Break the quiet with a sharp top-down cut. The disc is now trapped in a tight square crop. | 01:13.20 · **the radical part** |
| 01:14.90 | 7.54s | On knowing, let the edge press inward. A ripple keeps returning to its point of origin. | 01:19.66 · **a subtle form of misery** |
| 01:22.44 | 4.30s | Pull the crop away. Even with open space, the circle cannot keep still. Its edge starts sketching a second path. | 01:24.76 · **cannot tolerate itself** |
| 01:26.74 | 3.88s | Cut to the seated figure. A heel lifts, the hand shifts and the gaze returns to the phone. | — |
| 01:30.62 | 3.42s | A tighter view reveals tense fingertips. The finger begins a tap but hesitates. | — |
| 01:34.04 | 5.58s | The tap completes. Message shapes, work papers and train windows fill the frame in quick connected cuts. | 01:37.22 · **endlessly preoccupied** |
| 01:39.62 | 3.94s | Pull out to reveal those actions printed on one moving sheet. The frame widens into a tabletop. | — |
| 01:43.56 | 6.28s | Separate the sheet into a pale circle, a red path and a charcoal impression. Reveal them one at a time. | 01:48.64 · **three gunas** |
| 01:49.84 | 3.24s | Name each shape at the corresponding word. Keep their positions fixed for the lesson. | 01:49.84 · **sattva, rajas, and tamas** |
| 01:53.08 | 2.58s | Move close to the circle alone. Reflection and eye align with its center. | 01:54.42 · **sattvaguna** |
| 01:55.66 | 4.90s | The rim brightens, then steadies. Hold the center clear for the spoken phrase. | 01:57.78 · **I am** |
| 02:00.56 | 5.78s | The circle slips sideways. Follow a vermilion thread emerging from its edge, then reveal the route ahead. | — |
| 02:06.34 | 4.92s | The thread accelerates around the circle and pulls it out of the centered composition. | 02:06.34 · **rajoguna** |
| 02:11.26 | 2.86s | Match the curved thread to a commuter rail line. Track the circle riding the route. | — |
| 02:14.12 | 5.96s | On each noun change action. A climbing stair, two voices crossing, a drawing unrolling and a hand checking a list share one continuous red stroke. | — |
| 02:20.08 | 5.06s | Reverse the scale. A tiny seated figure is nearly lost beneath the activity. The moving line misses the silent center. | 02:22.60 · **raw stillness** |
| 02:25.14 | 5.74s | Drop to a low angle on an ink block hovering over the finished path. Hold the shadow just above the paper. | 02:26.70 · **tamoguna** |
| 02:30.88 | 2.56s | Show the red path completing an action first. The block moves only once the stroke has finished. | — |
| 02:33.44 | 4.52s | The charcoal impression lands on the completed action. Ink spreads into the paper. | 02:35.30 · **claims ownership** |
| 02:37.96 | 2.38s | Cut the camera movement. The stamp lifts to reveal the exact claim, arriving with the whisper. | 02:39.22 · **I did this** |
| 02:40.34 | 4.42s | Four rapid inserts on thinking, working, succeeding, failing. Vary the outcome while the same mark claims each one. | — |
| 02:44.76 | 3.58s | Pull out. The marks line up into a single sentence. Leave it readable across the next breath. | 02:46.36 · **I am the doer** |
| 02:48.34 | 2.41s | Hold the stamped page. A slight release of pressure lets the paper lift at one corner. | — |
| 02:50.75 | 4.77s | Return to the opening hand from the identical angle. Replay the eye opening with the pale circle over its reflection. | — |
| 02:55.52 | 2.32s | The red line traces the reach. | — |
| 02:57.84 | 2.32s | After the tap, the square signs the action. All three are visible for the first time in the real room. | — |
| 03:00.16 | 5.48s | Run the three stages once as a continuous chain, then reveal the clear margin around them. | 03:01.54 · **automatic interplay** |
| 03:05.64 | 3.48s | Echo the action in two nearby frames of paper. Each repeats the same sequence without an outside hand. | — |
| 03:09.12 | 1.84s | The stamped claim separates from the page like wet ink on a lifted print. | 03:09.48 · **not your doings** |
| 03:10.96 | 3.32s | Retreat beyond the paper edge. The entire sequence occupies only part of the frame. | 03:11.40 · **completely apart** |
| 03:14.28 | 3.62s | Return to the quiet circle. It, too, sits on the moving paper, just like the red and black marks. | — |
| 03:17.90 | 2.38s | A thin outline gathers all three marks together. Carry the small circle across the same boundary. | 03:18.98 · **sattvaguna** |
| 03:20.28 | 2.70s | Show the circle drifting through a wider field. | — |
| 03:22.98 | 6.62s | Let the text appear on the moving layer. Move that layer past the fixed edge of the screen as the reasoning turns. | 03:25.04 · **I-am-ness** |
| 03:29.60 | 4.98s | Reveal the surrounding paper that was present from frame one. Let the three marks cross it without changing it. Use the widest, quietest shot so far. | 03:31.26 · **the silent witness** |
| 03:34.58 | 5.46s | Cut to two cups in the apartment, one sliding toward an empty chair. Suggest a visitor without reenacting the teacher. | — |
| 03:40.04 | 3.24s | A hand attempts to straighten the looping red thread beside a practice notebook. | 03:42.20 · **some discipline** |
| 03:43.28 | 4.42s | One gentle line in the notebook becomes a guide for the wandering stroke. | 03:43.38 · **sadhana** |
| 03:47.70 | 4.18s | Lift the guide. The stroke veers off course and the circle rolls toward the edge. | — |
| 03:51.88 | 3.34s | The circle becomes a small ball. Follow its bounces in a spare two-tone ocean illustration. | — |
| 03:55.22 | 4.32s | Reveal two dolphin silhouettes only when the analogy arrives. Give the ball clean arcs, contact and a small splash. Match the final ripple to a cup rim. | — |
| 03:59.54 | 4.72s | Restore the guide beside the cup. The stroke steadies but keeps moving. | — |
| 04:04.26 | 6.20s | Travel along the steadier path while the surrounding traffic drifts out of focus. | 04:05.78 · **your attention** |
| 04:10.46 | 8.50s | A folded page of exercises passes from one hand to another. Open it on the desk, then lift the page. | — |
| 04:18.96 | 4.86s | The camera stays with the clear desk beneath the exercises. Reveal a familiar patch of light from the opening. | — |
| 04:23.82 | 6.30s | Peel back the ruled lines as the underlying field continues across the full frame. | 04:24.44 · **prior to discipline** |
| 04:30.12 | 5.58s | A fist tries to hold the red thread. Pulling harder tightens it around the three marks. | — |
| 04:35.70 | 3.60s | Open the hand. A sideways camera move reveals the moving marks on transparent material above an untouched surface. | 04:37.78 · **absolute clarity** |
| 04:39.30 | 4.26s | Slide the moving layer clear. The paper has never been caught in the knot. | 04:40.04 · **never part of their play** |
| 04:43.56 | 3.96s | Match back to the phone glass. Reflections keep changing while the glass stays still. | — |
| 04:47.52 | 1.94s | The finger starts to scroll. Give each desire its own quick reflection on the glass. | — |
| 04:49.46 | 6.58s | On pleasure, validation, security and spiritual progress, swap a sweet, a social reaction, a key and a practice tally. The final tally looks just like the social count. | 04:49.46 · **more** |
| 04:56.04 | 6.02s | Pull back once more. All four objects fall inside the same three-mark mechanism. | — |
| 05:02.06 | 2.82s | The moving layer occupies a smaller area. Keep the surrounding morning room luminous and steady. | 05:03.08 · **these three qualities** |
| 05:04.88 | 2.58s | Let the reflection pass across the open palm. The hand stays at ease. | — |
| 05:07.46 | 2.86s | The grip opens on its own, without a forceful gesture. The red stroke falls slack. | 05:07.46 · **detachment** |
| 05:10.32 | 2.86s | Float the diagram out of the scene through the window reflection. Preserve the room. | — |
| 05:13.18 | 3.16s | Repeat the opening approach to the phone. This time the screen lights up and the hand has no need to move. | 05:15.00 · **not the gunas** |
| 05:16.34 | 2.50s | The last moving reflection settles. Hold the same framing through the final lines. | 05:16.34 · **the restless search ends** |
| 05:18.84 | 1.54s | A small highlight on the phone fades. Keep the type in the same left-aligned position for all three final statements. | 05:18.84 · **You want nothing.** |
| 05:20.38 | 1.52s | Let the hand relax into the sheet. Replace the previous words in place. | 05:20.38 · **You expect nothing.** |
| 05:21.90 | 1.71s | The fan shadow crosses the open eye, completing the first shot. Hold the last words and natural audio tail through the final frame. | 05:21.90 · **You are simply free.** |

## Timing, implementation and acceptance

- Start with the local draft `public/data/AV-YT-Long-en/gunas/whisper-draft.json` if available. It contains raw faster-whisper small.en word estimates in seconds for the WAV with SHA-256 `A8B4FD7AA204F6B8684AF98D7E979FB9C76FADC5944D5EE66BCCE93B8330660E`. Re-align if the file changes or the draft is absent. Use script.txt for spelling. Never display raw ASR output.
- Listen closely at 01:49–02:12 for the guna names and “second force”, 02:25–02:48 for tamoguna and “doer”, 03:14–03:29 for I-am-ness, and 03:40–03:47 for sadhana. Check for mismatches throughout. Flag any genuine speech error separately. Do not silently change voiceover. Verify the last three lines near 05:18.84, 05:20.38 and 05:21.90.
- Build typed shot and word tracks in absolute seconds. Round each absolute boundary once to a frame. Use the next start as the exclusive end and the measured total frame count for the last shot. Avoid accumulating rounded lengths. Apply a sequence offset only once. Drive all animation from Remotion frames. Preload assets and fonts, seed any randomness and avoid live network dependencies.
- Track each phrase against an action and each emphasis against the spoken words. Review the timeline for orphan clauses, black frames, gaps, unmotivated repeats, clip edges and caption collisions. Check the whole hook, three-force reveal, ownership stamp, witness reveal, dolphin cutaway and final hand by scrubbing at full and phone scale. Confirm the scene still reads muted. Listen with narration enabled to verify sync, speech clarity and the tail.
- Run `npx tsc --noEmit` before and after editing and report exact outcomes, including unrelated baseline failures. Use `npm run dev` and inspect LongBookVideo in Remotion Studio. Report changed files, actual preview URL, duration, timing corrections, asset rights, unresolved issues and which checks were actually performed. Stop at preview. No full render, publishing, tag, commit, push, paid call or replacement of approved assets.

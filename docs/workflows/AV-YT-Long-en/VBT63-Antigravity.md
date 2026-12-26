# Antigravity prompt for Vijñāna Bhairava 63

Work inside D:\Repos\spiritual-shorts. Open the existing 12:24 English episode in Remotion Studio and make a focused editorial pass through preview. The viewer has tried meditating and keeps checking whether it works. By the end, they should be able to recognize that habit and experiment with attending to the whole body at once. Keep the voice intimate, the examples concrete and the final exercise spacious.

## Start in the working project

Read AGENTS.md, README.md, .agents/skills/video-production/SKILL.md, docs/workflows/common/production-pipeline.md, the shared skill-selection guide and docs/workflows/AV-YT-Long-en/WORKFLOW.md. Check git status --short and inspect src/Root.tsx, LongBookRouter.tsx and src/videos/AV-YT-Long-en/Vbt63/ before changing anything. Preserve all other drafts, file deletions and episode selectors, including Gunas and Vasishtha. State skill choices first. Use research-and-verification for attribution, instructional-storytelling for the order of reveals, visual-explanation-design, visual-style and video-shotcraft for legible images, remotion-best-practices and remotion-captions for frame timing, ffmpeg and production-quality-gates for review. The existing local tools cover these tasks.

Use the single LongBookVideo composition with episode vbt63. Run npm run dev if Studio is offline. Review the current cut before editing. Score.tsx contains the ordered shot list in seconds. Illustrations.tsx draws the body, walls and landscape. Cathedral.tsx stages the penlight demonstration. Episode.tsx controls audio, dissolves and optional captions.

Preserve public/data/AV-YT-Long-en/script.txt and public/audio/AV-YT-Long-en/vbt63.wav exactly. The WAV runs 743.926122 s, 44.1 kHz mono. Reprobe it and use ceil(seconds × 30) for 22,318 frames at 1920 × 1080. The local public/data/AV-YT-Long-en/vbt63/timeline.json holds 80 arrays of words with text, start and end in seconds. Verify all 1,665 whitespace-delimited words against the restored text. The slot-level starter JSON belongs to older code. Keep this episode independent of it. Use local faster-whisper if the timeline needs repair. Keep private data, QA media and audio out of Git.

## What to borrow from the reference videos

Use the public descriptions and the teachers’ stated exercises as references for structure. Public views cannot establish audience retention or a winning cut frequency.

- Let the audience recognize its own inner commentary. Mingyur Rinpoche gives the restless mind a role the viewer can recognize. In this episode, give that role to the person holding a clipboard. [Understanding the Monkey Mind](https://www.youtube.com/watch?v=t-JiQubfMPg)
- Teach one distinction by changing one property of a familiar situation. Headspace uses watching traffic. Here the viewer sees the same architecture twice, with a different source of light. [Changing Perspective](https://www.youtube.com/watch?v=iN6g2mr0p3Q)
- Give the viewer a self-contained exercise they can follow with their eyes closed. Let the explanation finish before the invitation begins. [An Invitation to Freedom](https://www.youtube.com/watch?v=G5_sbzSXs0E)
- Review the opening 30 seconds for alignment with the promise “Are you meditating backward?” Evaluate actual retention only with channel data. [YouTube guidance](https://support.google.com/youtube/answer/9314415)

## Edit against these moments

| Time | Editorial intention and acceptance check |
| --- | --- |
| 00:00–00:27 | Start on the seeker with an immediately readable question. Cut to the closing eyelid, follow breath, shoulders and forehead, then let each collected moment form a brick that blocks the person. Watch this passage muted to verify the idea. |
| 00:27–01:17 | Move from Kashmir into the illustrated text. Establish verse 63 early. Let two aligned forms release the wall. Use a single soft exposure change. |
| 01:17–02:28 | Clarify who asks and who answers. Use the 112 openings to give scale, then show the choice between body and world. Credit the text and keep paraphrases free of quotation marks. |
| 02:28–04:22 | Balance body and cosmos in the same frame. For repeated references to the body, vary distance and what becomes visible. Preserve the question at 03:54 and its pause. |
| 04:22–05:42 | Establish the first condition. At 04:47 isolate “try”. At 04:54 divide the figure into meditating and checking. Make each clipboard question legible on a phone as it is heard. The page should feel like a quiet joke of recognition. |
| 05:42–07:12 | Trace the failed half leap, the fall and the full crossing. Revisit the clipboard as it leaves the frame. Resolve back into a single body before the second condition. |
| 07:12–08:30 | Show how attention divides experience into pieces. Check that repeating the instruction changes the image. The final whole-body illumination should happen everywhere together. |
| 08:30–09:12 | Keep one cathedral in view. Follow the light from carved pillar to arch. Lose the first detail when the second comes into focus. At 09:05 extinguish the penlight. At 09:07 open all skylights together. Hold the entire nave long enough for the viewer to see what was missing. |
| 09:12–10:29 | Bring both conditions into alignment. Let “Supreme Awakening” land at 09:41. Identify “Divine Light” as an interpretation of the contemplative text. |
| 10:29–12:24 | Invite the viewer to join. From 10:45 keep the camera steady. At 11:11 illuminate the whole body at once. Widen gently with the room and the space beyond. End with the opening landscape and an unobstructed horizon. Let the WAV finish naturally. |

Work with midnight indigo, burnished copper, ivory and thin gold engraving. Preserve the framed Ken Burns illustrations beside the text. In Dialogue.tsx, keep the slow zoom inside the right arch for Shiva, Parvati, the moonlit landscape and the manuscript. Keep their titles steady on the left. Use narration-driven animation for full-screen passages. Leave out the unrelated full-screen stills of pots, water, lamps and leaves. In Attention.tsx, show the shell dragging the seeker down and breaking open, then follow the light through the exit door back to the inner questions. In Field.tsx, let the same pulse connect the body and surrounding space. Keep all movement seekable with useCurrentFrame. Preserve credit and provenance for all assets. Keep the current quiet CC0 drone below speech and check the two loop seams. Use local, free tools. Any paid call requires approval.

## Source checks before release

Check [verse 63 and the Singh translation](https://indike.org/pramana/in.sampradaya.saiva.agama.trika.vijnanabhairava%2Afreund.63), the [text and notes](https://vishvasa.github.io/AgamaH_shaivaH/sampradAyaH/kaulaH_shAktaH/sampradAyaH/pUrvAmnAyaH_trikam/00_tantram/vijJNAna-bhairavaH/srotaH/jayadeva-siMhaH/) and [historical context](https://www.in.yoga/en/vijnana-bhairava-tantra/). Treat the two conditions as the narrator’s teaching structure. Keep the clipboard, chasm and cathedral clearly illustrative. Flag the dating “thousands of years ago”, the attribution “ancient commentary”, broad claims about other traditions and guarantees of instant results for the owner. Listen closely at 01:30 and 03:15 for the article before “blunt” and the pronunciation of Shiva. Preserve the recording pending an explicit decision.

Run npx tsc --noEmit, npx eslint src/videos/AV-YT-Long-en/Vbt63 and node scripts/shared-images.mjs. Verify the first and final frames, subtitle boundaries, phone-size text, dialogue intelligibility, music seams, lighting transition and guided practice. Use --concurrency=2 for short preview excerpts. Provide the Studio link, changed files, exact checks, remaining issues and a concise reason for each editorial change. Stop for preview approval before full rendering, publishing, tagging or changing approved assets.

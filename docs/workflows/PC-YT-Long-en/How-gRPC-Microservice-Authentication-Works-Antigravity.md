# Antigravity production prompt · How gRPC Microservice Authentication Works

Implement a new, complete English episode for **PC-YT-Long-en** in this Remotion workspace. Work through a functioning Studio preview, inspect the actual pictures, fix defects and report the results. This brief supersedes both older gRPC briefs for this recording.

Give a backend engineer one checkout journey they can draw from memory. Follow a pair of shoes from the phone to the warehouse. At each decision, show what the receiving service knows, what it still needs to check and what happens next. The hosts carry the conversation. The pictures demonstrate the answer.

## Source and isolation

The sole source of speech and timing is

`public/audio/PC-YT-Long-en/How_gRPC_Microservice_Authentication_Works.m4a`

At inspection the file was mono AAC, 44,100 Hz, **1,409.497687 seconds**, SHA-256 `E56677357882796456C213C72C0383C79D00B10247769D44BCCB02B5F15B97F1`. Reprobe and hash the current file. At 1920 × 1080 and 30 fps this take spans **42,285 frames**, numbered 0 through 42,284. Preserve the whole recording with one continuous audio track, including pauses and tail. Keep background music off. No retiming, regenerated speech, intro bumper or appended outro.

1. Check git status before edits. Read AGENTS.md, README if present, `.agents/skills/video-production/SKILL.md`, the shared production pipeline and skill-selection guide under `docs/workflows/common/`, and the PC slot workflow and technical visualization guide. Inspect the live Root, router, data, dependencies and available assets. Preserve user edits, missing-file states, untracked work and unrelated slots.
2. Ignore script.txt and every old transcript, host label, caption, title, frame count, gap-recovery window and beat. Never rescale the previous timeline. Create new local artifacts under `public/data/PC-YT-Long-en/grpc-microservice-auth/` and new components under `src/videos/PC-YT-Long-en/GrpcMicroserviceAuth/`. Preserve the older GrpcPodcast, migration and legacy work for reference. Keep private media, transcripts and preview outputs out of Git.
3. Reuse the existing **GolangInterviewVideo** registration. Add a reversible `grpc-microservice-auth` choice to PcLongRouter and make it the active PC episode. In src/Root.tsx route the default props, audio, frame count, calculateMetadata timeline fetch and returned props together. The previous path hard-codes grpc-notebooklm and the former theme names a missing M4A. Isolate that branch. Verify a fresh Studio load fetches only the new PC timeline and recording. If data is missing or mismatched, raise a useful loading error outside the picture. Never render an instruction, debug screen or fallback episode.
4. Use the proven local faster-whisper small.en workflow for a new transcript and local WhisperX for alignment if available. Check for speech missed by VAD across this entire take, recover actual gaps locally, and review names, acronyms, interjections and overlapping turns. Do not infer the speakers from pitch alone. Keep speaker IDs internal. Save transcript.txt, words.json, timeline.json and QA.md with the source fingerprint. Validate that the first exchange concerns cold coffee and the final one concerns security versus scale. Reject stale data.
5. Read each chosen local SKILL.md and state its purpose before editing. Use `research-and-verification` for claims, `instructional-storytelling` for conversational beats, `visual-explanation-design` for diagrams, `visual-style` for consistency, `video-shotcraft` for framing, `motion-graphics` and `remotion-best-practices` for frame-driven animation, `ffmpeg` for media checks, `whisperx` for alignment, `remotion-captions` for phrase cues and `production-quality-gates` for evidence-based review. Prefer local original artwork. No paid calls or uploads. Record rights and sources for any additional assets.

## What must change from the last preview

**Only audience-facing words may reach the frame.** The old opening printed a production reminder twice. Start every shot with the artwork. Add only the words that help someone understand the current idea. Empty space stays empty until the answer arrives.

- Separate internal directions, source notes, scene IDs, timing, chapter names and QA flags from rendered copy. Use a dedicated, reviewed list of visible strings per shot, plus a separate caption track. Never bind a planning field directly to a visible title. Do not reuse the old stage headers or overlay stacks.
- Keep all prompts, recap reservations, placeholders, bracketed notes, timestamps, speaker tags, alignment confidence, file paths, stage directions, evidence labels and editor instructions off screen. Keep citations in the local ledger. Review every unique visible string, including text embedded in SVG, fallback states and imported components. A keyword scan is a second check. A word matching the audio may still be valid in a caption.
- Avoid permanent titles, topic pills, chapter counters, badges in every corner and nested boxes. Give the picture one main subject. Use open labels beside objects. Reserve enclosures for meaningful boundaries such as a service, an envelope or the warehouse gate.

## One visual language

Use a single **dark, illustrated engineering drawing** throughout. A cream coffee cup, a phone, a shoe carton, the warehouse, certificates and service diagrams should look drawn by the same person. Keep the background, line weight, lettering, perspective and color semantics identical across interview scenes, analogies, diagrams and recap. Vary scale and action instead of switching themes.

| Role | Fixed treatment |
| --- | --- |
| Canvas and surface | Navy #0B1422 and raised navy #142438. Use #465B73 for structural rules. |
| Text and illustrations | Off-white #F2F5F9 for primary ink, #BDCAD9 for secondary ink. Inter 600/700 for all prose. JetBrains Mono 600 only for literal identifiers. |
| Movement and trust | Cyan #57D9EA for the active route. A single arrow represents a call. A paired rail with certificate marks represents a verified channel. |
| Credentials | Amber #FFD078 for the token or badge. Keep the same ticket silhouette in every view. |
| Outcome | Mint #70E3AA with a check for allowed. Coral #FF857A with a stop bar for denied. Keep unrelated art neutral. |

Define these once in the new theme. Enforce shared typography, spacing, 4 px drawing strokes, 16 px corner radii and icon geometry in reusable primitives. No per-scene hex values, decorative gradients, neon glows, emoji, photography or alternate light theme. Design three representative stills first, the interview, warehouse gate and longest status comparison. Compare them side by side at full and phone size. Fix the shared components before extending them throughout the episode. Continue without an approval pause.

## Layout contract

- At 1920 × 1080 keep important artwork and labels inside x=128–1792 and y=72–828. Keep y=864–1008 exclusively for optional captions. Use the same composition with captions disabled. Aim for 76–92 px question type, 44–52 px main labels, 36–40 px secondary identifiers and 48 px captions. Limit captions to two measured lines, grouped by meaning.
- Build a shared layout component that measures text using the actual loaded font, weight, size and letter spacing before committing geometry. Prefer normal DOM flow for prose with SVG for paths. For SVG labels, measure each line and use explicit tspan positions. The previous fixed-width node placed unrestricted SVG text at a fixed x coordinate. Replace that pattern.
- Calculate the inner area after subtracting borders, 28 px horizontal and 20 px vertical padding, icons and gaps. Size the parent from the measured children. Recompute connectors from the resulting boundaries. For long text, widen or stack the layout, shorten editorial copy, or split the explanation into two shots. Reflow captions at phrase boundaries without changing speech. Never crop text, mask overflow, squeeze glyphs, truncate with dots or reduce type to an unreadable size.
- Keep UNAUTHENTICATED and PERMISSION_DENIED whole. Give each its own full-width row when both appear. Reserve final text dimensions from the start of a reveal. Move a label and its container together. Keep arrowheads, strokes, icon edges and neighboring text out of the label's padding even while moving.

## Shot direction from the new recording

These approximate time anchors come from a preliminary local transcription. Use the new aligned speech for final frame boundaries. These are sequences of actions, not a slide count. For each passage identify the new question, the visible change and the outcome. Short acknowledgments can play over the same action. Do not restart the camera for every speaker turn.

| Near | Picture and change |
| --- | --- |
| 00:00 | Open on a cold cup and its ring on the interview table. Pull back to the candidate's view. As asked, reveal the two halves of the gRPC question. Never show reserved spaces for future answers. |
| 00:39 | “Everywhere” spreads a route indiscriminately. A lone JWT ticket reaches a service whose caller remains unknown. Briefly hold the unresolved situation. |
| 01:20 | Draw the two actual decisions, where the call belongs and who can be trusted. Follow one route toward the phone. Let the picture develop during the introduction. |
| 02:13 | Start the architecture with one customer and one phone. At about 02:43 a pair of shoes enters the cart. Trace REST over HTTP to the API Gateway. |
| 03:25 | Cross the public boundary. Keep Order at left and Inventory and Payment to its right. Check stock first, then show the payment call. Label only the active link. |
| 03:50 | Open one payload and isolate the repeated first-name key. Keep the value still while the repeated key gives way to a numbered field and a shared schema. No invented speed ratios or byte counts. |
| 05:06 | Show how both sides interpret field 1 using the same .proto definition. Use one string and one integer. Show a mismatched type being caught during development. |
| 05:50 | Split the schema into generated Go and Java bindings for Inventory and Payment. Follow one field across the language boundary. |
| 06:38 | Draw one reused HTTP/1.1 connection and an ordered queue of responses. A slow first result holds the line. Around 07:31 interleave labeled HTTP/2 streams and let an independent result finish first. Keep time moving left to right. |
| 08:00 | Use a price ticker and log messages to show server, client and bidirectional streaming. Distinguish one stream from many independent calls. |
| 08:38 | Match the gateway to the customer desk of a warehouse. Move behind it to workers using radios and a shared manual. Keep this exact building, truck and carton for later. |
| 09:25 | A radio call arrives from an unknown source. Hold the receiver's hesitation. Return to Order and Payment as the hosts ask who is on the other end. |
| 10:17 | Payment presents its certificate. Order verifies it and the encrypted link appears. Show why Payment still lacks a client certificate identity in this setup. |
| 10:52 | Add Order's certificate to show mTLS. At 11:23 zoom out to an internal CA issuing both identities. Return to each peer validating locally against its trust roots. Keep issuance separate from the live call. |
| 12:10 | Apply Payment's policy to two verified services. Allow Order, reject an unlisted service. At 12:30 cut back to the shoe buyer. The connection identifies the service. Whose purchase is this? |
| 12:43 | Bring the amber user credential above the call. Open the metadata area separately from the binary body. Use a redacted authorization field. |
| 13:20 | Show duplicated checks accumulating across handlers. Collapse them into a shared interceptor ahead of the handler. At 14:08 match that boundary to the warehouse doorman. |
| 14:15 | Check signature, expiry and granted permissions in sequence. Let one call pass. Replay an invalid case while the handler stays idle. |
| 14:48 | Contrast unary admission with the start of a stream. One lane finishes after its response. The other remains open with messages moving through it. |
| 15:24 | Recall the radio, the verified peers and the user badge in place. At 15:50 put **mTLS or JWT?** alone over the drawing. Hold for the hosts' answer. Then place mTLS on the connection and JWT on the call. |
| 16:17 | Return to the same warehouse. The guard checks the truck at the gate. Inside, the manager checks the driver's badge and which cartons the driver may unload. Keep the truck, person and cargo visually distinct. |
| 17:00 | Match truck to calling service, badge to user and carton to permitted action. Reveal each only as its question is asked. |
| 17:20 | Show the risk of one broadly usable credential extending across services. At 17:57 show the gateway obtaining a short-lived token for Order. Separate intended audience from permitted action. |
| 18:16 | Give viewers time to predict the two errors. Show the missing badge and a valid badge at a restricted door. Keep HTTP analogies secondary. Reveal the gRPC result in the response trailers. |
| 19:18 | Missing, invalid or expired credentials stop at authentication. Reveal **16 UNAUTHENTICATED**. At 19:36 valid identity with insufficient permission reaches the second check. Reveal **7 PERMISSION_DENIED**. Hold both rows together. |
| 20:20 | Match-cut to the same cold cup and interview angle. As the hosts rehearse, rebuild a compact diagram in place, one step per phrase. Show location, mTLS, scoped token, interceptors and status outcomes. No stopwatch or literal 60-second promise on screen. |
| 22:02 | Keep the completed drawing readable. Briefly emphasize the corresponding object for each spoken mapping. Clear any repeated text before the final question. |
| 22:32 | Follow a single request across a wider service map. Around 22:48 distinguish connection setup from recurring token checks. Contrast new and reused channels. Let the audience consider the cost without a made-up latency chart. |
| 23:10–end | Pull back to the phone and the warehouse on one canvas. Let the hosts' final question breathe, then settle on the opening coffee ring around the route. Hold through the final sample. No unrelated call to action. |

## Accuracy checks

Keep speech intact and record any overstatement in QA. Use the drawing to show the precise example. Consult [gRPC concepts](https://grpc.io/docs/what-is-grpc/core-concepts/), [Protobuf encoding](https://protobuf.dev/programming-guides/encoding/), [HTTP/1.1 response order](https://www.rfc-editor.org/rfc/rfc9112.html#section-9.3.2) and [HTTP/2 multiplexing](https://www.rfc-editor.org/rfc/rfc9113.html#section-2). Distinguish response order from server execution. HTTP/2 still uses TCP. Keep REST-at-the-edge and gRPC-inside specific to this example.

Check [authentication](https://grpc.io/docs/guides/auth/), [metadata](https://grpc.io/docs/guides/metadata/), [interceptors](https://grpc.io/docs/guides/interceptors/), [token exchange](https://www.rfc-editor.org/rfc/rfc8693.html), [status codes](https://grpc.io/docs/guides/status-codes/) and [channel reuse](https://grpc.io/docs/guides/performance/). Treat the three teaching steps as two layers. Make the authorization decision separate from identity. A reused connection can carry many calls. Avoid depicting a new handshake on every RPC.

## Required visual review before handoff

1. **Copy audit.** Collect the actual viewer-visible strings for every state of every shot, including overlays, SVG, captions and dynamically assembled labels. Compare against the reviewed copy list and the audio. Flag production language, internal IDs, raw timestamps, accidental speaker tags and placeholders. Remove any leaked directions at the source. Check the opening and recap first.
2. **Geometry audit.** Once fonts are ready, check every distinct layout, text change and caption cue in a browser preview. Compare rendered text bounds with the padded parent and safe area in the same coordinate system. Use DOM Range or client rects for HTML and transformed SVG bounds for SVG. Measure line widths, heights, unintended sibling overlaps and caption intersections. Check motion at entry, midpoint, overshoot, settled hold and exit. Check with captions on and off. Log frame, shot, text and bounds for every failure. Fix and rerun. Clipping a box does not resolve a failure.
3. **Continuity audit.** Check for hard-coded colors or fonts outside the shared theme. Produce local contact sheets covering every distinct shot and major reveal, with frame numbers outside the picture. Inspect those sheets. Then open the busiest shots, longest labels, transitions and both status rows individually at 1920 × 1080 and 360 px width. Review motion in Studio too. Fix unreadable or empty stretches. Ten sampled stills cannot establish whole-episode coverage.
4. **Audio and build.** Check the source hash, adjacent scene boundaries, end frame, caption timing, transcript gaps and late drift. Listen at the opening, warehouse transition, mTLS/JWT question, status comparison and ending where possible. Report listening separately from waveform checks. Run `npx tsc --noEmit` after TS/TSX edits and report the exact outcome including existing errors. Run relevant project checks. Record which tests were automated, visually inspected or unavailable.
5. **Deliver evidence.** Start or reuse Studio with `npm run dev -- --force-new --port=3005`. Verify the selected composition actually loads the new episode. Return a working preview link, contact-sheet paths, representative full-size stills, measured coverage, unresolved findings, changed files and local QA.md. Never mark unchecked visuals as passed. Stop at Studio preview. Full render, publishing, archive tags and overwriting approved media need explicit approval after preview.

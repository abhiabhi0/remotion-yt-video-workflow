# Antigravity prompt · PC-YT-Long-en · gRPC podcast

Create the complete English YouTube video in this Remotion workspace through Studio preview. Working title **How Does gRPC Authentication Work? From mTLS to Interceptors**. The audience is backend engineers preparing for a senior interview. Turn the two hosts' conversation into an illustrated engineering walkthrough that a viewer could redraw at a whiteboard. Implement and review the entire episode, including the discussion after the interview recap.

## The recording is the source

Use this single audio file from frame zero through the final sample.

`public/audio/PC-YT-Long-en/gRPC_Authentication_with_mTLS_and_Interceptors.m4a`

This brief supersedes the earlier gRPC interview brief. Ignore the old script.txt, M5 narration, prior scene order and any timings derived from them. There is no supplied script for this episode. Do not request one. Preserve all speech, pauses, interruptions and the closing silence. No TTS, cuts, time stretching, replacement dialogue, added music or extra outro.

1. Reprobe the file with ffprobe. At inspection it was mono AAC, 44.1 kHz, **1,396.169433 seconds**. At 1920 × 1080 and 30 fps that gives **41,886 frames** using ceil(duration × fps). Use the verified file duration, including any tail after the last word. Mount one continuous audio track with the public-relative path via staticFile. Check AAC seeking and sync near the end.
2. Transcribe the whole M4A locally with word timestamps. The workspace has `.venv-whisper/Scripts/python.exe` and cached faster-whisper models. Prefer a working English small model with CPU int8, local files only. Use local WhisperX for refinement if available. No cloud uploads or paid calls. Keep transcript.txt, words.json, timeline.json and QA notes in `public/data/PC-YT-Long-en/grpc-notebooklm/`. Record the audio fingerprint with timings to prevent stale reuse.
3. Treat automatic transcription as a draft. Check gRPC, Stubby, Protobuf, .proto, HTTP/2, X.509, InsecureSkipVerify, JWT, OAuth 2.0, unary, Istio, Envoy and status names against the sound. Resolve speaker changes by listening or reliable local diarization. Mono does not give separate speaker tracks. Use neutral captions where attribution is uncertain. Never guess host names, alternate speakers mechanically or discard overlaps. Separate faithful captions from short editorial labels.
4. Convert the transcript into a time-coded shot list. For each beat record the spoken cue, start and end, question being answered, drawing before and after, focal element, evidence and caption placement. Use the approximate map below for direction. Correct its boundaries against the recording before implementing. Derive contiguous scene durations from adjacent start frames with the final end at the full frame count. Keep absolute source time and sequence-local animation time distinct.

## Creative direction

**Start with an empty interview whiteboard. Finish with a board the viewer could take into an interview.** A host's question leaves an unfinished drawing. The other host completes it by demonstrating what happens. The last question challenges the completed drawing. Someone checked at the door may stay inside indefinitely. Revisit the club illustration to make that point land.

- Begin on a close-up of an eraser clearing an old architecture sketch. Leave faint marker residue and a marker on the tray. The first fresh ink is **gRPC**. Establish the interview stakes during the opening banter. Save the complete question for its spoken arrival. No opening bumper.
- Use warm ivory #F7F3E9, navy ink #132238 and restrained marker texture for questions, analogies and recap. Move through a drawn line into a midnight #091423 technical view for mechanisms. Keep Order on the left and Payment on the right once introduced. Cyan arrows carry calls, paired blue lines mark the connection, amber tickets mark credentials. Show a check or a stop bar with a text reason for each outcome. Avoid relying on color alone.
- Alternate wide architecture, close-up protocol timelines, illustrated moments and annotated evidence. Use original React and SVG artwork. Keep the screen focused on the concept. No talking avatars, permanent waveform, stock server racks, decorative code, repetitive card grids or full-screen transcript slides.
- Use Plus Jakarta Sans for questions, Inter for explanation and JetBrains Mono for fields and identifiers where available. Aim for 84–108 px questions, 44–56 px labels and 48–54 px captions. Protect 7% margins and the lower fifth for up to two lines of switchable captions. Check at 360 px width. Avoid repeating the same sentence in captions and a large overlay.
- Let the conversation set the rhythm. Keep the drawing in place through “right”, laughter and short agreements. Cut when a challenge changes the idea. Reveal the evidence on the answering phrase. Aim for meaningful visual changes every 3–7 seconds during explanation and longer holds when viewers must read. Change scale or medium when the thought shifts. For a long exchange, show setup, action, consequence and a return to the map. Never stretch one slide across a chapter.

## Direction from a first local transcription pass

Times below are approximate navigation points, not caption timings. Each row covers several shots. Use the named actions only where the recording supports them.

| Near | What the viewer sees |
| --- | --- |
| 00:00 | The wiped board, a chair pushed back, an interviewer across the table. Let the question build. Around 00:33 draw two spaces for **Where?** and **How do services establish trust?** |
| 00:57 | During the source discussion, draw three miniature clues on the board, a route, a certificate and a rejected call. Connect the relevant source to each idea. Avoid a minute of bibliography. |
| 01:49 | Let “gRPC everywhere” spread across the board. Circle the browser boundary as the objection appears. Separate browser, gateway and internal services. Show Stubby as a predecessor. |
| 02:31 | Zoom into one HTTP/2 connection. Interleave labeled stream frames, then open one message. Keep stream and connection visually distinct for the ending. |
| 03:07 | Keep John fixed while the repeated JSON key gives way to the shared .proto definition. Show field 1 as a string. For an exact illustrative encoding of that field alone, label tag, length and UTF-8 bytes as `0A 04 4A 6F 68 6E`. |
| 03:48 | Reconstruct the study's Go webshop as two comparable request paths. Label results as study-specific. Show only supported comparisons. |
| 04:20 | Return to the browser question. Lay out initial headers, messages and final trailers on a time axis. Move the final gRPC status into focus. Show a browser-compatible gRPC-Web translation path, then the hosts' REST gateway example. |
| 06:16 | Cross the boundary with Order calling Payment. Freeze just before contact. Who is on the other end? Use the banking analogy to show server verification, then add the client certificate for mTLS. Both views have encrypted traffic. |
| 07:39 | Pull back to replicas coming and going. Show certificate issue, deployment, expiry and renewal. Follow one expiring certificate through rotation without exposing a private key. |
| 08:38 | Draw a developer's desk late on Friday. The clock reaches 5 p.m. as a local certificate error appears. Show the skipped-verification setting as a crossed-out review finding. Contrast a successful connection with a verified peer. Resolve with trusted roots, name checks and automated rotation. |
| 10:12 | Keep the verified channel visible. A user asks to delete order history. The service identity is known. The user's permission is still an open question. |
| 10:49 | Open the RPC envelope. Put a redacted bearer credential in request metadata above the Protobuf body. Distinguish a scheduled job's own credentials from a delegated user's token. |
| 11:57 | Show repeated validation across several handlers. Collapse the shared checks into one server interceptor before the handler. Keep the user's action visible throughout. |
| 12:34 | Illustrate the club for the first time. The bouncer checks an ID at the door. The bartender waits inside. Match the ID to the token and the door to the interceptor. Show valid and rejected paths. Save this exact view for the closing callback. |
| 13:15 | Split unary calls and an open stream into two lanes. In the Go example, highlight each interceptor's coverage. Show a missing check as a gap, then close it. Mark stream admission separately from any later message checks. |
| 14:20 | Let the viewer predict the outcome for an expired token. Delay the answer until spoken around 15:27. Replay with valid read-only credentials attempting a delete. Reveal **16 UNAUTHENTICATED** and **7 PERMISSION_DENIED** in order. Keep HTTP analogies secondary. |
| 16:00 | Expand four services into a multilingual bank. Use Go, Java, Python and Node.js to show how duplicated policy can drift. Show the operational tradeoff when the hosts challenge centralization. |
| 17:21 | Compare a sidecar deployment with the paper's proposed proxy path. Show where each connection terminates, who checks the token, and the separate protected backend connection. Mark the trust boundary. |
| 18:34 | Present the simulated stress test as a study result. Keep unauthorized requests and legitimate traffic visually separate. Put the citation beside the result. Follow the evidence notes below. |
| 19:17 | Bring back the original whiteboard and its two empty spaces. From about 19:39 to 20:39 fill in the answer as spoken. Use five lines covering internal calls, mTLS and rotation, metadata, unary and streaming checks, and the two status codes. Hold the completed drawing for a screenshot. No artificial countdown. |
| 20:50 | Keep one stream line alive after the recap. Follow it into the final question. Compare a low rate of new calls with ongoing resource occupancy. Show conceptual indicators with no fabricated telemetry. Distinguish live streams from underlying connections. |
| 22:19 | Return to the same club entrance. This time the ID check passes but the room stays full. Match the occupancy sign to concurrent-stream limits and the clock to duration policy. Let the host's final question about gateway configuration land. |
| 22:57–23:16 | Pull back to the board with the route, identities, decision and stream limits. Finish on the hosts' own farewell. Hold a clean closing image through the audio tail. |

## Evidence and editorial checks

Preserve the audio. Log doubtful statements with timestamps and use concise qualifiers on the diagrams. Keep a local claim ledger. Verify source names before displaying them.

- Check [gRPC FAQ](https://grpc.io/docs/what-is-grpc/faq/), [gRPC-Web](https://grpc.io/docs/platforms/web/basics/), [wire protocol](https://github.com/grpc/grpc/blob/master/doc/PROTOCOL-HTTP2.md) and [Protobuf encoding](https://protobuf.dev/programming-guides/encoding/). Internal service calls are a common deployment choice. Browsers have compatible options. A field number is only part of a wire tag.
- For the webshop, use [Kvancz and Forstner's performance review](https://repozitorium.omikk.bme.hu/bitstreams/5a2a3b3f-08e7-477a-a02e-08fe87a9096b/download). Keep findings tied to the tested workload. Draw original diagrams.
- Check [authentication](https://grpc.io/docs/guides/auth/), [Go TLS](https://pkg.go.dev/crypto/tls#Config), [metadata](https://grpc.io/docs/guides/metadata/), [Go interceptors](https://pkg.go.dev/google.golang.org/grpc#StreamServerInterceptor) and [status codes](https://grpc.io/docs/guides/status-codes/). A certificate verifies identity, not workload integrity. Show stream-start validation as the example's policy. Long streams may need continuing authorization.
- Check [Istio deployment modes](https://istio.io/latest/docs/overview/dataplane-modes/). Label the depicted configuration “sidecar mode”. Envoy is a proxy. Avoid implying every mesh deployment requires sidecars or that backend services should trust arbitrary traffic.
- The [IJCA proxy paper, August 2025](https://www.ijcaonline.org/archives/volume187/number28/thiyagarajan-2025-ijca-925359.pdf#page=13) describes the 99.98% figure inconsistently across sections. Prefer **1 million unauthorized requests · simulated test** on screen. Keep the spoken percentage in captions and flag the ambiguity in QA. Avoid a pie chart or general performance guarantee.
- Use the [OWASP gRPC guidance](https://cheatsheetseries.owasp.org/cheatsheets/gRPC_Security_Cheat_Sheet.html) for defensive context. Explain resource management with the occupancy analogy. Keep the focus on monitoring and protective policies.

## Workspace and skills

Read AGENTS.md, README if available, `.agents/skills/video-production/SKILL.md`, the common production pipeline and skill-selection guide under `docs/workflows/common/`, and both PC workflow guides. Run `git status --short`. Inspect Root, the current composition, constants, actual data and dependencies. State skill choices and reasons before editing. Read the selected local SKILL.md files.

- Use `research-and-verification` for the evidence above, `instructional-storytelling` for the conversation's questions and callbacks, and `visual-explanation-design` for the architecture and timelines.
- Use `video-shotcraft` for framing and match cuts, `visual-style` for the drawing system, and `motion-graphics` with `remotion-best-practices` for deterministic frame-based animation.
- Use `ffmpeg` for audio checks, local `whisperx` if needed for word alignment, `remotion-captions` for phrase grouping and `production-quality-gates` for review. Use existing free local resources and record any outside asset provenance and rights.

Build in `src/videos/PC-YT-Long-en/GrpcPodcast/`. Reuse the single `GolangInterviewVideo` registration. Preserve other slots, untracked drafts, deleted-file states, existing local edits and the migration and circuit-breaker implementations. Keep the PC episode selection reversible and switch its component, metadata and audio together. The old TechLongComposition and scenes/constants statically import a missing slot-level script.json, and old scenes look up scene numbers at module load. Isolate those imports from the podcast preview. Use the new episode's typed timeline. Do not fabricate legacy data or import old chapters. Keep private data and media out of Git.

## Finish at preview

Run `npx tsc --noEmit` after TS/TSX edits and report its exact result. Check timeline coverage, caption overlap, technical spelling, stale audio, seeking, dropped words and the last frame. Review the opening, trailers, Friday scene, club analogy and callback, status comparison, study result, recap and closing at full and phone size. Listen at the beginning, middle and end for drift. Distinguish listening checks from automated checks.

Open the existing Studio instance or run `npm run dev -- --force-new --port=3005`. Return the working preview link, changed files, actual duration and frame count, chapter timestamps, review notes and unresolved issues. Stop at Studio preview. Full video render, publishing, archive tags and replacing approved assets require the creator's explicit approval after preview.

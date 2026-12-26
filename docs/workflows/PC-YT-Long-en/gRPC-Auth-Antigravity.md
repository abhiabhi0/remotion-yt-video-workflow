# Antigravity production prompt · gRPC in a backend interview

Build a preview-ready English Remotion episode in this workspace for **PC-YT-Long-en**. Working title **Where Would You Use gRPC? The Authentication Follow-Up**. The viewer knows REST, has used a bearer token, and is preparing for a backend interview. By the end they should be able to sketch one checkout request and explain why a trusted service can still get a permission error.

Direct this as an interview that turns into a live architecture walkthrough. Follow **Order #42**. We see the caller, then the connection, then the credentials on a single call, then the decision inside Payment. Revisit the opening question at the end so the viewer can rehearse the answer. Implement the episode through Studio preview. A plan alone is insufficient.

## Start with the local project

1. Check `git status --short`. Read `AGENTS.md`, `.agents/skills/video-production/SKILL.md`, `docs/workflows/common/production-pipeline.md`, `docs/workflows/common/skill-selection.md`, and the PC slot's `WORKFLOW.md` and `technical-visualization.md`. Read README if present. It was deleted locally at inspection. Respect that change. Inspect the current Root, composition, constants, data and media before editing. State the skill choices and their purposes.
2. Lock the **current** `public/data/PC-YT-Long-en/script.txt`. Preserve spelling, TTS spacing and punctuation. The creator is generating speech. Under `public/audio/PC-YT-Long-en/` I found two candidates, `voiceover-grpc-auth.wav` (558.939 s) and `voiceover-grpc-auth1.wav` (559.984 s). Neither was designated final. Recheck for the creator's selection. If unclear, ask which take to use and proceed with the graphics and silent storyboard in parallel. Never select by timestamp, regenerate, rename, shorten or overwrite a take. Do not transfer timestamps between takes.
3. Keep the single `GolangInterviewVideo` registration. Build the new work in `src/videos/PC-YT-Long-en/GrpcAuth/`. Keep local episode data under `public/data/PC-YT-Long-en/grpc-auth/`. Leave old scenes, the untracked migration work, unrelated slots and existing user edits intact. Keep local data, media, and outputs out of Git.
4. **Check the import path before wiring the preview.** At inspection, only script.txt existed in the PC data folder. Both `TechLongComposition.tsx` and `scenes/constants.ts` statically import the missing slot-level script.json. Several old scenes call getSceneByNumber at module load. A conditional inside the existing scene loop alone will still load them. Give this episode its own typed timeline and entry module. Point the existing PC registration's component, dimensions, duration and audio props at that module together, reversibly. Avoid eager imports of the legacy graph for this episode. Preserve the previous entry for restoration. Check type resolution separately and report any missing legacy data. Never invent placeholder scenes to satisfy the old 22-scene array. Hide the circuit-breaker chapters and old music.

## Skills for this episode

Read the selected `.agents/skills/<name>/SKILL.md` files before use. Use the existing shared library.

| Job | Skills and purpose |
| --- | --- |
| Editorial direction | `research-and-verification` for protocol details and `instructional-storytelling` for question, example, prediction and payoff within the locked narration |
| Visual direction | `visual-explanation-design` for architecture, sequences and decisions, `visual-style` for typography and color, `video-shotcraft` for framing and match cuts |
| Implementation | `remotion-best-practices` and `motion-graphics` for reusable React and SVG components animated from the current frame |
| Synchronization | `ffmpeg` for probing and audio checks, local `whisperx` if word timings are missing and available locally, `remotion-captions` for readable phrase cues. Fall back to the existing local speech alignment tools if needed |
| Review | `production-quality-gates` for accuracy, audio, timing, phone readability and build results |

Use original vector drawings, text and the creator's audio. No external footage or paid calls are needed. Check local dependencies before importing. Keep a local asset record for any additional material.

## Art direction

Imagine a senior engineer drawing on a dark drafting surface. Give the interview questions their own look, warm paper #F8F3E8 with oversized ink type. As the question resolves, its underline becomes the route on the dark architecture drawing. Return to paper only for the interviewer, the recall test and the final answer. This change of background signals when the viewer should think for themselves.

- Work at 1920 × 1080, 30 fps unless current slot requirements differ. Use the slot's Plus Jakarta Sans bold for questions, Inter for labels and JetBrains Mono for identifiers. Aim for 84–108 px questions, 44–56 px labels, 40–48 px code and 48–54 px captions. Keep 7% side margins and reserve the lower fifth for optional captions. Check a 360 px wide preview.
- Use midnight #090F1E and near-white #F8FAFC. A cyan #52D9F5 arrow carries the call. A blue #82AFFF double line with certificate tabs marks the authenticated connection. An amber #FFD166 ticket represents a per-call token. Use a check and the word Allowed in green #66E3AB, a stop bar and a reason in coral #FF8278. Always pair color with text or shape.
- Establish browser on the left, Gateway at the boundary, Order in the middle and Inventory above Payment on the right. In a close-up keep Order left and Payment right. Dim irrelevant routes. Show one moving call at a time except during the explicit multiplexing comparison. Keep a small, consistent #42 mark so we can recognize the order across cuts.
- Let a spoken verb trigger a visible change. A certificate arrives, a claim fails, the call stops, the handler stays dark. Alternate wide topology, close inspection and full-frame questions. Use a fast opening, then allow roughly 3–6 seconds per meaningful action, longer for comparisons. Change scale at shifts in reasoning. Hold the camera still during reading. Avoid idle packet loops, neon decoration, stock server rooms, paragraphs on slides and bouncing captions.
- Use clean narration by default. Preserve the silence before a reveal. No countdown sound, constant music or per-word effects. Keep the source captions faithful. Use standard identifiers such as JWT, .proto and HTTP/2 in diagram labels even when TTS spells them out.

## Shot plan in narration order

Anchor each row to the corresponding phrase in the chosen recording. Each row can contain several shots. Avoid assigning fixed seconds in advance.

| Spoken cue | Picture and editorial purpose |
| --- | --- |
| 01 · “I was asked this exact question” | Open immediately on the interview question. Reveal “Where do you use gRPC?” then “How do you authenticate?” on separate lines as spoken. Underline **where** and **authenticate**. No ident. |
| 02 · “just pass a J W T” | Drop an amber JWT ticket on the answer line. Slide it aside to reveal an unanswered question, **Which service called?** Leave this unresolved. On the promise of a follow-up, briefly show two empty status fields. |
| 03 · “use gRPC everywhere” | Pull back from a checkout button to the full map. One tap sends Order #42 across the public boundary. Label Browser → Gateway REST in this example. Reveal the internal Order → Inventory and Order → Payment gRPC calls separately. Keep the Gateway → Order leg neutral unless explicitly defined. |
| 04 · “Five reasons” | Stay on the same order. Show its order ID as JSON, then as a compact encoded field. Zoom out to reveal the shared .proto contract and let its two edges connect a Go caller and Python server. No unlabeled random binary, fabricated byte counts or benchmarks. |
| 05 · “HTTP/2 multiplexing” | Change to a time axis. Interleave frames from two labeled streams on one connection between the same two peers. Then switch to three short diagrams showing many requests and one response, one request and many responses, and independent messages both ways. Label direction from the client's perspective. |
| 06 · “three levels” | Settle on Order → Payment. Introduce three questions in order, **Can I trust Payment? Can Payment identify Order? Who is this order for?** Treat these as teaching steps. The first two belong to transport. |
| 07 · “Standard TLS” | Payment presents a certificate. Order checks trust and server identity. Light both directions of the encrypted connection. On “Here's the catch” reveal the empty client identity field at Payment. The one-way part is certificate authentication. |
| 08 · “both sides carry certificates” | Replay the same view with the client certificate added. Each peer verifies the other. Then show a distinct Payment policy allowing Order. Swap in a verified but unlisted service and stop its call at policy. Restore Order #42. Distinguish a valid identity from permission to charge. |
| 09 · “authenticate a user” | Hold the verified connection in place. Open one RPC above it. Show a mock metadata line `authorization: Bearer <token>` separately from the order payload. Slide only the amber ticket into the metadata area. |
| 10 · “gRPC Interceptor” | Move inside Payment. Open a narrow space before the handler for the interceptor. Follow one call through signature, expiry, issuer and audience checks, then permission. Let the handler activate only on success. Replay a failure, keeping the handler visibly idle. On the streaming aside show unary and stream interceptor paths in Go. |
| 11 · “Wait. Do I pick mTLS or JWT?” | Hard cut to warm paper. Put **mTLS OR JWT?** at center. Hold through the natural pause. On “together” the two terms move onto the existing connection and call. Leave both visible. This is the main reveal. |
| 12 · “Which microservice is calling me?” | Build one readable answer in three passes. **Caller → Order Service** from mTLS. **User → user-42** from a validated delegated token. **May charge? → policy decision** from the requested action and granted scope. Resolve the unanswered question from shot 02. |
| 13 · “blindly forward” | Trace one token trying to follow two downstream branches. Stop at the wrong audience. Replace it with a token intended for Payment, then underline the allowed action separately. Use fictional labels `aud = payment` and `scope = payment:charge`. |
| 14 · “what status codes do you return?” | Bring back the two empty fields. Show **Expired token** and **Valid token, read-only access** before their answers. Let viewers predict during the existing speech. Keep 401 and 403 small and explicitly labeled HTTP analogies. |
| 15 · “UNAUTHENTICATED” | Replay the charge. Stop at expiry and reveal **16 · UNAUTHENTICATED**. Reset only the credential. This time validation passes but the charge permission is absent. Stop at authorization and reveal **7 · PERMISSION_DENIED**. Hold both outcomes together through “Mixing those two up”. Keep the mTLS connection verified throughout. |
| 16 · “Alright, let's put it all together” | Return to the exact opening composition. Let the viewer try answering. As the model answer plays, fill in five short lines on one sheet, each accompanied by a miniature replay of the relevant earlier drawing. Keep the completed sheet readable for a screenshot. |
| 17 · “Just remember those three mappings” | Highlight the interceptor before the handler, metadata over the request and certificates on the link, in spoken order. On the comment invitation leave one question, **What was your toughest backend interview question?** Leave space for YouTube end-screen elements. End with the voice. |

Use this wording for the five lines of the rehearsal sheet. Reveal each only when supported by speech.

1. Internal RPCs · typed contracts over HTTP/2
2. TLS · encrypted connection and server identity
3. mTLS · both peers verified
4. Metadata · validate the token and check permission
5. Invalid credentials → 16 · Missing permission → 7

## Technical review before preview

Record any narration concerns separately. Preserve the recording. Use the following evidence to guide the drawings and keep a local claim ledger.

| Evidence | Direction |
| --- | --- |
| [gRPC core concepts](https://grpc.io/docs/what-is-grpc/core-concepts/) and [Protobuf language guide](https://protobuf.dev/programming-guides/proto3/) | REST at the edge is a design choice here. A shared schema helps catch mismatches. Compatibility still depends on how it evolves. |
| [HTTP/2, RFC 9113 §2](https://www.rfc-editor.org/rfc/rfc9113.html#section-2) | Flag “without blocking each other” as too broad. Show interleaving. Use a brief qualifier, “TCP loss can still stall streams.” |
| [gRPC authentication](https://grpc.io/docs/guides/auth/), [metadata](https://grpc.io/docs/guides/metadata/) and [interceptors](https://grpc.io/docs/guides/interceptors/) | Keep connection authentication separate from per-RPC metadata. Metadata travels in HTTP/2 headers and trailers. The example uses request headers. |
| [JWT access token profile, RFC 9068](https://www.rfc-editor.org/rfc/rfc9068.html) | OAuth 2.0 is a framework. JWT is a token format. This example uses a delegated JWT access token. User identity depends on the token context. Combining mTLS and access tokens is an architecture choice. |
| [gRPC status codes](https://grpc.io/docs/guides/status-codes/) | Verify both names and numbers. The two examples are application decisions on an established connection. A failed TLS handshake is a different case. |

## Timing and completion

Probe the confirmed take with ffprobe. Align actual speech locally, manually reviewing gRPC, J W T, mTLS, OAuth, .proto, HTTP/2 and the two status names. Measure the quoted model answer from “We primarily” through “lacks permissions.” Flag a material mismatch with the spoken 60-second promise. Keep the rehearsal sheet untimed and preserve the recording.

Build contiguous sequences from rounded word-aligned start frames, starting at zero and ending at ceil(measured duration × fps). Drive all positions and reveals from Remotion frames. Check the first frame, the switch to the internal network, certificate directions, interceptor order, both rejection frames, the complete answer sheet and final frame. Inspect motion through the cuts, listen for drift and check the busiest frames at phone size. Verify that a viewer can identify the caller, user and failed check with sound off.

Run `npx tsc --noEmit` after TS/TSX changes and report its exact result. Run relevant existing checks. Open Studio with `npm run dev -- --force-new --port=3005` or use the existing instance. Report the working preview link, changed files, take and duration, measured rehearsal length, review timestamps, and any unresolved issues. Keep local QA notes with the episode. Stop at preview. Full rendering, publishing, tagging and replacing approved media require explicit approval after review.

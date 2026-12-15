# Future episodes for PC-YT-Long-en

Plan for English-speaking Go and backend developers who need to diagnose a production symptom or explain a design decision in an interview. The repository already contains gRPC authentication, podcast, and database migration material. Check the channel catalogue before selecting a topic. Publication status for these PC projects is unconfirmed.

## What to borrow from other explainers

The [Content Format Radar](../../../.agents/skills/content-format-radar/SKILL.md) comparison below uses public titles and descriptions. These are qualitative examples. Recent per-channel view medians, visual tags, and PC audience retention are unverified.

| Example | Editorial choice | Opportunity for PC |
|---|---|---|
| [Hussein Nasser on backend idempotency](https://www.youtube.com/watch?v=4OuaONkZw1I) | Frames a technical term around its importance to backend developers. | Give the viewer an engineering decision to make before introducing the term. |
| [Software Engineering Dictionary on idempotency](https://www.youtube.com/watch?v=QhTj3Ax98sY) | Moves from a simple repeated operation to a checkout whose response goes missing. | Checkout and a lost reply are already familiar examples. Make the distinctive part a runnable Go demonstration where the viewer predicts the stored result. |
| [ByteByteGo on double payment](https://blog.bytebytego.com/p/how-to-avoid-double-payment) | This adjacent written explainer connects retries with duplicate prevention. | Animate the client’s timeline alongside committed database rows so the viewer can see how two attempts can produce one order. |

## First pick — The request timed out. Did the order go through?

Open with a terminal showing a timeout and a database showing one committed order. Ask the viewer what happens if the client retries. Use one local Go order service and synthetic orders throughout. For the thumbnail, pair two request arrows with the text **How many orders?**

1. Commit an order, then have the local test harness discard its response. Freeze the trace. Ask what the client knows and what the database knows.
2. Replay with a naive handler. Count requests and committed rows separately. Replay again with one stable key per logical order, a database uniqueness constraint and an atomic write. Show the actual rows after each run.
3. Send two overlapping retries. Explain how the chosen database handles the conflict and what the caller receives. End by predicting what happens when the customer intentionally places a second identical order with a fresh key. Ask viewers which identifier their client should preserve across retries.

Scope the demo to order creation in a single database. If discussing payments, distinguish the local transaction from the provider’s contract. Stripe documents different retry behavior for API v1 and API v2. Cite the relevant version for any provider claim. [Stripe API reference](https://docs.stripe.com/api/idempotent_requests)

## Follow-up pitches

| Working title | Viewer prediction and visual payoff | Source and verification plan |
|---|---|---|
| The client left. Why is my Go server still working? | Cancel a local request while a worker is busy. Ask which goroutine stops. Replay with the worker observing cancellation and compare the event logs. | Read the [Go context package](https://pkg.go.dev/context) and the request context contract in [net/http](https://pkg.go.dev/net/http#Request.Context). Pin the Go version and run both cases. |
| Why did my Go service queue requests while the database was idle? | Hold the only available database connection in a local demo. Predict where a second query waits. Release the connection and show the query proceed. | Check [Go’s connection management guide](https://go.dev/doc/database/manage-connections). Record pool settings and inspect the change in wait count. |

## Prompt for the script agent

> Draft an English PC-YT-Long-en narration script for “The request timed out. Did the order go through?” Follow the slot workflow and the three beats in this brief. Open on the timeout and the committed row. Introduce idempotency after the viewer predicts the retry outcome. Give a minimal local Go example, state the database and version, and verify the trace before quoting output. Match each narration beat to what the viewer sees. Close with a fresh-key prediction. Save the script as a new episode draft for review.

After release, compare click-through rate and first-30-second retention with recent PC long-form uploads at comparable ages and traffic sources. Inspect retention around the first database reveal. Record the observed result here before choosing whether to repeat the format.

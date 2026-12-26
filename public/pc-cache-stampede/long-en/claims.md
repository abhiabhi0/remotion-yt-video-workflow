# Claims Ledger — Cache Stampede & Two-Layer Request Coalescing

Slot: `PC-YT-Long-en` (`GolangInterviewVideo`, episode `cache-stampede`)
Source narration: `public/data/PC-YT-Long-en/script.txt` (preserved verbatim; approved audio `public/audio/PC-YT-Long-en/voiceover.wav`).

| # | Claim | Source / Reference | Evidence Type | Confidence | On-Screen Representation | Status |
|---|---|---|---|---|---|---|
| 1 | Adding Redis alone does not prevent multiple concurrent cache misses from hitting the DB during a spike | Redis documentation (Cache-aside pattern); standard concurrency interleaving | Verified behavior | High | Multiple requests check empty Redis concurrently before first DB query returns | Verified |
| 2 | Cache-aside checks cache first; hit returns immediately; miss queries DB, writes cache, returns to caller | Microsoft Azure / AWS / Redis Cache-Aside documentation | Standard pattern | High | Step-by-step animated Hit (green) vs Miss (coral) paths | Verified |
| 3 | Cache stampede (thundering herd) occurs when concurrent misses amplify DB load, slowing refill and letting more requests pile in | Standard distributed-systems terminology (e.g., Facebook/Meta Memcache "Scaling Memcache at Facebook", NSDI 2013) | Verified concept | High | Flood of request pills hitting DB + feedback loop diagram | Verified |
| 4 | Request coalescing / in-flight promise / `singleflight` groups concurrent calls for the same key within one process so one loader executes and waiters share the result | Go `golang.org/x/sync/singleflight` docs; JS promise deduplication pattern | Verified behavior | High | 5 requests for Product 101 share 1 loader; Product 202 runs independently | Verified |
| 5 | In-memory coalescing only coordinates within one backend server process | Process memory isolation | Verified fact | High | 3 servers behind Load Balancer each issuing 1 DB query without L2 coordination | Verified |
| 6 | Combining L1 in-memory coalescing with L2 Redis lock avoids stampeding Redis with lock requests | Two-tier coalescing / lock fan-in reduction | Verified engineering pattern | High | Requests collapse inside each server first, then 1 lock request per server hits Redis | Verified |
| 7 | Redis `SET key token NX PX ttl` acquires a lock atomically only if absent, with expiration | Official Redis `SET` command documentation | Official spec | High | Visual atomic gate showing `SET lock:101 ownerA NX PX` | Verified |
| 8 | Re-checking cache after acquiring the lock (double-checked locking) avoids redundant DB queries if another server just populated it | Standard concurrency pattern | Verified pattern | High | Two-step check: lock won -> re-check Redis -> only then query DB | Verified |
| 9 | A lock without TTL causes indefinite waiting (deadlock) if the holder crashes before releasing | Distributed systems fundamentals | Verified fact | High | Crashed Server A holds lock forever -> Servers B & C stuck until TTL ring is added | Verified |
| 10 | Deleting a lock requires comparing the stored unique owner token before deleting (e.g., Redis Lua compare-and-delete) so a stalled server cannot delete a newer owner's lock | Redis Distributed Locks docs (correct unlock script) | Official spec | High | 4-step stalled-A / fresh-B race comparing `DEL` (dangerous) vs Lua token check (safe) | Verified |
| 11 | Expiring locks reduce duplicate DB queries drastically but cannot guarantee strictly one query under arbitrary stalls/GC pauses/slow DB queries | Kleppmann (2016) lock safety analysis; Redis docs | Verified nuance | High | Slow DB query outliving TTL -> 2nd query starts; bounded wait + stale/fail-fast fallback | Verified |
| 12 | Adding random TTL jitter spreads synchronized mass expirations across a window; hot keys can refresh in the background before expiry | AWS Builders' Library (Timeouts, retries, and backoff with jitter); probabilistic early expiration / refresh-ahead | Verified pattern | High | Timeline bar chart comparing spike at `10:00` vs spread across `9:50–10:10` (illustrative) | Verified |
| 13 | All shown quantities (`1M users`, `5 requests`, `Product 101/202`, `3 servers`, `10 min ± 10s`) are illustrative values from the narration, not benchmark measurements | `script.txt` | Teaching example | High | Clearly framed as conceptual examples; load bars use qualitative labels (`Calm`, `Busy`, `Overloaded`) | Verified |

## Notes on audio/script preservation
- Narration and `voiceover.wav` (416.566958s, 24 kHz mono PCM, mean -21.5 dB, peak -1.4 dB) are preserved unchanged.
- `public/data/PC-YT-Long-en/voiceover-script.txt` appears to be a pronunciation test snippet for "Redis" and was left untouched.

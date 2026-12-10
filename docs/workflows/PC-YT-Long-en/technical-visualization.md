# Technical visualization recipes

Use native SVG/React with Remotion frame timing as default; read relevant installed skills. Every diagram must model a verified concept and use consistent labels, direction and state.

| Capability | Recipe |
|---|---|
| Architecture | Nodes, boundaries, labeled links; animate one request at a time; show dependencies and failure |
| Sequence diagrams | Lifelines, ordered messages, responses, timeouts and retries; distinguish async from sync |
| Algorithms | Trace small input, highlight comparisons and mutations, show result and complexity |
| Database | Show rows, indexes, transaction boundaries, locks, replication and migration compatibility |
| Code | Highlight executing lines, track variables, show output; test examples |
| State machines | Explicit states, guards, events and transitions; show recovery |
| Data | Labeled axes, units, source and scale; no invented measurements |
| Concurrency | Separate lanes, interleaving, synchronization and race/deadlock examples |
| Infrastructure | Deployment boundaries, rollout, health checks, traffic switching and rollback |
| Networking | Packet direction, protocol layers, ordering, retransmission where relevant |
| Memory | Stack/heap or runtime-specific model; distinguish logical from physical layout |
| Terminal | Reproduce safe commands and actual output; mark simulated output |
| UI mockup | Show user action and resulting state; isolate Hyperframes experiments |
| Mathematics | Explain symbols and steps; use Manim when justified |
| Timeline | Align phases and events, show overlap, compatibility and rollback |

Examples: zero-downtime migration = database + timeline + sequence; circuit breaker = state machine + architecture; caching = sequence + architecture; Go concurrency = lanes + code; RAG = architecture + data flow. Prefer local Mermaid, D3, SVG, existing React components; optional React Flow, Shiki, Prism, Recharts, Lucide, Simple Icons, Manim or Three.js only after checking existing dependencies and licenses. These are libraries/tools, not necessarily agent skills.

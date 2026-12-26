# Build the LRU cache interview video in Go

Work in D:\Repos\spiritual-shorts. Implement and verify a complete English long-form Remotion Studio preview for PC-YT-Long-en. Continue through implementation and QA. Stop before full render, publishing, committing or tagging.

## Inputs and isolation

- Start with git status including untracked files. Read AGENTS.md, README.md, docs/workflows/README.md, .agents/skills/video-production/SKILL.md, docs/workflows/common/{production-pipeline,skill-selection}.md and docs/workflows/PC-YT-Long-en/{WORKFLOW,technical-visualization}.md. Preserve all drafts and local assets.
- Read public/data/PC-YT-Long-en/script.txt end to end. Keep it verbatim. I am supplying the finished voiceover. Locate the matching recording under public/audio/PC-YT-Long-en/ and verify its opening, middle and end against the script. Never use the gRPC track, temporary fragments or TTS. If missing or ambiguous, finish independent code, visual components and tests, then report the missing input. Never invent final timings.
- Use all seven parts of [On-screen code and visual references](https://chatgpt.com/s/t_6b20fde1b14881919e5d48d32ff78d63) as visual guidance only. Equivalent pseudocode and two tested standalone Go examples are included below for offline use. Local narration controls pacing and content. Do not introduce material from the shared chat's opening.
- Reinspect src/Root.tsx, TechLongComposition.tsx, scenes/constants.ts, PcLongRouter.tsx, current data schema and package scripts. Reuse the single GolangInterviewVideo registration. At planning time Root used TechLongComposition and constants, both statically importing a missing public/data/PC-YT-Long-en/script.json. The untracked router was separate. Resolve this dependency for the active preview without overwriting legacy data, breaking other episodes or inventing a legacy schema. Avoid importing legacy constants for the new episode if their JSON remains absent. Preserve existing selections. Isolate new components under src/videos/PC-YT-Long-en/LruCache/ and new timing data under public/data/PC-YT-Long-en/lru-cache/. Keep production data and audio local.
- Read selected SKILL.md files and state choices before editing. Use research-and-verification for a short claim ledger, instructional-storytelling for teaching order only, visual-explanation-design and video-shotcraft for shot planning. Apply bang-motion to the continuous opening, motion-graphics to changes of state, remotion-best-practices to deterministic React/SVG and synthetic-screen-recording to real test output. Use ffmpeg for probing, whisperx if timings are missing, remotion-captions for optional captions, motionmaxxing and production-quality-gates for review. Adapt only the relevant techniques. No separate HTML runtime. Native SVG suffices for lists and the two-line chart. Check shared assets first, use local fonts and graphics, record provenance, avoid paid calls, stock footage and AI-generated code images.

## Art direction and timing

Build one evolving interview whiteboard. Start directly on “Design an LRU cache” with Get, Put and an empty eviction slot competing for the O(1) target. Let a fourth key approach three occupied slots. Keep the victim unknown until the spoken reveal. Use the same keys and positions to connect the initial puzzle, the expensive scan and the direct tail lookup. The payoff is seeing the scan disappear.

Use 1920×1080, 30 fps unless the existing slot specifies otherwise. Deep ink background, off-white labels, JetBrains Mono code, cyan lookup paths, amber current work, coral eviction and a check symbol for confirmed results. Pair colors with labels and arrowheads. Maintain MRU/head left, LRU/tail right. Keep each node's identity as it moves. Draw Next above and Prev below with separate arrowheads, nil endpoints and map arrows anchored to the actual nodes. A node moving to the front stays the same object.

Probe duration with ffprobe. Reuse verified timestamps or align locally to the audio, correcting Get, Put, nil, LRU, FIFO, Go, goroutine, variable names, letters and complexities. Save transcript, word cues and shot plan with spoken anchors, frames, before/after state, code ranges, evidence and QA checks. Cover the full recording through ceil(duration × fps), preserving pauses. Make each frame seekable from immutable trace events and useCurrentFrame. No wall-clock animations or random layouts. Keep BGM off. Reserve caption space without covering code.

During code explanations, alternate a full-width diagram, roughly 60/40 code and state, and full-width code when lines are long. Show 5–12 relevant lines at a time with the function name pinned, stable line numbers, indentation, syntax colors and one active statement. Aim for 36–42 px code at 1080p. Measure actual text widths, expand the pane or cut to a closer view before anything clips. Never shrink a whole file onto one screen. Keep code stationary while it is being read. Reveal complete logical blocks on spoken cues. Highlight the condition, show its result, then animate only the taken branch. Use separate inputs to explain alternate branches. Keep enough time to read the result. Distinguish “Pseudocode” from “Go” explicitly. Match the same operation across views using the same highlights. Derive displayed Go directly from gofmt source. No fake IDE chrome, typing filler, screenshots or decorative camera movement over code.

## Storyboard in recording order

1. Define LRU. Fill capacity three, showing A → B A → C B A in successive snapshots. Get(A) produces A C B. Pause on “Which element should we remove?” At the answer show FIFO evicting A and LRU evicting B from the same access history. Land on D A C for LRU. Show Get hit/miss and Put update/insert separately. Updates refresh recency without consuming a slot.
2. Show an unordered table with columns key, value and lastUsed. Tick 1, 2, 3, then Get(A) changes only A's stamp to 4. At Put(D) trace every row with a running minimum, select B at 2, delete it and insert D at 5. Mark scan order illustrative. The table must never look sorted by recency. Walk through the first pseudocode below. Expand the scan to one million entries as a count of work, without invented timings.
3. At “What if … we always knew where it was?” carry the selected minimum into a permanent tail marker. Demonstrate array shifts, the missing predecessor in a conventional singly linked list, and local rewiring with Prev and Next. Show why a list alone still has to search. Introduce the key-to-node map exactly when the narration solves lookup.
4. Replay C B A → A C B → D A C. Trace map[A] directly to A, detach it, set tail to B and reconnect A before C. Leave the map arrow attached. On eviction show unlink and map deletion as one conceptual operation. In pseudocode and Go close-ups follow the actual delete-then-remove order. Insert D and register its pointer. Walk through the optimized helper pseudocode and both public operations.
5. Go, map only. Show Entry, LRUCache, constructor, Get, then Put in blocks. Use a local copy beside the stored entry. After entry.LastUsed changes, leave the stored stamp untouched until l.cache[key] = entry. During range show found, minLastUsed and lruKey. Explain the first candidate and subsequent comparisons visually. Assume no uint64 wraparound.
6. Go, custom list. Show map[int]*Node, no container/list. Trace tail.Key back to the map entry to explain the duplicated key. Reset to a clearly labeled helper example A ↔ B ↔ C. Synchronize A.Next = C and C.Prev = A individually, then clear B's links. Show separate head, tail and singleton removals, empty insertion and already-head early return. Follow addToFront, moveToFront, Get and Put. Map entries survive promotion. The eviction branch saves the victim before deletion.
7. Capacity two. Replay both programs with the same inputs. After each call show MRU first. Put(1,10) [1], Put(2,20) [2,1], Get(1) returns 10 [1,2], Put(3,30) evicts 2 [3,1], Get(2) returns −1 unchanged, Get(3) returns 30 unchanged, Put(1,100) [1,3], Put(4,40) evicts 3 [4,1]. The final three printed values are extra verification. Show them in a compact test result only if time permits. Do not add narration or change the spoken trace.
8. Reveal a comparison table by row. Get, existing-key update and insert with space are average O(1) for both. Full insertion with eviction is O(N) for scanning and average O(1) for the indexed list. Both use O(N) space. Contrast per-entry stamps plus a counter with two links per node. Plot cache size N against illustrative eviction work, rising line versus flat line, explicitly labeled “Asymptotic illustration • no benchmark data”. Both examples lack synchronization.
9. Use two goroutine lanes showing how even a hit changes shared state. Show one mutex around the complete Get or Put, covering map and counter or map and list together. Label this as a proposed fix. Finish on the same cache with two distinct cues, direct key lookup and recency order. Let the final frame hold through the last spoken word.

## Pseudocode masters

Use these as separate teaching blocks. Store capacity at initialization in both. Show NULL here and nil in Go.

```text
INITIALIZE(capacity)
    cache ← empty map
    counter ← 0

GET(key)
    IF key absent THEN RETURN -1
    counter ← counter + 1
    cache[key].lastUsed ← counter
    RETURN cache[key].value

PUT(key, value)
    IF capacity ≤ 0 THEN RETURN
    IF key present
        counter ← counter + 1
        cache[key] ← (value, counter)
        RETURN
    IF size(cache) = capacity
        victim ← minimum lastUsed key by full scan
        DELETE cache[victim]
    counter ← counter + 1
    cache[key] ← (value, counter)
```

```text
INITIALIZE(capacity)
    cache ← empty map
    head ← NULL
    tail ← NULL

REMOVE(n)
    IF n.prev ≠ NULL THEN n.prev.next ← n.next
    ELSE head ← n.next
    IF n.next ≠ NULL THEN n.next.prev ← n.prev
    ELSE tail ← n.prev
    n.prev ← NULL
    n.next ← NULL

ADD_TO_FRONT(n)
    n.prev ← NULL
    n.next ← head
    IF head ≠ NULL THEN head.prev ← n
    ELSE tail ← n
    head ← n

MOVE_TO_FRONT(n)
    IF n = head THEN RETURN
    REMOVE(n)
    ADD_TO_FRONT(n)

GET(key)
    IF key absent THEN RETURN -1
    n ← cache[key]
    MOVE_TO_FRONT(n)
    RETURN n.value

PUT(key, value)
    IF capacity ≤ 0 THEN RETURN
    IF key present
        n ← cache[key]
        n.value ← value
        MOVE_TO_FRONT(n)
        RETURN
    IF size(cache) = capacity
        victim ← tail
        DELETE cache[victim.key]
        REMOVE(victim)
    n ← NEW NODE(key, value)
    ADD_TO_FRONT(n)
    cache[key] ← n
```

## Verification and delivery

Use [Go maps](https://go.dev/blog/maps), [Go specification](https://go.dev/ref/spec) and [sync.Mutex](https://pkg.go.dev/sync#Mutex) to check language behavior. Run the two Go files separately, each in its own directory. Require stdout 10, -1, 30, -1, 100, 40 on separate lines. Add tests for zero/negative and unit capacity, misses, repeated hits, updates while full and edge removals. At completed operation boundaries check unique keys, map/list agreement, reciprocal links, correct endpoints, size and absence of cycles. Check rendered trace events against the tests.

Capture a baseline and post-edit npx tsc --noEmit result and report exact failures. Run relevant project checks. Inspect preview stills at phone size and actual playback across opening, both pseudocode passes, widest Go line, pointer transitions, test output, complexity, locking and ending. Check captions, speech sync, clipping, occlusion, stale arrows and scene boundaries. Fix issues and recheck. Start npm run dev -- --force-new --port=3005 and verify the composition opens. Return the working Studio link, files changed, cue times for review, evidence, test results and outstanding limitations. Stop for preview approval.

## Go source for the two independent examples

### Map plus logical counter

```go
package main

import "fmt"

type Entry struct {
	Value    int
	LastUsed uint64
}
type LRUCache struct {
	capacity int
	counter  uint64
	cache    map[int]Entry
}

func NewLRUCache(capacity int) *LRUCache {
	return &LRUCache{
		capacity: capacity,
		cache:    make(map[int]Entry),
	}
}

func (l *LRUCache) Get(key int) int {
	entry, exists := l.cache[key]
	if !exists {
		return -1
	}
	l.counter++
	entry.LastUsed = l.counter
	l.cache[key] = entry
	return entry.Value
}

func (l *LRUCache) Put(key, value int) {
	if l.capacity <= 0 {
		return
	}
	if entry, exists := l.cache[key]; exists {
		l.counter++
		entry.Value = value
		entry.LastUsed = l.counter
		l.cache[key] = entry
		return
	}
	if len(l.cache) >= l.capacity {
		var lruKey int
		var minLastUsed uint64
		found := false
		for k, entry := range l.cache {
			if !found || entry.LastUsed < minLastUsed {
				lruKey = k
				minLastUsed = entry.LastUsed
				found = true
			}
		}
		delete(l.cache, lruKey)
	}
	l.counter++
	l.cache[key] = Entry{Value: value, LastUsed: l.counter}
}

func main() {
	c := NewLRUCache(2)
	c.Put(1, 10)
	c.Put(2, 20)
	fmt.Println(c.Get(1))
	c.Put(3, 30)
	fmt.Println(c.Get(2))
	fmt.Println(c.Get(3))
	c.Put(1, 100)
	c.Put(4, 40)
	fmt.Println(c.Get(3))
	fmt.Println(c.Get(1))
	fmt.Println(c.Get(4))
}
```

### Map plus custom doubly linked list

```go
package main

import "fmt"

type Node struct {
	Key, Value int
	Prev, Next *Node
}
type LRUCache struct {
	capacity   int
	cache      map[int]*Node
	head, tail *Node
}

func NewLRUCache(capacity int) *LRUCache {
	return &LRUCache{
		capacity: capacity,
		cache:    make(map[int]*Node),
	}
}

func (l *LRUCache) removeNode(node *Node) {
	if node.Prev != nil {
		node.Prev.Next = node.Next
	} else {
		l.head = node.Next
	}
	if node.Next != nil {
		node.Next.Prev = node.Prev
	} else {
		l.tail = node.Prev
	}
	node.Prev = nil
	node.Next = nil
}

func (l *LRUCache) addToFront(node *Node) {
	node.Prev = nil
	node.Next = l.head
	if l.head != nil {
		l.head.Prev = node
	} else {
		l.tail = node
	}
	l.head = node
}

func (l *LRUCache) moveToFront(node *Node) {
	if l.head == node {
		return
	}
	l.removeNode(node)
	l.addToFront(node)
}

func (l *LRUCache) Get(key int) int {
	node, exists := l.cache[key]
	if !exists {
		return -1
	}
	l.moveToFront(node)
	return node.Value
}

func (l *LRUCache) Put(key, value int) {
	if l.capacity <= 0 {
		return
	}
	if node, exists := l.cache[key]; exists {
		node.Value = value
		l.moveToFront(node)
		return
	}
	if len(l.cache) >= l.capacity {
		lru := l.tail
		delete(l.cache, lru.Key)
		l.removeNode(lru)
	}
	node := &Node{Key: key, Value: value}
	l.addToFront(node)
	l.cache[key] = node
}

func main() {
	c := NewLRUCache(2)
	c.Put(1, 10)
	c.Put(2, 20)
	fmt.Println(c.Get(1))
	c.Put(3, 30)
	fmt.Println(c.Get(2))
	fmt.Println(c.Get(3))
	c.Put(1, 100)
	c.Put(4, 40)
	fmt.Println(c.Get(3))
	fmt.Println(c.Get(1))
	fmt.Println(c.Get(4))
}
```

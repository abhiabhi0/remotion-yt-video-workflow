/**
 * Verified Pseudocode masters and Go source lines derived directly from
 * gofmt-formatted `experiments/lru-go/map-only/main.go` and `experiments/lru-go/dll/main.go`.
 * Line numbers are exact 1-based file line numbers.
 */

export type CodeKind = 'pseudocode' | 'go-map' | 'go-dll';

export interface CodeLine {
  lineNumber: number;
  text: string;
}

export interface CodeBlockSpec {
  id: string;
  kind: CodeKind;
  badge: string;
  pinnedTitle: string;
  lines: readonly CodeLine[];
  /** Longest visual character count (with 2-space tab expansion) for clip-free layout sizing */
  maxVisualChars: number;
}

function makeBlock(
  id: string,
  kind: CodeKind,
  badge: string,
  pinnedTitle: string,
  startLine: number,
  rawLines: readonly string[],
): CodeBlockSpec {
  const lines: CodeLine[] = rawLines.map((text, idx) => ({
    lineNumber: startLine + idx,
    text,
  }));
  const maxVisualChars = lines.reduce((max, l) => {
    const visual = l.text.replace(/\t/g, '  ').length;
    return Math.max(max, visual);
  }, 0);
  return { id, kind, badge, pinnedTitle, lines, maxVisualChars };
}

// ============================================================================
// PSEUDOCODE MASTERS (Section 1: Hashmap + Counter, Section 2: Hashmap + DLL)
// ============================================================================

export const PSEUDO_MAP_INIT = makeBlock(
  'pseudo-map-init',
  'pseudocode',
  'PSEUDOCODE · MAP + COUNTER',
  'INITIALIZE(capacity)',
  1,
  [
    'INITIALIZE(capacity)',
    '    cache ← empty map',
    '    counter ← 0',
  ],
);

export const PSEUDO_MAP_GET = makeBlock(
  'pseudo-map-get',
  'pseudocode',
  'PSEUDOCODE · MAP + COUNTER',
  'GET(key)',
  4,
  [
    'GET(key)',
    '    IF key absent THEN RETURN -1',
    '    counter ← counter + 1',
    '    cache[key].lastUsed ← counter',
    '    RETURN cache[key].value',
  ],
);

export const PSEUDO_MAP_PUT = makeBlock(
  'pseudo-map-put',
  'pseudocode',
  'PSEUDOCODE · MAP + COUNTER',
  'PUT(key, value)',
  9,
  [
    'PUT(key, value)',
    '    IF capacity ≤ 0 THEN RETURN',
    '    IF key present',
    '        counter ← counter + 1',
    '        cache[key] ← (value, counter)',
    '        RETURN',
    '    IF size(cache) = capacity',
    '        victim ← minimum lastUsed key by full scan',
    '        DELETE cache[victim]',
    '    counter ← counter + 1',
    '    cache[key] ← (value, counter)',
  ],
);

export const PSEUDO_DLL_INIT = makeBlock(
  'pseudo-dll-init',
  'pseudocode',
  'PSEUDOCODE · MAP + DOUBLY LINKED LIST',
  'INITIALIZE(capacity)',
  1,
  [
    'INITIALIZE(capacity)',
    '    cache ← empty map',
    '    head ← NULL',
    '    tail ← NULL',
  ],
);

export const PSEUDO_DLL_REMOVE = makeBlock(
  'pseudo-dll-remove',
  'pseudocode',
  'PSEUDOCODE · MAP + DOUBLY LINKED LIST',
  'REMOVE(n)',
  5,
  [
    'REMOVE(n)',
    '    IF n.prev ≠ NULL THEN n.prev.next ← n.next',
    '    ELSE head ← n.next',
    '    IF n.next ≠ NULL THEN n.next.prev ← n.prev',
    '    ELSE tail ← n.prev',
    '    n.prev ← NULL',
    '    n.next ← NULL',
  ],
);

export const PSEUDO_DLL_ADD = makeBlock(
  'pseudo-dll-add',
  'pseudocode',
  'PSEUDOCODE · MAP + DOUBLY LINKED LIST',
  'ADD_TO_FRONT(n)',
  12,
  [
    'ADD_TO_FRONT(n)',
    '    n.prev ← NULL',
    '    n.next ← head',
    '    IF head ≠ NULL THEN head.prev ← n',
    '    ELSE tail ← n',
    '    head ← n',
  ],
);

export const PSEUDO_DLL_MOVE = makeBlock(
  'pseudo-dll-move',
  'pseudocode',
  'PSEUDOCODE · MAP + DOUBLY LINKED LIST',
  'MOVE_TO_FRONT(n)',
  18,
  [
    'MOVE_TO_FRONT(n)',
    '    IF n = head THEN RETURN',
    '    REMOVE(n)',
    '    ADD_TO_FRONT(n)',
  ],
);

export const PSEUDO_DLL_GET = makeBlock(
  'pseudo-dll-get',
  'pseudocode',
  'PSEUDOCODE · MAP + DOUBLY LINKED LIST',
  'GET(key)',
  22,
  [
    'GET(key)',
    '    IF key absent THEN RETURN -1',
    '    n ← cache[key]',
    '    MOVE_TO_FRONT(n)',
    '    RETURN n.value',
  ],
);

export const PSEUDO_DLL_PUT = makeBlock(
  'pseudo-dll-put',
  'pseudocode',
  'PSEUDOCODE · MAP + DOUBLY LINKED LIST',
  'PUT(key, value)',
  27,
  [
    'PUT(key, value)',
    '    IF capacity ≤ 0 THEN RETURN',
    '    IF key present',
    '        n ← cache[key]',
    '        n.value ← value',
    '        MOVE_TO_FRONT(n)',
    '        RETURN',
    '    IF size(cache) = capacity',
    '        victim ← tail',
    '        DELETE cache[victim.key]',
    '        REMOVE(victim)',
    '    n ← NEW NODE(key, value)',
    '    ADD_TO_FRONT(n)',
    '    cache[key] ← n',
  ],
);

// ============================================================================
// GO SOURCE 1: Map + Logical Counter (gofmt exact lines from main.go)
// ============================================================================

export const GO_MAP_TYPES = makeBlock(
  'go-map-types',
  'go-map',
  'GO · MAP + COUNTER',
  'type Entry, type LRUCache',
  5,
  [
    'type Entry struct {',
    '\tValue    int',
    '\tLastUsed uint64',
    '}',
    '',
    'type LRUCache struct {',
    '\tcapacity int',
    '\tcounter  uint64',
    '\tcache    map[int]Entry',
    '}',
  ],
);

export const GO_MAP_CTOR = makeBlock(
  'go-map-ctor',
  'go-map',
  'GO · MAP + COUNTER',
  'func NewLRUCache(capacity int) *LRUCache',
  16,
  [
    'func NewLRUCache(capacity int) *LRUCache {',
    '\treturn &LRUCache{',
    '\t\tcapacity: capacity,',
    '\t\tcache:    make(map[int]Entry),',
    '\t}',
    '}',
  ],
);

export const GO_MAP_GET = makeBlock(
  'go-map-get',
  'go-map',
  'GO · MAP + COUNTER',
  'func (l *LRUCache) Get(key int) int',
  23,
  [
    'func (l *LRUCache) Get(key int) int {',
    '\tentry, exists := l.cache[key]',
    '\tif !exists {',
    '\t\treturn -1',
    '\t}',
    '\tl.counter++',
    '\tentry.LastUsed = l.counter',
    '\tl.cache[key] = entry',
    '\treturn entry.Value',
    '}',
  ],
);

export const GO_MAP_PUT_HEAD = makeBlock(
  'go-map-put-head',
  'go-map',
  'GO · MAP + COUNTER',
  'func (l *LRUCache) Put(key, value int) — guard & update',
  34,
  [
    'func (l *LRUCache) Put(key, value int) {',
    '\tif l.capacity <= 0 {',
    '\t\treturn',
    '\t}',
    '\tif entry, exists := l.cache[key]; exists {',
    '\t\tl.counter++',
    '\t\tentry.Value = value',
    '\t\tentry.LastUsed = l.counter',
    '\t\tl.cache[key] = entry',
    '\t\treturn',
    '\t}',
  ],
);

export const GO_MAP_PUT_EVICT = makeBlock(
  'go-map-put-evict',
  'go-map',
  'GO · MAP + COUNTER',
  'func (l *LRUCache) Put(key, value int) — scan & insert',
  45,
  [
    '\tif len(l.cache) >= l.capacity {',
    '\t\tvar lruKey int',
    '\t\tvar minLastUsed uint64',
    '\t\tfound := false',
    '\t\tfor k, entry := range l.cache {',
    '\t\t\tif !found || entry.LastUsed < minLastUsed {',
    '\t\t\t\tlruKey = k',
    '\t\t\t\tminLastUsed = entry.LastUsed',
    '\t\t\t\tfound = true',
    '\t\t\t}',
    '\t\t}',
    '\t\tdelete(l.cache, lruKey)',
    '\t}',
    '\tl.counter++',
    '\tl.cache[key] = Entry{Value: value, LastUsed: l.counter}',
    '}',
  ],
);

// ============================================================================
// GO SOURCE 2: Map + Custom Doubly Linked List (gofmt exact lines from main.go)
// ============================================================================

export const GO_DLL_TYPES = makeBlock(
  'go-dll-types',
  'go-dll',
  'GO · MAP + DOUBLY LINKED LIST',
  'type Node, type LRUCache, NewLRUCache',
  5,
  [
    'type Node struct {',
    '\tKey, Value int',
    '\tPrev, Next *Node',
    '}',
    '',
    'type LRUCache struct {',
    '\tcapacity   int',
    '\tcache      map[int]*Node',
    '\thead, tail *Node',
    '}',
  ],
);

export const GO_DLL_CTOR = makeBlock(
  'go-dll-ctor',
  'go-dll',
  'GO · MAP + DOUBLY LINKED LIST',
  'func NewLRUCache(capacity int) *LRUCache',
  16,
  [
    'func NewLRUCache(capacity int) *LRUCache {',
    '\treturn &LRUCache{',
    '\t\tcapacity: capacity,',
    '\t\tcache:    make(map[int]*Node),',
    '\t}',
    '}',
  ],
);

export const GO_DLL_REMOVE = makeBlock(
  'go-dll-remove',
  'go-dll',
  'GO · MAP + DOUBLY LINKED LIST',
  'func (l *LRUCache) removeNode(node *Node)',
  23,
  [
    'func (l *LRUCache) removeNode(node *Node) {',
    '\tif node.Prev != nil {',
    '\t\tnode.Prev.Next = node.Next',
    '\t} else {',
    '\t\tl.head = node.Next',
    '\t}',
    '\tif node.Next != nil {',
    '\t\tnode.Next.Prev = node.Prev',
    '\t} else {',
    '\t\tl.tail = node.Prev',
    '\t}',
    '\tnode.Prev = nil',
    '\tnode.Next = nil',
    '}',
  ],
);

export const GO_DLL_ADD = makeBlock(
  'go-dll-add',
  'go-dll',
  'GO · MAP + DOUBLY LINKED LIST',
  'func (l *LRUCache) addToFront(node *Node)',
  38,
  [
    'func (l *LRUCache) addToFront(node *Node) {',
    '\tnode.Prev = nil',
    '\tnode.Next = l.head',
    '\tif l.head != nil {',
    '\t\tl.head.Prev = node',
    '\t} else {',
    '\t\tl.tail = node',
    '\t}',
    '\tl.head = node',
    '}',
  ],
);

export const GO_DLL_MOVE = makeBlock(
  'go-dll-move',
  'go-dll',
  'GO · MAP + DOUBLY LINKED LIST',
  'func (l *LRUCache) moveToFront(node *Node)',
  49,
  [
    'func (l *LRUCache) moveToFront(node *Node) {',
    '\tif l.head == node {',
    '\t\treturn',
    '\t}',
    '\tl.removeNode(node)',
    '\tl.addToFront(node)',
    '}',
  ],
);

export const GO_DLL_GET = makeBlock(
  'go-dll-get',
  'go-dll',
  'GO · MAP + DOUBLY LINKED LIST',
  'func (l *LRUCache) Get(key int) int',
  57,
  [
    'func (l *LRUCache) Get(key int) int {',
    '\tnode, exists := l.cache[key]',
    '\tif !exists {',
    '\t\treturn -1',
    '\t}',
    '\tl.moveToFront(node)',
    '\treturn node.Value',
    '}',
  ],
);

export const GO_DLL_PUT = makeBlock(
  'go-dll-put',
  'go-dll',
  'GO · MAP + DOUBLY LINKED LIST',
  'func (l *LRUCache) Put(key, value int)',
  66,
  [
    'func (l *LRUCache) Put(key, value int) {',
    '\tif l.capacity <= 0 {',
    '\t\treturn',
    '\t}',
    '\tif node, exists := l.cache[key]; exists {',
    '\t\tnode.Value = value',
    '\t\tl.moveToFront(node)',
    '\t\treturn',
    '\t}',
    '\tif len(l.cache) >= l.capacity {',
    '\t\tlru := l.tail',
    '\t\tdelete(l.cache, lru.Key)',
    '\t\tl.removeNode(lru)',
    '\t}',
    '\tnode := &Node{Key: key, Value: value}',
    '\tl.addToFront(node)',
    '\tl.cache[key] = node',
    '}',
  ],
);

export const GO_MAIN_TRACE = makeBlock(
  'go-main-trace',
  'go-dll',
  'GO · SHARED TEST DRIVER',
  'func main()',
  85,
  [
    'func main() {',
    '\tc := NewLRUCache(2)',
    '\tc.Put(1, 10)',
    '\tc.Put(2, 20)',
    '\tfmt.Println(c.Get(1))',
    '\tc.Put(3, 30)',
    '\tfmt.Println(c.Get(2))',
    '\tfmt.Println(c.Get(3))',
    '\tc.Put(1, 100)',
    '\tc.Put(4, 40)',
    '\t// extra verification: 3, 1, 4',
    '}',
  ],
);

export const GO_MUTEX_FIX = makeBlock(
  'go-mutex-fix',
  'go-dll',
  'PROPOSED FIX · sync.Mutex (NOT IN BASE CODE)',
  'Thread-safe Get & Put with sync.Mutex',
  1,
  [
    'type SafeLRUCache struct {',
    '\tmu sync.Mutex',
    '\t// ... capacity, cache, head, tail',
    '}',
    'func (l *SafeLRUCache) Get(key int) int {',
    '\tl.mu.Lock()',
    '\tdefer l.mu.Unlock()',
    '\t// lookup + moveToFront under one lock',
    '}',
  ],
);

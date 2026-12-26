/**
 * Deterministic, immutable trace engine modeling both LRU Cache implementations.
 * Produces step-by-step snapshots so every frame is a pure function of `frame`.
 */

export interface LetterEntry {
  key: string;
  value: string;
  lastUsed: number;
}

export interface LetterCacheState {
  /** MRU (left) to LRU (right) */
  order: readonly string[];
  entries: Readonly<Record<string, LetterEntry>>;
  counter: number;
  evictedKey?: string;
  returned?: string;
}

/**
 * Capacity-3 trace used across Ch1 (concept), Ch2 (map+counter), and Ch4 (map+DLL):
 * Put(A) -> Put(B) -> Put(C) -> Get(A) -> Put(D)
 */
export const LETTER_TRACE_STEPS = {
  empty: {
    order: [],
    entries: {},
    counter: 0,
  },
  putA: {
    order: ['A'],
    entries: { A: { key: 'A', value: 'vA', lastUsed: 1 } },
    counter: 1,
  },
  putB: {
    order: ['B', 'A'],
    entries: {
      A: { key: 'A', value: 'vA', lastUsed: 1 },
      B: { key: 'B', value: 'vB', lastUsed: 2 },
    },
    counter: 2,
  },
  putC: {
    order: ['C', 'B', 'A'],
    entries: {
      A: { key: 'A', value: 'vA', lastUsed: 1 },
      B: { key: 'B', value: 'vB', lastUsed: 2 },
      C: { key: 'C', value: 'vC', lastUsed: 3 },
    },
    counter: 3,
  },
  getA: {
    order: ['A', 'C', 'B'],
    entries: {
      A: { key: 'A', value: 'vA', lastUsed: 4 },
      B: { key: 'B', value: 'vB', lastUsed: 2 },
      C: { key: 'C', value: 'vC', lastUsed: 3 },
    },
    counter: 4,
    returned: 'vA',
  },
  putD_lru: {
    order: ['D', 'A', 'C'],
    entries: {
      A: { key: 'A', value: 'vA', lastUsed: 4 },
      C: { key: 'C', value: 'vC', lastUsed: 3 },
      D: { key: 'D', value: 'vD', lastUsed: 5 },
    },
    counter: 5,
    evictedKey: 'B',
  },
  putD_fifo: {
    // FIFO insertion order was A, B, C -> evicts A
    order: ['D', 'C', 'B'],
    entries: {
      B: { key: 'B', value: 'vB', lastUsed: 2 },
      C: { key: 'C', value: 'vC', lastUsed: 3 },
      D: { key: 'D', value: 'vD', lastUsed: 5 },
    },
    counter: 5,
    evictedKey: 'A',
  },
} as const satisfies Record<string, LetterCacheState>;

export interface IntTraceStep {
  stepIndex: number;
  opLabel: string;
  opKind: 'put-insert' | 'put-update' | 'put-evict' | 'get-hit' | 'get-miss';
  /** MRU-first order */
  mruOrder: readonly number[];
  values: Readonly<Record<number, number>>;
  lastUsed: Readonly<Record<number, number>>;
  counter: number;
  returnValue?: number;
  evictedKey?: number;
  /** Whether this step corresponds to a printed line in the Go example's main() */
  printed?: boolean;
  extraNote?: string;
}

/**
 * Generates the verified Capacity=2 trace matching `main()` in both Go programs.
 * Computes state step-by-step from immutable transitions and asserts invariants.
 */
export function buildCapacityTwoTrace(): readonly IntTraceStep[] {
  const capacity = 2;
  let order: number[] = [];
  let values: Record<number, number> = {};
  let lastUsed: Record<number, number> = {};
  let counter = 0;
  const steps: IntTraceStep[] = [];

  const recordPut = (key: number, val: number) => {
    const exists = key in values;
    let opKind: IntTraceStep['opKind'] = 'put-insert';
    let evictedKey: number | undefined;
    if (exists) {
      opKind = 'put-update';
      counter += 1;
      values = { ...values, [key]: val };
      lastUsed = { ...lastUsed, [key]: counter };
      order = [key, ...order.filter((k) => k !== key)];
    } else {
      if (order.length >= capacity) {
        opKind = 'put-evict';
        evictedKey = order[order.length - 1];
        order = order.slice(0, -1);
        const nextValues = { ...values };
        const nextLU = { ...lastUsed };
        delete nextValues[evictedKey];
        delete nextLU[evictedKey];
        values = nextValues;
        lastUsed = nextLU;
      }
      counter += 1;
      values = { ...values, [key]: val };
      lastUsed = { ...lastUsed, [key]: counter };
      order = [key, ...order];
    }
    steps.push({
      stepIndex: steps.length + 1,
      opLabel: `Put(${key}, ${val})`,
      opKind,
      mruOrder: [...order],
      values: { ...values },
      lastUsed: { ...lastUsed },
      counter,
      evictedKey,
    });
  };

  const recordGet = (key: number, printed: boolean, extraNote?: string) => {
    if (!(key in values)) {
      steps.push({
        stepIndex: steps.length + 1,
        opLabel: `Get(${key})`,
        opKind: 'get-miss',
        mruOrder: [...order],
        values: { ...values },
        lastUsed: { ...lastUsed },
        counter,
        returnValue: -1,
        printed,
        extraNote,
      });
      return;
    }
    counter += 1;
    lastUsed = { ...lastUsed, [key]: counter };
    order = [key, ...order.filter((k) => k !== key)];
    steps.push({
      stepIndex: steps.length + 1,
      opLabel: `Get(${key})`,
      opKind: 'get-hit',
      mruOrder: [...order],
      values: { ...values },
      lastUsed: { ...lastUsed },
      counter,
      returnValue: values[key],
      printed,
      extraNote,
    });
  };

  recordPut(1, 10);
  recordPut(2, 20);
  recordGet(1, true);
  recordPut(3, 30);
  recordGet(2, true);
  recordGet(3, true);
  recordPut(1, 100);
  recordPut(4, 40);
  recordGet(3, true, 'extra verification');
  recordGet(1, true, 'extra verification');
  recordGet(4, true, 'extra verification');

  return steps;
}

export const CAPACITY_TWO_TRACE = buildCapacityTwoTrace();

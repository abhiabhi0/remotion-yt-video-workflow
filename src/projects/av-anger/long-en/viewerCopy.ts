// Only authored viewer copy belongs here. Never bind a shot name or an asset record to text.
export const sources = {
  book: { title: 'Elements of Yoga', reference: 'I · The Call and Fitness · 7' },
  recognition: { title: 'Elements of Yoga', reference: 'I · The Call and Fitness · 2' },
  effort: { title: 'Elements of Yoga', reference: 'I · The Call and Fitness · 10' },
} as const;
export const emphasis = {
  threshold: 'Must I be pure first?',
  aspiration: 'Aspiration',
  feeling: 'You feel it.',
  grace: 'Divine Grace',
  integral: 'Integral Yoga',
  body: 'Physical consciousness',
} as const;
export const practice = { 1: 'Aspiration', 2: 'Reject the impulse', 3: 'Ask for help' } as const;

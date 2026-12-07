import type { Streak } from './daily';
// All progress stays in this browser. Bump the key version if the shape changes.
const KEY = 'parasites-yakutia:v1';

export type Progress = {
  selfLevel?: number; // 0..3 answer to "Как много вы знаете?"
  pre?: Record<string, boolean>; // pre-test: id -> correct
  final?: Record<string, boolean>; // final test: id -> correct on first try
  done: string[]; // finished lesson slugs
  xp: number;
  kitchen?: boolean; // finished the kitchen game
  gameBest?: number; // record in «Опасно или безопасно?»
  streak?: Streak; // daily challenge
};

const OLD_BEST = 'parasites-yakutia:game-best'; // v1 kept the game record under its own key

export function load(): Progress {
  let p: Progress = { done: [], xp: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '');
    if (saved && Array.isArray(saved.done)) p = saved;
    const old = localStorage.getItem(OLD_BEST);
    if (old && p.gameBest === undefined) p.gameBest = Number(old);
  } catch {}
  return p;
}

export function save(patch: Partial<Progress>): Progress {
  const p = { ...load(), ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {} // private mode: progress just isn't kept
  return p;
}

export const reset = () => [KEY, OLD_BEST].forEach((k) => localStorage.removeItem(k));

// Daily challenge: same 3 questions for everyone on a given day, and a streak of days in a row.
export type Streak = { last: string; count: number; best: number };

export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const dayBefore = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return today(new Date(y, m - 1, d - 1));
};

export function pickDaily(ids: string[], date: string, n = 3): string[] {
  let h = 0;
  for (const c of date) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const pool = [...ids];
  const out: string[] = [];
  while (out.length < n && pool.length) {
    h = (h * 1103515245 + 12345) >>> 0;
    out.push(pool.splice(h % pool.length, 1)[0]);
  }
  return out;
}

export function nextStreak(prev: Streak | undefined, date: string): Streak {
  if (prev?.last === date) return prev;
  const count = prev?.last === dayBefore(date) ? prev.count + 1 : 1;
  return { last: date, count, best: Math.max(count, prev?.best ?? 0) };
}

// A streak counts as alive if the last day was today or yesterday.
export const alive = (s: Streak | undefined, date: string) => !!s && (s.last === date || s.last === dayBefore(date));

export const rewards = [
  { days: 3, id: 'hat', title: 'Шапка-дьабака для Айсены' },
  { days: 7, id: 'earrings', title: 'Серебряные серьги для Айсены' },
] as const;

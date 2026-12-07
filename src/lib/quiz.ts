// Pure quiz logic: no DOM, so it can be tested with node --test.
export type QuizQ = { id: string; answer: number };
export type QuizState = {
  queue: string[]; // ids still to answer; a wrong answer goes back to the end once
  retried: string[];
  firstTry: Record<string, boolean>; // id -> correct on the first attempt
  xp: number;
  combo: number;
  bestCombo: number;
};

export const XP_RIGHT = 10;
export const XP_RETRY = 5;

export function start(ids: string[]): QuizState {
  return { queue: [...ids], retried: [], firstTry: {}, xp: 0, combo: 0, bestCombo: 0 };
}

export function answer(s: QuizState, q: QuizQ, choice: number): { state: QuizState; correct: boolean } {
  const correct = choice === q.answer;
  const first = !(q.id in s.firstTry);
  const queue = s.queue.slice(1);
  const retried = [...s.retried];
  if (!correct && !retried.includes(q.id)) {
    queue.push(q.id); // no lockout: the question simply returns later
    retried.push(q.id);
  }
  const combo = correct ? s.combo + 1 : 0;
  return {
    correct,
    state: {
      queue,
      retried,
      firstTry: first ? { ...s.firstTry, [q.id]: correct } : s.firstTry,
      xp: s.xp + (correct ? (first ? XP_RIGHT : XP_RETRY) : 0),
      combo,
      bestCombo: Math.max(s.bestCombo, combo),
    },
  };
}

export const score = (s: QuizState, ids: string[]) => ids.filter((id) => s.firstTry[id]).length;

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { start, answer, score } from '../src/lib/quiz.ts';
import { lessons, allQuestions, preTest, sources } from '../src/data/content.ts';

test('wrong answer returns the question once, then the quiz ends', () => {
  const a = { id: 'a', answer: 0 };
  const b = { id: 'b', answer: 1 };
  let s = start(['a', 'b']);
  s = answer(s, a, 1).state; // wrong
  assert.deepEqual(s.queue, ['b', 'a']);
  s = answer(s, b, 1).state;
  s = answer(s, a, 1).state; // wrong again: not re-queued a second time
  assert.deepEqual(s.queue, []);
  assert.equal(score(s, ['a', 'b']), 1);
  assert.equal(s.xp, 10);
});

test('combo and xp count first-try and retry answers', () => {
  const a = { id: 'a', answer: 0 };
  let s = start(['a']);
  s = answer(s, a, 2).state;
  s = answer(s, a, 0).state;
  assert.equal(s.xp, 5);
  assert.equal(s.firstTry.a, false);
  assert.equal(s.bestCombo, 1);
});

test('content: unique ids, valid answers, known sources, 5 pre-test questions', () => {
  const ids = allQuestions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const q of allQuestions) {
    assert.ok(q.answer >= 0 && q.answer < q.options.length, q.id);
    assert.ok(q.src in sources, q.id);
  }
  for (const l of lessons) for (const c of l.cards) assert.ok(c.src in sources, c.title);
  assert.equal(preTest.length, 5);
  assert.ok(preTest.every(Boolean));
});

test('game items have known sources and both answers occur', async () => {
  const { gameItems } = await import('../src/data/content.ts');
  assert.ok(gameItems.every((g) => g.src in sources));
  assert.ok(gameItems.some((g) => g.safe) && gameItems.some((g) => !g.safe));
});

test('v2 content: story, kitchen and glossary cite known sources; kitchen ids are unique', async () => {
  const { lifeCycle, kitchen, glossary } = await import('../src/data/content.ts');
  for (const s of lifeCycle) assert.ok(s.src in sources, s.title);
  for (const g of Object.values(glossary)) assert.ok(g.src in sources);
  const ids = [...allQuestions, ...kitchen].map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const q of kitchen) assert.ok(q.answer >= 0 && q.answer < q.options.length, q.id);
});

test('badges come from saved progress', async () => {
  const { earned } = await import('../src/lib/badges.ts');
  assert.deepEqual([...earned({ done: [], xp: 0 }, 5)], []);
  const b = earned({ done: ['a', 'b', 'c', 'd', 'e'], xp: 0, final: { x: true }, kitchen: true, gameBest: 90 }, 5);
  assert.deepEqual([...b].sort(), ['all', 'cook', 'fast', 'first', 'perfect']);
  assert.ok(!earned({ done: [], xp: 0, final: { x: true, y: false } }, 5).has('perfect'));
});

test('daily: same picks for the same day, streak grows only on consecutive days', async () => {
  const { pickDaily, nextStreak, alive } = await import('../src/lib/daily.ts');
  const ids = ['a', 'b', 'c', 'd', 'e', 'f'];
  assert.deepEqual(pickDaily(ids, '2026-12-07'), pickDaily(ids, '2026-12-07'));
  assert.equal(new Set(pickDaily(ids, '2026-12-07')).size, 3);
  let s = nextStreak(undefined, '2026-12-31');
  s = nextStreak(s, '2026-12-31');
  assert.equal(s.count, 1);
  s = nextStreak(s, '2027-01-01'); // across a year boundary
  assert.equal(s.count, 2);
  s = nextStreak(s, '2027-01-03'); // missed a day
  assert.deepEqual(s, { last: '2027-01-03', count: 1, best: 2 });
  assert.ok(alive(s, '2027-01-04') && !alive(s, '2027-01-05'));
});

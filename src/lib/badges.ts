import type { Progress } from './store';

// Badges are computed from saved progress, so nothing extra is stored.
export const badgeList = [
  { id: 'first', title: 'Первый шаг', text: 'Пройден первый урок' },
  { id: 'all', title: 'Вся тропа', text: 'Пройдены все уроки' },
  { id: 'perfect', title: 'Без ошибок', text: 'Большой тест без единой ошибки' },
  { id: 'cook', title: 'Шеф-повар', text: 'Пройдена «Кухня»' },
  { id: 'fast', title: 'Быстрая реакция', text: '80+ очков в игре «Опасно или безопасно?»' },
] as const;

export function earned(p: Progress, lessonCount: number): Set<string> {
  const got = new Set<string>();
  if (p.done.length > 0) got.add('first');
  if (p.done.length >= lessonCount) got.add('all');
  if (p.final && Object.values(p.final).length > 0 && Object.values(p.final).every(Boolean)) got.add('perfect');
  if (p.kitchen) got.add('cook');
  if ((p.gameBest ?? 0) >= 80) got.add('fast');
  return got;
}

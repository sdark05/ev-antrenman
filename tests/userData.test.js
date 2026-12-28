import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createBackup,
  createEmptyData,
  isSameData,
  mergeUserData,
  parseUserData,
  readBackup,
} from '../src/lib/userData.js';

const session = (id, at) => ({
  id,
  at,
  dayIndex: 0,
  days: 4,
  exercises: [{ exerciseId: 'gob', plannedSets: 1, sets: [{ weight: 5, reps: 8 }] }],
});
const data = (changes) => ({ ...createEmptyData(), ...changes });

test('iki cihazın kayıtları birleşir, yeni ayar kalır', () => {
  const phone = data({
    sessions: [session('a', 1)],
    settings: { ...createEmptyData().settings, goal: 'gain', updatedAt: 5 },
  });
  const laptop = data({ sessions: [session('b', 2), session('a', 1)] });
  for (const merged of [mergeUserData(phone, laptop), mergeUserData(laptop, phone)]) {
    assert.deepEqual(
      merged.sessions.map((s) => s.id),
      ['a', 'b'],
    );
    assert.equal(merged.settings.goal, 'gain');
  }
});

test('silinen kayıt diğer cihazdan geri gelmez', () => {
  const merged = mergeUserData(
    data({ deletions: { 'session:a': 10 } }),
    data({ sessions: [session('a', 1), session('b', 2)] }),
  );
  assert.deepEqual(
    merged.sessions.map((s) => s.id),
    ['b'],
  );
});

test('silinip yeniden girilen kilo korunur', () => {
  const merged = mergeUserData(
    data({ deletions: { 'weight:2026-01-01': 10 } }),
    data({ weights: [{ date: '2026-01-01', kg: 70, updatedAt: 20 }] }),
  );
  assert.equal(merged.weights[0].kg, 70);
});

test('yedek geri yüklenince silinmiş kayıt da döner', () => {
  const original = data({ sessions: [session('a', 1)], weights: [{ date: '2026-01-01', kg: 70, updatedAt: 1 }] });
  const restored = mergeUserData(data({ deletions: { 'session:a': 10 } }), readBackup(createBackup(original), 20));
  assert.equal(restored.sessions.length, 1);
  assert.equal(restored.weights.length, 1);
});

test('bozuk dosya reddedilir, bozuk kayıt ve ayar ayıklanır', () => {
  assert.throws(() => readBackup('[]'));
  assert.throws(() => readBackup('merhaba'));
  const parsed = parseUserData({
    settings: { goal: 'yok', days: 99, dumbbells: ['x', 5] },
    sessions: [{ id: 'x' }, session('a', 1)],
    weights: [{ date: 'dün', kg: 1 }],
  });
  assert.equal(parsed.settings.goal, 'muscle');
  assert.equal(parsed.settings.days, 4);
  assert.deepEqual(parsed.settings.dumbbells, [5]);
  assert.equal(parsed.sessions.length, 1);
  assert.equal(parsed.weights.length, 0);
});

test('karşılaştırma alan sırasına bakmaz', () => {
  assert.ok(isSameData({ a: 1, b: { c: 2, d: undefined } }, { b: { c: 2 }, a: 1 }));
});

test('eski sürümde seçilen plan yeni cihazda korunur', () => {
  const cloud = data({ settings: { ...createEmptyData().settings, planChosen: true, goal: 'tone', startedAt: 5 } });
  assert.equal(mergeUserData(data({}), cloud).settings.goal, 'tone');
});

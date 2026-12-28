import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SETTINGS } from '../src/data/options.js';
import { buildWeek, WARM_UP_MINUTES } from '../src/lib/generator.js';
import { getRampUpSet, getWarmUp } from '../src/lib/warmUp.js';

const settings = (changes) => ({ ...DEFAULT_SETTINGS, ...changes });
const [upperDay, lowerDay] = buildWeek(settings());
const [fullDay] = buildWeek(settings({ days: 3 }));
const ids = (day, changes) => getWarmUp(day.items, settings(changes)).map((m) => m.id);

test('ısınma günün bölgesine göre seçilir ve süreye sığar', () => {
  assert.ok(ids(upperDay).includes('armc') && !ids(upperDay).includes('legSwing'));
  assert.ok(ids(lowerDay).includes('legSwing') && !ids(lowerDay).includes('armc'));
  assert.ok(ids(fullDay).includes('armc') && ids(fullDay).includes('hipc'));
  for (const day of [upperDay, lowerDay, fullDay]) {
    const seconds = getWarmUp(day.items, settings()).reduce((sum, m) => sum + m.seconds, 0);
    assert.ok(seconds >= 180 && seconds <= WARM_UP_MINUTES * 60, `${seconds}`);
  }
});

test('korunan eklemi zorlayan ısınma hareketi çıkmaz', () => {
  for (const day of [upperDay, lowerDay, fullDay]) {
    for (const move of getWarmUp(day.items, settings({ avoid: ['knee', 'wrist'] })))
      assert.ok(!move.strains.includes('knee') && !move.strains.includes('wrist'));
  }
});

test('deneme seti çalışma ağırlığından hafiftir', () => {
  const items = (weight) => [{ exerciseId: 'gob', sets: [{ weight }] }];
  assert.equal(getRampUpSet(items('10'), settings()).weight, 5);
  assert.equal(getRampUpSet(items('7,5'), settings({ dumbbells: [4, 7.5] })).weight, 4);
  assert.equal(getRampUpSet(items('4'), settings({ dumbbells: [4, 7.5] })).weight, 0);
  assert.equal(getRampUpSet(items(''), settings()).weight, null);
  assert.equal(getRampUpSet([{ exerciseId: 'pus', sets: [{ weight: '' }] }], settings()), null);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { buildFocusWorkout, buildWeek, getProgram, isAvailable } from '../src/lib/generator.js';
import { suggestNext } from '../src/lib/progression.js';
import { EXERCISES, EXERCISE_BY_ID } from '../src/data/exercises.js';
import { COOL_DOWN, WARM_UP } from '../src/data/stretches.js';
import { POSES } from '../src/data/poses.js';
import { PLANS } from '../src/data/plans.js';
import { DAY_COUNTS, DEFAULT_SETTINGS, EMPHASES, MUSCLES, TIMES } from '../src/data/options.js';

const settings = (changes) => ({ ...DEFAULT_SETTINGS, ...changes });
const item = { exerciseId: 'gob', min: 8, max: 12 };
const session = (weight, reps, feel = 'right', at = 1) => ({
  at,
  feel,
  exercises: [{ exerciseId: 'gob', plannedSets: 3, sets: Array(3).fill({ weight, reps }) }],
});

test('her hareketin çizimi var', () => {
  for (const move of [...EXERCISES, ...WARM_UP, ...COOL_DOWN]) assert.ok(POSES[move.id], move.id);
});

test('program süreyi aşmaz ve yalnızca uygun hareketleri kullanır', () => {
  for (const goal of Object.keys(PLANS))
    for (const days of DAY_COUNTS)
      for (const time of TIMES)
        for (const emphasis of Object.keys(EMPHASES))
          for (const equipment of [[], ['dumbbell', 'band', 'chair']]) {
            const s = settings({ goal, days, time, emphasis, equipment, avoid: ['knee'] });
            const week = buildWeek(s);
            assert.equal(week.length, days);
            for (const day of week) {
              assert.ok(day.items.length > 0);
              assert.ok(day.minutes <= time);
              for (const i of day.items) assert.ok(isAvailable(EXERCISE_BY_ID[i.exerciseId], s));
            }
          }
});

test('bölge antrenmanı seçilen kası çalıştırır', () => {
  for (const muscle of Object.keys(MUSCLES)) {
    const workout = buildFocusWorkout(settings(), [muscle]);
    assert.ok(workout.items.length >= 2, muscle);
    for (const i of workout.items) assert.ok(EXERCISE_BY_ID[i.exerciseId].muscles.slice(0, 2).includes(muscle));
  }
});

test('üst sınıra ulaşınca ağırlık artar, zorlanınca artmaz', () => {
  assert.equal(suggestNext(item, settings(), [session(10, 12)]).weight, 12);
  assert.equal(suggestNext(item, settings(), [session(10, 12, 'hard')]).weight, 10);
});

test('iki kez alt sınırın altında kalınca ağırlık düşer', () => {
  assert.equal(suggestNext(item, settings(), [session(10, 6), session(10, 6, 'right', 2)]).weight, 8);
});

test('yalnızca eldeki dambıllar önerilir', () => {
  const s = settings({ dumbbells: [4, 7.5, 10] });
  assert.equal(suggestNext(item, s, [session(4, 12)]).weight, 4); // sıçrama büyük, önce tekrar artar
  assert.equal(suggestNext(item, s, [session(4, 15)]).weight, 7.5);
  assert.equal(suggestNext(item, s, [session(10, 12)]).weight, 10);
});

test('sıradaki gün ve hafif hafta kayıtlardan bulunur', () => {
  const s = settings({ days: 2 });
  const done = Array.from({ length: 8 }, (_, i) => ({ at: i + 1, days: 2, dayIndex: i % 2 }));
  const program = getProgram(s, done);
  assert.deepEqual([program.week, program.deload, program.nextDay], [5, true, 0]);
});

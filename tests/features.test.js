import test from 'node:test';
import assert from 'node:assert/strict';
import { EXERCISES, EXERCISE_BY_ID } from '../src/data/exercises.js';
import { DAY_COUNTS, DEFAULT_SETTINGS, MUSCLES, TIMES } from '../src/data/options.js';
import { PLANS } from '../src/data/plans.js';
import { buildFocusWorkout, buildWeek, isPerSide } from '../src/lib/generator.js';
import { filterExercises, NO_FILTER } from '../src/lib/library.js';
import { getMuscleLoad, trainedRecently } from '../src/lib/muscleLoad.js';
import { getRemainingMinutes, shortenWorkout } from '../src/lib/timeCrunch.js';

const HOUR = 60 * 60 * 1000;
const single = { ...DEFAULT_SETTINGS, singleDumbbell: true };

test('tek dambılla çift isteyen hareket çıkmaz ve süre aşılmaz', () => {
  for (const goal of Object.keys(PLANS))
    for (const days of DAY_COUNTS)
      for (const time of TIMES)
        for (const level of [1, 2, 3])
          for (const day of buildWeek({ ...single, goal, days, time, level, equipment: ['dumbbell', 'bench'] })) {
            assert.ok(day.items.length > 0 && day.minutes <= time);
            for (const item of day.items) {
              const { pair } = EXERCISE_BY_ID[item.exerciseId];
              assert.notEqual(pair, 'skip');
              assert.equal(item.grip, pair);
              if (pair === 'oneArm') assert.ok(isPerSide(item));
            }
          }
  for (const muscle of MUSCLES) assert.ok(buildFocusWorkout(single, [muscle]).items.length >= 2, muscle);
});

test('süre kısaltma yapılmış setleri korur, kalanları azaltır', () => {
  const sets = (done, total) => Array.from({ length: total }, (_, i) => ({ reps: '10', weight: '8', done: i < done }));
  const item = (exerciseId, main, list) => ({ exerciseId, main, min: 8, max: 12, rest: 75, sets: list });
  const workout = {
    step: 1,
    items: [
      item('gob', true, sets(4, 4)),
      item('fpr', true, sets(3, 4)),
      item('row', true, sets(0, 4)),
      item('cur', false, sets(0, 3)),
    ],
  };
  const shorter = shortenWorkout(workout);
  assert.deepEqual(
    shorter.items.map((i) => [i.sets.length, i.sets.filter((s) => s.done).length]),
    [
      [4, 4],
      [3, 3],
      [2, 0],
      [1, 0],
    ],
  );
  assert.ok(getRemainingMinutes(shorter) < getRemainingMinutes(workout));
  assert.deepEqual(shortenWorkout(shorter), shorter);
});

test('bölge yükü son 7 günü sayar, yardımcı kas yarım settir', () => {
  const now = 100 * 24 * HOUR;
  const set = { weight: 10, reps: 10 };
  const session = (hoursAgo, exerciseId) => ({
    at: now - hoursAgo * HOUR,
    exercises: [{ exerciseId, sets: [set, set, set] }],
  });
  const sessions = [session(24, 'fpr'), session(72, 'row'), session(200, 'gob'), session(1, 'mcl')];
  const load = getMuscleLoad(sessions, now);
  assert.deepEqual([load.chest, load.triceps, load.back, load.biceps, load.quads, load.core], [3, 1.5, 3, 1.5, 0, 0]);
  assert.equal(trainedRecently('chest', sessions, now), true);
  assert.equal(trainedRecently('back', sessions, now), false);
});

test('sözlük Türkçe karakter ayırmadan arar ve süzer', () => {
  const find = (changes) => filterExercises(EXERCISES, { ...NO_FILTER, ...changes }, DEFAULT_SETTINGS);
  assert.equal(find({}).length, EXERCISES.length);
  assert.deepEqual(find({ text: 'SINAV' }), find({ text: 'şınav' }));
  assert.ok(find({ text: 'sinav' }).length >= 5);
  assert.ok(find({ joint: 'knee' }).every((e) => !e.strains.includes('knee')));
  assert.ok(find({ equipment: 'none' }).every((e) => !e.equipment.length));
  assert.ok(find({ equipment: 'mine' }).every((e) => e.equipment.every((x) => DEFAULT_SETTINGS.equipment.includes(x))));
  assert.ok(find({ muscle: 'glutes', text: 'dambil' }).every((e) => e.muscles.includes('glutes')));
});

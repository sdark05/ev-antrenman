import test from 'node:test';
import assert from 'node:assert/strict';
import en from '../src/i18n/en.js';
import tr from '../src/i18n/tr.js';
import { EXERCISES_EN } from '../src/i18n/exercises.en.js';
import { EXERCISES } from '../src/data/exercises.js';
import { POSES } from '../src/data/poses.js';
import { DAY_TEMPLATES, PLANS } from '../src/data/plans.js';
import { EMPHASES, EQUIPMENT, JOINTS, LEVELS, MUSCLES, SEXES } from '../src/data/options.js';
import { COOL_DOWN, WARM_UP_POOL } from '../src/data/stretches.js';

test('iki dilde aynı metinler var', () => {
  assert.deepEqual(Object.keys(en).sort(), Object.keys(tr).sort());
  for (const key of Object.keys(tr)) assert.equal(typeof en[key], typeof tr[key], key);
});

test('bütün hareketler ve kimlikler çevrilmiş', () => {
  for (const move of [...EXERCISES, ...WARM_UP_POOL, ...COOL_DOWN])
    assert.equal(EXERCISES_EN[move.textId ?? move.id]?.length, 3, move.id);
  const groups = {
    muscle: MUSCLES,
    equipment: EQUIPMENT,
    level: LEVELS,
    joint: JOINTS,
    sex: SEXES,
    emphasis: EMPHASES,
    day: Object.keys(DAY_TEMPLATES),
  };
  for (const [prefix, ids] of Object.entries(groups))
    for (const id of ids) assert.ok(tr[`${prefix}.${id}`], `${prefix}.${id}`);
  for (const id of Object.keys(PLANS))
    for (const field of ['name', 'audience', 'info']) assert.ok(tr[`plan.${id}.${field}`]);
  for (const pose of Object.values(POSES)) assert.ok(tr[`view.${pose.caption ?? pose.view}`]);
});

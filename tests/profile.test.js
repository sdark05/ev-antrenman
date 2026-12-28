import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SETTINGS } from '../src/data/options.js';
import { buildWeek } from '../src/lib/generator.js';
import { getAge, getAgeNote, isValidBirthYear } from '../src/lib/profile.js';
import { suggestNext } from '../src/lib/progression.js';

const YEAR = new Date().getFullYear();
const settings = (changes) => ({ ...DEFAULT_SETTINGS, ...changes });
const startWeight = (changes) =>
  suggestNext({ exerciseId: 'gob', min: 8, max: 12 }, settings({ sex: 'male', ...changes }), []).message.params.weight;

test('yaş doğum yılından hesaplanır, geçersiz yıl reddedilir', () => {
  assert.equal(getAge({ birthYear: 2000 }, 2026), 26);
  assert.equal(getAge({ birthYear: 0 }), null);
  assert.ok(!isValidBirthYear(1800) && !isValidBirthYear(YEAR + 1) && !isValidBirthYear(Number('abcd')));
});

test('ilk ağırlık yaşa ve kiloya göre değişir', () => {
  assert.equal(startWeight({}), 10);
  assert.equal(startWeight({ birthYear: YEAR - 16 }), 6);
  assert.equal(startWeight({ birthYear: YEAR - 70 }), 7);
  assert.equal(startWeight({ bodyWeight: 100 }), 13);
  assert.equal(startWeight({ bodyWeight: 40 }), 8);
});

test('50 yaşından sonra dinlenme uzar, süre aşılmaz', () => {
  const rest = (birthYear) => buildWeek(settings({ birthYear }))[0].items[0].rest;
  assert.equal(rest(YEAR - 55) - rest(YEAR - 30), 15);
  assert.ok(
    buildWeek(settings({ birthYear: YEAR - 70 })).every(
      (day) => day.items.length > 0 && day.minutes <= DEFAULT_SETTINGS.time,
    ),
  );
});

test('yaşa göre güvenlik notu', () => {
  assert.equal(getAgeNote({ birthYear: YEAR - 15 }), 'profile.noteYoung');
  assert.equal(getAgeNote({ birthYear: YEAR - 30 }), null);
  assert.equal(getAgeNote({ birthYear: YEAR - 65 }), 'profile.noteSenior');
});

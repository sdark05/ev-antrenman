import { EXERCISES, EXERCISE_BY_ID } from '../data/exercises.js';
import { getExtraRest } from './profile.js';
import { DAY_TEMPLATES, PLANS, SPLITS } from '../data/plans.js';

export const WARM_UP_MINUTES = 5;
export const COOL_DOWN_MINUTES = 3;
const PREP_MINUTES = WARM_UP_MINUTES + COOL_DOWN_MINUTES;
export const SETUP_SECONDS = 30; // hareketler arası hazırlık
const SECONDS_PER_REP = 3.5;
const HOLD_RANGE = [20, 45];
const CARDIO_RANGE = [30, 45];

const MAIN_PATTERNS = ['squat', 'hinge', 'lunge', 'horizontalPush', 'horizontalPull', 'verticalPush', 'verticalPull'];

// Aynı hareketin kolay ve zor halleri: bölge antrenmanında yalnızca biri seçilir.
const VARIANT_GROUPS = [
  ['pus', 'kpu', 'ipu', 'bpu'],
  ['pul', 'neg'],
  ['glb', 'gba', 'hth'],
  ['asq', 'box'],
  ['gob', 'psq'],
  ['rlu', 'alu'],
];
const variantOf = (id) => VARIANT_GROUPS.findIndex((group) => group.includes(id));

const isMain = (pattern) => MAIN_PATTERNS.includes(pattern);

export function isAvailable(exercise, settings) {
  return (
    exercise.level <= settings.level &&
    exercise.equipment.every((item) => settings.equipment.includes(item)) &&
    !(settings.singleDumbbell && exercise.pair === 'skip') &&
    !exercise.strains.some((joint) => settings.avoid.includes(joint))
  );
}

// Ağırlıkla yapılan ve seviyeye yakın hareketler öne geçer.
function score(exercise) {
  const has = (item) => exercise.equipment.includes(item);
  const load = has('dumbbell') ? 3 : has('bar') ? 2.6 : has('band') || has('backpack') ? 2 : 1;
  return load + exercise.level * 0.5;
}
const byScore = (a, b) => score(b) - score(a);

export const getCandidates = (pattern, settings) =>
  EXERCISES.filter((e) => e.pattern === pattern && isAvailable(e, settings)).sort(byScore);

// Tek dambılla sırayla çalışılan hareketler de iki taraflı sayılır.
export const isPerSide = (item) => Boolean(EXERCISE_BY_ID[item.exerciseId].perSide) || item.grip === 'oneArm';

export const secondsPerSet = (item) => {
  const exercise = EXERCISE_BY_ID[item.exerciseId];
  const work = exercise.timed ? item.max : item.max * SECONDS_PER_REP;
  return work * (isPerSide(item) ? 2 : 1) + item.rest;
};
export const getDuration = (item) => item.sets * secondsPerSet(item) + SETUP_SECONDS;
const totalSeconds = (items) => items.reduce((sum, item) => sum + getDuration(item), 0);
const toMinutes = (items) => Math.round(totalSeconds(items) / 60) + PREP_MINUTES;

export const getSwapKey = (settings, block, dayIndex, slot) => [settings.days, block, dayIndex, slot].join('_');

function createItem(exercise, plan, slot, sets, settings) {
  const main = isMain(exercise.pattern);
  const reps = main ? plan.mainReps : plan.accessoryReps;
  const [min, max] = exercise.pattern === 'cardio' ? CARDIO_RANGE : exercise.timed ? HOLD_RANGE : reps;
  return {
    exerciseId: exercise.id,
    pattern: exercise.pattern,
    slot,
    main,
    min,
    max,
    rest: (main ? plan.rest : Math.min(plan.rest, 60)) + getExtraRest(settings),
    sets,
    grip: settings.singleDumbbell ? exercise.pair : undefined, // tek dambılın nasıl tutulacağı
  };
}

function defaultSets(pattern, level) {
  if (pattern === 'cardio') return 3;
  if (isMain(pattern)) return level === 3 ? 4 : 3;
  return level === 1 ? 2 : 3;
}

// Süreye sığmıyorsa 2 sete iner; yine sığmıyorsa null döner.
function fitToTime(item, usedSeconds, limit) {
  if (usedSeconds + getDuration(item) <= limit) return item;
  const shorter = { ...item, sets: 2 };
  return usedSeconds + getDuration(shorter) <= limit ? shorter : null;
}

const applyDeload = (items) => items.map((item) => ({ ...item, sets: Math.max(2, item.sets - 1) }));

function getPatterns(template, settings, plan) {
  let patterns = [...template.patterns];
  if (settings.emphasis === 'lower' && template.type !== 'upper') {
    patterns = [patterns[0], 'glutes', ...patterns.slice(1).filter((p) => p !== 'glutes')];
  }
  if (settings.emphasis === 'upper' && template.type === 'full') patterns.splice(3, 0, 'sideDelts');
  plan.cardioSlots.forEach((index) => patterns.splice(index, 0, 'cardio'));
  return patterns;
}

// Haftalık programı kurar. block: 5 haftalık dönem numarası, deload: hafif hafta.
export function buildWeek(settings, block = 0, deload = false) {
  const plan = PLANS[settings.goal];
  const limit = (settings.time - PREP_MINUTES) * 60;
  const patternUses = {};

  return SPLITS[settings.emphasis][settings.days].map((templateId, dayIndex) => {
    const template = DAY_TEMPLATES[templateId];
    const used = new Set();
    let items = [];

    getPatterns(template, settings, plan).forEach((pattern, slot) => {
      const candidates = getCandidates(pattern, settings).filter((e) => !used.has(e.id));
      if (!candidates.length) return;

      // Aynı kalıp hafta içinde tekrar gelince sıradaki hareket seçilir.
      const use = patternUses[pattern] ?? 0;
      patternUses[pattern] = use + 1;
      const swappedId = settings.swaps[getSwapKey(settings, block, dayIndex, slot)];
      const rotated = candidates[(use + block + settings.variation) % Math.min(3, candidates.length)];
      const exercise = candidates.find((e) => e.id === swappedId) ?? rotated;

      const item = fitToTime(
        createItem(exercise, plan, slot, defaultSets(pattern, settings.level), settings),
        totalSeconds(items),
        limit,
      );
      if (!item) return;
      items.push(item);
      used.add(exercise.id);
    });

    // Kalan süreyi önce ana hareketlere ek set olarak dağıt.
    for (const item of [...items].sort((a, b) => b.main - a.main)) {
      if (item.sets < 4 && totalSeconds(items) + secondsPerSet(item) <= limit) item.sets += 1;
    }
    if (deload) items = applyDeload(items);
    return { index: dayIndex, templateId, items, minutes: toMinutes(items) };
  });
}

// Vücut haritasında seçilen kaslara özel tek antrenman kurar.
export function buildFocusWorkout(settings, muscles, block = 0, deload = false) {
  const plan = PLANS[settings.goal];
  const limit = (settings.time - PREP_MINUTES) * 60;
  const maxSets = { 1: 12, 2: 14, 3: 16 }[settings.level]; // kas başına
  const setsByMuscle = Object.fromEntries(muscles.map((m) => [m, 0]));
  const used = new Set();
  const usedVariants = new Set();
  let items = [];

  const available = EXERCISES.filter((e) => e.pattern !== 'cardio' && isAvailable(e, settings));
  const pools = Object.fromEntries(
    muscles.map((muscle) => {
      const primary = available.filter((e) => e.muscles[0] === muscle).sort(byScore);
      const secondary = available.filter((e) => e.muscles[1] === muscle).sort(byScore);
      const shift = primary.length > 3 ? (block + settings.variation) % 2 : 0;
      const rotated = [...primary.slice(shift), ...primary.slice(0, shift)];
      return [muscle, primary.length < 3 || muscle === 'glutes' ? [...rotated, ...secondary] : rotated];
    }),
  );

  // Her turda her kas için bir hareket ekle.
  for (let round = 0; round < 5; round += 1) {
    for (const muscle of muscles) {
      const remaining = maxSets - setsByMuscle[muscle];
      if (remaining < 2) continue;
      const suggested = pools[muscle].find((e) => !used.has(e.id) && !usedVariants.has(variantOf(e.id)));
      if (!suggested) continue;

      const slot = `focus-${suggested.id}`;
      const swapped = EXERCISE_BY_ID[settings.swaps[getSwapKey(settings, block, -1, slot)]];
      const canSwap = swapped?.pattern === suggested.pattern && isAvailable(swapped, settings) && !used.has(swapped.id);
      const exercise = canSwap ? swapped : suggested;

      const item = fitToTime(
        { ...createItem(exercise, plan, slot, Math.min(3, remaining), settings), muscle },
        totalSeconds(items),
        limit,
      );
      if (!item) continue;
      items.push(item);
      setsByMuscle[muscle] += item.sets;
      used.add(suggested.id).add(exercise.id);
      if (variantOf(suggested.id) >= 0) usedVariants.add(variantOf(suggested.id));
    }
  }

  for (const setLimit of items.length < 3 ? [4, 5] : [4]) {
    for (const item of items) {
      const fits = totalSeconds(items) + secondsPerSet(item) <= limit;
      if (item.sets < setLimit && setsByMuscle[item.muscle] < maxSets && fits) {
        item.sets += 1;
        setsByMuscle[item.muscle] += 1;
      }
    }
  }
  items.sort((a, b) => b.main - a.main);
  if (deload) items = applyDeload(items);
  return { index: -1, muscles, items, minutes: toMinutes(items) };
}

// Kayıtlara bakarak kaçıncı haftada olunduğunu ve sıradaki günü bulur.
export function getProgram(settings, sessions) {
  const current = sessions
    .filter((s) => s.at >= settings.startedAt && s.days === settings.days && s.dayIndex >= 0)
    .sort((a, b) => b.at - a.at);
  const week = Math.floor(current.length / settings.days) + 1;
  const block = Math.floor((week - 1) / 5);
  const deload = week % 5 === 0;
  const nextDay = current.length ? (current[0].dayIndex + 1) % settings.days : 0;
  return { week, block, deload, nextDay, days: buildWeek(settings, block, deload) };
}

import { getStartingFactor } from './profile.js';
import { EXERCISE_BY_ID } from '../data/exercises.js';
import { LEVEL_MULTIPLIER, STARTING_WEIGHTS } from '../data/options.js';

const lowestReps = (log) => Math.min(...log.sets.map((s) => s.reps));
const heaviest = (log) => Math.max(...log.sets.map((s) => s.weight));

function getStartingWeight(exercise, settings) {
  const weights = STARTING_WEIGHTS[exercise.pattern];
  if (settings.sex === 'none' || !weights || exercise.equipment.includes('backpack')) return null;
  return Math.max(
    1,
    Math.round(weights[settings.sex] * LEVEL_MULTIPLIER[settings.level] * getStartingFactor(settings)),
  );
}

// Son kayıtlara bakarak bir sonraki ağırlık ve tekrar hedefini belirler.
// message: i18n anahtarı (next.*) ve parametreleri.
export function suggestNext(item, settings, sessions, deload = false) {
  const exercise = EXERCISE_BY_ID[item.exerciseId];
  const { min, max } = item;
  const timed = Boolean(exercise.timed);
  const owned = exercise.weighted && !exercise.equipment.includes('backpack') ? settings.dumbbells : [];
  const closestOwned = (kg) => owned.filter((w) => w <= kg).at(-1) ?? owned[0];
  const step = settings.weightStep;
  const roundToStep = (kg) => Math.max(step, Math.round(kg / step) * step);
  const result = (weight, reps, key, params, increased = false) => ({
    weight: weight || '',
    reps,
    message: { key: `next.${key}`, params },
    increased,
  });

  const history = [...sessions]
    .filter((s) => !s.deload)
    .sort((a, b) => b.at - a.at)
    .map((s) => ({ feel: s.feel, log: s.exercises.find((e) => e.exerciseId === item.exerciseId) }))
    .filter((h) => h.log?.sets.length);

  if (!history.length) {
    if (!exercise.weighted) return result('', min, 'firstTimed', { min, timed });
    const start = getStartingWeight(exercise, settings);
    if (start)
      return result('', min, 'firstTry', {
        min,
        max,
        weight: owned.length ? closestOwned(start) : start,
        exact: owned.length > 0,
      });
    if (owned.length) return result('', min, 'firstLightest', { min, max, weight: owned[0] });
    return result('', min, 'firstWeighted', { min, max });
  }

  const [last, previous] = history;
  const reps = lowestReps(last.log);
  const weight = heaviest(last.log);
  const loaded = exercise.weighted && weight > 0;

  if (deload) {
    const lighter = loaded ? (owned.length ? closestOwned(weight * 0.85) : roundToStep(weight * 0.85)) : '';
    return result(lighter, min, 'deload');
  }
  if (last.feel === 'hard') return result(weight, Math.max(min, Math.min(reps, max)), 'wasHard');

  const completed = last.log.sets.length >= last.log.plannedSets;
  if (reps >= max && completed) {
    if (loaded && owned.length) {
      const next = owned.find((w) => w > weight);
      if (!next) return result(weight, max, 'heaviestDumbbell', { weight });
      const bigJump = next > weight * 1.3;
      if (bigJump && reps < max + 3) return result(weight, reps + 1, 'bigJump', { next, reps: max + 3 });
      return result(next, min, 'nextDumbbell', { reps, weight, next }, true);
    }
    if (loaded) return result(weight + step, min, 'heavier', { max, step }, true);
    if (exercise.equipment.includes('band')) return result('', max, 'harderBand');
    return result('', max, timed ? 'harderHold' : 'harderReps');
  }

  const struggledTwice = reps < min && previous && lowestReps(previous.log) < min;
  if (struggledTwice && loaded) {
    const lighterByStep = weight > step ? Math.min(roundToStep(weight * 0.9), weight - step) : null;
    const lighter = owned.length ? owned.filter((w) => w < weight).at(-1) : lighterByStep;
    if (lighter) return result(lighter, min, 'lighter');
  }

  const target = Math.max(min, Math.min(max, reps + (timed ? 5 : 1)));
  return result(weight, target, 'target', { reps, target, timed });
}

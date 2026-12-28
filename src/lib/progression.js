import { EXERCISE_BY_ID } from '../data/exercises.js';
import { LEVEL_MULTIPLIER, STARTING_WEIGHTS } from '../data/options.js';
import { formatNumber } from './format.js';

const lowestReps = (log) => Math.min(...log.sets.map((s) => s.reps));
const heaviest = (log) => Math.max(...log.sets.map((s) => s.weight));

function getStartingWeight(exercise, settings) {
  const weights = STARTING_WEIGHTS[exercise.pattern];
  if (settings.sex === 'none' || !weights || exercise.equipment.includes('backpack')) return null;
  return Math.round(weights[settings.sex] * LEVEL_MULTIPLIER[settings.level]);
}

// Son kayıtlara bakarak bir sonraki ağırlık ve tekrar hedefini belirler.
export function suggestNext(item, settings, sessions, deload = false) {
  const exercise = EXERCISE_BY_ID[item.exerciseId];
  const unit = exercise.timed ? 'sn' : 'tekrar';
  const owned = exercise.weighted && !exercise.equipment.includes('backpack') ? settings.dumbbells : [];
  const closestOwned = (kg) => owned.filter((w) => w <= kg).at(-1) ?? owned[0];
  const step = settings.weightStep;
  const roundToStep = (kg) => Math.max(step, Math.round(kg / step) * step);
  const result = (weight, reps, message, increased = false) => ({ weight: weight || '', reps, message, increased });

  const history = [...sessions]
    .filter((s) => !s.deload)
    .sort((a, b) => b.at - a.at)
    .map((s) => ({ feel: s.feel, log: s.exercises.find((e) => e.exerciseId === item.exerciseId) }))
    .filter((h) => h.log?.sets.length);

  if (!history.length) {
    if (!exercise.weighted)
      return result('', item.min, `İlk sefer: ${item.min} ${unit} ile başla, formun bozulursa dur.`);
    const start = getStartingWeight(exercise, settings);
    let hint = '';
    if (start)
      hint = ` Denemeye ${owned.length ? formatNumber(closestOwned(start)) : `yaklaşık ${start}`} kg ile başla.`;
    else if (owned.length) hint = ` En hafif dambılın ${formatNumber(owned[0])} kg; oradan başla.`;
    return result(
      '',
      item.min,
      `İlk sefer: ${item.min}-${item.max} tekrarda son 2 tekrarın zorladığı bir ağırlık seç.${hint}`,
    );
  }

  const [last, previous] = history;
  const reps = lowestReps(last.log);
  const weight = heaviest(last.log);
  const loaded = exercise.weighted && weight > 0;

  if (deload) {
    const lighter = loaded ? (owned.length ? closestOwned(weight * 0.85) : roundToStep(weight * 0.85)) : '';
    return result(lighter, item.min, 'Hafif hafta: daha az set ve düşük yük. Toparlanıp güçlen.');
  }
  if (last.feel === 'hard') {
    return result(weight, Math.max(item.min, Math.min(reps, item.max)), 'Geçen sefer zordu; yük aynı kalıyor.');
  }

  const completed = last.log.sets.length >= last.log.plannedSets;
  if (reps >= item.max && completed) {
    if (loaded && owned.length) {
      const next = owned.find((w) => w > weight);
      if (!next)
        return result(
          weight,
          item.max,
          `En ağır dambılın ${formatNumber(weight)} kg. Aynı ağırlıkla 3 saniyede in ya da daha zor bir harekete geç.`,
        );
      const bigJump = next > weight * 1.3;
      if (bigJump && reps < item.max + 3) {
        return result(
          weight,
          reps + 1,
          `Sonraki dambılın ${formatNumber(next)} kg, sıçrama büyük. Önce tüm setlerde ${item.max + 3} tekrara çık.`,
        );
      }
      return result(
        next,
        item.min,
        `Tüm setlerde ${reps} tekrar yaptın: ağırlık ${formatNumber(weight)} kg'dan ${formatNumber(next)} kg'a çıktı.`,
        true,
      );
    }
    if (loaded)
      return result(
        weight + step,
        item.min,
        `Tüm setlerde ${item.max} tekrara ulaştın: ağırlık ${formatNumber(step)} kg arttı.`,
        true,
      );
    if (exercise.equipment.includes('band'))
      return result('', item.max, 'Üst sınıra ulaştın: daha sert bir banda geç ya da bandı kısalt.');
    if (exercise.timed)
      return result(
        '',
        item.max,
        'Üst sınıra ulaştın: aynı süreyi daha kontrollü yap ya da daha zor bir harekete geç.',
      );
    return result('', item.max, 'Üst sınıra ulaştın: 3 saniyede in ya da daha zor bir harekete geç.');
  }

  const struggledTwice = reps < item.min && previous && lowestReps(previous.log) < item.min;
  if (struggledTwice && loaded) {
    const lighter = owned.length
      ? owned.filter((w) => w < weight).at(-1)
      : weight > step
        ? Math.min(roundToStep(weight * 0.9), weight - step)
        : null;
    if (lighter) return result(lighter, item.min, 'İki antrenmandır alt sınırın altındasın: ağırlık biraz düştü.');
  }

  const target = Math.max(item.min, Math.min(item.max, reps + (exercise.timed ? 5 : 1)));
  return result(weight, target, `Geçen sefer en az ${reps} ${unit}. Bugünkü hedef ${target}.`);
}

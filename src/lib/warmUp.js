import { EXERCISE_BY_ID } from '../data/exercises.js';
import { WARM_UP_POOL } from '../data/stretches.js';
import { parseNumber } from './format.js';

const LOWER_BODY = ['quads', 'glutes', 'hamstrings', 'calves'];
const MAX_MOVES = 6;

// Antrenmanda çalışacak bölgelere göre ısınma hareketlerini seçer.
// Hem üst hem alt vücut çalışacaksa ikisinden dönüşümlü alır.
export function getWarmUp(items, settings) {
  const areas = new Set(
    items
      .filter((i) => i.pattern !== 'cardio' && i.pattern !== 'core')
      .map((i) => (LOWER_BODY.includes(EXERCISE_BY_ID[i.exerciseId].muscles[0]) ? 'lower' : 'upper')),
  );
  const allowed = WARM_UP_POOL.filter((move) => !move.strains.some((joint) => settings.avoid.includes(joint)));
  const general = allowed.filter((move) => move.area === 'all');
  const lists = [...areas].map((area) => allowed.filter((move) => move.area === area));
  const specific = Array.from({ length: WARM_UP_POOL.length }, (_, i) => lists.map((list) => list[i]))
    .flat()
    .filter(Boolean);
  return [...general, ...specific].slice(0, MAX_MOVES);
}

export const getTotalMinutes = (moves) =>
  Math.max(1, Math.round(moves.reduce((sum, move) => sum + move.seconds, 0) / 60));

// İlk ağırlıklı hareketten önce yapılacak hafif set. weight: null ise ağırlık henüz bilinmiyor, 0 ise ağırlıksız.
export function getRampUpSet(items, settings) {
  const item = items.find((i) => EXERCISE_BY_ID[i.exerciseId].weighted);
  if (!item) return null;
  const working = parseNumber(item.sets[0].weight);
  if (!(working > 0)) return { exerciseId: item.exerciseId, weight: null };
  const usesDumbbells =
    settings.dumbbells.length > 0 && !EXERCISE_BY_ID[item.exerciseId].equipment.includes('backpack');
  const half = Math.round(working) / 2;
  const weight = usesDumbbells ? (settings.dumbbells.filter((kg) => kg <= working * 0.7).at(-1) ?? 0) : half;
  return { exerciseId: item.exerciseId, weight };
}

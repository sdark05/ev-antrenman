import { COOL_DOWN_MINUTES, SETUP_SECONDS, secondsPerSet } from './generator.js';

// Süre daralınca ana hareketler 2, yardımcı hareketler 1 sete iner. Yapılmış setlere dokunulmaz.
const getSetLimit = (item) => (item.main ? 2 : 1);

function shortenSets(item) {
  let room = getSetLimit(item) - item.sets.filter((s) => s.done).length;
  return item.sets.filter((s) => s.done || room-- > 0);
}

// Bulunulan hareketten sonuna kadar kalan setleri azaltır.
export const shortenWorkout = (workout) => ({
  ...workout,
  items: workout.items.map((item, index) => (index < workout.step ? item : { ...item, sets: shortenSets(item) })),
});

// Bulunulan hareketten esnemenin sonuna kadar yaklaşık dakika.
export function getRemainingMinutes({ items, step }) {
  const seconds = items.slice(Math.max(0, step)).reduce((sum, item) => {
    const left = item.sets.filter((s) => !s.done).length;
    return left ? sum + left * secondsPerSet(item) + SETUP_SECONDS : sum;
  }, 0);
  return Math.round(seconds / 60) + COOL_DOWN_MINUTES;
}

import { EXERCISE_BY_ID } from '../data/exercises.js';
import { MUSCLES } from '../data/options.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const RECOVERY_MS = 2 * DAY_MS;
const LOAD_DAYS = 7;

// Kas son 48 saatte asıl çalışan kas olarak kullanıldı mı?
export const trainedRecently = (muscle, sessions, now = Date.now()) =>
  sessions.some(
    (s) => now - s.at < RECOVERY_MS && s.exercises.some((e) => EXERCISE_BY_ID[e.exerciseId]?.muscles[0] === muscle),
  );

// Son 7 günde kas başına set sayısı. Asıl kas tam, yardımcı kaslar yarım set sayılır; tempolu bölümler katılmaz.
export function getMuscleLoad(sessions, now = Date.now()) {
  const load = Object.fromEntries(MUSCLES.map((m) => [m, 0]));
  for (const session of sessions) {
    if (now - session.at >= LOAD_DAYS * DAY_MS) continue;
    for (const { exerciseId, sets } of session.exercises) {
      const exercise = EXERCISE_BY_ID[exerciseId];
      if (!exercise || exercise.pattern === 'cardio') continue;
      exercise.muscles.forEach((muscle, index) => {
        load[muscle] += index === 0 ? sets.length : sets.length / 2;
      });
    }
  }
  return load;
}

// Haritadaki renk: 0 çalışmadı, 1 az, 2 orta, 3 çok.
export function getLoadLevel(sets) {
  if (!sets) return 0;
  if (sets < 5) return 1;
  return sets < 10 ? 2 : 3;
}

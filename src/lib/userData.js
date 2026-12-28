import { DAY_COUNTS, DEFAULT_SETTINGS, EMPHASES, LEVELS, SEXES, TIMES, WEIGHT_STEPS } from '../data/options.js';
import { EXERCISE_BY_ID } from '../data/exercises.js';
import { PLANS } from '../data/plans.js';

import { isValidBirthYear } from './profile.js';

// Kullanıcının bütün kayıtları. deletions: silinen kaydın anahtarı -> silinme zamanı.
// Silinenler tutulmazsa başka cihazdaki eski kopya onları geri getirirdi.
export const createEmptyData = () => ({ settings: DEFAULT_SETTINGS, sessions: [], weights: [], deletions: {} });

export const sessionKey = (session) => `session:${session.id}`;
export const weightKey = (entry) => `weight:${entry.date}`;
const timeOf = (entry) => entry.updatedAt ?? entry.at ?? 0;
// İlk sürümde ayarların değişme zamanı yoktu; planın başlangıcı onun yerine geçer.
const settingsTime = (settings) => settings.updatedAt ?? settings.startedAt ?? 0;

function mergeList(a, b, getKey, deletions) {
  const byKey = new Map();
  for (const entry of [...a, ...b]) {
    const existing = byKey.get(getKey(entry));
    if (!existing || timeOf(entry) > timeOf(existing)) byKey.set(getKey(entry), entry);
  }
  return [...byKey.values()].filter((entry) => !(deletions[getKey(entry)] >= timeOf(entry)));
}

// İki kopyayı kayıt kaybetmeden birleştirir; aynı kaydın yenisi kalır.
export function mergeUserData(a, b) {
  const deletions = { ...a.deletions };
  for (const [key, time] of Object.entries(b.deletions)) deletions[key] = Math.max(time, deletions[key] ?? 0);
  return {
    settings: settingsTime(b.settings) > settingsTime(a.settings) ? b.settings : a.settings,
    sessions: mergeList(a.sessions, b.sessions, sessionKey, deletions).sort((x, y) => x.at - y.at),
    weights: mergeList(a.weights, b.weights, weightKey, deletions).sort((x, y) => x.date.localeCompare(y.date)),
    deletions,
  };
}

// Alan sırasından bağımsız karşılaştırma (veritabanı alanların sırasını değiştirebilir).
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .filter((k) => value[k] !== undefined)
        .sort()
        .map((k) => [k, canonical(value[k])]),
    );
  }
  return value;
}
export const isSameData = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));

const isObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
const isNumber = Number.isFinite;

function isValidSession(s) {
  const validSet = (set) => isNumber(set?.weight) && isNumber(set?.reps);
  const validExercise = (e) => e?.exerciseId in EXERCISE_BY_ID && Array.isArray(e.sets) && e.sets.every(validSet);
  return (
    isObject(s) &&
    typeof s.id === 'string' &&
    isNumber(s.at) &&
    isNumber(s.dayIndex) &&
    Array.isArray(s.exercises) &&
    s.exercises.every(validExercise)
  );
}
const isValidWeight = (w) => isObject(w) && /^\d{4}-\d{2}-\d{2}$/.test(w.date) && isNumber(w.kg);

// Bilinmeyen ya da bozuk ayarların yerine varsayılanı koyar.
function cleanSettings(settings) {
  const clean = { ...DEFAULT_SETTINGS };
  for (const key of Object.keys(DEFAULT_SETTINGS)) {
    const [value, fallback] = [settings[key], DEFAULT_SETTINGS[key]];
    if (typeof value === typeof fallback && Array.isArray(value) === Array.isArray(fallback) && value !== null)
      clean[key] = value;
  }
  const allowed = {
    goal: Object.keys(PLANS),
    emphasis: EMPHASES,
    sex: SEXES,
    days: DAY_COUNTS,
    time: TIMES,
    level: LEVELS,
    weightStep: WEIGHT_STEPS,
  };
  for (const [key, values] of Object.entries(allowed))
    if (!values.includes(clean[key])) clean[key] = DEFAULT_SETTINGS[key];
  if (!isValidBirthYear(clean.birthYear)) clean.birthYear = 0;
  clean.dumbbells = clean.dumbbells.filter((kg) => isNumber(kg) && kg > 0).sort((a, b) => a - b);
  if (isNumber(settings.updatedAt)) clean.updatedAt = settings.updatedAt;
  return clean;
}

// Dosyadan ya da veritabanından gelen kayıtları doğrular; yapısı uymuyorsa hata verir.
export function parseUserData(raw) {
  if (!isObject(raw) || !isObject(raw.settings) || !Array.isArray(raw.sessions) || !Array.isArray(raw.weights))
    throw new Error('Geçersiz kayıt dosyası');
  return {
    settings: cleanSettings(raw.settings),
    sessions: raw.sessions.filter(isValidSession),
    weights: raw.weights.filter(isValidWeight),
    deletions: isObject(raw.deletions) ? raw.deletions : {},
  };
}

export const createBackup = (data) => JSON.stringify({ app: 'ev-antrenman', version: 1, ...data }, null, 2);

// Yedekteki kayıtlar "şimdi değişmiş" sayılır; böylece sonradan silinmiş olanlar da geri gelir.
export function readBackup(text, now = Date.now()) {
  const data = parseUserData(JSON.parse(text));
  const touch = (entry) => ({ ...entry, updatedAt: now });
  return {
    settings: touch(data.settings),
    sessions: data.sessions.map(touch),
    weights: data.weights.map(touch),
    deletions: {},
  };
}

// Arayüzde görünen seçenekler ve varsayılan ayarlar.
export const MUSCLES = {
  chest: 'göğüs',
  shoulders: 'omuz',
  biceps: 'pazu',
  triceps: 'arka kol',
  back: 'sırt',
  core: 'karın',
  quads: 'ön bacak',
  glutes: 'kalça',
  hamstrings: 'arka bacak',
  calves: 'baldır',
};
export const EQUIPMENT = {
  dumbbell: 'Dambıl',
  band: 'Direnç bandı',
  anchor: 'Kapı ankrajı',
  bench: 'Sehpa',
  chair: 'Sağlam sandalye',
  bar: 'Barfiks barı',
  backpack: 'Sırt çantası',
};
export const LEVELS = { 1: 'Başlangıç', 2: 'Orta', 3: 'İleri' };
export const JOINTS = { knee: 'Diz', shoulder: 'Omuz', lowerBack: 'Bel', wrist: 'Bilek' };
export const SEXES = { female: 'Kadın', male: 'Erkek', none: 'Belirtmek istemiyorum' };
export const EMPHASES = { balanced: 'Dengeli', lower: 'Kalça ve bacak', upper: 'Üst vücut' };
export const EMPHASIS_BY_SEX = { female: 'lower', male: 'upper', none: 'balanced' };
export const TIMES = [30, 35, 40, 45];
export const DAY_COUNTS = [2, 3, 4, 5, 6];
export const WEIGHT_STEPS = [1, 2, 2.5, 5];

export const DEFAULT_SETTINGS = {
  planChosen: false,
  goal: 'muscle',
  days: 4,
  time: 40,
  level: 1,
  sex: 'none',
  emphasis: 'balanced',
  equipment: ['dumbbell', 'band', 'chair'],
  dumbbells: [],
  weightStep: 2,
  avoid: [],
  variation: 0,
  swaps: {},
  startedAt: 0,
};

// İlk deneme için yaklaşık ağırlık, başlangıç seviyesi (kg).
export const STARTING_WEIGHTS = {
  squat: { female: 6, male: 10 },
  lunge: { female: 3, male: 6 },
  hinge: { female: 5, male: 10 },
  glutes: { female: 8, male: 14 },
  horizontalPush: { female: 4, male: 8 },
  verticalPush: { female: 3, male: 6 },
  horizontalPull: { female: 5, male: 10 },
  verticalPull: { female: 5, male: 8 },
  sideDelts: { female: 2, male: 3 },
  rearDelts: { female: 2, male: 3 },
  biceps: { female: 3, male: 6 },
  triceps: { female: 3, male: 6 },
  calves: { female: 5, male: 10 },
  core: { female: 3, male: 5 },
};
export const LEVEL_MULTIPLIER = { 1: 1, 2: 1.4, 3: 1.8 };

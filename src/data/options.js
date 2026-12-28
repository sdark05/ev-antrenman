// Seçeneklerin kimlikleri. Ekranda görünen adları i18n klasöründedir.
export const MUSCLES = [
  'chest',
  'shoulders',
  'biceps',
  'triceps',
  'back',
  'core',
  'quads',
  'glutes',
  'hamstrings',
  'calves',
];
export const EQUIPMENT = ['dumbbell', 'band', 'anchor', 'bench', 'chair', 'bar', 'backpack'];
export const LEVELS = [1, 2, 3];
export const JOINTS = ['knee', 'shoulder', 'lowerBack', 'wrist'];
export const SEXES = ['female', 'male', 'none'];
export const EMPHASES = ['balanced', 'lower', 'upper'];
export const EMPHASIS_BY_SEX = { female: 'lower', male: 'upper', none: 'balanced' };
export const TIMES = [30, 35, 40, 45];
export const DAY_COUNTS = [2, 3, 4, 5, 6];
export const WEIGHT_STEPS = [1, 2, 2.5, 5];

export const DEFAULT_SETTINGS = {
  planChosen: false,
  name: '',
  birthYear: 0, // 0: girilmedi
  goal: 'muscle',
  days: 4,
  time: 40,
  level: 1,
  sex: 'none',
  emphasis: 'balanced',
  equipment: ['dumbbell', 'band', 'chair'],
  dumbbells: [],
  singleDumbbell: false, // true: aynı kilodan yalnızca bir dambıl var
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

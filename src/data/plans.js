// Hedef planları. Adları ve açıklamaları i18n klasöründedir (plan.*).
// mainReps: ana hareketlerin tekrar aralığı, accessoryReps: yardımcı hareketlerinki,
// cardioSlots: tempolu bölümlerin antrenman içindeki sırası, weeks: planın süresi.
export const PLANS = {
  fatLoss: {
    mainReps: [10, 15],
    accessoryReps: [12, 15],
    rest: 45,
    cardioSlots: [2, 4],
    days: 4,
    time: 40,
    weeks: 8,
  },
  muscle: {
    mainReps: [8, 12],
    accessoryReps: [12, 15],
    rest: 75,
    cardioSlots: [],
    days: 4,
    time: 40,
    weeks: 8,
  },
  gain: {
    mainReps: [6, 10],
    accessoryReps: [10, 12],
    rest: 90,
    cardioSlots: [],
    days: 4,
    time: 45,
    weeks: 10,
  },
  tone: {
    mainReps: [12, 15],
    accessoryReps: [15, 20],
    rest: 45,
    cardioSlots: [2],
    days: 4,
    time: 35,
    weeks: 6,
  },
  strength: {
    mainReps: [5, 8],
    accessoryReps: [8, 10],
    rest: 120,
    cardioSlots: [],
    days: 3,
    time: 45,
    weeks: 8,
  },
  conditioning: {
    mainReps: [12, 15],
    accessoryReps: [15, 20],
    rest: 30,
    cardioSlots: [1, 3, 5],
    days: 3,
    time: 30,
    weeks: 6,
  },
};

// Bir antrenman gününün şablonu (adları i18n içinde, day.*): hareket kalıpları önem sırasıyla.
export const DAY_TEMPLATES = {
  fullA: {
    type: 'full',
    patterns: ['squat', 'horizontalPush', 'horizontalPull', 'hinge', 'verticalPush', 'core', 'biceps'],
  },
  fullB: {
    type: 'full',
    patterns: ['hinge', 'verticalPush', 'verticalPull', 'lunge', 'horizontalPush', 'core', 'triceps'],
  },
  fullC: {
    type: 'full',
    patterns: ['lunge', 'horizontalPush', 'horizontalPull', 'glutes', 'sideDelts', 'core', 'biceps'],
  },
  upperA: {
    type: 'upper',
    patterns: ['horizontalPush', 'horizontalPull', 'verticalPush', 'verticalPull', 'sideDelts', 'biceps', 'triceps'],
  },
  upperB: {
    type: 'upper',
    patterns: ['verticalPush', 'verticalPull', 'horizontalPush', 'horizontalPull', 'rearDelts', 'triceps', 'biceps'],
  },
  lowerA: { type: 'lower', patterns: ['squat', 'hinge', 'lunge', 'glutes', 'core', 'calves'] },
  lowerB: { type: 'lower', patterns: ['hinge', 'lunge', 'squat', 'glutes', 'core', 'calves'] },
  push: {
    type: 'upper',
    patterns: ['horizontalPush', 'verticalPush', 'horizontalPush', 'sideDelts', 'triceps', 'core'],
  },
  pull: {
    type: 'upper',
    patterns: ['horizontalPull', 'verticalPull', 'horizontalPull', 'rearDelts', 'biceps', 'core'],
  },
  legs: { type: 'lower', patterns: ['squat', 'hinge', 'lunge', 'glutes', 'calves', 'core'] },
};

// Haftalık gün sayısına ve ağırlık verilen bölgeye göre gün dağılımı.
const PUSH_PULL_LEGS = ['push', 'pull', 'legs', 'push', 'pull', 'legs'];
export const SPLITS = {
  balanced: {
    2: ['fullA', 'fullB'],
    3: ['fullA', 'fullB', 'fullC'],
    4: ['upperA', 'lowerA', 'upperB', 'lowerB'],
    5: ['upperA', 'lowerA', 'push', 'pull', 'legs'],
    6: PUSH_PULL_LEGS,
  },
  lower: {
    2: ['fullA', 'fullB'],
    3: ['fullA', 'lowerA', 'fullB'],
    4: ['lowerA', 'upperA', 'lowerB', 'upperB'],
    5: ['lowerA', 'upperA', 'legs', 'upperB', 'lowerB'],
    6: ['lowerA', 'upperA', 'legs', 'upperB', 'lowerB', 'fullC'],
  },
  upper: {
    2: ['fullA', 'fullB'],
    3: ['upperA', 'fullB', 'upperB'],
    4: ['upperA', 'lowerA', 'upperB', 'fullB'],
    5: ['upperA', 'lowerA', 'push', 'pull', 'legs'],
    6: PUSH_PULL_LEGS,
  },
};

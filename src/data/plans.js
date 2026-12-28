// Hedef planları.
// mainReps: ana hareketlerin tekrar aralığı, accessoryReps: yardımcı hareketlerinki,
// cardioSlots: tempolu bölümlerin antrenman içindeki sırası, weeks: planın süresi.
export const PLANS = {
  fatLoss: {
    name: 'Yağ yakma ve zayıflama',
    mainReps: [10, 15],
    accessoryReps: [12, 15],
    rest: 45,
    cardioSlots: [2, 4],
    days: 4,
    time: 40,
    weeks: 8,
    audience: 'Kilo vermek ve yağ oranını düşürmek isteyenler.',
    info: 'Kasını koruyan kuvvet hareketleri, araya giren tempolu bölümler ve kısa dinlenme. Kilo kaybında asıl belirleyici beslenmendir.',
  },
  muscle: {
    name: 'Kas yapma',
    mainReps: [8, 12],
    accessoryReps: [12, 15],
    rest: 75,
    cardioSlots: [],
    days: 4,
    time: 40,
    weeks: 8,
    audience: 'Kilosu dengede olup daha kaslı görünmek isteyenler.',
    info: 'Orta tekrar ve düzenli ağırlık artışı. Her kas grubu hafta içinde birden fazla kez çalışır.',
  },
  gain: {
    name: 'Kilo alma ve kas',
    mainReps: [6, 10],
    accessoryReps: [10, 12],
    rest: 90,
    cardioSlots: [],
    days: 4,
    time: 45,
    weeks: 10,
    audience: 'Zayıf olup kilo ve kas kazanmak isteyenler.',
    info: 'Daha ağır setler, uzun dinlenme, tempolu bölüm yok. Kilo almak için yeterli beslenmen de gerekir.',
  },
  tone: {
    name: 'Sıkılaşma',
    mainReps: [12, 15],
    accessoryReps: [15, 20],
    rest: 45,
    cardioSlots: [2],
    days: 4,
    time: 35,
    weeks: 6,
    audience: 'Kilosundan memnun olup daha diri görünmek isteyenler.',
    info: 'Yüksek tekrar, kısa dinlenme ve bir tempolu bölüm.',
  },
  strength: {
    name: 'Güçlenme',
    mainReps: [5, 8],
    accessoryReps: [8, 10],
    rest: 120,
    cardioSlots: [],
    days: 3,
    time: 45,
    weeks: 8,
    audience: 'Daha ağır kaldırmak isteyen, hareketlerin formuna alışmış kişiler.',
    info: 'Düşük tekrar, ağır yük ve uzun dinlenme. Yeni başlıyorsan önce Kas yapma planını bitir.',
  },
  conditioning: {
    name: 'Kondisyon',
    mainReps: [12, 15],
    accessoryReps: [15, 20],
    rest: 30,
    cardioSlots: [1, 3, 5],
    days: 3,
    time: 30,
    weeks: 6,
    audience: 'Çabuk yorulan, dayanıklılığını artırmak isteyenler.',
    info: 'Kuvvet hareketleri ile tempolu bölümler dönüşümlü gelir, dinlenme kısadır. Zıplama yok.',
  },
};

// Bir antrenman gününün şablonu: hareket kalıpları önem sırasıyla.
export const DAY_TEMPLATES = {
  fullA: {
    name: 'Tüm vücut A',
    type: 'full',
    patterns: ['squat', 'horizontalPush', 'horizontalPull', 'hinge', 'verticalPush', 'core', 'biceps'],
  },
  fullB: {
    name: 'Tüm vücut B',
    type: 'full',
    patterns: ['hinge', 'verticalPush', 'verticalPull', 'lunge', 'horizontalPush', 'core', 'triceps'],
  },
  fullC: {
    name: 'Tüm vücut C',
    type: 'full',
    patterns: ['lunge', 'horizontalPush', 'horizontalPull', 'glutes', 'sideDelts', 'core', 'biceps'],
  },
  upperA: {
    name: 'Üst vücut A',
    type: 'upper',
    patterns: ['horizontalPush', 'horizontalPull', 'verticalPush', 'verticalPull', 'sideDelts', 'biceps', 'triceps'],
  },
  upperB: {
    name: 'Üst vücut B',
    type: 'upper',
    patterns: ['verticalPush', 'verticalPull', 'horizontalPush', 'horizontalPull', 'rearDelts', 'triceps', 'biceps'],
  },
  lowerA: { name: 'Alt vücut A', type: 'lower', patterns: ['squat', 'hinge', 'lunge', 'glutes', 'core', 'calves'] },
  lowerB: { name: 'Alt vücut B', type: 'lower', patterns: ['hinge', 'lunge', 'squat', 'glutes', 'core', 'calves'] },
  push: {
    name: 'İtiş: göğüs, omuz, arka kol',
    type: 'upper',
    patterns: ['horizontalPush', 'verticalPush', 'horizontalPush', 'sideDelts', 'triceps', 'core'],
  },
  pull: {
    name: 'Çekiş: sırt, pazu',
    type: 'upper',
    patterns: ['horizontalPull', 'verticalPull', 'horizontalPull', 'rearDelts', 'biceps', 'core'],
  },
  legs: { name: 'Bacak ve kalça', type: 'lower', patterns: ['squat', 'hinge', 'lunge', 'glutes', 'calves', 'core'] },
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

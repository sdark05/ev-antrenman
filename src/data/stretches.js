// Antrenman öncesi ısınma ve sonrası esneme hareketleri.
export const WARM_UP = [
  {
    id: 'march',
    name: 'Yerinde yürüyüş',
    duration: '60 sn',
    muscles: ['quads'],
    cue: 'Dizlerini sırayla kalça hizasına kaldır, kollarını doğal salla.',
    mistake: 'Gövdeyi geriye yaslamak.',
  },
  {
    id: 'armc',
    name: 'Kol çevirme',
    duration: '40 sn',
    muscles: ['shoulders'],
    cue: 'Kollarını yana aç. 20 saniye ileri, 20 saniye geri küçük daireler çiz.',
    mistake: 'Omuzları kulaklara çekmek.',
  },
  {
    id: 'hipc',
    name: 'Kalça çevirme',
    duration: '40 sn',
    muscles: ['glutes'],
    cue: 'Ellerin belinde, ayaklar omuzdan geniş. Kalçanla iki yöne de yavaş daireler çiz.',
    mistake: 'Hareketi belden hızlı ve sert yapmak.',
  },
  {
    id: 'cat',
    name: 'Kedi-deve',
    duration: '10 tekrar',
    muscles: ['back'],
    cue: 'Eller omuz, dizler kalça altında. Nefes verirken sırtını yukarı yuvarla, nefes alırken göğsünü öne açıp hafifçe çukurlaştır.',
    mistake: 'Hızlı ve zorlayarak yapmak; nefesle birlikte yavaş git.',
  },
  {
    id: 'asq',
    name: 'Yavaş squat',
    duration: '10 tekrar',
    muscles: ['quads'],
    cue: 'Ağırlıksız, 3 saniyede in ve yavaşça kalk. Topukların yerde kalsın.',
    mistake: 'Topukların kalkması ve dizlerin içe kaçması.',
  },
];

export const COOL_DOWN = [
  {
    id: 'door',
    name: 'Kapıda göğüs esnetme',
    duration: '30 sn',
    muscles: ['chest'],
    cue: 'Ön kollarını kapı kasasının iki yanına daya. Bir ayağınla küçük bir adım at, göğsünde hafif gerginlik hissedince bekle.',
    mistake: 'Omuzda ağrı olacak kadar öne yüklenmek.',
  },
  {
    id: 'child',
    name: 'Çocuk pozu',
    duration: '40 sn',
    muscles: ['back'],
    cue: 'Topuklarının üstüne otur, öne uzan. Alnını yere yaklaştır, kollarını ileri uzat ve sakin nefes al.',
    mistake: 'Kalçayı topuklardan kaldırmak.',
  },
  {
    id: 'hams',
    name: 'Arka bacak esnetme',
    duration: 'her taraf 30 sn',
    muscles: ['hamstrings'],
    cue: 'Bir bacağın düz, diğeri bükük otur. Sırtın uzun kalsın, kalçadan öne uzan ve bekle.',
    mistake: 'Sırtı yuvarlayıp yaylanmak.',
  },
  {
    id: 'quads',
    name: 'Ön bacak esnetme',
    duration: 'her taraf 30 sn',
    muscles: ['quads'],
    cue: 'Bir elinle duvara tutun. Diğer elinle ayak bileğini kalçana doğru çek, dizler yan yana kalsın.',
    mistake: 'Beli çukurlaştırmak; dizi yana açmak.',
  },
];

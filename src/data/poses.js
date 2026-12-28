// Hareket çizimlerinin başlangıç (start) ve bitiş (end) duruşları.
// Koordinatlar 200 birim genişliğindeki çizim alanına göredir, zemin y = 149.
// hip: kalça noktası, torso: gövde açısı (0 dik, 90 sağa yatay),
// hand: omuza göre açı ve uzaklık (0 aşağı, 90 ileri, 180 yukarı) ya da at ile sabit nokta,
// kneeBend / armBend: eklemin görünen bükülme payı (0 düz). far ile başlayanlar uzaktaki kol ve bacak;
// verilmezse yakındakinin aynısı kullanılır.
export const POSES = {
  gob: {
    view: 'side',
    dumbbell: 'vertical',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 50,
        reach: 16,
      },
      foot: [98, 145],
    },
    end: {
      hip: [75, 118],
      torso: 35,
      hand: {
        angle: 50,
        reach: 16,
      },
      foot: [98, 145],
    },
  },
  dsq: {
    view: 'side',
    dumbbell: 'horizontal',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 0,
        reach: 43,
      },
      foot: [98, 145],
    },
    end: {
      hip: [75, 118],
      torso: 35,
      hand: {
        angle: 0,
        reach: 38,
      },
      foot: [98, 145],
    },
  },
  bsq: {
    view: 'side',
    band: 'feet',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 60,
        reach: 14,
      },
      foot: [98, 145],
    },
    end: {
      hip: [75, 118],
      torso: 35,
      hand: {
        angle: 60,
        reach: 14,
      },
      foot: [98, 145],
    },
  },
  psq: {
    view: 'side',
    prop: 'backpack',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 50,
        reach: 20,
      },
      foot: [98, 145],
    },
    end: {
      hip: [75, 118],
      torso: 35,
      hand: {
        angle: 50,
        reach: 20,
      },
      foot: [98, 145],
    },
  },
  asq: {
    view: 'side',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 5,
        reach: 42,
      },
      foot: [98, 145],
    },
    end: {
      hip: [75, 118],
      torso: 35,
      hand: {
        angle: 85,
        reach: 42,
      },
      foot: [98, 145],
    },
  },
  box: {
    view: 'side',
    prop: 'chairBehind',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 10,
        reach: 42,
      },
      foot: [98, 145],
    },
    end: {
      hip: [66, 113],
      torso: 32,
      hand: {
        angle: 85,
        reach: 42,
      },
      foot: [98, 145],
    },
  },
  bul: {
    view: 'side',
    dumbbell: 'horizontal',
    prop: 'chairRear',
    start: {
      hip: [92, 92],
      torso: 6,
      hand: {
        angle: 0,
        reach: 43,
      },
      foot: [112, 145],
      farFoot: [50, 114],
    },
    end: {
      hip: [86, 114],
      torso: 14,
      hand: {
        angle: 0,
        reach: 40,
      },
      foot: [112, 145],
      farFoot: [50, 114],
    },
  },
  rlu: {
    view: 'side',
    dumbbell: 'horizontal',
    start: {
      hip: [108, 86],
      torso: 0,
      hand: {
        angle: 0,
        reach: 43,
      },
      foot: [110, 145],
      farFoot: [104, 145],
    },
    end: {
      hip: [92, 112],
      torso: 8,
      hand: {
        angle: 0,
        reach: 43,
      },
      foot: [110, 145],
      farFoot: [52, 143],
    },
  },
  alu: {
    view: 'side',
    start: {
      hip: [108, 86],
      torso: 0,
      hand: {
        angle: -6,
        reach: 34,
      },
      foot: [110, 145],
      farFoot: [104, 145],
    },
    end: {
      hip: [92, 112],
      torso: 8,
      hand: {
        angle: -6,
        reach: 34,
      },
      foot: [110, 145],
      farFoot: [52, 143],
    },
  },
  stp: {
    view: 'side',
    prop: 'step',
    start: {
      hip: [88, 89],
      torso: 8,
      hand: {
        angle: 0,
        reach: 42,
      },
      foot: [118, 121],
      farFoot: [88, 145],
    },
    end: {
      hip: [116, 64],
      torso: 0,
      hand: {
        angle: 0,
        reach: 42,
      },
      foot: [118, 121],
      farFoot: [112, 121],
    },
  },
  slu: {
    view: 'front',
    start: {
      hip: [77, 86],
      torso: 0,
      hand: {
        angle: -30,
        reach: 22,
      },
      foot: [84, 145],
      farFoot: [70, 145],
    },
    end: {
      hip: [125, 110],
      torso: 0,
      hand: {
        angle: -30,
        reach: 22,
      },
      foot: [142, 145],
      farFoot: [70, 145],
    },
  },
  rdl: {
    view: 'side',
    dumbbell: 'front',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 8,
        reach: 42,
      },
      foot: [98, 145],
    },
    end: {
      hip: [80, 92],
      torso: 80,
      hand: {
        angle: -12,
        reach: 42,
      },
      foot: [97, 145],
      head: 65,
    },
  },
  srl: {
    view: 'side',
    dumbbell: 'front',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 8,
        reach: 42,
      },
      foot: [98, 145],
      farFoot: [92, 143],
    },
    end: {
      hip: [88, 89],
      torso: 80,
      hand: {
        angle: -6,
        reach: 42,
      },
      foot: [98, 145],
      farFoot: [30, 82],
      head: 65,
    },
  },
  brd: {
    view: 'side',
    band: 'feet',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 8,
        reach: 42,
      },
      foot: [98, 145],
    },
    end: {
      hip: [80, 92],
      torso: 80,
      hand: {
        angle: -12,
        reach: 42,
      },
      foot: [97, 145],
      head: 65,
    },
  },
  prd: {
    view: 'side',
    prop: 'backpack',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 12,
        reach: 42,
      },
      foot: [98, 145],
    },
    end: {
      hip: [80, 92],
      torso: 80,
      hand: {
        angle: -10,
        reach: 38,
      },
      foot: [97, 145],
      head: 65,
    },
  },
  wal: {
    view: 'side',
    prop: 'towel',
    start: {
      hip: [100, 124],
      torso: -114,
      hand: {
        at: [100, 144],
      },
      foot: [134, 145],
      head: -95,
      armBend: 0,
    },
    end: {
      hip: [100, 134],
      torso: -100,
      hand: {
        at: [100, 144],
      },
      foot: [157, 145],
      head: -92,
      armBend: 0,
    },
  },
  hbr: {
    view: 'side',
    start: {
      hip: [107, 141],
      torso: -90,
      hand: {
        at: [100, 144],
      },
      foot: [132, 145],
      farFoot: [163, 126],
      armBend: 0,
    },
    end: {
      hip: [100, 118],
      torso: -123,
      hand: {
        at: [100, 144],
      },
      foot: [132, 145],
      farFoot: [155, 96],
      head: -95,
      armBend: 0,
    },
  },
  glb: {
    view: 'side',
    dumbbell: 'front',
    start: {
      hip: [107, 141],
      torso: -90,
      hand: {
        at: [103, 131],
      },
      foot: [132, 145],
      armBend: 0,
    },
    end: {
      hip: [100, 118],
      torso: -123,
      hand: {
        at: [98, 108],
      },
      foot: [132, 145],
      head: -95,
      armBend: 0,
    },
  },
  gba: {
    view: 'side',
    start: {
      hip: [107, 141],
      torso: -90,
      hand: {
        at: [100, 144],
      },
      foot: [132, 145],
      armBend: 0,
    },
    end: {
      hip: [100, 118],
      torso: -123,
      hand: {
        at: [100, 144],
      },
      foot: [132, 145],
      head: -95,
      armBend: 0,
    },
  },
  bab: {
    view: 'side',
    band: 'knees',
    caption: 'sideLying',
    start: {
      hip: [108, 138],
      torso: -90,
      hand: {
        at: [95, 141],
      },
      farHand: {
        at: [24, 140],
      },
      foot: [142, 141],
      kneeBend: 0.2,
      farKneeBend: 0.2,
    },
    end: {
      hip: [108, 138],
      torso: -90,
      hand: {
        at: [95, 141],
      },
      farHand: {
        at: [24, 140],
      },
      foot: [142, 141],
      kneeBend: 1.1,
      farKneeBend: 0.2,
    },
  },
  hth: {
    view: 'side',
    prop: 'chairRear',
    start: {
      hip: [96, 140],
      torso: -50,
      hand: {
        at: [88, 122],
      },
      foot: [140, 145],
      head: -40,
    },
    end: {
      hip: [106, 112],
      torso: -90,
      hand: {
        at: [98, 106],
      },
      foot: [140, 145],
      head: -70,
    },
  },
  fpr: {
    view: 'side',
    dumbbell: 'front',
    start: {
      hip: [110, 140],
      torso: -90,
      hand: {
        angle: 160,
        reach: 22,
      },
      foot: [146, 145],
    },
    end: {
      hip: [110, 140],
      torso: -90,
      hand: {
        angle: 180,
        reach: 42,
      },
      foot: [146, 145],
    },
  },
  bpr: {
    view: 'side',
    dumbbell: 'front',
    prop: 'bench',
    start: {
      hip: [110, 111],
      torso: -90,
      hand: {
        angle: 162,
        reach: 18,
      },
      foot: [136, 145],
    },
    end: {
      hip: [110, 111],
      torso: -90,
      hand: {
        angle: 180,
        reach: 42,
      },
      foot: [136, 145],
    },
  },
  ipr: {
    view: 'side',
    dumbbell: 'front',
    prop: 'incline',
    start: {
      hip: [108, 120],
      torso: -60,
      hand: {
        angle: 150,
        reach: 18,
      },
      foot: [142, 145],
    },
    end: {
      hip: [108, 120],
      torso: -60,
      hand: {
        angle: 180,
        reach: 42,
      },
      foot: [142, 145],
    },
  },
  fly: {
    view: 'headEnd',
    dumbbell: 'front',
    start: {
      hip: [100, 136],
      torso: 0,
      hand: {
        angle: 98,
        reach: 41,
      },
      foot: [98, 145],
    },
    end: {
      hip: [100, 136],
      torso: 0,
      hand: {
        angle: 176,
        reach: 42,
      },
      foot: [98, 145],
    },
  },
  pus: {
    view: 'side',
    start: {
      hip: [89.4, 120],
      torso: 67,
      hand: {
        at: [130, 145],
      },
      foot: [34, 143],
      kneeBend: 0,
      farKneeBend: 0,
    },
    end: {
      hip: [90, 136],
      torso: 83,
      hand: {
        at: [126, 145],
      },
      foot: [34, 143],
      head: 80,
      kneeBend: 0,
      farKneeBend: 0,
    },
  },
  kpu: {
    view: 'side',
    start: {
      hip: [92.5, 126],
      torso: 58,
      hand: {
        at: [130, 145],
      },
      foot: [40, 129],
    },
    end: {
      hip: [93, 136],
      torso: 82,
      hand: {
        at: [128, 145],
      },
      foot: [40, 126],
      head: 78,
    },
  },
  ipu: {
    view: 'side',
    prop: 'chairWall',
    start: {
      hip: [95, 100],
      torso: 45,
      hand: {
        at: [138, 109],
      },
      foot: [52, 143],
      kneeBend: 0,
      farKneeBend: 0,
    },
    end: {
      hip: [98, 115],
      torso: 59,
      hand: {
        at: [138, 109],
      },
      foot: [52, 143],
      head: 55,
      kneeBend: 0,
      farKneeBend: 0,
    },
  },
  bpu: {
    view: 'side',
    band: 'back',
    start: {
      hip: [89.4, 120],
      torso: 67,
      hand: {
        at: [130, 145],
      },
      foot: [34, 143],
      kneeBend: 0,
      farKneeBend: 0,
    },
    end: {
      hip: [90, 136],
      torso: 83,
      hand: {
        at: [126, 145],
      },
      foot: [34, 143],
      head: 80,
      kneeBend: 0,
      farKneeBend: 0,
    },
  },
  bcp: {
    view: 'side',
    band: 'back',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 75,
        reach: 16,
      },
      foot: [98, 145],
    },
    end: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 90,
        reach: 42,
      },
      foot: [98, 145],
    },
  },
  ohp: {
    view: 'front',
    dumbbell: 'horizontal',
    elbow: -1,
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 142,
        reach: 18,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
    end: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 176,
        reach: 42,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
  },
  arn: {
    view: 'front',
    dumbbell: 'horizontal',
    elbow: -1,
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 168,
        reach: 14,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
      armBend: 0.4,
    },
    end: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 176,
        reach: 42,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
  },
  bop: {
    view: 'front',
    band: 'feet',
    elbow: -1,
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 142,
        reach: 18,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
    end: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 176,
        reach: 42,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
  },
  pik: {
    view: 'side',
    start: {
      hip: [88, 92],
      torso: 130,
      hand: {
        at: [152, 145],
      },
      foot: [60, 143],
      kneeBend: 0,
      farKneeBend: 0,
    },
    end: {
      hip: [98, 97],
      torso: 128,
      hand: {
        at: [152, 145],
      },
      foot: [60, 143],
      head: 125,
      kneeBend: 0,
      farKneeBend: 0,
    },
  },
  wsl: {
    view: 'front',
    prop: 'backWall',
    elbow: -1,
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 135,
        reach: 31,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
    end: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 168,
        reach: 42,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
  },
  row: {
    view: 'side',
    dumbbell: 'horizontal',
    prop: 'chairFront',
    start: {
      hip: [80, 92],
      torso: 72,
      hand: {
        angle: 0,
        reach: 43,
      },
      farHand: {
        at: [138, 116],
      },
      foot: [88, 145],
      farFoot: [76, 145],
      head: 60,
    },
    end: {
      hip: [80, 92],
      torso: 72,
      hand: {
        angle: -46,
        reach: 25,
      },
      farHand: {
        at: [138, 116],
      },
      foot: [88, 145],
      farFoot: [76, 145],
      head: 60,
    },
  },
  bow: {
    view: 'side',
    dumbbell: 'horizontal',
    start: {
      hip: [80, 92],
      torso: 72,
      hand: {
        angle: 0,
        reach: 43,
      },
      foot: [88, 145],
      farFoot: [76, 145],
      head: 60,
    },
    end: {
      hip: [80, 92],
      torso: 72,
      hand: {
        angle: -46,
        reach: 25,
      },
      foot: [88, 145],
      farFoot: [76, 145],
      head: 60,
    },
  },
  bro: {
    view: 'side',
    band: 'feet',
    start: {
      hip: [75, 138],
      torso: 5,
      hand: {
        angle: 70,
        reach: 42,
      },
      foot: [133, 143],
      kneeBend: 0,
      farKneeBend: 0,
    },
    end: {
      hip: [75, 138],
      torso: 0,
      hand: {
        angle: 24,
        reach: 22,
      },
      foot: [133, 143],
      kneeBend: 0,
      farKneeBend: 0,
    },
  },
  pro: {
    view: 'side',
    prop: 'backpack',
    start: {
      hip: [80, 92],
      torso: 72,
      hand: {
        angle: 0,
        reach: 42,
      },
      foot: [88, 145],
      farFoot: [76, 145],
      head: 60,
    },
    end: {
      hip: [80, 92],
      torso: 72,
      hand: {
        angle: -46,
        reach: 25,
      },
      foot: [88, 145],
      farFoot: [76, 145],
      head: 60,
    },
  },
  pra: {
    view: 'front',
    elbow: -1,
    hideFloor: true,
    caption: 'proneTop',
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 165,
        reach: 41,
      },
      foot: [108, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
    end: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 138,
        reach: 20,
      },
      foot: [108, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
  },
  plv: {
    view: 'side',
    dumbbell: 'vertical',
    start: {
      hip: [110, 140],
      torso: -90,
      hand: {
        angle: 255,
        reach: 42,
      },
      foot: [146, 145],
    },
    end: {
      hip: [110, 140],
      torso: -90,
      hand: {
        angle: 180,
        reach: 42,
      },
      foot: [146, 145],
    },
  },
  bld: {
    view: 'side',
    band: 'door',
    prop: 'door',
    start: {
      hip: [95, 86],
      torso: 8,
      hand: {
        angle: 140,
        reach: 42,
      },
      foot: [98, 145],
    },
    end: {
      hip: [95, 86],
      torso: 4,
      hand: {
        angle: 42,
        reach: 20,
      },
      foot: [98, 145],
    },
  },
  oap: {
    view: 'front',
    band: 'hands',
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 172,
        reach: 42,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
    end: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 104,
        reach: 42,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
  },
  pul: {
    view: 'front',
    prop: 'bar',
    elbow: -1,
    start: {
      hip: [100, 79],
      torso: 0,
      hand: {
        at: [128, -5],
      },
      foot: [107, 138],
      kneeBend: 0,
      farKneeBend: 0,
    },
    end: {
      hip: [100, 52],
      torso: 0,
      hand: {
        at: [128, -5],
      },
      foot: [107, 111],
      kneeBend: 0,
      farKneeBend: 0,
    },
  },
  neg: {
    view: 'front',
    prop: 'bar',
    elbow: -1,
    start: {
      hip: [100, 52],
      torso: 0,
      hand: {
        at: [128, -5],
      },
      foot: [107, 111],
      kneeBend: 0,
      farKneeBend: 0,
    },
    end: {
      hip: [100, 79],
      torso: 0,
      hand: {
        at: [128, -5],
      },
      foot: [107, 138],
      kneeBend: 0,
      farKneeBend: 0,
    },
  },
  ytr: {
    view: 'side',
    start: {
      hip: [90, 140],
      torso: 88,
      hand: {
        angle: 99,
        reach: 43,
      },
      foot: [32, 143],
      head: 80,
      kneeBend: 0,
      farKneeBend: 0,
    },
    end: {
      hip: [90, 140],
      torso: 84,
      hand: {
        angle: 114,
        reach: 43,
      },
      foot: [32, 143],
      head: 80,
      kneeBend: 0,
      farKneeBend: 0,
    },
  },
  lat: {
    view: 'front',
    dumbbell: 'front',
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 12,
        reach: 43,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
    end: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 86,
        reach: 43,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
  },
  bla: {
    view: 'front',
    band: 'feet',
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 12,
        reach: 43,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
    end: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 86,
        reach: 43,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
  },
  rfl: {
    view: 'front',
    dumbbell: 'front',
    torsoLength: 20,
    caption: 'bentFront',
    start: {
      hip: [100, 88],
      torso: 0,
      hand: {
        angle: 0,
        reach: 42,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
    end: {
      hip: [100, 88],
      torso: 0,
      hand: {
        angle: 82,
        reach: 42,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
  },
  bpa: {
    view: 'front',
    band: 'hands',
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 90,
        reach: 5,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
      armBend: 0,
    },
    end: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 90,
        reach: 43,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
      armBend: 0,
    },
  },
  cur: {
    view: 'side',
    dumbbell: 'front',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 3,
        reach: 43,
      },
      foot: [98, 145],
    },
    end: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 73,
        reach: 14,
      },
      foot: [98, 145],
    },
  },
  ham: {
    view: 'side',
    dumbbell: 'vertical',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 3,
        reach: 43,
      },
      foot: [98, 145],
    },
    end: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 73,
        reach: 14,
      },
      foot: [98, 145],
    },
  },
  bcu: {
    view: 'side',
    band: 'feet',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 8,
        reach: 43,
      },
      foot: [98, 145],
    },
    end: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 73,
        reach: 14,
      },
      foot: [98, 145],
    },
  },
  toh: {
    view: 'side',
    dumbbell: 'vertical',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 236,
        reach: 15,
      },
      foot: [98, 145],
    },
    end: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 182,
        reach: 43,
      },
      foot: [98, 145],
    },
  },
  kbk: {
    view: 'side',
    dumbbell: 'horizontal',
    start: {
      hip: [80, 92],
      torso: 72,
      hand: {
        angle: -36,
        reach: 36,
      },
      foot: [88, 145],
      farFoot: [76, 145],
      head: 60,
    },
    end: {
      hip: [80, 92],
      torso: 72,
      hand: {
        angle: -72,
        reach: 43,
      },
      foot: [88, 145],
      farFoot: [76, 145],
      head: 60,
    },
  },
  btr: {
    view: 'side',
    band: 'feet',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 236,
        reach: 15,
      },
      foot: [98, 145],
    },
    end: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 182,
        reach: 43,
      },
      foot: [98, 145],
    },
  },
  cpu: {
    view: 'side',
    start: {
      hip: [89.4, 120],
      torso: 67,
      hand: {
        at: [130, 145],
      },
      foot: [34, 143],
      kneeBend: 0,
      farKneeBend: 0,
    },
    end: {
      hip: [90, 136],
      torso: 83,
      hand: {
        at: [126, 145],
      },
      foot: [34, 143],
      head: 80,
      kneeBend: 0,
      farKneeBend: 0,
    },
  },
  cal: {
    view: 'side',
    dumbbell: 'horizontal',
    tiptoe: true,
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 0,
        reach: 43,
      },
      foot: [98, 145],
    },
    end: {
      hip: [95, 76],
      torso: 0,
      hand: {
        angle: 0,
        reach: 43,
      },
      foot: [98, 135],
    },
  },
  cab: {
    view: 'side',
    prop: 'wall',
    tiptoe: true,
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 85,
        reach: 41,
      },
      foot: [98, 145],
      farFoot: [78, 126],
    },
    end: {
      hip: [95, 76],
      torso: 0,
      hand: {
        angle: 72,
        reach: 41,
      },
      foot: [98, 135],
      farFoot: [78, 116],
    },
  },
  pla: {
    view: 'side',
    hold: true,
    start: {
      hip: [85, 130],
      torso: 77,
      hand: {
        at: [148, 145],
      },
      foot: [28, 143],
      kneeBend: 0,
      farKneeBend: 0,
    },
    end: {
      hip: [85, 129],
      torso: 76,
      hand: {
        at: [148, 145],
      },
      foot: [28, 143],
      head: 77,
      kneeBend: 0,
      farKneeBend: 0,
    },
  },
  spl: {
    view: 'side',
    caption: 'sidePlank',
    start: {
      hip: [82, 140],
      torso: 67,
      hand: {
        angle: -72,
        reach: 32,
      },
      farHand: {
        at: [134, 145],
      },
      foot: [28, 143],
      kneeBend: 0,
      farKneeBend: 0,
    },
    end: {
      hip: [83, 131],
      torso: 78,
      hand: {
        angle: -72,
        reach: 32,
      },
      farHand: {
        at: [134, 145],
      },
      foot: [28, 143],
      kneeBend: 0,
      farKneeBend: 0,
    },
  },
  dbg: {
    view: 'side',
    start: {
      hip: [105, 141],
      torso: -90,
      hand: {
        angle: 180,
        reach: 42,
      },
      farHand: {
        angle: 180,
        reach: 42,
      },
      foot: [135, 111],
      farFoot: [135, 111],
    },
    end: {
      hip: [105, 141],
      torso: -90,
      hand: {
        angle: 180,
        reach: 42,
      },
      farHand: {
        angle: 262,
        reach: 42,
      },
      foot: [163, 130],
      farFoot: [135, 111],
    },
  },
  rtw: {
    view: 'front',
    dumbbell: 'horizontal',
    handsTogether: true,
    caption: 'seatedFront',
    start: {
      hip: [100, 130],
      torso: 0,
      hand: {
        at: [76, 116],
      },
      foot: [112, 146],
      kneeBend: 0.5,
      farKneeBend: 0.5,
    },
    end: {
      hip: [100, 130],
      torso: 0,
      hand: {
        at: [124, 116],
      },
      foot: [112, 146],
      kneeBend: 0.5,
      farKneeBend: 0.5,
    },
  },
  bpf: {
    view: 'side',
    start: {
      hip: [80, 112],
      torso: 80,
      hand: {
        at: [123, 145],
      },
      farHand: {
        angle: 0,
        reach: 41,
      },
      foot: [50, 143],
      head: 75,
    },
    end: {
      hip: [80, 112],
      torso: 80,
      hand: {
        at: [123, 145],
      },
      farHand: {
        angle: 96,
        reach: 43,
      },
      foot: [22, 106],
      farFoot: [50, 143],
      head: 75,
    },
  },
  mcl: {
    view: 'side',
    start: {
      hip: [89.4, 120],
      torso: 67,
      hand: {
        at: [130, 145],
      },
      foot: [34, 143],
      farFoot: [94, 137],
    },
    end: {
      hip: [89.4, 120],
      torso: 67,
      hand: {
        at: [130, 145],
      },
      foot: [94, 137],
      farFoot: [34, 143],
    },
  },
  sjk: {
    view: 'front',
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 6,
        reach: 43,
      },
      foot: [107, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
    end: {
      hip: [108, 88],
      torso: 0,
      hand: {
        angle: 155,
        reach: 43,
      },
      foot: [132, 145],
      farFoot: [93, 145],
    },
  },
  shd: {
    view: 'side',
    start: {
      hip: [96, 90],
      torso: 5,
      hand: {
        angle: 60,
        reach: 16,
      },
      farHand: {
        angle: 90,
        reach: 42,
      },
      foot: [114, 145],
      farFoot: [80, 145],
    },
    end: {
      hip: [96, 90],
      torso: 5,
      hand: {
        angle: 90,
        reach: 42,
      },
      farHand: {
        angle: 60,
        reach: 16,
      },
      foot: [114, 145],
      farFoot: [80, 145],
    },
  },
  hkn: {
    view: 'side',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: -35,
        reach: 38,
      },
      farHand: {
        angle: 45,
        reach: 34,
      },
      foot: [110, 117],
      farFoot: [98, 145],
    },
    end: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 45,
        reach: 34,
      },
      farHand: {
        angle: -35,
        reach: 38,
      },
      foot: [98, 145],
      farFoot: [110, 117],
    },
  },
  sqp: {
    view: 'side',
    start: {
      hip: [83, 102],
      torso: 22,
      hand: {
        angle: 60,
        reach: 16,
      },
      foot: [98, 145],
    },
    end: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 90,
        reach: 42,
      },
      foot: [98, 145],
    },
  },
  march: {
    view: 'side',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: -35,
        reach: 38,
      },
      farHand: {
        angle: 45,
        reach: 34,
      },
      foot: [110, 117],
      farFoot: [98, 145],
    },
    end: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 45,
        reach: 34,
      },
      farHand: {
        angle: -35,
        reach: 38,
      },
      foot: [98, 145],
      farFoot: [110, 117],
    },
  },
  armc: {
    view: 'front',
    prop: 'circles',
    caption: 'armCircles',
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 80,
        reach: 43,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
    end: {
      hip: [100, 86],
      torso: 0,
      hand: {
        angle: 102,
        reach: 43,
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
  },
  hipc: {
    view: 'front',
    caption: 'hipCircles',
    start: {
      hip: [92, 88],
      torso: 10,
      hand: {
        angle: 0,
        reach: 36,
      },
      foot: [116, 145],
      farFoot: [84, 145],
      head: 0,
      kneeBend: 0.1,
      farKneeBend: 0.1,
    },
    end: {
      hip: [108, 88],
      torso: -10,
      hand: {
        angle: 0,
        reach: 36,
      },
      foot: [116, 145],
      farFoot: [84, 145],
      head: 0,
      kneeBend: 0.1,
      farKneeBend: 0.1,
    },
  },
  cat: {
    view: 'side',
    start: {
      hip: [80, 112],
      torso: 80,
      hand: {
        at: [123, 145],
      },
      foot: [50, 143],
      head: 128,
      spineBend: 13,
    },
    end: {
      hip: [80, 112],
      torso: 80,
      hand: {
        at: [123, 145],
      },
      foot: [50, 143],
      head: 55,
      spineBend: -9,
    },
  },
  door: {
    view: 'front',
    prop: 'doorFrame',
    elbow: -1,
    hold: true,
    caption: 'leanForward',
    start: {
      hip: [100, 86],
      torso: 0,
      hand: {
        at: [142, 22],
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
    end: {
      hip: [100, 86],
      torso: 0,
      hand: {
        at: [142, 22],
      },
      foot: [112, 145],
      kneeBend: 0.3,
      farKneeBend: 0.3,
    },
  },
  child: {
    view: 'side',
    start: {
      hip: [70, 126],
      torso: 12,
      hand: {
        angle: 30,
        reach: 42,
      },
      foot: [65, 143],
    },
    end: {
      hip: [70, 126],
      torso: 100,
      hand: {
        angle: 76,
        reach: 43,
      },
      foot: [65, 143],
      head: 110,
    },
  },
  hams: {
    view: 'side',
    start: {
      hip: [75, 138],
      torso: 4,
      hand: {
        angle: 70,
        reach: 42,
      },
      foot: [133, 143],
      farFoot: [104, 143],
      kneeBend: 0,
    },
    end: {
      hip: [75, 138],
      torso: 38,
      hand: {
        angle: 56,
        reach: 43,
      },
      foot: [133, 143],
      farFoot: [104, 143],
      head: 42,
      kneeBend: 0,
    },
  },
  quads: {
    view: 'side',
    prop: 'wall',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: 0,
        reach: 43,
      },
      farHand: {
        angle: 85,
        reach: 41,
      },
      foot: [98, 145],
      farFoot: [98, 145],
    },
    end: {
      hip: [95, 86],
      torso: 0,
      hand: {
        angle: -22,
        reach: 44,
      },
      farHand: {
        angle: 85,
        reach: 41,
      },
      foot: [76, 89],
      farFoot: [98, 145],
    },
  },
  legSwing: {
    view: 'side',
    prop: 'wall',
    start: {
      hip: [95, 86],
      torso: 0,
      hand: { angle: 5, reach: 40 },
      farHand: { angle: 85, reach: 41 },
      foot: [70, 138],
      farFoot: [98, 145],
      kneeBend: 0.3,
    },
    end: {
      hip: [95, 86],
      torso: 0,
      hand: { angle: -10, reach: 40 },
      farHand: { angle: 85, reach: 41 },
      foot: [122, 135],
      farFoot: [98, 145],
      kneeBend: 0.3,
    },
  },
  ankleRock: {
    view: 'side',
    prop: 'wall',
    start: {
      hip: [86, 91],
      torso: 4,
      hand: { angle: 88, reach: 42 },
      foot: [108, 145],
      farFoot: [62, 145],
      farKneeBend: 0.2,
    },
    end: {
      hip: [97, 98],
      torso: 4,
      hand: { angle: 88, reach: 34 },
      foot: [108, 145],
      farFoot: [62, 145],
      farKneeBend: 0.2,
    },
  },
};

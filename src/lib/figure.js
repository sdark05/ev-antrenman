// Hareket çizimlerindeki figürün eklem noktalarını hesaplar (iki kemikli ters kinematik).
const UPPER_ARM = 22;
const THIGH = 30;
const TORSO = 44;
const HEAD_OFFSET = 18;
const rad = (degrees) => (degrees * Math.PI) / 180;

function mix(a, b, t) {
  if (typeof a === 'number') return a + (b - a) * t;
  if (Array.isArray(a)) return a.map((value, i) => mix(value, b[i], t));
  return Object.fromEntries(Object.keys(a).map((key) => [key, mix(a[key], b[key], t)]));
}

// Kökten hedefe iki eşit kemikle uzanır; ortadaki eklemi (dirsek ya da diz) ve ucu döndürür.
function solveLimb(root, target, length, direction, bend) {
  const dx = target[0] - root[0];
  const dy = target[1] - root[1];
  const distance = Math.hypot(dx, dy) || 0.01;
  const [ux, uy] = [dx / distance, dy / distance];
  const reach = Math.min(distance, 2 * length - 0.2);
  const height = bend * direction * Math.sqrt(Math.max(0, length ** 2 - reach ** 2 / 4));
  return {
    root,
    joint: [root[0] + (ux * reach) / 2 + uy * height, root[1] + (uy * reach) / 2 - ux * height],
    end: [root[0] + ux * reach, root[1] + uy * reach],
  };
}

// Verilmeyen değerleri tamamlar. Önden görünüşte uzak taraf, yakın tarafın aynasıdır.
function complete(pose, move) {
  const mirrored = move.view !== 'side';
  const mirror = ([x, y]) => [2 * pose.hip[0] - x, y];
  const mirroredHand = mirrored && pose.hand.at && !move.handsTogether ? { at: mirror(pose.hand.at) } : pose.hand;
  return {
    hip: pose.hip,
    torso: pose.torso,
    head: pose.head ?? pose.torso,
    hand: pose.hand,
    farHand: pose.farHand ?? mirroredHand,
    foot: pose.foot,
    farFoot: pose.farFoot ?? (mirrored ? mirror(pose.foot) : pose.foot),
    kneeBend: pose.kneeBend ?? 1,
    farKneeBend: pose.farKneeBend ?? 1,
    armBend: pose.armBend ?? 1,
    spineBend: pose.spineBend ?? 0,
  };
}

const handPoint = (hand, shoulder, side) =>
  hand.at ?? [
    shoulder[0] + side * hand.reach * Math.sin(rad(hand.angle)),
    shoulder[1] + hand.reach * Math.cos(rad(hand.angle)),
  ];

// t: 0 başlangıç, 1 bitiş duruşu.
export function solveFigure(move, t) {
  const pose = mix(complete(move.start, move), complete(move.end, move), t);
  const front = move.view !== 'side';
  const torsoLength = move.view === 'headEnd' ? 0 : (move.torsoLength ?? TORSO);
  const [hx, hy] = pose.hip;
  const neck = [hx + torsoLength * Math.sin(rad(pose.torso)), hy - torsoLength * Math.cos(rad(pose.torso))];
  const head = move.torsoLength
    ? [neck[0], neck[1] + 1]
    : [neck[0] + HEAD_OFFSET * Math.sin(rad(pose.head)), neck[1] - HEAD_OFFSET * Math.cos(rad(pose.head))];

  const farShift = front ? 0 : -4;
  const shoulder = front ? [neck[0] + 14, neck[1] + 3] : neck;
  const farShoulder = front ? [neck[0] - 14, neck[1] + 3] : [neck[0] + farShift, neck[1]];
  const hip = front ? [hx + 7, hy] : pose.hip;
  const farHip = front ? [hx - 7, hy] : [hx + farShift, hy];
  const elbow = move.elbow ?? (front ? 1 : -1);

  return {
    hip: pose.hip,
    neck,
    head,
    torsoAngle: rad(pose.torso),
    spineBend: pose.spineBend,
    arm: solveLimb(shoulder, handPoint(pose.hand, shoulder, 1), UPPER_ARM, elbow, pose.armBend),
    farArm: solveLimb(
      farShoulder,
      handPoint(pose.farHand, farShoulder, front ? -1 : 1),
      UPPER_ARM,
      front ? -elbow : elbow,
      pose.armBend,
    ),
    leg: solveLimb(hip, pose.foot, THIGH, 1, pose.kneeBend),
    farLeg: solveLimb(farHip, [pose.farFoot[0] + farShift, pose.farFoot[1]], THIGH, front ? -1 : 1, pose.farKneeBend),
  };
}

import { POSES } from '../data/poses.js';
import { solveFigure } from '../lib/figure.js';

const BODY = 'var(--figure)';
const FAR = 'var(--figure-far)';
const WORKED = 'var(--figure-worked)';
const PROP = 'var(--prop)';
const DUMBBELL = 'var(--dumbbell)';
const BAND = 'var(--band)';

function Line({ points, color, width }) {
  return (
    <polyline
      points={points.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}
const Dot = ({ at, r, color }) => <circle cx={at[0]} cy={at[1]} r={r} fill={color} />;
const Box = ({ x, y, w, h, color = PROP }) => <rect x={x} y={y} width={w} height={h} rx="2" fill={color} />;

function Chair({ x, width, seat, back }) {
  return (
    <>
      <Box x={x} y={seat} w={width} h={5} />
      <Box x={x + 2} y={seat} w={4} h={148 - seat} />
      <Box x={x + width - 6} y={seat} w={4} h={148 - seat} />
      {back && <Box x={back === 'left' ? x : x + width - 4} y={seat - 40} w={4} h={42} />}
    </>
  );
}

function Props({ type }) {
  switch (type) {
    case 'chairBehind':
      return <Chair x={46} width={34} seat={119} back="left" />;
    case 'chairRear':
      return <Chair x={26} width={36} seat={118} back="left" />;
    case 'chairFront':
      return <Chair x={124} width={36} seat={119} back="right" />;
    case 'chairWall':
      return (
        <>
          <Chair x={126} width={38} seat={112} back="right" />
          <Box x={168} y={0} w={5} h={148} />
        </>
      );
    case 'step':
      return <Chair x={104} width={34} seat={125} />;
    case 'bench':
      return (
        <>
          <Box x={44} y={118} w={76} h={6} />
          <Box x={52} y={122} w={5} h={26} />
          <Box x={108} y={122} w={5} h={26} />
        </>
      );
    case 'incline':
      return (
        <>
          <Line
            points={[
              [52, 96],
              [104, 126],
              [122, 126],
            ]}
            color={PROP}
            width={7}
          />
          <Box x={74} y={118} w={5} h={30} />
          <Box x={110} y={126} w={5} h={22} />
        </>
      );
    case 'backWall':
      return <Box x={30} y={-16} w={140} h={164} color="var(--wall)" />;
    case 'wall':
      return <Box x={136} y={-10} w={6} h={158} />;
    case 'door':
      return <Box x={176} y={-14} w={6} h={162} />;
    case 'bar':
      return <Box x={40} y={-9} w={120} h={5} />;
    case 'doorFrame':
      return (
        <>
          <Box x={46} y={-14} w={8} h={162} />
          <Box x={146} y={-14} w={8} h={162} />
          <Box x={46} y={-18} w={108} h={6} />
        </>
      );
    case 'circles':
      return [43, 157].map((x) => (
        <circle key={x} cx={x} cy="45" r="13" fill="none" stroke={BAND} strokeWidth="2.5" strokeDasharray="5 4" />
      ));
    default:
      return null;
  }
}

function Dumbbell({ at: [x, y], type }) {
  if (type === 'front')
    return (
      <>
        <Dot at={[x, y]} r={8} color={DUMBBELL} />
        <Dot at={[x, y]} r={3} color={PROP} />
      </>
    );
  if (type === 'vertical')
    return (
      <>
        <Box x={x - 2} y={y - 9} w={4} h={18} />
        <Box x={x - 6} y={y - 13} w={12} h={7} color={DUMBBELL} />
        <Box x={x - 6} y={y + 6} w={12} h={7} color={DUMBBELL} />
      </>
    );
  return (
    <>
      <Box x={x - 10} y={y - 2} w={20} h={4} />
      <Box x={x - 14} y={y - 6} w={7} h={12} color={DUMBBELL} />
      <Box x={x + 7} y={y - 6} w={7} h={12} color={DUMBBELL} />
    </>
  );
}

function Band({ type, figure }) {
  const { arm, farArm, leg, farLeg, neck, torsoAngle } = figure;
  const line = (points, width = 3) => <Line points={points} color={BAND} width={width} />;
  switch (type) {
    case 'feet':
      return (
        <>
          {line([leg.end, arm.end])}
          {line([farLeg.end, farArm.end])}
        </>
      );
    case 'hands':
      return line([arm.end, farArm.end]);
    case 'knees':
      return line([leg.joint, farLeg.joint], 5);
    case 'door':
      return line([[176, -8], arm.end]);
    case 'back':
      return line([
        arm.end,
        [
          neck[0] - 9 * Math.cos(torsoAngle) - 6 * Math.sin(torsoAngle),
          neck[1] - 9 * Math.sin(torsoAngle) + 6 * Math.cos(torsoAngle),
        ],
      ]);
    default:
      return null;
  }
}

// Ayağın yönü: yerde düz, parmak ucunda ya da havada baldıra dik.
function getToe({ joint, end: [x, y] }, move, near, side) {
  if (move.view !== 'side')
    return [
      [x, y],
      [x + side * 4, y + 1],
    ];
  const [dx, dy] = [x - joint[0], y - joint[1]];
  const length = Math.hypot(dx, dy) || 1;
  if (y <= 134 && !move.tiptoe)
    return [
      [x, y],
      [x - (dy / length) * -9, y - (dx / length) * 9],
    ];
  if (Math.abs(dx) > 25 && y > 139 && dx < 0)
    return [
      [x, y - 3],
      [x - 1, y + 2],
    ];
  if (Math.abs(dx) / length > 0.9 && y > 138)
    return [
      [x, y],
      [x + 2, y - 11],
    ];
  return [
    [x, y],
    [x + 11, move.tiptoe && near ? 146 : Math.min(146, y + 1)],
  ];
}

function Leg({ limb, move, worked, near = true, side = 1 }) {
  const lit = near || move.view !== 'side';
  const color = lit ? BODY : FAR;
  const thigh = lit && ['quads', 'hamstrings'].includes(worked) ? WORKED : color;
  const shin = lit && worked === 'calves' ? WORKED : color;
  const width = lit ? 10 : 9;
  return (
    <>
      <Line points={[limb.joint, limb.end]} color={shin} width={width - 1} />
      <Line points={[limb.root, limb.joint]} color={thigh} width={width + 2} />
      <Line points={getToe(limb, move, near, side)} color={color} width={move.view === 'side' ? 7 : 8} />
    </>
  );
}

function Arm({ limb, move, worked, near = true }) {
  const lit = near || move.view !== 'side';
  const color = lit ? BODY : FAR;
  const width = lit ? 9 : 8;
  return (
    <>
      <Line
        points={[limb.root, limb.joint]}
        color={lit && ['biceps', 'triceps'].includes(worked) ? WORKED : color}
        width={width}
      />
      <Line points={[limb.joint, limb.end]} color={color} width={width - 1} />
      <Dot at={limb.end} r={4.5} color={color} />
    </>
  );
}

function Torso({ figure, move, color }) {
  const { hip, neck, spineBend, torsoAngle } = figure;
  if (move.view === 'front') {
    const d = `M${neck[0] - 15} ${neck[1] + 1}L${neck[0] + 15} ${neck[1] + 1}L${hip[0] + 10} ${hip[1] + 3}L${hip[0] - 10} ${hip[1] + 3}z`;
    return <path d={d} fill={color} stroke={color} strokeWidth="7" strokeLinejoin="round" />;
  }
  if (!spineBend) return <Line points={[hip, neck]} color={color} width={17} />;
  const control = [
    (hip[0] + neck[0]) / 2 - 0.4 * spineBend * Math.cos(torsoAngle),
    (hip[1] + neck[1]) / 2 - 2 * spineBend,
  ];
  return <path d={`M${hip}Q${control} ${neck}`} fill="none" stroke={color} strokeWidth="17" strokeLinecap="round" />;
}

// Yerdeki hareketlerde üstteki boşluğu kırpar.
function getViewBox({ view, start, end }) {
  const low = view !== 'front' && start.hip[1] >= 100 && end.hip[1] >= 100;
  return low ? '0 44 200 110' : '0 -22 200 176';
}

// progress: 0 başlangıç, 1 bitiş duruşu. worked: kırmızı gösterilecek kas.
export default function MoveDrawing({ moveId, progress, worked, label, className }) {
  const move = POSES[moveId];
  const figure = solveFigure(move, progress);
  const { arm, farArm, leg, farLeg, hip, neck, head } = figure;
  const side = move.view === 'side';
  const torsoColor = ['chest', 'back', 'core'].includes(worked) ? WORKED : BODY;
  const shoulders =
    worked === 'shoulders' &&
    (side ? [neck] : [arm.root, farArm.root]).map((at, i) => <Dot key={i} at={at} r={side ? 8 : 7.5} color={WORKED} />);
  const hips =
    worked === 'glutes' &&
    (side ? [hip] : [leg.root, farLeg.root]).map((at, i) => <Dot key={i} at={at} r={side ? 10 : 7} color={WORKED} />);
  const hands = [arm.end, ...(side ? [] : [farArm.end])];
  const dumbbells = move.handsTogether ? [[(arm.end[0] + farArm.end[0]) / 2, arm.end[1]]] : hands;

  return (
    <svg
      viewBox={getViewBox(move)}
      className={className}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {!move.hideFloor && <Box x={8} y={149} w={184} h={3} />}
      <Props type={move.prop} />
      {move.prop === 'towel' && <Box x={leg.end[0] - 8} y={146} w={24} h={4} color={BAND} />}

      {move.view === 'headEnd' ? (
        <>
          <ellipse cx="100" cy="138" rx="20" ry="9" fill={torsoColor} />
          <Arm limb={arm} move={move} worked={worked} />
          <Arm limb={farArm} move={move} worked={worked} />
          <Dot at={[100, 132]} r={10} color={BODY} />
        </>
      ) : (
        <>
          {side && <Arm limb={farArm} move={move} worked={worked} near={false} />}
          <Leg limb={farLeg} move={move} worked={worked} near={false} side={-1} />
          {!move.torsoLength && (
            <>
              <Line points={[neck, head]} color={BODY} width={8} />
              <Dot at={head} r={10} color={BODY} />
            </>
          )}
          <Leg limb={leg} move={move} worked={worked} />
          <Torso figure={figure} move={move} color={torsoColor} />
          {move.torsoLength && <Dot at={head} r={10} color={BODY} />}
          {hips}
          {move.band === 'back' && <Band type="back" figure={figure} />}
          <Arm limb={arm} move={move} worked={worked} />
          {!side && <Arm limb={farArm} move={move} worked={worked} near={false} />}
          {shoulders}
          {move.band && move.band !== 'back' && <Band type={move.band} figure={figure} />}
        </>
      )}
      {move.prop === 'backpack' && (
        <rect x={arm.end[0] - 9} y={arm.end[1] - 8} width="20" height="25" rx="6" fill={DUMBBELL} />
      )}
      {move.dumbbell && dumbbells.map((at, i) => <Dumbbell key={i} at={at} type={move.dumbbell} />)}
    </svg>
  );
}

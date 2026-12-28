import { MUSCLES } from '../data/options.js';
import { t } from '../i18n/index.js';
import { capitalize } from '../lib/format.js';

const SKIN = '#8f1628';
const FRONT = 60;
const BACK = 170;
const IDLE = '#ffffff2e';
const WORKED = '#ffd43a';

function Silhouette({ x }) {
  return (
    <>
      <g fill="none" stroke={SKIN} strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="17" d={`M${x - 25} 58L${x - 36} 92L${x - 40} 124M${x + 25} 58L${x + 36} 92L${x + 40} 124`} />
        <path strokeWidth="24" d={`M${x - 13} 122L${x - 15} 168M${x + 13} 122L${x + 15} 168`} />
        <path strokeWidth="17" d={`M${x - 15} 168L${x - 14} 212M${x + 15} 168L${x + 14} 212`} />
      </g>
      <circle cx={x} cy="22" r="14" fill={SKIN} />
      <path fill={SKIN} d={`M${x - 7} 32h14v10l20 7q7 3 6 12l-9 30 1 30q-25 14-50 0l1-30-9-30q-1-9 6-12l20-7z`} />
    </>
  );
}

// Ön ve arka vücut çizimi. getFill: kasın rengi, onSelect verilirse kaslara dokunulabilir.
export function BodyFigure({ label, getFill, onSelect }) {
  const area = (muscle) => ({
    className: onSelect ? 'muscle' : undefined,
    fill: getFill(muscle),
    onClick: onSelect && (() => onSelect(muscle)),
  });
  const pair = (muscle, x, dx, y, rx, ry) =>
    [-1, 1].map((side) => <ellipse key={side} cx={x + side * dx} cy={y} rx={rx} ry={ry} {...area(muscle)} />);

  return (
    <svg viewBox="0 0 230 246" role="img" aria-label={label}>
      <Silhouette x={FRONT} />
      <Silhouette x={BACK} />
      {pair('chest', FRONT, 11, 62, 10, 8)}
      {pair('shoulders', FRONT, 28, 56, 7, 8)}
      {pair('biceps', FRONT, 32, 79, 5.5, 11)}
      <rect x="51" y="75" width="18" height="38" rx="7" {...area('core')} />
      {pair('quads', FRONT, 14, 146, 8.5, 21)}
      {pair('shoulders', BACK, 28, 56, 7, 8)}
      <path d="M168 50l-16 8 2 22 14 20zM172 50l16 8-2 22-14 20z" {...area('back')} />
      {pair('triceps', BACK, 32, 79, 5.5, 11)}
      {pair('glutes', BACK, 11.5, 118, 10.5, 10)}
      {pair('hamstrings', BACK, 14, 150, 8.5, 17)}
      {pair('calves', BACK, 14.5, 186, 6.5, 14)}
      <g fill="currentColor" fontSize="13" fontWeight="600" textAnchor="middle">
        <text x={FRONT} y="241">
          {t('body.front')}
        </text>
        <text x={BACK} y="241">
          {t('body.back')}
        </text>
      </g>
    </svg>
  );
}

// Dokunulabilir vücut haritası. active: sarı gösterilen kaslar, selected: kullanıcının seçtikleri.
export default function BodyMap({ active, selected, onToggle }) {
  const names = [...active].map((m) => t(`muscle.${m}`)).join(', ');
  return (
    <div className="body-map">
      <b>{t('body.prompt')}</b>
      <BodyFigure
        label={t('body.active', { muscles: names })}
        getFill={(muscle) => (active.has(muscle) ? WORKED : IDLE)}
        onSelect={onToggle}
      />
      <div className="chips">
        {MUSCLES.map((muscle) => (
          <button key={muscle} aria-pressed={selected.includes(muscle)} onClick={() => onToggle(muscle)}>
            {capitalize(t(`muscle.${muscle}`))}
          </button>
        ))}
      </div>
    </div>
  );
}

import { MUSCLES } from '../data/options.js';
import { t } from '../i18n/index.js';
import { capitalize, formatNumber } from '../lib/format.js';
import { getLoadLevel, getMuscleLoad, trainedRecently } from '../lib/muscleLoad.js';
import { BodyFigure } from './BodyMap.jsx';

const LEVEL_COLORS = ['#ffffff2e', '#ffd43a73', '#ffd43ab8', '#ffd43a'];

// Son 7 günde hangi kasın kaç set çalıştığı.
export default function MuscleLoad({ sessions }) {
  const load = getMuscleLoad(sessions);
  const worked = MUSCLES.filter((m) => load[m] > 0);
  if (!worked.length) return <p className="muted">{t('load.empty')}</p>;
  const describe = (m) => `${t(`muscle.${m}`)} ${formatNumber(load[m])}`;

  return (
    <>
      <p className="muted">{t('load.info')}</p>
      <div className="muscle-load">
        <BodyFigure
          label={t('load.label', { muscles: worked.map(describe).join(', ') })}
          getFill={(m) => LEVEL_COLORS[getLoadLevel(load[m])]}
        />
        <ul className="list">
          {MUSCLES.map((m) => (
            <li key={m}>
              <span>
                {capitalize(t(`muscle.${m}`))}
                {trainedRecently(m, sessions) && <small className="muted"> {t('load.resting')}</small>}
              </span>
              <b>{formatNumber(load[m])}</b>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

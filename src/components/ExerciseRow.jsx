import { t } from '../i18n/index.js';
import { getExercise } from '../lib/content.js';
import { getCandidates, getSwapKey, isPerSide } from '../lib/generator.js';
import { suggestNext } from '../lib/progression.js';
import MoveRow from './MoveRow.jsx';

// Programdaki bir hareket: set bilgisi, sıradaki hedef ve değiştirme seçeneği.
export default function ExerciseRow({ item, day, program, settings, sessions, onSwap }) {
  const exercise = getExercise(item.exerciseId);
  const next = suggestNext(item, settings, sessions, program.deload);
  const inDay = new Set(day.items.map((i) => i.exerciseId));
  const options = getCandidates(item.pattern, settings).filter((e) => e.id === exercise.id || !inDay.has(e.id));
  const details = [...exercise.muscles.map((m) => t(`muscle.${m}`)), ...(isPerSide(item) ? [t('move.perSide')] : [])];

  return (
    <MoveRow
      move={exercise}
      detail={details.join(', ')}
      badge={
        <span className="sets">
          {item.sets} × {item.min}-{item.max}
          {exercise.timed && ` ${t('common.sec')}`}
        </span>
      }
    >
      <p className="tip">
        {next.weight !== '' && <b>{t('move.target', next)} </b>}
        {t(next.message.key, next.message.params)} {t('move.rest', { seconds: item.rest })}
      </p>
      {item.grip && <p className="tip">{t(`grip.${item.grip}`)}</p>}
      {options.length > 1 && (
        <label>
          {t('move.swap')}
          <select
            value={exercise.id}
            onChange={(e) => onSwap(getSwapKey(settings, program.block, day.index, item.slot), e.target.value)}
          >
            {options.map(({ id }) => (
              <option key={id} value={id}>
                {getExercise(id).name}
              </option>
            ))}
          </select>
        </label>
      )}
    </MoveRow>
  );
}

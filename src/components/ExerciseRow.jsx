import { EXERCISE_BY_ID } from '../data/exercises.js';
import { MUSCLES } from '../data/options.js';
import { formatNumber } from '../lib/format.js';
import { getCandidates, getSwapKey } from '../lib/generator.js';
import { suggestNext } from '../lib/progression.js';
import MoveRow from './MoveRow.jsx';

// Programdaki bir hareket: set bilgisi, sıradaki hedef ve değiştirme seçeneği.
export default function ExerciseRow({ item, day, program, settings, sessions, onSwap }) {
  const exercise = EXERCISE_BY_ID[item.exerciseId];
  const next = suggestNext(item, settings, sessions, program.deload);
  const inDay = new Set(day.items.map((i) => i.exerciseId));
  const options = getCandidates(item.pattern, settings).filter((e) => e.id === exercise.id || !inDay.has(e.id));
  const muscles = exercise.muscles.map((m) => MUSCLES[m]).join(', ');

  return (
    <MoveRow
      move={exercise}
      detail={muscles + (exercise.perSide ? ', her taraf' : '')}
      badge={
        <span className="sets">
          {item.sets} × {item.min}-{item.max}
          {exercise.timed && ' sn'}
        </span>
      }
    >
      <p className="tip">
        {next.weight !== '' && (
          <b>
            {formatNumber(next.weight)} kg × {next.reps}.{' '}
          </b>
        )}
        {next.message} Setler arası {item.rest} sn dinlen.
      </p>
      {options.length > 1 && (
        <label>
          Hareketi değiştir
          <select
            value={exercise.id}
            onChange={(e) => onSwap(getSwapKey(settings, program.block, day.index, item.slot), e.target.value)}
          >
            {options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
        </label>
      )}
    </MoveRow>
  );
}

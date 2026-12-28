import { EXERCISE_BY_ID } from '../data/exercises.js';
import { COOL_DOWN, WARM_UP } from '../data/stretches.js';
import { useTimer } from '../hooks/useTimer.js';
import { formatNumber } from '../lib/format.js';
import ConfirmButton from './ConfirmButton.jsx';
import MoveDemo from './MoveDemo.jsx';
import MoveGuide from './MoveGuide.jsx';
import MoveRow from './MoveRow.jsx';
import RestTimer from './RestTimer.jsx';

const FEELINGS = { easy: 'Kolay', right: 'Tam kararında', hard: 'Zor' };
const WARM_UP_STEP = -1;

const StretchList = ({ moves }) => (
  <div>
    {moves.map((move) => (
      <MoveRow key={move.id} move={move} detail={move.duration} badge={<span className="muted">Göster</span>} />
    ))}
  </div>
);

function SetRow({ index, set, exercise, onChange, onToggle }) {
  return (
    <div className={exercise.weighted ? 'set' : 'set no-weight'}>
      <b>{index + 1}</b>
      {exercise.weighted && (
        <label>
          kg
          <input inputMode="decimal" value={set.weight} onChange={(e) => onChange({ weight: e.target.value })} />
        </label>
      )}
      <label>
        {exercise.timed ? 'saniye' : 'tekrar'}
        <input inputMode="numeric" value={set.reps} onChange={(e) => onChange({ reps: e.target.value })} />
      </label>
      <button
        aria-pressed={set.done}
        aria-label={`${index + 1}. set ${set.done ? 'tamamlandı' : 'tamamla'}`}
        onClick={onToggle}
      >
        {set.done ? 'Oldu' : 'Bitti'}
      </button>
    </div>
  );
}

// Devam eden antrenman: ısınma, hareketler ve esneme adımları.
export default function WorkoutPlayer({ workout, onChange, onFinish, onQuit }) {
  const timer = useTimer();
  const { items, step } = workout;
  const item = items[step];
  const exercise = item && EXERCISE_BY_ID[item.exerciseId];
  const completedSets = items.flatMap((i) => i.sets).filter((s) => s.done).length;

  const goTo = (nextStep) => {
    timer.stop();
    onChange({ ...workout, step: nextStep });
    window.scrollTo(0, 0);
  };
  const updateSets = (sets) =>
    onChange({ ...workout, items: items.map((i, index) => (index === step ? { ...i, sets } : i)) });
  const updateSet = (index, changes) => updateSets(item.sets.map((s, i) => (i === index ? { ...s, ...changes } : s)));

  function toggleSet(index) {
    const done = !item.sets[index].done;
    updateSets(
      item.sets.map((s, i) => {
        if (i === index) return { ...s, done };
        // İlk girilen ağırlığı sonraki boş sete taşı.
        if (done && i === index + 1 && s.weight === '') return { ...s, weight: item.sets[index].weight };
        return s;
      }),
    );
    if (done) timer.start(item.rest, 'Dinlen');
    else timer.stop();
  }

  const holdSeconds = item && (Number(item.sets.find((s) => !s.done)?.reps) || item.min);
  let nextLabel = 'Sonraki hareket';
  if (step === WARM_UP_STEP) nextLabel = 'Isındım, başla';
  else if (step === items.length - 1) nextLabel = 'Esnemeye geç';

  return (
    <section className="container player">
      <div className="steps" aria-hidden="true">
        {Array.from({ length: items.length + 2 }, (_, i) => (
          <i key={i} className={i - 1 < step ? 'done' : i - 1 === step ? 'current' : ''} />
        ))}
      </div>

      {step === WARM_UP_STEP && (
        <>
          <h1>Isınma</h1>
          <p className="muted">Yaklaşık 5 dakika</p>
          <StretchList moves={WARM_UP} />
          <p>Ardından ilk hareketten hafif bir ısınma seti yap.</p>
          <p className="tip">Göğüs ağrısı, baş dönmesi ya da keskin eklem ağrısı olursa dur.</p>
        </>
      )}

      {item && (
        <>
          <div>
            <h1>{exercise.name}</h1>
            <p className="muted">
              {step + 1}/{items.length}. hareket, {item.sets.length} set, {item.min}-{item.max}{' '}
              {exercise.timed ? 'sn' : 'tekrar'}
              {exercise.perSide && ', her taraf'}
            </p>
          </div>
          <MoveDemo key={exercise.id} move={exercise} />
          <p className="tip">{item.message}</p>
          <div>
            {item.sets.map((set, index) => (
              <SetRow
                key={index}
                index={index}
                set={set}
                exercise={exercise}
                onChange={(changes) => updateSet(index, changes)}
                onToggle={() => toggleSet(index)}
              />
            ))}
          </div>
          <div className="row">
            {exercise.timed && (
              <button className="primary" onClick={() => timer.start(holdSeconds, 'Devam et')}>
                {holdSeconds} sn sayacı başlat
              </button>
            )}
            <button onClick={() => updateSets([...item.sets, { ...item.sets.at(-1), done: false }])}>Set ekle</button>
            {item.sets.length > 1 && <button onClick={() => updateSets(item.sets.slice(0, -1))}>Set çıkar</button>}
          </div>
          <MoveGuide move={exercise} />
        </>
      )}

      {step === items.length && (
        <>
          <h1>Esneme ve bitiş</h1>
          <StretchList moves={COOL_DOWN} />
          {completedSets > 0 ? (
            <>
              <h3>{formatNumber(completedSets)} set tamamladın. Nasıldı?</h3>
              <div className="row">
                {Object.entries(FEELINGS).map(([id, name]) => (
                  <button key={id} className="primary" onClick={() => onFinish(id)}>
                    {name}
                  </button>
                ))}
              </div>
              <p className="muted">Seçince antrenman kaydedilir ve sonraki hedeflerin buna göre belirlenir.</p>
            </>
          ) : (
            <h3>Henüz tamamlanan set yok; geri dönüp setlerini işaretle.</h3>
          )}
        </>
      )}

      <div className="row">
        {step > WARM_UP_STEP && <button onClick={() => goTo(step - 1)}>Geri</button>}
        {step < items.length && (
          <button className="action" onClick={() => goTo(step + 1)}>
            {nextLabel}
          </button>
        )}
        <ConfirmButton confirmText="Silinsin mi? Tekrar dokun" onConfirm={onQuit}>
          Antrenmanı bırak
        </ConfirmButton>
      </div>
      <RestTimer timer={timer} />
    </section>
  );
}

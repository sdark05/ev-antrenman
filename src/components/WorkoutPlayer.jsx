import { COOL_DOWN } from '../data/stretches.js';
import { useTimer } from '../hooks/useTimer.js';
import { t } from '../i18n/index.js';
import { getExercise } from '../lib/content.js';
import { isPerSide } from '../lib/generator.js';
import { getRemainingMinutes, shortenWorkout } from '../lib/timeCrunch.js';
import { getRampUpSet, getTotalMinutes, getWarmUp } from '../lib/warmUp.js';
import ConfirmButton from './ConfirmButton.jsx';
import GuidedMoves from './GuidedMoves.jsx';
import MoveDemo from './MoveDemo.jsx';
import MoveGuide from './MoveGuide.jsx';
import RestTimer from './RestTimer.jsx';

const FEELINGS = ['easy', 'right', 'hard'];
const WARM_UP_STEP = -1;

function describeRampUp(rampUp) {
  if (!rampUp) return t('ramp.bodyweight');
  const { name } = getExercise(rampUp.exerciseId);
  if (rampUp.weight === null) return t('ramp.unknown', { name });
  return rampUp.weight > 0 ? t('ramp.weight', { name, weight: rampUp.weight }) : t('ramp.empty', { name });
}

function SetRow({ index, set, exercise, onChange, onToggle }) {
  return (
    <div className={exercise.weighted ? 'set' : 'set no-weight'}>
      <b>{index + 1}</b>
      {exercise.weighted && (
        <label>
          {t('player.kg')}
          <input inputMode="decimal" value={set.weight} onChange={(e) => onChange({ weight: e.target.value })} />
        </label>
      )}
      <label>
        {t(exercise.timed ? 'player.seconds' : 'player.reps')}
        <input inputMode="numeric" value={set.reps} onChange={(e) => onChange({ reps: e.target.value })} />
      </label>
      <button
        aria-pressed={set.done}
        aria-label={t('player.setLabel', { number: index + 1, done: set.done })}
        onClick={onToggle}
      >
        {t(set.done ? 'player.done' : 'player.finishSet')}
      </button>
    </div>
  );
}

// Devam eden antrenman: ısınma, hareketler ve esneme adımları.
export default function WorkoutPlayer({ workout, settings, onChange, onFinish, onQuit }) {
  const timer = useTimer();
  const { items, step } = workout;
  const item = items[step];
  const exercise = item && getExercise(item.exerciseId);
  const completedSets = items.flatMap((i) => i.sets).filter((s) => s.done).length;

  // Isınma sorusu: warmUp henüz seçilmediyse sorulur (true: ısın, false: atla).
  const asking = step === WARM_UP_STEP && !workout.warmUp;
  const warmUpMoves = getWarmUp(items, settings);

  const goTo = (nextStep, changes) => {
    timer.stop();
    onChange({ ...workout, ...changes, step: nextStep });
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
    if (done) timer.start(item.rest, t('timer.rest'));
    else timer.stop();
  }

  const shorter = item && shortenWorkout(workout);
  const minutesLeft = item && getRemainingMinutes(workout);
  const shorterMinutes = item && getRemainingMinutes(shorter);

  const holdSeconds = item && (Number(item.sets.find((s) => !s.done)?.reps) || item.min);
  let nextLabel = 'player.next';
  if (step === WARM_UP_STEP) nextLabel = 'player.start';
  else if (step === items.length - 1) nextLabel = 'player.toCoolDown';

  return (
    <section className="container player">
      <div className="steps" aria-hidden="true">
        {Array.from({ length: items.length + 2 }, (_, i) => (
          <i key={i} className={i - 1 < step ? 'done' : i - 1 === step ? 'current' : ''} />
        ))}
      </div>

      {asking && (
        <>
          <h1>{t('ask.title')}</h1>
          <p>{t('ask.info')}</p>
          <p className="tip">{t('ask.warning')}</p>
          <div className="row">
            <button className="action" onClick={() => onChange({ ...workout, warmUp: true })}>
              {t('ask.yes', { minutes: getTotalMinutes(warmUpMoves) })}
            </button>
            <button onClick={() => goTo(0, { warmUp: false })}>{t('ask.no')}</button>
          </div>
        </>
      )}

      {step === WARM_UP_STEP && !asking && (
        <>
          <h1>{t('player.warmUp')}</h1>
          <p className="muted">{t('player.warmUpInfo')}</p>
          <GuidedMoves moves={warmUpMoves} timer={timer} startLabel="guided.startWarmUp" />
          <p>
            <b>{t('player.rampUp')}</b> {describeRampUp(getRampUpSet(items, settings))}
          </p>
          <p className="tip">{t('player.safety')}</p>
        </>
      )}

      {item && (
        <>
          <div>
            <h1>{exercise.name}</h1>
            <p className="muted">
              {t('player.position', {
                step: step + 1,
                total: items.length,
                sets: item.sets.length,
                min: item.min,
                max: item.max,
                timed: exercise.timed,
                perSide: isPerSide(item),
              })}
            </p>
          </div>
          {step === 0 && workout.warmUp === false && (
            <p className="tip" role="status">
              {t('ask.skipped')} {describeRampUp(getRampUpSet(items, settings))}
            </p>
          )}
          <MoveDemo key={exercise.id} move={exercise} />
          {/* Dil desteğinden önce başlatılmış antrenmanda mesaj düz yazıdır. */}
          <p className="tip">
            {typeof item.message === 'string' ? item.message : t(item.message.key, item.message.params)}
          </p>
          {item.grip && <p className="tip">{t(`grip.${item.grip}`)}</p>}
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
              <button className="primary" onClick={() => timer.start(holdSeconds, t('timer.hold'))}>
                {t('player.hold', { seconds: holdSeconds })}
              </button>
            )}
            <button onClick={() => updateSets([...item.sets, { ...item.sets.at(-1), done: false }])}>
              {t('player.addSet')}
            </button>
            {item.sets.length > 1 && (
              <button onClick={() => updateSets(item.sets.slice(0, -1))}>{t('player.removeSet')}</button>
            )}
          </div>
          <MoveGuide move={exercise} />
          {shorterMinutes < minutesLeft && (
            <div className="row">
              <ConfirmButton
                confirmText={t('crunch.confirm', { from: minutesLeft, to: shorterMinutes })}
                onConfirm={() => onChange({ ...shorter, shortened: true })}
              >
                {t('crunch.button')}
              </ConfirmButton>
              <span className="muted">{t('crunch.left', { minutes: minutesLeft })}</span>
            </div>
          )}
          {workout.shortened && (
            <p className="muted" role="status">
              {t('crunch.done', { minutes: minutesLeft })}
            </p>
          )}
        </>
      )}

      {step === items.length && (
        <>
          <h1>{t('player.coolDown')}</h1>
          <GuidedMoves moves={COOL_DOWN} timer={timer} startLabel="guided.startCoolDown" />
          {completedSets > 0 ? (
            <>
              <h3>{t('player.howWasIt', { sets: completedSets })}</h3>
              <div className="row">
                {FEELINGS.map((id) => (
                  <button key={id} className="primary" onClick={() => onFinish(id)}>
                    {t(`player.${id}`)}
                  </button>
                ))}
              </div>
              <p className="muted">{t('player.saveNote')}</p>
            </>
          ) : (
            <h3>{t('player.noSets')}</h3>
          )}
        </>
      )}

      <div className="row">
        {step > WARM_UP_STEP && <button onClick={() => goTo(step - 1)}>{t('player.back')}</button>}
        {step < items.length && !asking && (
          <button className="action" onClick={() => goTo(step + 1)}>
            {t(nextLabel)}
          </button>
        )}
        <ConfirmButton confirmText={t('player.quitConfirm')} onConfirm={onQuit}>
          {t('player.quit')}
        </ConfirmButton>
      </div>
      <RestTimer timer={timer} />
    </section>
  );
}

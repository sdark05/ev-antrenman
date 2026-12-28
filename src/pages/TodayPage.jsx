import BodyMap from '../components/BodyMap.jsx';
import ExerciseRow from '../components/ExerciseRow.jsx';
import { EXERCISE_BY_ID } from '../data/exercises.js';
import { PLANS } from '../data/plans.js';
import { t } from '../i18n/index.js';
import { getWorkoutName, listMuscles } from '../lib/content.js';
import { startOfWeek, toDateKey } from '../lib/format.js';

const RECOVERY_MS = 48 * 60 * 60 * 1000;

function getPlanStatus(goal, program) {
  const { weeks } = PLANS[goal];
  const plan = t(`plan.${goal}.name`);
  return program.week > weeks
    ? t('today.planDone', { plan, weeks })
    : t('today.planWeek', { plan, weeks, week: program.week, deload: program.deload });
}

function getWeekStatus(sessions, days) {
  const count = sessions.filter((s) => s.at >= startOfWeek().getTime()).length;
  const doneToday = sessions.some((s) => toDateKey(new Date(s.at)) === toDateKey());
  const status = [t('today.week', { count, days })];
  if (doneToday) status.push(t('today.doneToday'));
  else if (count >= days) status.push(t('today.doneWeek'));
  return status;
}

const trainedRecently = (muscle, sessions) =>
  sessions.some(
    (s) =>
      Date.now() - s.at < RECOVERY_MS && s.exercises.some((e) => EXERCISE_BY_ID[e.exerciseId]?.muscles[0] === muscle),
  );

export default function TodayPage({
  workout,
  program,
  settings,
  sessions,
  focus,
  onToggleMuscle,
  onClearFocus,
  onStart,
  onSwap,
  onOpenPlans,
}) {
  const focused = focus.length > 0;
  const active = new Set(focused ? focus : workout.items.flatMap((i) => EXERCISE_BY_ID[i.exerciseId].muscles));
  const tired = focus.filter((muscle) => trainedRecently(muscle, sessions));
  const summary = [
    ...(settings.name ? [`${t('profile.hello', settings)}!`] : []),
    t('today.summary', { minutes: workout.minutes, count: workout.items.length }),
    focused ? t('today.focus', { plan: t(`plan.${settings.goal}.name`) }) : getPlanStatus(settings.goal, program),
    ...(tired.length ? [t('today.tired', { muscles: listMuscles(tired) })] : []),
    ...getWeekStatus(sessions, settings.days),
  ];

  return (
    <>
      <div className="hero">
        <div className="container">
          <div>
            <h1>{getWorkoutName(workout)}</h1>
            <p>{summary.join(' ')}</p>
            <div className="row">
              <button className="action" disabled={!workout.items.length} onClick={onStart}>
                {t('today.start')}
              </button>
              {focused ? (
                <button className="ghost" onClick={onClearFocus}>
                  {t('today.backToProgram')}
                </button>
              ) : (
                <button className="ghost" onClick={onOpenPlans}>
                  {t('today.changePlan')}
                </button>
              )}
            </div>
          </div>
          <BodyMap active={active} selected={focus} onToggle={onToggleMuscle} />
        </div>
      </div>
      <section className="container">
        <h2>{t(focused ? 'today.focusMoves' : 'today.moves')}</h2>
        {workout.items.map((item) => (
          <ExerciseRow
            key={item.slot}
            item={item}
            day={workout}
            program={program}
            settings={settings}
            sessions={sessions}
            onSwap={onSwap}
          />
        ))}
        {!workout.items.length && <p className="tip">{t('today.empty')}</p>}
        <p className="muted note">{t('today.note')}</p>
      </section>
    </>
  );
}

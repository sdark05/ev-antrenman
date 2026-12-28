import BodyMap from '../components/BodyMap.jsx';
import ExerciseRow from '../components/ExerciseRow.jsx';
import { EXERCISE_BY_ID } from '../data/exercises.js';
import { MUSCLES } from '../data/options.js';
import { PLANS } from '../data/plans.js';
import { capitalize, joinWords, startOfWeek, toDateKey } from '../lib/format.js';

const RECOVERY_MS = 48 * 60 * 60 * 1000;

function getPlanStatus(plan, program) {
  if (program.week > plan.weeks)
    return `${plan.name} planının ${plan.weeks} haftasını tamamladın. Devam edebilir ya da yeni bir plan seçebilirsin.`;
  return `${plan.name} planı, ${program.week}/${plan.weeks}. hafta${program.deload ? ' (hafif hafta)' : ''}.`;
}

function getWeekStatus(sessions, days) {
  const count = sessions.filter((s) => s.at >= startOfWeek().getTime()).length;
  const doneToday = sessions.some((s) => toDateKey(new Date(s.at)) === toDateKey());
  let note = '';
  if (doneToday) note = ' Bugünkü antrenman tamam; yarın devam edebilirsin.';
  else if (count >= days) note = ' Haftalık hedefin doldu, bugün dinlenebilirsin.';
  return `Bu hafta ${count}/${days} antrenman yaptın.${note}`;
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
  const plan = PLANS[settings.goal];
  const focused = focus.length > 0;
  const active = new Set(focused ? focus : workout.items.flatMap((i) => EXERCISE_BY_ID[i.exerciseId].muscles));
  const tired = focus.filter((muscle) => trainedRecently(muscle, sessions)).map((m) => MUSCLES[m]);

  return (
    <>
      <div className="hero">
        <div className="container">
          <div>
            <h1>{workout.name}</h1>
            <p>
              {workout.minutes} dakika, {workout.items.length} hareket.{' '}
              {focused ? `Seçtiğin bölgeye özel antrenman, plan: ${plan.name}.` : getPlanStatus(plan, program)}{' '}
              {tired.length > 0 &&
                `${capitalize(joinWords(tired))} son 48 saatte çalıştı; bugün başka bir bölge seçmen toparlanman için daha iyi. `}
              {getWeekStatus(sessions, settings.days)}
            </p>
            <div className="row">
              <button className="action" disabled={!workout.items.length} onClick={onStart}>
                Antrenmanı başlat
              </button>
              {focused ? (
                <button className="ghost" onClick={onClearFocus}>
                  Haftalık programa dön
                </button>
              ) : (
                <button className="ghost" onClick={onOpenPlans}>
                  Planı değiştir
                </button>
              )}
            </div>
          </div>
          <BodyMap active={active} selected={focus} onToggle={onToggleMuscle} />
        </div>
      </div>
      <section className="container">
        <h2>{focused ? 'Bu bölge için hareketler' : 'Bugünün hareketleri'}</h2>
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
        {!workout.items.length && (
          <p className="tip">Bu ayarlarla uygun hareket kalmadı. Ayarlardan ekipman ekle ya da başka bir bölge seç.</p>
        )}
        <p className="muted note">
          Süreye 5 dakika ısınma ve 3 dakika esneme dahil. Harekete dokununca hareketli çizimi, anlatımı ve değiştirme
          seçeneği açılır.
        </p>
      </section>
    </>
  );
}

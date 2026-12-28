import ExerciseRow from '../components/ExerciseRow.jsx';
import { t } from '../i18n/index.js';
import { getWorkoutName } from '../lib/content.js';

export default function ProgramPage({ program, settings, sessions, onPickDay, onShuffle, onSwap, onOpenLibrary }) {
  return (
    <section className="container">
      <div className="page-head">
        <div>
          <h1>{t('program.title')}</h1>
          <p className="muted">
            {t('program.intro', { plan: t(`plan.${settings.goal}.name`), days: settings.days, time: settings.time })}
          </p>
        </div>
        <div className="row">
          <button onClick={onShuffle}>{t('program.shuffle')}</button>
          <button onClick={onOpenLibrary}>{t('library.open')}</button>
        </div>
      </div>
      <div className="days">
        {program.days.map((day) => (
          <div key={day.index}>
            <div className="day-head">
              <div>
                <h3>{t('program.day', { number: day.index + 1, name: getWorkoutName(day) })}</h3>
                <span className="muted">
                  {t('program.minutes', { minutes: day.minutes, next: day.index === program.nextDay })}
                </span>
              </div>
              <button onClick={() => onPickDay(day.index)}>{t('program.pick')}</button>
            </div>
            {day.items.map((item) => (
              <ExerciseRow
                key={item.slot}
                item={item}
                day={day}
                program={program}
                settings={settings}
                sessions={sessions}
                onSwap={onSwap}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

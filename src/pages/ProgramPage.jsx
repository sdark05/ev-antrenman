import ExerciseRow from '../components/ExerciseRow.jsx';
import { PLANS } from '../data/plans.js';

export default function ProgramPage({ program, settings, sessions, onPickDay, onShuffle, onSwap }) {
  return (
    <section className="container">
      <div className="page-head">
        <div>
          <h1>Haftalık program</h1>
          <p className="muted">
            {PLANS[settings.goal].name} planı. Haftada {settings.days} gün, {settings.time} dakikaya kadar. Hareketler 5
            haftada bir yenilenir, her 5. hafta hafiftir.
          </p>
        </div>
        <button onClick={onShuffle}>Farklı hareketler seç</button>
      </div>
      <div className="days">
        {program.days.map((day) => (
          <div key={day.index}>
            <div className="day-head">
              <div>
                <h3>
                  {day.index + 1}. gün: {day.name}
                </h3>
                <span className="muted">
                  {day.minutes} dakika{day.index === program.nextDay && ', sıradaki'}
                </span>
              </div>
              <button onClick={() => onPickDay(day.index)}>Bunu yap</button>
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

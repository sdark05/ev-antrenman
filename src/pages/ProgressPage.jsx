import { useState } from 'react';
import ConfirmButton from '../components/ConfirmButton.jsx';
import { EXERCISE_BY_ID } from '../data/exercises.js';
import { formatDate, formatNumber, parseNumber, startOfWeek, toDateKey } from '../lib/format.js';
import { describeWeightTrend } from '../lib/weightTrend.js';

const WEEKS_SHOWN = 8;
const noon = (dateKey) => `${dateKey}T12:00`;

function WeeklyChart({ sessions, goal }) {
  const weeks = Array.from({ length: WEEKS_SHOWN }, (_, i) => {
    const from = startOfWeek();
    from.setDate(from.getDate() - 7 * (WEEKS_SHOWN - 1 - i));
    const to = new Date(from);
    to.setDate(to.getDate() + 7);
    return { from, count: sessions.filter((s) => s.at >= from && s.at < to).length };
  });
  const max = Math.max(goal, ...weeks.map((w) => w.count));
  return (
    <div className="bars">
      {weeks.map(({ from, count }) => (
        <div key={from.getTime()}>
          <b>{count || ''}</b>
          <i style={{ height: `${(count / max) * 110}px` }} />
          <span>
            {from.getDate()}.{from.getMonth() + 1}
          </span>
        </div>
      ))}
    </div>
  );
}

function WeightChart({ weights }) {
  if (weights.length < 2) return null;
  const shown = weights.slice(-30);
  const values = shown.map((w) => w.kg);
  const [low, high] = [Math.min(...values) - 0.5, Math.max(...values) + 0.5];
  const time = (w) => new Date(w.date).getTime();
  const span = Math.max(1, time(shown.at(-1)) - time(shown[0]));
  const points = shown.map((w) => [
    12 + ((time(w) - time(shown[0])) / span) * 316,
    130 - ((w.kg - low) / (high - low)) * 105,
  ]);
  const [first, last] = [shown[0], shown.at(-1)];
  return (
    <svg viewBox="0 0 340 165" className="weight-chart" role="img" aria-label="Kilo grafiği">
      <polyline points={points.map((p) => p.join()).join(' ')} />
      {points.map(([x, y], i) => (
        <circle key={shown[i].date} cx={x} cy={y} r="4" />
      ))}
      <text x="4" y={points[0][1] - 10}>
        {formatNumber(first.kg)}
      </text>
      <text x="336" y={points.at(-1)[1] - 10} textAnchor="end">
        {formatNumber(last.kg)} kg
      </text>
      <text x="4" y="160">
        {formatDate(noon(first.date))}
      </text>
      <text x="336" y="160" textAnchor="end">
        {formatDate(noon(last.date))}
      </text>
    </svg>
  );
}

function WeightForm({ onAdd }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  function submit(event) {
    event.preventDefault();
    const kg = parseNumber(text);
    if (!(kg > 25 && kg < 350)) return setError('Kiloyu sayı olarak yaz, örneğin 72,5.');
    onAdd({ date: toDateKey(), kg });
    setText('');
    return setError('');
  }
  return (
    <form onSubmit={submit}>
      <div className="inline-form">
        <input
          inputMode="decimal"
          placeholder="Bugünkü kilon"
          aria-label="Bugünkü kilon (kg)"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="primary">Kaydet</button>
      </div>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

// Her hareket için ilk ve son kaldırılan en yüksek ağırlık.
function getLiftProgress(sessions) {
  const lifts = {};
  [...sessions]
    .sort((a, b) => a.at - b.at)
    .forEach((session) => {
      session.exercises.forEach(({ exerciseId, sets }) => {
        const weight = Math.max(0, ...sets.map((s) => s.weight));
        if (weight) lifts[exerciseId] = { first: lifts[exerciseId]?.first ?? weight, last: weight };
      });
    });
  return Object.entries(lifts);
}

export default function ProgressPage({ sessions, weights, settings, onAddWeight, onDeleteWeight, onDeleteSession }) {
  const lifts = getLiftProgress(sessions);
  const history = [...sessions].sort((a, b) => b.at - a.at).slice(0, 30);
  const lastWeight = weights.at(-1);

  return (
    <section className="container">
      <h1>{sessions.length ? `${sessions.length} antrenman tamamlandı` : 'İlk antrenmanını bekliyor'}</h1>
      <div className="columns">
        <div>
          <h2>Haftalık antrenman</h2>
          <p className="muted">Hedef: haftada {settings.days}</p>
          <WeeklyChart sessions={sessions} goal={settings.days} />
        </div>
        <div>
          <h2>Vücut ağırlığı</h2>
          <p className="muted">{describeWeightTrend(weights, settings.goal)}</p>
          <WeightChart weights={weights} />
          <WeightForm onAdd={onAddWeight} />
          {lastWeight && (
            <ul className="list">
              <li>
                <span>
                  Son kayıt: {formatNumber(lastWeight.kg)} kg, {formatDate(noon(lastWeight.date))}
                </span>
                <ConfirmButton onConfirm={() => onDeleteWeight(lastWeight.date)}>Sil</ConfirmButton>
              </li>
            </ul>
          )}
        </div>
        <div>
          <h2>Ağırlık artışı</h2>
          {lifts.length ? (
            <ul className="list">
              {lifts.map(([id, { first, last }]) => (
                <li key={id}>
                  <span>{EXERCISE_BY_ID[id]?.name}</span>
                  <b>{first === last ? formatNumber(last) : `${formatNumber(first)} → ${formatNumber(last)}`} kg</b>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Ağırlıklı setlerini kaydettikçe burada görünür.</p>
          )}
        </div>
        <div>
          <h2>Geçmiş</h2>
          {history.length ? (
            <ul className="list">
              {history.map((s) => (
                <li key={s.id}>
                  <span>
                    <b>{s.name}</b>
                    <br />
                    <span className="muted">
                      {formatDate(s.at)}
                      {s.minutes > 0 && `, ${s.minutes} dk`}, {s.exercises.reduce((sum, e) => sum + e.sets.length, 0)}{' '}
                      set
                    </span>
                  </span>
                  <ConfirmButton onConfirm={() => onDeleteSession(s.id)}>Sil</ConfirmButton>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Bitirdiğin antrenmanlar burada listelenir.</p>
          )}
        </div>
      </div>
    </section>
  );
}

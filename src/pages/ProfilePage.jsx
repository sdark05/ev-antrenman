import { useState } from 'react';
import AccountPanel from '../components/AccountPanel.jsx';
import BackupPanel from '../components/BackupPanel.jsx';
import ConfirmButton from '../components/ConfirmButton.jsx';
import MuscleLoad from '../components/MuscleLoad.jsx';
import { t } from '../i18n/index.js';
import { getExercise, getWorkoutName } from '../lib/content.js';
import { formatDate, formatNumber, parseNumber, startOfWeek, toDateKey } from '../lib/format.js';
import { getAge, getAgeNote, isValidBirthYear } from '../lib/profile.js';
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
    <svg viewBox="0 0 340 165" className="weight-chart" role="img" aria-label={t('progress.chart')}>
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
    if (!(kg > 25 && kg < 350)) return setError(t('progress.error'));
    onAdd({ date: toDateKey(), kg });
    setText('');
    return setError('');
  }
  return (
    <form onSubmit={submit}>
      <div className="inline-form">
        <input
          inputMode="decimal"
          placeholder={t('progress.placeholder')}
          aria-label={t('progress.inputLabel')}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="primary">{t('common.save')}</button>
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

function describeSession({ at, minutes, exercises }) {
  const sets = exercises.reduce((sum, e) => sum + e.sets.length, 0);
  return [formatDate(at), ...(minutes > 0 ? [`${minutes} ${t('common.min')}`] : []), t('progress.sets', { sets })].join(
    ', ',
  );
}

// Ad ve doğum yılı. Kilo, geçmişiyle birlikte aşağıdaki bölümden girilir.
function DetailsForm({ settings, saved, onChange }) {
  const [name, setName] = useState(settings.name);
  const [year, setYear] = useState(settings.birthYear ? String(settings.birthYear) : '');
  const [error, setError] = useState(false);
  function submit(event) {
    event.preventDefault();
    const birthYear = year.trim() ? Number(year) : 0;
    const valid = !birthYear || isValidBirthYear(birthYear);
    setError(!valid);
    if (!valid) return;
    onChange({ name: name.trim(), birthYear });
  }
  const edit = (setValue) => (event) => {
    setValue(event.target.value);
    setError(false);
  };
  return (
    <form className="details-form" onSubmit={submit}>
      <label>
        {t('profile.name')}
        <input value={name} maxLength={40} autoComplete="given-name" onChange={edit(setName)} />
      </label>
      <label>
        {t('profile.birthYear')}
        <input inputMode="numeric" value={year} maxLength={4} autoComplete="bday-year" onChange={edit(setYear)} />
      </label>
      <button className="primary">{t('common.save')}</button>
      {error && <p role="alert">{t('profile.birthYearError')}</p>}
      {saved && !error && <p role="status">{t('profile.saved')}</p>}
    </form>
  );
}

function ProfileHeader({ settings, sessions, weights }) {
  const age = getAge(settings);
  const facts = [
    [t('profile.age'), age ?? '–'],
    [t('profile.weight'), weights.length ? `${formatNumber(weights.at(-1).kg)} kg` : '–'],
    [t('profile.workouts'), sessions.length],
  ];
  return (
    <div className="hero profile-hero">
      <div className="container">
        <h1>{settings.name ? t('profile.hello', settings) : t('profile.title')}</h1>
        <dl>
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export default function ProfilePage({
  data,
  account,
  onChangeSettings,
  onReplaceData,
  onAddWeight,
  onDeleteWeight,
  onDeleteSession,
}) {
  const { settings, sessions, weights } = data;
  const [saved, setSaved] = useState(false);
  const ageNote = getAgeNote(settings);
  const lifts = getLiftProgress(sessions);
  const history = [...sessions].sort((a, b) => b.at - a.at).slice(0, 30);
  const lastWeight = weights.at(-1);

  return (
    <>
      <ProfileHeader settings={settings} sessions={sessions} weights={weights} />
      <section className="container">
        <div className="columns">
          <div>
            <h2>{t('profile.details')}</h2>
            <p className="muted">
              {t('profile.info')} {settings.sex === 'none' && t('profile.sexHint')}
            </p>
            {/* key: başka cihazdan gelen bilgi forma da yansısın */}
            <DetailsForm
              key={`${settings.name}-${settings.birthYear}`}
              settings={settings}
              saved={saved}
              onChange={(changes) => {
                onChangeSettings(changes);
                setSaved(true);
              }}
            />
            {ageNote && <p className="tip note">{t(ageNote)}</p>}
          </div>
          <div>
            <h2>{t('progress.weight')}</h2>
            <p className="muted">{describeWeightTrend(weights, settings.goal)}</p>
            <WeightChart weights={weights} />
            <WeightForm onAdd={onAddWeight} />
            {lastWeight && (
              <ul className="list">
                <li>
                  <span>{t('progress.last', { kg: lastWeight.kg, date: formatDate(noon(lastWeight.date)) })}</span>
                  <ConfirmButton onConfirm={() => onDeleteWeight(lastWeight)}>{t('common.delete')}</ConfirmButton>
                </li>
              </ul>
            )}
          </div>
          <div>
            <h2>{t('progress.weekly')}</h2>
            <p className="muted">{t('progress.goal', { days: settings.days })}</p>
            <WeeklyChart sessions={sessions} goal={settings.days} />
          </div>
          <div>
            <h2>{t('load.title')}</h2>
            <MuscleLoad sessions={sessions} />
          </div>
          <div>
            <h2>{t('progress.lifts')}</h2>
            {lifts.length ? (
              <ul className="list">
                {lifts.map(([id, { first, last }]) => (
                  <li key={id}>
                    <span>{getExercise(id).name}</span>
                    <b>{first === last ? formatNumber(last) : `${formatNumber(first)} → ${formatNumber(last)}`} kg</b>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">{t('progress.noLifts')}</p>
            )}
          </div>
          <div>
            <h2>{t('progress.history')}</h2>
            {history.length ? (
              <ul className="list">
                {history.map((s) => (
                  <li key={s.id}>
                    <span>
                      <b>{getWorkoutName(s)}</b>
                      <br />
                      <span className="muted">{describeSession(s)}</span>
                    </span>
                    <ConfirmButton onConfirm={() => onDeleteSession(s)}>{t('common.delete')}</ConfirmButton>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">{t('progress.noHistory')}</p>
            )}
          </div>
          <AccountPanel account={account} />
          <BackupPanel data={data} onReplace={onReplaceData} />
        </div>
      </section>
    </>
  );
}

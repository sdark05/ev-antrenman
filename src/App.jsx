import { useMemo, useState } from 'react';
import Navigation from './components/Navigation.jsx';
import WorkoutPlayer from './components/WorkoutPlayer.jsx';
import { EXERCISE_BY_ID } from './data/exercises.js';
import { DEFAULT_SETTINGS } from './data/options.js';
import { PLANS } from './data/plans.js';
import { useStoredState } from './hooks/useStoredState.js';
import { formatNumber, parseNumber } from './lib/format.js';
import { buildFocusWorkout, getProgram } from './lib/generator.js';
import { suggestNext } from './lib/progression.js';
import PlansPage from './pages/PlansPage.jsx';
import ProgramPage from './pages/ProgramPage.jsx';
import ProgressPage from './pages/ProgressPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import TodayPage from './pages/TodayPage.jsx';

const PAGES = { today: 'Bugün', plans: 'Planlar', program: 'Program', progress: 'İlerleme', settings: 'Ayarlar' };
const MAX_WORKOUT_MINUTES = 180;

export default function App() {
  const [storedSettings, setSettings] = useStoredState('settings', DEFAULT_SETTINGS);
  const [sessions, setSessions] = useStoredState('sessions', []);
  const [weights, setWeights] = useStoredState('weights', []);
  const [workout, setWorkout] = useStoredState('workout', null); // yarım kalan antrenman
  const settings = useMemo(() => ({ ...DEFAULT_SETTINGS, ...storedSettings }), [storedSettings]);

  const [page, setPage] = useState(settings.planChosen ? 'today' : 'plans');
  const [focus, setFocus] = useState([]);
  const [pickedDay, setPickedDay] = useState(null);
  const [summary, setSummary] = useState(null);

  const program = useMemo(() => getProgram(settings, sessions), [settings, sessions]);
  const today = focus.length
    ? buildFocusWorkout(settings, focus, program.block, program.deload)
    : program.days[pickedDay ?? program.nextDay];

  function openPage(id) {
    setPage(id);
    setPickedDay(null);
    window.scrollTo(0, 0);
  }

  function updateSettings(changes) {
    setSettings({ ...settings, ...changes });
    setPickedDay(null);
  }

  function selectPlan(goal) {
    const { days, time } = PLANS[goal];
    updateSettings({ goal, days, time, planChosen: true, startedAt: Date.now(), swaps: {} });
    setFocus([]);
    openPage('today');
  }

  const swapExercise = (key, exerciseId) =>
    setSettings({ ...settings, swaps: { ...settings.swaps, [key]: exerciseId } });

  function toggleMuscle(muscle) {
    setFocus(focus.includes(muscle) ? focus.filter((m) => m !== muscle) : [...focus, muscle]);
    setPickedDay(null);
  }

  function startWorkout() {
    setWorkout({
      name: today.name,
      dayIndex: today.index,
      days: settings.days,
      deload: program.deload,
      startedAt: Date.now(),
      step: -1,
      items: today.items.map((item) => {
        const next = suggestNext(item, settings, sessions, program.deload);
        const set = {
          weight: next.weight === '' ? '' : formatNumber(next.weight),
          reps: String(next.reps),
          done: false,
        };
        return {
          ...item,
          plannedSets: item.sets,
          message: next.message,
          sets: Array.from({ length: item.sets }, () => ({ ...set })),
        };
      }),
    });
    window.scrollTo(0, 0);
  }

  function finishWorkout(feel) {
    const now = Date.now();
    const minutes = Math.round((now - workout.startedAt) / 60000);
    const done = workout.items
      .map((item) => ({
        ...item,
        sets: item.sets
          .filter((s) => s.done)
          .map((s) => ({ weight: parseNumber(s.weight) || 0, reps: parseNumber(s.reps) || 0 })),
      }))
      .filter((item) => item.sets.length);
    const session = {
      id: `s${now}`,
      at: now,
      name: workout.name,
      dayIndex: workout.dayIndex,
      days: workout.days,
      deload: workout.deload,
      feel,
      minutes: minutes < MAX_WORKOUT_MINUTES ? minutes : 0,
      exercises: done.map(({ exerciseId, plannedSets, sets }) => ({ exerciseId, plannedSets, sets })),
    };
    const nextSessions = [...sessions, session];
    const heavier = done
      .filter((item) => suggestNext(item, settings, nextSessions).increased)
      .map((item) => EXERCISE_BY_ID[item.exerciseId].name);
    const setCount = done.reduce((sum, item) => sum + item.sets.length, 0);

    setSessions(nextSessions);
    setWorkout(null);
    setFocus([]);
    setSummary(
      `${setCount} set yaptın. ${heavier.length ? `Gelecek sefer ağırlık artacak: ${heavier.join(', ')}.` : 'Gelecek hedeflerin bu kayda göre güncellendi.'}`,
    );
    openPage('today');
  }

  if (workout) {
    return (
      <main>
        <WorkoutPlayer
          workout={workout}
          onChange={setWorkout}
          onFinish={finishWorkout}
          onQuit={() => setWorkout(null)}
        />
      </main>
    );
  }

  if (summary) {
    return (
      <main>
        <div className="hero">
          <div className="container">
            <div>
              <h1>Antrenman kaydedildi</h1>
              <p>{summary}</p>
              <button className="action" onClick={() => setSummary(null)}>
                Tamam
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const shared = { settings, sessions, program, onSwap: swapExercise };
  return (
    <>
      <Navigation pages={PAGES} current={page} onChange={openPage} />
      <main>
        {page === 'today' && (
          <TodayPage
            {...shared}
            workout={today}
            focus={focus}
            onToggleMuscle={toggleMuscle}
            onClearFocus={() => setFocus([])}
            onStart={startWorkout}
            onOpenPlans={() => openPage('plans')}
          />
        )}
        {page === 'plans' && (
          <PlansPage
            settings={settings}
            program={program}
            onSelect={selectPlan}
            onOpenToday={() => openPage('today')}
          />
        )}
        {page === 'program' && (
          <ProgramPage
            {...shared}
            onShuffle={() => updateSettings({ variation: (settings.variation + 1) % 6, swaps: {} })}
            onPickDay={(index) => {
              openPage('today');
              setFocus([]);
              setPickedDay(index);
            }}
          />
        )}
        {page === 'progress' && (
          <ProgressPage
            sessions={sessions}
            weights={weights}
            settings={settings}
            onAddWeight={(entry) =>
              setWeights(
                [...weights.filter((w) => w.date !== entry.date), entry].sort((a, b) => a.date.localeCompare(b.date)),
              )
            }
            onDeleteWeight={(date) => setWeights(weights.filter((w) => w.date !== date))}
            onDeleteSession={(id) => setSessions(sessions.filter((s) => s.id !== id))}
          />
        )}
        {page === 'settings' && (
          <SettingsPage
            settings={settings}
            onChange={updateSettings}
            onOpenPlans={() => openPage('plans')}
            onOpenToday={() => openPage('today')}
          />
        )}
      </main>
    </>
  );
}

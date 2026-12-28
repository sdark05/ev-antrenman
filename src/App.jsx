import { useEffect, useMemo, useState } from 'react';
import Navigation from './components/Navigation.jsx';
import WorkoutPlayer from './components/WorkoutPlayer.jsx';
import { PLANS } from './data/plans.js';
import { useAccount } from './hooks/useAccount.js';
import { useStoredState } from './hooks/useStoredState.js';
import { useUserData } from './hooks/useUserData.js';
import { t } from './i18n/index.js';
import { getLanguage, setLanguage } from './i18n/language.js';
import { getExercise } from './lib/content.js';
import { formatNumber, parseNumber } from './lib/format.js';
import { buildFocusWorkout, getProgram } from './lib/generator.js';
import { suggestNext } from './lib/progression.js';
import LibraryPage from './pages/LibraryPage.jsx';
import PlansPage from './pages/PlansPage.jsx';
import ProgramPage from './pages/ProgramPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import TodayPage from './pages/TodayPage.jsx';

const PAGES = ['today', 'plans', 'program', 'progress', 'settings']; // menüdekiler; 'library' Program sayfasından açılır
const MAX_WORKOUT_MINUTES = 180;

export default function App() {
  const { data, replaceData, updateSettings, addSession, deleteSession, addWeight, deleteWeight } = useUserData();
  const { sessions, weights } = data;
  // Program hesapları son girilen kiloyu da kullanır.
  const settings = useMemo(() => ({ ...data.settings, bodyWeight: weights.at(-1)?.kg }), [data.settings, weights]);
  const account = useAccount(data, replaceData);
  const [workout, setWorkout] = useStoredState('workout', null); // yarım kalan antrenman

  const [language, setLanguageState] = useState(getLanguage);
  const [page, setPage] = useState(settings.planChosen ? 'today' : 'plans');
  const [focus, setFocus] = useState([]);
  const [pickedDay, setPickedDay] = useState(null);
  const [summary, setSummary] = useState(null); // { sets, heavier: hareket kimlikleri }

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t('app.title');
  }, [language]);

  const program = useMemo(() => getProgram(settings, sessions), [settings, sessions]);
  const today = focus.length
    ? buildFocusWorkout(settings, focus, program.block, program.deload)
    : (program.days[pickedDay ?? program.nextDay] ?? program.days[0]);

  function changeLanguage(next) {
    setLanguage(next);
    setLanguageState(next); // bütün metinler yeni dille yeniden çizilir
  }

  function openPage(id) {
    setPage(id);
    setPickedDay(null);
    window.scrollTo(0, 0);
  }

  function changeSettings(changes) {
    updateSettings(changes);
    setPickedDay(null);
  }

  function selectPlan(goal) {
    const { days, time } = PLANS[goal];
    changeSettings({ goal, days, time, planChosen: true, startedAt: Date.now(), swaps: {} });
    setFocus([]);
    openPage('today');
  }

  const swapExercise = (key, exerciseId) => updateSettings({ swaps: { ...settings.swaps, [key]: exerciseId } });

  function toggleMuscle(muscle) {
    setFocus(focus.includes(muscle) ? focus.filter((m) => m !== muscle) : [...focus, muscle]);
    setPickedDay(null);
  }

  function startWorkout() {
    setWorkout({
      templateId: today.templateId,
      muscles: today.muscles,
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
    const { templateId, muscles, name, dayIndex, days, deload } = workout;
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
      templateId,
      muscles,
      name,
      dayIndex,
      days,
      deload,
      feel,
      minutes: minutes < MAX_WORKOUT_MINUTES ? minutes : 0,
      exercises: done.map(({ exerciseId, plannedSets, sets }) => ({ exerciseId, plannedSets, sets })),
    };
    const nextSessions = [...sessions, session];

    addSession(session);
    setWorkout(null);
    setFocus([]);
    setSummary({
      sets: done.reduce((sum, item) => sum + item.sets.length, 0),
      heavier: done
        .filter((item) => suggestNext(item, settings, nextSessions).increased)
        .map((item) => item.exerciseId),
    });
    openPage('today');
  }

  if (workout) {
    return (
      <main>
        <WorkoutPlayer
          workout={workout}
          settings={settings}
          onChange={setWorkout}
          onFinish={finishWorkout}
          onQuit={() => setWorkout(null)}
        />
      </main>
    );
  }

  if (summary) {
    const names = summary.heavier.map((id) => getExercise(id).name).join(', ');
    return (
      <main>
        <div className="hero">
          <div className="container">
            <div>
              <h1>{t('summary.title')}</h1>
              <p>
                {t('summary.sets', summary)} {names ? t('summary.heavier', { names }) : t('summary.updated')}
              </p>
              <button className="action" onClick={() => setSummary(null)}>
                {t('common.ok')}
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const legalAnchor = language === 'en' ? '#en' : '';
  const shared = { settings, sessions, program, onSwap: swapExercise };
  return (
    <>
      <Navigation
        pages={PAGES}
        current={page === 'library' ? 'program' : page}
        onChange={openPage}
        onChangeLanguage={changeLanguage}
      />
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
            onOpenLibrary={() => openPage('library')}
            onShuffle={() => changeSettings({ variation: (settings.variation + 1) % 6, swaps: {} })}
            onPickDay={(index) => {
              openPage('today');
              setFocus([]);
              setPickedDay(index);
            }}
          />
        )}
        {page === 'library' && <LibraryPage settings={settings} onBack={() => openPage('program')} />}
        {page === 'progress' && (
          <ProfilePage
            data={data}
            account={account}
            onChangeSettings={changeSettings}
            onReplaceData={replaceData}
            onAddWeight={addWeight}
            onDeleteWeight={deleteWeight}
            onDeleteSession={deleteSession}
          />
        )}
        {page === 'settings' && (
          <SettingsPage
            settings={settings}
            onChange={changeSettings}
            onOpenPlans={() => openPage('plans')}
            onOpenToday={() => openPage('today')}
          />
        )}
      </main>
      <footer className="container legal">
        <p>{t('legal.about')}</p>
        <a href={`./gizlilik.html${legalAnchor}`}>{t('legal.privacy')}</a>
        <a href={`./kosullar.html${legalAnchor}`}>{t('legal.terms')}</a>
      </footer>
    </>
  );
}

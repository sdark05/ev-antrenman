import { useCallback, useMemo } from 'react';
import { DEFAULT_SETTINGS } from '../data/options.js';
import { sessionKey, weightKey } from '../lib/userData.js';
import { useStoredState } from './useStoredState.js';

// Ayarlar, antrenmanlar ve kilo kayıtları ile bunları değiştiren işlemler.
export function useUserData() {
  const [storedSettings, setSettings] = useStoredState('settings', DEFAULT_SETTINGS);
  const [sessions, setSessions] = useStoredState('sessions', []);
  const [weights, setWeights] = useStoredState('weights', []);
  const [deletions, setDeletions] = useStoredState('deletions', {});

  const data = useMemo(
    () => ({ settings: { ...DEFAULT_SETTINGS, ...storedSettings }, sessions, weights, deletions }),
    [storedSettings, sessions, weights, deletions],
  );
  const replaceData = useCallback(
    (next) => {
      setSettings(next.settings);
      setSessions(next.sessions);
      setWeights(next.weights);
      setDeletions(next.deletions);
    },
    [setSettings, setSessions, setWeights, setDeletions],
  );
  const markDeleted = (key) => setDeletions((all) => ({ ...all, [key]: Date.now() }));

  return {
    data,
    replaceData,
    updateSettings: (changes) =>
      setSettings((current) => ({ ...DEFAULT_SETTINGS, ...current, ...changes, updatedAt: Date.now() })),
    addSession: (session) => setSessions((all) => [...all, session]),
    deleteSession: (session) => {
      setSessions((all) => all.filter((s) => s.id !== session.id));
      markDeleted(sessionKey(session));
    },
    addWeight: (entry) =>
      setWeights((all) =>
        [...all.filter((w) => w.date !== entry.date), { ...entry, updatedAt: Date.now() }].sort((a, b) =>
          a.date.localeCompare(b.date),
        ),
      ),
    deleteWeight: (entry) => {
      setWeights((all) => all.filter((w) => w.date !== entry.date));
      markDeleted(weightKey(entry));
    },
  };
}

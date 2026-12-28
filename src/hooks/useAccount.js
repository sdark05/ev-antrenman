import { useCallback, useEffect, useRef, useState } from 'react';
import * as cloud from '../lib/cloud.js';
import { createEmptyData, isSameData, mergeUserData } from '../lib/userData.js';
import { useStoredState } from './useStoredState.js';

const SAVE_DELAY = 1500;

// İsteğe bağlı hesap: giriş yapılmışsa kayıtları çevrimiçi kopyayla birleştirip eşit tutar.
export function useAccount(data, replaceData) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('syncing'); // syncing | synced | error
  // Bu cihazdaki kayıtların sahibi. null: misafir; ilk girişte hesaba eklenir.
  const [owner, setOwner] = useStoredState('owner', null);
  const latest = useRef({});
  const running = useRef(null);
  useEffect(() => {
    latest.current = { data, owner, user };
  });

  useEffect(() => {
    if (!cloud.cloudEnabled) return undefined;
    let active = true;
    let unwatch;
    cloud
      .watchUser((next) => active && setUser((current) => (current?.id === next?.id ? current : next)))
      .then((stop) => {
        if (active) unwatch = stop;
        else stop();
      })
      .catch(() => setStatus('error'));
    return () => {
      active = false;
      unwatch?.();
    };
  }, []);

  const runSync = useCallback(async () => {
    const { user: account } = latest.current;
    if (!account) return;
    setStatus('syncing');
    try {
      const remote = await cloud.loadUserData(account.id);
      const { data: local, owner: localOwner, user: current } = latest.current;
      if (current?.id !== account.id) return;
      // Başka bir hesabın kayıtları bu hesaba karışmasın.
      const base = !localOwner || localOwner === account.id ? local : createEmptyData();
      const merged = remote ? mergeUserData(base, remote) : base;
      if (!isSameData(merged, local)) replaceData(merged);
      setOwner(account.id);
      if (!remote || !isSameData(merged, remote)) await cloud.saveUserData(account.id, merged);
      setStatus('synced');
    } catch (error) {
      setStatus('error');
      throw error;
    }
  }, [replaceData, setOwner]);

  // Aynı anda tek eşitleme çalışır; sıradaki istek öncekinin bitmesini bekler.
  const sync = useCallback(() => {
    running.current = (running.current ?? Promise.resolve()).catch(() => {}).then(runSync);
    return running.current;
  }, [runSync]);

  // Girişten sonra ve her değişiklikten kısa süre sonra eşitle.
  useEffect(() => {
    if (!user) return undefined;
    const timer = setTimeout(() => sync().catch(() => {}), owner === user.id ? SAVE_DELAY : 0);
    return () => clearTimeout(timer);
  }, [user, owner, data, sync]);

  // Sekmeye dönünce ya da bağlantı gelince diğer cihazdaki değişiklikleri al.
  useEffect(() => {
    if (!user) return undefined;
    const refresh = () => document.visibilityState === 'visible' && sync().catch(() => {});
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('online', refresh);
    return () => {
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('online', refresh);
    };
  }, [user, sync]);

  async function signOut() {
    await sync(); // eşitlenmemiş kayıt varsa kaybolmasın: hata olursa çıkış yapılmaz
    await cloud.signOut();
    setUser(null);
    setOwner(null);
    replaceData(createEmptyData());
  }

  async function deleteAccount() {
    await cloud.deleteAccount();
    await cloud.signOut().catch(() => {}); // hesap silindiği için sunucu hata verebilir
    setUser(null);
    setOwner(null); // kayıtlar bu cihazda misafir olarak kalır
  }

  return {
    enabled: cloud.cloudEnabled,
    providers: cloud.authProviders,
    user,
    status,
    sync,
    signIn: cloud.signIn,
    signOut,
    deleteAccount,
  };
}

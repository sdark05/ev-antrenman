import { useState } from 'react';
import { t } from '../i18n/index.js';
import ConfirmButton from './ConfirmButton.jsx';

const STATUS_TEXT = { syncing: 'account.syncing', synced: 'account.synced', error: 'account.syncError' };

// İsteğe bağlı giriş. Hesap özelliği kurulmamışsa hiç görünmez.
export default function AccountPanel({ account }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!account.enabled) return null;

  const run = (action) => async () => {
    setBusy(true);
    setFailed(false);
    try {
      await action();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const { user, providers, status } = account;
  return (
    <fieldset>
      <legend>{t('account.title')}</legend>
      {user ? (
        <>
          <p>{t('account.signedIn', { email: user.email ?? user.user_metadata?.user_name ?? '' })}</p>
          <p className="muted" role="status">
            {t(STATUS_TEXT[status])}
          </p>
          <div className="options">
            <button disabled={busy} onClick={run(account.sync)}>
              {t('account.syncNow')}
            </button>
            <button disabled={busy} onClick={run(account.signOut)}>
              {t('account.signOut')}
            </button>
            <ConfirmButton
              disabled={busy}
              confirmText={t('account.deleteConfirm')}
              onConfirm={run(account.deleteAccount)}
            >
              {t('account.delete')}
            </ConfirmButton>
          </div>
          <p className="muted note">{t('account.signOutNote')}</p>
        </>
      ) : (
        <>
          <p className="muted">{t('account.info')}</p>
          <div className="options">
            {providers.map(({ id, name }) => (
              <button key={id} className="primary" disabled={busy} onClick={run(() => account.signIn(id))}>
                {t('account.signIn', { provider: name })}
              </button>
            ))}
          </div>
          <p className="muted note">{t('account.privacy')}</p>
        </>
      )}
      {failed && <p role="alert">{t('account.actionError')}</p>}
    </fieldset>
  );
}

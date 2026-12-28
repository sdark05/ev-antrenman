import { useRef, useState } from 'react';
import { t } from '../i18n/index.js';
import { toDateKey } from '../lib/format.js';
import { createBackup, mergeUserData, readBackup } from '../lib/userData.js';

function downloadFile(name, text) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export default function BackupPanel({ data, onReplace }) {
  const input = useRef(null);
  const [message, setMessage] = useState(null); // { key, params }

  async function restore(event) {
    const [file] = event.target.files;
    event.target.value = ''; // aynı dosya yeniden seçilebilsin
    if (!file) return;
    try {
      const backup = readBackup(await file.text());
      onReplace(mergeUserData(data, backup));
      setMessage({ key: 'backup.done', params: { sessions: backup.sessions.length, weights: backup.weights.length } });
    } catch {
      setMessage({ key: 'backup.error' });
    }
  }

  return (
    <fieldset>
      <legend>{t('backup.title')}</legend>
      <p className="muted">{t('backup.info')}</p>
      <div className="options">
        <button onClick={() => downloadFile(`ev-antrenman-${toDateKey()}.json`, createBackup(data))}>
          {t('backup.export')}
        </button>
        <button onClick={() => input.current.click()}>{t('backup.import')}</button>
        <input
          ref={input}
          type="file"
          accept="application/json,.json"
          hidden
          aria-label={t('backup.import')}
          onChange={restore}
        />
      </div>
      {message && <p role="status">{t(message.key, message.params)}</p>}
    </fieldset>
  );
}

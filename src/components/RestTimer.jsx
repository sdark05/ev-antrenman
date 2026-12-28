import { t } from '../i18n/index.js';

export default function RestTimer({ timer }) {
  if (!timer.running) return null;
  const minutes = Math.floor(timer.secondsLeft / 60);
  const seconds = String(timer.secondsLeft % 60).padStart(2, '0');
  return (
    <div className="rest-timer">
      <div className="container">
        <span className="time" role="timer">
          {minutes}:{seconds}
        </span>
        <span>{timer.label}</span>
        <button onClick={() => timer.extend(15)}>{t('timer.add')}</button>
        <button onClick={timer.skip}>{t('timer.skip')}</button>
      </div>
    </div>
  );
}

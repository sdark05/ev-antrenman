import { t } from '../i18n/index.js';

const videoUrl = (move) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(t('move.videoQuery', move))}`;

// Hareketin yazılı anlatımı.
export default function MoveGuide({ move }) {
  return (
    <>
      <p>
        <b>{t('move.how')}</b> {move.cue}
      </p>
      <p>
        <b>{t('move.mistake')}</b> {move.mistake}
      </p>
      <p>
        <b>{t('move.breathing')}</b>{' '}
        {t(move.timed || (move.seconds && !move.pattern) ? 'move.breatheSteady' : 'move.breatheEffort')}{' '}
        <a href={videoUrl(move)} target="_blank" rel="noopener noreferrer">
          {t('move.video')}
        </a>
      </p>
    </>
  );
}

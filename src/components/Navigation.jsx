import { t } from '../i18n/index.js';
import { getLanguage } from '../i18n/language.js';

export default function Navigation({ pages, current, onChange, onChangeLanguage }) {
  const other = getLanguage() === 'tr' ? 'en' : 'tr';
  return (
    <nav aria-label={t('nav.label')}>
      <div className="container">
        {pages.map((id) => (
          <button key={id} aria-current={id === current ? 'page' : undefined} onClick={() => onChange(id)}>
            {t(`nav.${id}`)}
          </button>
        ))}
        <button
          className="language"
          lang={other}
          aria-label={t('nav.language')}
          title={t('nav.language')}
          onClick={() => onChangeLanguage(other)}
        >
          {other.toUpperCase()}
        </button>
      </div>
    </nav>
  );
}

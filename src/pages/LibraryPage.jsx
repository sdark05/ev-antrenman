import { useState } from 'react';
import MoveRow from '../components/MoveRow.jsx';
import { EXERCISES } from '../data/exercises.js';
import { EQUIPMENT, JOINTS, MUSCLES } from '../data/options.js';
import { localizeMove, t } from '../i18n/index.js';
import { toOptions } from '../lib/content.js';
import { capitalize } from '../lib/format.js';
import { filterExercises, NO_FILTER } from '../lib/library.js';

function Filter({ label, options, value, onChange }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([id, name]) => (
          <option key={id} value={id}>
            {capitalize(name)}
          </option>
        ))}
      </select>
    </label>
  );
}

const listNames = (ids, prefix) => ids.map((id) => t(`${prefix}.${id}`)).join(', ');

// Bütün hareketler: arama ve süzgeçler. Programı değiştirmez.
export default function LibraryPage({ settings, onBack }) {
  const [filter, setFilter] = useState(NO_FILTER);
  const set = (key) => (value) => setFilter({ ...filter, [key]: value });
  const moves = filterExercises(EXERCISES.map(localizeMove), filter, settings);
  const all = ['all', t('library.all')];

  return (
    <section className="container">
      <div className="page-head">
        <div>
          <h1>{t('library.title')}</h1>
          <p className="muted">{t('library.intro')}</p>
        </div>
        <button onClick={onBack}>{t('library.back')}</button>
      </div>
      <div className="filters">
        <label className="search">
          {t('library.search')}
          <input
            type="search"
            value={filter.text}
            placeholder={t('library.placeholder')}
            onChange={(e) => set('text')(e.target.value)}
          />
        </label>
        <Filter
          label={t('library.muscle')}
          options={[all, ...toOptions(MUSCLES, 'muscle')]}
          value={filter.muscle}
          onChange={set('muscle')}
        />
        <Filter
          label={t('settings.equipment')}
          options={[
            all,
            ['mine', t('library.mine')],
            ['none', t('library.noEquipment')],
            ...toOptions(EQUIPMENT, 'equipment'),
          ]}
          value={filter.equipment}
          onChange={set('equipment')}
        />
        <Filter
          label={t('library.joint')}
          options={[['all', t('library.noJoint')], ...toOptions(JOINTS, 'joint')]}
          value={filter.joint}
          onChange={set('joint')}
        />
      </div>
      <div className="page-head">
        <p className="muted" role="status">
          {moves.length ? t('library.count', { count: moves.length }) : t('library.empty')}
        </p>
        {filter !== NO_FILTER && <button onClick={() => setFilter(NO_FILTER)}>{t('library.clear')}</button>}
      </div>
      {moves.map((move) => (
        <MoveRow
          key={move.id}
          move={move}
          detail={listNames(move.muscles, 'muscle')}
          badge={<small className="muted">{t(`level.${move.level}`)}</small>}
        >
          <p className="tip">
            <b>{t('library.equipment')}</b>{' '}
            {move.equipment.length ? listNames(move.equipment, 'equipment') : t('library.noEquipment')}
            {move.strains.length > 0 && (
              <>
                <br />
                <b>{t('library.strains')}</b> {listNames(move.strains, 'joint')}
              </>
            )}
          </p>
        </MoveRow>
      ))}
    </section>
  );
}

import { useState } from 'react';
import OptionGroup from '../components/OptionGroup.jsx';
import {
  DAY_COUNTS,
  EMPHASES,
  EMPHASIS_BY_SEX,
  EQUIPMENT,
  JOINTS,
  LEVELS,
  SEXES,
  TIMES,
  WEIGHT_STEPS,
} from '../data/options.js';
import { PLANS } from '../data/plans.js';
import { t } from '../i18n/index.js';
import { toOptions } from '../lib/content.js';
import { formatNumber, parseNumber } from '../lib/format.js';
import { getExtraRest } from '../lib/profile.js';

function DumbbellList({ dumbbells, onChange }) {
  const [text, setText] = useState('');
  const [error, setError] = useState(false);
  function add(event) {
    event.preventDefault();
    const kg = parseNumber(text);
    const valid = kg > 0 && kg <= 100;
    setError(!valid);
    if (!valid) return;
    onChange([...new Set([...dumbbells, kg])].sort((a, b) => a - b));
    setText('');
  }
  return (
    <fieldset>
      <legend>{t('settings.dumbbells')}</legend>
      <p className="muted">
        {t('settings.dumbbellsHint')} {t(dumbbells.length ? 'settings.dumbbellsRemove' : 'settings.dumbbellsEmpty')}
      </p>
      <div className="options">
        {dumbbells.map((kg) => (
          <button
            key={kg}
            aria-label={t('settings.dumbbellRemoveLabel', { weight: kg })}
            onClick={() => onChange(dumbbells.filter((w) => w !== kg))}
          >
            {formatNumber(kg)} kg ×
          </button>
        ))}
      </div>
      <form className="inline-form" onSubmit={add}>
        <input
          inputMode="decimal"
          placeholder={t('settings.dumbbellPlaceholder')}
          aria-label={t('settings.dumbbellLabel')}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="primary">{t('common.add')}</button>
      </form>
      {error && <p role="alert">{t('settings.dumbbellError')}</p>}
    </fieldset>
  );
}

export default function SettingsPage({ settings, onChange, onOpenPlans, onOpenToday }) {
  const { mainReps, rest } = PLANS[settings.goal];
  const set = (key) => (value) => onChange({ [key]: value });
  const sexHint = [t('settings.sexHint'), ...(settings.sex === 'female' ? [t('settings.pregnancy')] : [])].join(' ');

  return (
    <section className="container">
      <h1>{t('settings.title')}</h1>
      <p className="muted intro">{t('settings.intro')}</p>
      <div className="columns">
        <div>
          <fieldset>
            <legend>{t('settings.plan')}</legend>
            <p className="muted">
              {t('settings.planInfo', {
                plan: t(`plan.${settings.goal}.name`),
                reps: mainReps.join('-'),
                rest: rest + getExtraRest(settings),
              })}
            </p>
            <div className="options">
              <button onClick={onOpenPlans}>{t('today.changePlan')}</button>
            </div>
          </fieldset>
          <OptionGroup
            title={t('settings.sex')}
            hint={sexHint}
            options={toOptions(SEXES, 'sex')}
            value={settings.sex}
            onChange={(sex) => onChange({ sex, emphasis: EMPHASIS_BY_SEX[sex], swaps: {} })}
          />
          <OptionGroup
            title={t('settings.emphasis')}
            hint={t('settings.emphasisHint')}
            options={toOptions(EMPHASES, 'emphasis')}
            value={settings.emphasis}
            onChange={(emphasis) => onChange({ emphasis, swaps: {} })}
          />
          <OptionGroup
            title={t('settings.time')}
            options={TIMES.map((time) => [time, `${time} ${t('common.min')}`])}
            value={settings.time}
            onChange={set('time')}
          />
          <OptionGroup
            title={t('settings.days')}
            hint={t('settings.daysHint')}
            options={DAY_COUNTS.map((days) => [days, days])}
            value={settings.days}
            onChange={(days) => days !== settings.days && onChange({ days, startedAt: Date.now() })}
          />
          <OptionGroup
            title={t('settings.level')}
            options={toOptions(LEVELS, 'level')}
            value={settings.level}
            onChange={set('level')}
          />
        </div>
        <div>
          <OptionGroup
            title={t('settings.equipment')}
            hint={t('settings.equipmentHint')}
            options={toOptions(EQUIPMENT, 'equipment')}
            value={settings.equipment}
            onChange={set('equipment')}
          />
          {settings.equipment.includes('dumbbell') && (
            <>
              <OptionGroup
                title={t('settings.pair')}
                hint={t('settings.pairHint')}
                options={[
                  [false, t('settings.pairTwo')],
                  [true, t('settings.pairOne')],
                ]}
                value={settings.singleDumbbell}
                onChange={set('singleDumbbell')}
              />
              <DumbbellList dumbbells={settings.dumbbells} onChange={set('dumbbells')} />
            </>
          )}
          <OptionGroup
            title={t('settings.step')}
            hint={t(settings.dumbbells.length ? 'settings.stepBackpack' : 'settings.stepHint')}
            options={WEIGHT_STEPS.map((step) => [step, `${formatNumber(step)} kg`])}
            value={settings.weightStep}
            onChange={set('weightStep')}
          />
          <OptionGroup
            title={t('settings.avoid')}
            hint={t('settings.avoidHint')}
            options={toOptions(JOINTS, 'joint')}
            value={settings.avoid}
            onChange={set('avoid')}
          />
        </div>
      </div>
      <button className="action" onClick={onOpenToday}>
        {t('plans.open')}
      </button>
    </section>
  );
}

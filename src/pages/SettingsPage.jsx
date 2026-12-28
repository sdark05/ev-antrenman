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
import { formatNumber, parseNumber } from '../lib/format.js';

const entries = Object.entries;
const PREGNANCY_NOTE = ' Hamileysen ya da yeni doğum yaptıysan başlamadan önce doktoruna danış.';

function DumbbellList({ dumbbells, onChange }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  function add(event) {
    event.preventDefault();
    const kg = parseNumber(text);
    if (!(kg > 0 && kg <= 100)) return setError('Dambıl kilosunu sayı olarak yaz, örneğin 5 ya da 7,5.');
    onChange([...new Set([...dumbbells, kg])].sort((a, b) => a - b));
    setText('');
    return setError('');
  }
  return (
    <fieldset>
      <legend>Elindeki dambıllar</legend>
      <p className="muted">
        Tek bir dambılın kilosunu yaz. Uygulama yalnızca bu kiloları önerir.{' '}
        {dumbbells.length ? 'Silmek için kiloya dokun.' : 'Boş bırakırsan aşağıdaki artış adımını kullanır.'}
      </p>
      <div className="options">
        {dumbbells.map((kg) => (
          <button
            key={kg}
            aria-label={`${formatNumber(kg)} kg dambılı sil`}
            onClick={() => onChange(dumbbells.filter((w) => w !== kg))}
          >
            {formatNumber(kg)} kg ×
          </button>
        ))}
      </div>
      <form className="inline-form" onSubmit={add}>
        <input
          inputMode="decimal"
          placeholder="Örneğin 5"
          aria-label="Dambıl kilosu"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="primary">Ekle</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </fieldset>
  );
}

export default function SettingsPage({ settings, onChange, onOpenPlans, onOpenToday }) {
  const plan = PLANS[settings.goal];
  const set = (key) => (value) => onChange({ [key]: value });

  return (
    <section className="container">
      <h1>Program ayarları</h1>
      <p className="muted intro">Bir seçimi değiştirdiğinde program hemen yeniden kurulur. Kayıtların silinmez.</p>
      <div className="columns">
        <div>
          <fieldset>
            <legend>Plan</legend>
            <p className="muted">
              {plan.name}: {plan.mainReps.join('-')} tekrar, ana hareketlerde {plan.rest} sn dinlenme.
            </p>
            <div className="options">
              <button onClick={onOpenPlans}>Planı değiştir</button>
            </div>
          </fieldset>
          <OptionGroup
            title="Cinsiyet"
            hint={`Ağırlık verilecek bölgeyi ve ilk deneme ağırlıklarını önerir.${settings.sex === 'female' ? PREGNANCY_NOTE : ''}`}
            options={entries(SEXES)}
            value={settings.sex}
            onChange={(sex) => onChange({ sex, emphasis: EMPHASIS_BY_SEX[sex], swaps: {} })}
          />
          <OptionGroup
            title="Ağırlık verilecek bölge"
            hint="Cinsiyete göre önerilir, istediğin gibi değiştirebilirsin."
            options={entries(EMPHASES)}
            value={settings.emphasis}
            onChange={(emphasis) => onChange({ emphasis, swaps: {} })}
          />
          <OptionGroup
            title="Günlük süre"
            options={TIMES.map((t) => [t, `${t} dk`])}
            value={settings.time}
            onChange={set('time')}
          />
          <OptionGroup
            title="Haftada kaç gün"
            hint="Gün sayısını değiştirmek programı 1. haftadan başlatır."
            options={DAY_COUNTS.map((d) => [d, d])}
            value={settings.days}
            onChange={(days) => days !== settings.days && onChange({ days, startedAt: Date.now() })}
          />
          <OptionGroup
            title="Seviye"
            options={entries(LEVELS).map(([level, name]) => [Number(level), name])}
            value={settings.level}
            onChange={set('level')}
          />
        </div>
        <div>
          <OptionGroup
            title="Ekipman"
            hint="Hiçbirini seçmezsen vücut ağırlığıyla program kurulur."
            options={entries(EQUIPMENT)}
            value={settings.equipment}
            onChange={set('equipment')}
          />
          {settings.equipment.includes('dumbbell') && (
            <DumbbellList dumbbells={settings.dumbbells} onChange={set('dumbbells')} />
          )}
          <OptionGroup
            title="Ağırlık artış adımı"
            hint={
              settings.dumbbells.length
                ? 'Dambıl kilolarını girdiğin için yalnızca sırt çantası hareketlerinde kullanılır.'
                : 'Ağırlığında yapabildiğin en küçük artış.'
            }
            options={WEIGHT_STEPS.map((w) => [w, `${formatNumber(w)} kg`])}
            value={settings.weightStep}
            onChange={set('weightStep')}
          />
          <OptionGroup
            title="Zorlamak istemediğin bölge"
            hint="Bu bölgeye daha çok yük bindiren hareketler çıkarılır. Ağrın ya da sakatlığın varsa önce doktoruna veya fizyoterapistine danış."
            options={entries(JOINTS)}
            value={settings.avoid}
            onChange={set('avoid')}
          />
        </div>
      </div>
      <button className="action" onClick={onOpenToday}>
        Antrenmanı gör
      </button>
    </section>
  );
}

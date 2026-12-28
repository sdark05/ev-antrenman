import { PLANS } from '../data/plans.js';
import { buildWeek, getDuration } from '../lib/generator.js';

// Planın antrenman süresinde tempolu bölümlerin yüzdesi.
function getCardioShare(settings) {
  const items = buildWeek(settings).flatMap((day) => day.items);
  const total = (list) => list.reduce((sum, item) => sum + getDuration(item), 0);
  return Math.round((total(items.filter((i) => i.pattern === 'cardio')) / (total(items) || 1)) * 100);
}

function PlanCard({ id, plan, settings, program, onSelect, onOpenToday }) {
  const active = settings.planChosen && settings.goal === id;
  const days = active ? settings.days : plan.days;
  const time = active ? settings.time : plan.time;
  const cardio = getCardioShare({ ...settings, goal: id, days, time, swaps: {} });
  const facts = [
    ['Plan süresi', `${plan.weeks} hafta`],
    ['Haftada', `${days} gün, ${time} dk`],
    ['Tekrar', plan.mainReps.join('-')],
    ['Dinlenme', `${plan.rest} sn`],
  ];

  return (
    <article className={active ? 'plan active' : 'plan'}>
      <h2>{plan.name}</h2>
      <p>
        <b>Kime uygun:</b> {plan.audience}
      </p>
      <p className="muted">{plan.info}</p>
      <div>
        <div className="mix" aria-hidden="true">
          <i style={{ width: `${cardio}%` }} />
        </div>
        <small>{cardio ? `%${cardio} tempolu bölüm, %${100 - cardio} kuvvet` : 'Tamamı kuvvet'}</small>
      </div>
      <dl>
        {facts.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {active && (
        <p>
          <b>
            Şu anki planın, {Math.min(program.week, plan.weeks)}/{plan.weeks}. hafta
          </b>
        </p>
      )}
      {active ? (
        <button onClick={onOpenToday}>Antrenmanı gör</button>
      ) : (
        <button className="action" onClick={() => onSelect(id)}>
          Bu planı seç
        </button>
      )}
    </article>
  );
}

export default function PlansPage(props) {
  return (
    <section className="container">
      <h1>Hedefini seç</h1>
      <p className="muted intro">
        Planı seçince haftalık program, tekrarlar, dinlenme süreleri ve tempolu bölümler ona göre kurulur. Gün ve süreyi
        sonra Ayarlar'dan değiştirebilirsin; kayıtların silinmez.
      </p>
      <div className="plans">
        {Object.entries(PLANS).map(([id, plan]) => (
          <PlanCard key={id} id={id} plan={plan} {...props} />
        ))}
      </div>
    </section>
  );
}

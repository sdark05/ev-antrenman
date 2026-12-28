import { PLANS } from '../data/plans.js';
import { t } from '../i18n/index.js';
import { buildWeek, getDuration } from '../lib/generator.js';
import { getExtraRest } from '../lib/profile.js';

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
  const { weeks } = plan;
  const cardio = getCardioShare({ ...settings, goal: id, days, time, swaps: {} });
  const facts = [
    [t('plans.length'), t('plans.weeks', { weeks })],
    [t('plans.perWeek'), t('plans.schedule', { days, time })],
    [t('plans.reps'), plan.mainReps.join('-')],
    [t('plans.rest'), `${plan.rest + getExtraRest(settings)} ${t('common.sec')}`],
  ];

  return (
    <article className={active ? 'plan active' : 'plan'}>
      <h2>{t(`plan.${id}.name`)}</h2>
      <p>
        <b>{t('plans.audience')}</b> {t(`plan.${id}.audience`)}
      </p>
      <p className="muted">{t(`plan.${id}.info`)}</p>
      <div>
        <div className="mix" aria-hidden="true">
          <i style={{ width: `${cardio}%` }} />
        </div>
        <small>{cardio ? t('plans.mix', { cardio }) : t('plans.strengthOnly')}</small>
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
          <b>{t('plans.current', { week: Math.min(program.week, weeks), weeks })}</b>
        </p>
      )}
      {active ? (
        <button onClick={onOpenToday}>{t('plans.open')}</button>
      ) : (
        <button className="action" onClick={() => onSelect(id)}>
          {t('plans.select')}
        </button>
      )}
    </article>
  );
}

export default function PlansPage(props) {
  return (
    <section className="container">
      <h1>{t('plans.title')}</h1>
      <p className="muted intro">{t('plans.intro')}</p>
      <div className="plans">
        {Object.entries(PLANS).map(([id, plan]) => (
          <PlanCard key={id} id={id} plan={plan} {...props} />
        ))}
      </div>
    </section>
  );
}

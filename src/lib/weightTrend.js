import { t } from '../i18n/index.js';
import { formatDate, formatNumber } from './format.js';

const DAY = 24 * 60 * 60 * 1000;
const MIN_DAYS = 14; // yorum için gereken en kısa süre

function getComment(goal, weeklyPercent) {
  if (goal === 'fatLoss') {
    if (weeklyPercent < -1) return 'trend.lossFast';
    return weeklyPercent > -0.1 ? 'trend.lossNone' : 'trend.lossGood';
  }
  if (goal === 'gain') {
    if (weeklyPercent < 0.1) return 'trend.gainSlow';
    return weeklyPercent > 0.6 ? 'trend.gainFast' : 'trend.gainGood';
  }
  return 'trend.tip';
}

// Kilo kayıtlarındaki değişimi seçilen plana göre yorumlar.
export function describeWeightTrend(weights, goal) {
  if (weights.length < 2) return t('trend.first');
  const first = weights[0];
  const last = weights.at(-1);
  const change = last.kg - first.kg;
  const days = (new Date(last.date) - new Date(first.date)) / DAY;
  const summary = t('trend.summary', {
    date: formatDate(`${first.date}T12:00`),
    change: (change > 0 ? '+' : '') + formatNumber(change.toFixed(1)),
  });
  if (days < MIN_DAYS) return summary;
  return `${summary} ${t(getComment(goal, ((change / first.kg) * 700) / days))}`;
}

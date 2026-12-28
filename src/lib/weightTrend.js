import { formatDate, formatNumber } from './format.js';

const DAY = 24 * 60 * 60 * 1000;
const MIN_DAYS = 14; // yorum için gereken en kısa süre

// Kilo kayıtlarındaki değişimi seçilen plana göre yorumlar.
export function describeWeightTrend(weights, goal) {
  if (weights.length < 2) return 'İlk kilonu gir; iki hafta sonra gidişatı burada yorumlarım.';
  const first = weights[0];
  const last = weights.at(-1);
  const change = last.kg - first.kg;
  const days = (new Date(last.date) - new Date(first.date)) / DAY;
  const summary = `${formatDate(`${first.date}T12:00`)} tarihinden beri ${change > 0 ? '+' : ''}${formatNumber(change.toFixed(1))} kg.`;
  if (days < MIN_DAYS) return summary;

  const weeklyPercent = ((change / first.kg) * 700) / days;
  if (goal === 'fatLoss') {
    if (weeklyPercent < -1)
      return `${summary} Kayıp hızlı; kas kaybını önlemek için beslenme planını bir diyetisyenle gözden geçir.`;
    if (weeklyPercent > -0.1) return `${summary} Kilo henüz düşmüyor; beslenme planını bir diyetisyenle gözden geçir.`;
    return `${summary} Kayıp hızı uygun; kuvvet setlerini sürdürmek kasını korumana yardım eder.`;
  }
  if (goal === 'gain') {
    if (weeklyPercent < 0.1) return `${summary} Kilo artışı yavaş; beslenme planını bir diyetisyenle gözden geçir.`;
    if (weeklyPercent > 0.6) return `${summary} Artış hızlı; bir kısmı yağ olabilir, beslenme planını gözden geçir.`;
    return `${summary} Artış hızı kas kazanımı için uygun.`;
  }
  return `${summary} Aynı saatte ve aç karnına tartılmak karşılaştırmayı güvenilir yapar.`;
}

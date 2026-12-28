export const formatNumber = (value) => String(value).replace('.', ',');
export const parseNumber = (text) => parseFloat(String(text).replace(',', '.'));
export const capitalize = (text) => text.charAt(0).toLocaleUpperCase('tr') + text.slice(1);

// ['a', 'b', 'c'] -> 'a, b ve c'
export const joinWords = (words) =>
  words.length > 1 ? `${words.slice(0, -1).join(', ')} ve ${words.at(-1)}` : (words[0] ?? '');

export const formatDate = (date) => new Date(date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });

export function toDateKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${String(date.getDate()).padStart(2, '0')}`;
}

export function startOfWeek(date = new Date()) {
  const monday = new Date(date);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return monday;
}

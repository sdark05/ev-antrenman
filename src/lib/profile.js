// Yaş ve vücut ağırlığının programa etkisi.
const REFERENCE_WEIGHT = { female: 62, male: 78 }; // STARTING_WEIGHTS değerlerinin dayandığı kilo
const MIN_AGE = 10;
const MAX_AGE = 100;

export function getAge({ birthYear }, year = new Date().getFullYear()) {
  const age = year - birthYear;
  return birthYear && age >= MIN_AGE && age <= MAX_AGE ? age : null;
}

export const isValidBirthYear = (birthYear) => Number.isInteger(birthYear) && getAge({ birthYear }) !== null;

// 50 yaşından sonra toparlanma için setler arasına ek dinlenme (saniye).
export function getExtraRest(settings) {
  const age = getAge(settings) ?? 0;
  if (age >= 65) return 30;
  return age >= 50 ? 15 : 0;
}

// İlk deneme ağırlığının çarpanı: gençlerde ve ileri yaşta daha hafif, kiloya göre sınırlı değişir.
export function getStartingFactor(settings) {
  const age = getAge(settings);
  const { bodyWeight, sex } = settings;
  const reference = REFERENCE_WEIGHT[sex];
  const byWeight = bodyWeight && reference ? Math.min(1.25, Math.max(0.8, bodyWeight / reference)) : 1;
  let byAge = 1;
  if (age !== null && age < 18) byAge = 0.6;
  else if (age >= 65) byAge = 0.7;
  else if (age >= 50) byAge = 0.85;
  return byWeight * byAge;
}

// Yaşa göre gösterilecek güvenlik notu (i18n anahtarı).
export function getAgeNote(settings) {
  const age = getAge(settings);
  if (age === null) return null;
  if (age < 18) return 'profile.noteYoung';
  return age >= 60 ? 'profile.noteSenior' : null;
}

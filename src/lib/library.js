import { isAvailable } from './generator.js';

// Büyük-küçük harf ve Türkçe karakter farkını yok sayar: "ŞINAV" ile "sinav" aynı.
export const normalize = (text) =>
  text
    .toLocaleLowerCase('tr')
    .replaceAll('ı', 'i')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');

export const NO_FILTER = { text: '', muscle: 'all', equipment: 'all', joint: 'all' };

function matchesEquipment(exercise, equipment, settings) {
  if (equipment === 'all') return true;
  if (equipment === 'none') return exercise.equipment.length === 0;
  // Seviye ve korunan bölge burada aranmaz, yalnızca ekipmana bakılır.
  if (equipment === 'mine') return isAvailable(exercise, { ...settings, level: 3, avoid: [] });
  return exercise.equipment.includes(equipment);
}

// Hareket listesini arama metnine ve seçili süzgeçlere göre daraltır.
export function filterExercises(exercises, { text, muscle, equipment, joint }, settings) {
  const words = normalize(text).split(/\s+/).filter(Boolean);
  return exercises.filter((exercise) => {
    const name = normalize(exercise.name);
    return (
      words.every((word) => name.includes(word)) &&
      (muscle === 'all' || exercise.muscles.includes(muscle)) &&
      matchesEquipment(exercise, equipment, settings) &&
      !exercise.strains.includes(joint)
    );
  });
}

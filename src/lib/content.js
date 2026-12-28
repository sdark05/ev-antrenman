import { EXERCISE_BY_ID } from '../data/exercises.js';
import { localizeMove, t } from '../i18n/index.js';
import { capitalize, joinWords } from './format.js';

// Kimliklerden seçili dilde metin üretir.
export const getExercise = (id) => localizeMove(EXERCISE_BY_ID[id]);
export const listMuscles = (muscles) =>
  capitalize(
    joinWords(
      muscles.map((m) => t(`muscle.${m}`)),
      t('list.and'),
    ),
  );

// name: dil desteğinden önce kaydedilen antrenmanların adı.
export function getWorkoutName({ templateId, muscles, name }) {
  if (templateId) return t(`day.${templateId}`);
  return muscles?.length ? listMuscles(muscles) : name;
}

export const toOptions = (ids, prefix) => ids.map((id) => [id, t(`${prefix}.${id}`)]);

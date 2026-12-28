import en from './en.js';
import { EXERCISES_EN } from './exercises.en.js';
import { getLanguage } from './language.js';
import tr from './tr.js';

const DICTIONARIES = { tr, en };

// Metni seçili dilde döndürür. Sözlükteki değer yazı ya da parametre alan bir fonksiyondur.
export function t(key, params) {
  const text = DICTIONARIES[getLanguage()][key];
  return typeof text === 'function' ? text(params) : (text ?? key);
}

// Hareketlerin Türkçesi data klasöründe, İngilizcesi exercises.en.js dosyasındadır.
export function localizeMove(move) {
  if (getLanguage() === 'tr') return move;
  const [name, cue, mistake] = EXERCISES_EN[move.textId ?? move.id];
  return { ...move, name, cue, mistake };
}

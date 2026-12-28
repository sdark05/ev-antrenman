const STORAGE_KEY = 'ev-antrenman:language';
export const LOCALES = { tr: 'tr-TR', en: 'en-GB' };

// Kayıtlı seçim yoksa tarayıcısı Türkçe olana Türkçe, diğerlerine İngilizce açılır.
function detectLanguage() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved in LOCALES) return saved;
  } catch {
    // Depolama kapalıysa tarayıcı diline bakılır.
  }
  return globalThis.navigator?.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en';
}

let language = detectLanguage();
export const getLanguage = () => language;

export function setLanguage(next) {
  language = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Seçim yalnızca bu oturumda geçerli olur.
  }
}

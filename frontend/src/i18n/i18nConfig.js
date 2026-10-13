import enTranslations from './translations/en.json';
import hiTranslations from './translations/hi.json';
import mrTranslations from './translations/mr.json';

export const translations = {
  en: enTranslations,
  hi: hiTranslations,
  mr: mrTranslations
};

export const defaultLanguage = 'en';

export const availableLanguages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' }
];

export const getTranslation = (language, key) => {
  if (!key || typeof key !== 'string') return '';

  const resolve = (langObj, kStr) => {
    if (!langObj) return null;
    const keys = kStr.split('.');
    let val = langObj;
    for (const k of keys) {
      if (val && typeof val === 'object' && k in val) {
        val = val[k];
      } else {
        return null;
      }
    }
    return val;
  };

  // 1. Try current language
  const primary = resolve(translations[language], key);
  if (primary !== null && primary !== undefined) return primary;

  // 2. Fallback to English
  const fallback = resolve(translations['en'], key);
  if (fallback !== null && fallback !== undefined) return fallback;

  // 3. Fallback to key itself
  return key;
};

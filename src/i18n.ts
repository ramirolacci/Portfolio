import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './translations_en.json';
import es from './translations_es.json';

const STORAGE_KEY = 'portfolio_lang';

const detectInitialLanguage = (): 'es' | 'en' => {
  if (typeof window === 'undefined') return 'en';

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in restricted environments
  }

  const browserLang = (navigator.language || navigator.languages?.[0] || 'en').toLowerCase();
  return browserLang.startsWith('es') ? 'es' : 'en';
};

const initialLng = detectInitialLanguage();
if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLng;
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
  lng: initialLng,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', (lng) => {
  const normalized = lng.startsWith('es') ? 'es' : 'en';
  if (typeof document !== 'undefined') {
    document.documentElement.lang = normalized;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, normalized);
  } catch {
    // Ignore storage errors
  }
});

export default i18n;

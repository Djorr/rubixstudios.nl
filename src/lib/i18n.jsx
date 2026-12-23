import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { en } from '@/lib/locales/en';
import { nl } from '@/lib/locales/nl';

const DICTIONARIES = { en, nl };
export const LANGUAGES = ['en', 'nl'];
const DEFAULT_LANGUAGE = 'en';
const STORAGE_KEY = 'rubix-language';

const I18nContext = createContext(null);

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(stored)) return stored;
  } catch {
    // storage unavailable (private mode, blocked cookies) — fall back to default
  }
  return DEFAULT_LANGUAGE;
}

export function I18nProvider({ children }) {
  // Always start with DEFAULT_LANGUAGE during SSR and first client render to avoid hydration mismatch,
  // then immediately sync with stored user preference on mount.
  const [lang, setLang] = useState(DEFAULT_LANGUAGE);

  useEffect(() => {
    const stored = readStoredLanguage();
    if (stored !== DEFAULT_LANGUAGE) setLang(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const toggleLanguage = useCallback(() => {
    setLang((current) => (current === 'en' ? 'nl' : 'en'));
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLanguage,
      other: lang === 'en' ? 'nl' : 'en',
      t: DICTIONARIES[lang],
    }),
    [lang, toggleLanguage]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside an I18nProvider');
  return ctx;
}

/** Shorthand for components that only need the dictionary. */
export function useT() {
  return useI18n().t;
}

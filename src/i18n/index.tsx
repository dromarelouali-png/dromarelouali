import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { fr, type Dict } from './locales/fr';
import { en } from './locales/en';
import { ar } from './locales/ar';
import { es } from './locales/es';

export type Language = 'fr' | 'en' | 'ar' | 'es';

const dictionaries: Record<Language, Dict> = { fr, en, ar, es };

const STORAGE_KEY = 'dr-elouali-language';

const isLanguage = (value: string | null): value is Language =>
  value === 'fr' || value === 'en' || value === 'ar' || value === 'es';

const getInitialLanguage = (): Language => {
  if (typeof window === 'undefined') return 'fr';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return isLanguage(saved) ? saved : 'fr';
};

interface I18nContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Dict;
  dir: 'ltr' | 'rtl';
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  const dir: 'ltr' | 'rtl' = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      /* stockage indisponible : on ignore */
    }
  }, [language, dir]);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      setLanguage,
      t: dictionaries[language],
      dir,
    }),
    [language, dir],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

export type { Dict };

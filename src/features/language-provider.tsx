'use client';

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react';
import { Language, getInitialLanguage, setStoredLanguage } from '@/lib/i18n';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
const languageChangeEvent = 'portfolio-language-change';

function subscribeToLanguage(onChange: () => void) {
  window.addEventListener(languageChangeEvent, onChange);
  window.addEventListener('storage', onChange);

  return () => {
    window.removeEventListener(languageChangeEvent, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore<Language>(subscribeToLanguage, getInitialLanguage, () => 'en');

  const setLanguage = (lang: Language) => {
    setStoredLanguage(lang);
    window.dispatchEvent(new Event(languageChangeEvent));
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'kh' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
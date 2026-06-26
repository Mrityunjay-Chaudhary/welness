import React, { createContext, useState, useMemo } from 'react';
import translations from './i18n';

const LangContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('wellnest:lang') || 'en'; } catch { return 'en'; }
  });

  const setLanguage = (l) => {
    try { localStorage.setItem('wellnest:lang', l); } catch { /* ignore */ }
    setLang(l);
  };

  const t = useMemo(() => (key) => (translations[lang] && translations[lang][key]) || translations.en[key] || key, [lang]);

  return <LangContext.Provider value={{ lang, setLanguage, t }}>{children}</LangContext.Provider>;
}

export { LangContext };

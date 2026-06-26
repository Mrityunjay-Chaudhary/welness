import { useContext } from 'react';
import { LangContext } from './LanguageProvider';

export default function useTranslation() {
  return useContext(LangContext) || { lang: 'en', setLanguage: () => {}, t: (k) => k };
}

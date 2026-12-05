import React, { createContext, useContext, useState } from 'react';
import { COPY, Copy, Lang } from '../i18n/copy';
import { SITE_COPY, SiteCopy } from '../i18n/siteCopy';

interface LanguageValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Copy for the check workflow screens. */
  copy: Copy;
  /** Copy for the layout and marketing pages. */
  site: SiteCopy;
}

const LanguageContext = createContext<LanguageValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>('en');
  return (
    <LanguageContext.Provider value={{ lang, setLang, copy: COPY[lang], site: SITE_COPY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider');
  return value;
}

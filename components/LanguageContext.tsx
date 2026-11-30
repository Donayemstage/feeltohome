'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Locale, translations, getLocalizedAmenity, getLocalizedListing } from '@/lib/i18n';

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: typeof translations['fr'];
  localizeAmenity: (slug: string, originalNom: string) => string;
  localizeListing: <T extends { slug: string; nom: string; description: string; type: string; type_display?: string }>(listing: T) => T;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>('fr');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('feeltohome_locale') as Locale;
      if (saved && (saved === 'fr' || saved === 'en' || saved === 'de')) {
        setLocale(saved);
        if (typeof document !== 'undefined') {
          document.documentElement.lang = saved;
        }
      }
    } catch {
      // Ignore localStorage access restrictions if any
    }
  }, []);

  const changeLocale = (newLocale: Locale) => {
    setLocale(newLocale);
    try {
      localStorage.setItem('feeltohome_locale', newLocale);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = newLocale;
      }
    } catch {
      // Ignore
    }
  };

  const currentTranslations = translations[locale] || translations.fr;

  const localizeAmenity = (slug: string, originalNom: string) => {
    return getLocalizedAmenity(slug, originalNom, locale);
  };

  const localizeListing = <T extends { slug: string; nom: string; description: string; type: string; type_display?: string }>(listing: T): T => {
    return getLocalizedListing(listing, locale);
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale: changeLocale,
        t: currentTranslations,
        localizeAmenity,
        localizeListing,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

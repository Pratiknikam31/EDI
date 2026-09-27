import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultLanguage, availableLanguages, getTranslation } from '../i18n/i18nConfig';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Load from localStorage or use default
    const savedLanguage = localStorage.getItem('ayu_language');
    return savedLanguage || defaultLanguage;
  });

  useEffect(() => {
    // Save to localStorage whenever language changes
    localStorage.setItem('ayu_language', language);
  }, [language]);

  const changeLanguage = (newLanguage) => {
    if (availableLanguages.some(lang => lang.code === newLanguage)) {
      setLanguage(newLanguage);
    }
  };

  const t = (key) => {
    return getTranslation(language, key);
  };

  const value = {
    language,
    changeLanguage,
    t,
    availableLanguages
  };

  return (
    <LanguageContext.Provider value={value}>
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
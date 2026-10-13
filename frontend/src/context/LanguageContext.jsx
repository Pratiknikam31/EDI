import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { defaultLanguage, availableLanguages, getTranslation } from '../i18n/i18nConfig';

const LanguageContext = createContext();

// Helper to trigger full-DOM translation across the whole project via Google Translate engine
const syncDOMTranslation = (targetLang) => {
  if (typeof window === 'undefined') return;

  const domain = window.location.hostname;
  
  if (targetLang === 'en') {
    // Clear cookies for English
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${domain};`;
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${domain};`;
    document.cookie = 'googtrans=/en/en; path=/;';
    document.cookie = `googtrans=/en/en; path=/; domain=${domain};`;
    document.cookie = `googtrans=/en/en; path=/; domain=.${domain};`;
  } else {
    const val = `/en/${targetLang}`;
    document.cookie = `googtrans=${val}; path=/;`;
    document.cookie = `googtrans=${val}; path=/; domain=${domain};`;
    document.cookie = `googtrans=${val}; path=/; domain=.${domain};`;
  }

  const triggerCombo = () => {
    const select = document.querySelector('.goog-te-combo');
    if (select) {
      if (select.value !== targetLang) {
        select.value = targetLang;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
      return true;
    }
    return false;
  };

  if (!triggerCombo()) {
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      if (triggerCombo() || attempts > 25) {
        clearInterval(interval);
      }
    }, 200);
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('ayu_language');
    return saved || defaultLanguage;
  });

  // Apply on mount if non-English
  useEffect(() => {
    const saved = localStorage.getItem('ayu_language');
    if (saved && saved !== 'en') {
      syncDOMTranslation(saved);
    }
  }, []);

  const changeLanguage = (newLanguage) => {
    if (availableLanguages.some(lang => lang.code === newLanguage)) {
      const prev = language;
      setLanguage(newLanguage);
      localStorage.setItem('ayu_language', newLanguage);
      syncDOMTranslation(newLanguage);

      // When returning to English from Hindi/Marathi, reload guarantees a clean original English DOM
      if (newLanguage === 'en' && prev !== 'en') {
        setTimeout(() => {
          window.location.reload();
        }, 150);
      }
    }
  };

  const t = useCallback((key) => {
    return getTranslation(language, key);
  }, [language]);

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

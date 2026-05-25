import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import en from './en';
import hi from './hi';

const translations = { en, hi };
const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('en');

  useEffect(() => {
    AsyncStorage.getItem('eldercare_lang').then(v => { if (v) setLangState(v); });
  }, []);

  const setLang = useCallback(async (l) => {
    setLangState(l);
    await AsyncStorage.setItem('eldercare_lang', l);
  }, []);

  const t = useCallback((key) => {
    return translations[lang]?.[key] ?? translations.en?.[key] ?? key;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

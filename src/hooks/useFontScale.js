import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fontScales, getScaledSize } from '../theme/typography';

const FontScaleContext = createContext();

export function FontScaleProvider({ children }) {
  const [fontScale, setFontScaleState] = useState('normal');

  useEffect(() => {
    AsyncStorage.getItem('eldercare_fontscale').then(v => { if (v) setFontScaleState(v); });
  }, []);

  const setFontScale = useCallback(async (scale) => {
    setFontScaleState(scale);
    await AsyncStorage.setItem('eldercare_fontscale', scale);
  }, []);

  const scaledSize = useCallback((base) => {
    return getScaledSize(base, fontScale);
  }, [fontScale]);

  const multiplier = fontScales[fontScale] || 1;

  return (
    <FontScaleContext.Provider value={{ fontScale, setFontScale, scaledSize, multiplier }}>
      {children}
    </FontScaleContext.Provider>
  );
}

export function useFontScale() {
  const ctx = useContext(FontScaleContext);
  if (!ctx) {
    throw new Error('useFontScale must be used within FontScaleProvider');
  }
  return ctx;
}

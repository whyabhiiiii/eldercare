import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AccessibilityInfo } from 'react-native';

const AccessibilityContext = createContext();

export function AccessibilityProvider({ children }) {
  const [autoRead, setAutoRead] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [largeTouch, setLargeTouch] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [screenReaderEnabled, setScreenReaderEnabled] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('eldercare_a11y').then(v => {
      if (v) {
        try {
          const prefs = JSON.parse(v);
          setAutoRead(!!prefs.autoRead);
          setHighContrast(!!prefs.highContrast);
          setLargeTouch(!!prefs.largeTouch);
          setReduceMotion(!!prefs.reduceMotion);
        } catch (e) {}
      }
    });

    AccessibilityInfo.isScreenReaderEnabled().then(setScreenReaderEnabled);
    const sub = AccessibilityInfo.addEventListener('screenReaderChanged', setScreenReaderEnabled);
    return () => sub?.remove?.();
  }, []);

  const save = useCallback(async (prefs) => {
    await AsyncStorage.setItem('eldercare_a11y', JSON.stringify(prefs));
  }, []);

  const toggle = useCallback((key) => {
    switch (key) {
      case 'autoRead':
        setAutoRead(prev => {
          const val = !prev;
          save({ autoRead: val, highContrast, largeTouch, reduceMotion });
          return val;
        });
        break;
      case 'highContrast':
        setHighContrast(prev => {
          const val = !prev;
          save({ autoRead, highContrast: val, largeTouch, reduceMotion });
          return val;
        });
        break;
      case 'largeTouch':
        setLargeTouch(prev => {
          const val = !prev;
          save({ autoRead, highContrast, largeTouch: val, reduceMotion });
          return val;
        });
        break;
      case 'reduceMotion':
        setReduceMotion(prev => {
          const val = !prev;
          save({ autoRead, highContrast, largeTouch, reduceMotion: val });
          return val;
        });
        break;
    }
  }, [autoRead, highContrast, largeTouch, reduceMotion, save]);

  const shouldAnimate = !reduceMotion && !screenReaderEnabled;

  const value = {
    autoRead, highContrast, largeTouch, reduceMotion,
    screenReaderEnabled, shouldAnimate, toggle,
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return ctx;
}

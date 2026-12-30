import React, { useState, useEffect } from 'react';
import { Platform, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Outfit_400Regular, Outfit_500Medium, Outfit_600SemiBold, Outfit_700Bold, Outfit_800ExtraBold } from '@expo-google-fonts/outfit';
import { NotoSansDevanagari_400Regular, NotoSansDevanagari_700Bold } from '@expo-google-fonts/noto-sans-devanagari';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { LanguageProvider } from './src/i18n';
import { AccessibilityProvider } from './src/hooks/useAccessibility';
import { FontScaleProvider } from './src/hooks/useFontScale';
import { ToastProvider } from './src/components/ToastManager';
import AppLoader from './src/components/AppLoader';
import RootNavigator from './src/navigation/RootNavigator';

// Web can paint immediately with fallback fonts. Only native builds need a splash.
const nativeSplash = Platform.OS !== 'web';
if (nativeSplash) SplashScreen.preventAutoHideAsync().catch(console.warn);

export default function App() {
  const [timedOut, setTimedOut] = useState(false);
  const [fontsLoaded, fontError] = useFonts({
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
    NotoSansDevanagari_400Regular,
    NotoSansDevanagari_700Bold,
  });

  const ready = !nativeSplash || fontsLoaded || Boolean(fontError) || timedOut;

  useEffect(() => {
    if (!nativeSplash) return;
    if (ready) {
      SplashScreen.hideAsync().catch(console.warn);
      return;
    }
    const timeout = setTimeout(() => setTimedOut(true), 3000);
    return () => clearTimeout(timeout);
  }, [ready]);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <LanguageProvider>
          <AccessibilityProvider>
            <FontScaleProvider>
              <ToastProvider>
                <StatusBar barStyle="light-content" backgroundColor="#F57C00" />
                {ready ? <RootNavigator /> : <AppLoader />}
              </ToastProvider>
            </FontScaleProvider>
          </AccessibilityProvider>
        </LanguageProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});

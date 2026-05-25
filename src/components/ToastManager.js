import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay, runOnJS } from 'react-native-reanimated';
import { colors } from '../theme/colors';
import { spacing, radii, shadow } from '../theme/spacing';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const showToast = useCallback((message, icon = '✅') => {
    const id = ++idRef.current;
    setToasts(prev => [...prev, { id, message, icon }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

function ToastContainer({ toasts }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { top: insets.top + 10 }]} pointerEvents="none">
      {toasts.map(toast => <ToastItem key={toast.id} {...toast} />)}
    </View>
  );
}

function ToastItem({ message, icon }) {
  const translateY = useSharedValue(-60);
  const opacity = useSharedValue(0);

  useEffect(() => {
    translateY.value = withTiming(0, { duration: 300 });
    opacity.value = withTiming(1, { duration: 300 });
    // Auto fade out
    setTimeout(() => {
      translateY.value = withTiming(-40, { duration: 250 });
      opacity.value = withTiming(0, { duration: 250 });
    }, 3000);
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.toast, shadow.lg, style]}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.text} numberOfLines={2}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 16, right: 16,
    zIndex: 9999,
    alignItems: 'center',
  },
  toast: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.success,
    maxWidth: 400,
    width: '100%',
  },
  icon: { fontSize: 20 },
  text: { fontFamily: 'Outfit_500Medium', fontSize: 13, color: colors.neutral[800], flex: 1 },
});

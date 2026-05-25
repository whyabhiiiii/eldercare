import { useCallback } from 'react';
import * as Haptics from 'expo-haptics';

export function useHaptic() {
  const haptic = useCallback((style = 'medium') => {
    try {
      switch (style) {
        case 'light': Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); break;
        case 'medium': Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); break;
        case 'heavy': Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); break;
        case 'success': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); break;
        case 'error': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); break;
        case 'selection': Haptics.selectionAsync(); break;
        default: Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }
    } catch (e) { /* haptics not available */ }
  }, []);

  return { haptic };
}

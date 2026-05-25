import { useEffect } from 'react';
import { useSharedValue, useAnimatedStyle, withTiming, withDelay, withSpring, Easing } from 'react-native-reanimated';

export function useAnimatedMount({ delay = 0, translateY = 30, shouldAnimate = true } = {}) {
  const opacity = useSharedValue(shouldAnimate ? 0 : 1);
  const transY = useSharedValue(shouldAnimate ? translateY : 0);

  useEffect(() => {
    if (!shouldAnimate) return;
    opacity.value = withDelay(delay, withTiming(1, { duration: 400, easing: Easing.out(Easing.cubic) }));
    transY.value = withDelay(delay, withTiming(0, { duration: 400, easing: Easing.out(Easing.cubic) }));
  }, [shouldAnimate]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: transY.value }],
  }));

  return animatedStyle;
}

export function useStaggeredMount({ index = 0, staggerMs = 80, shouldAnimate = true } = {}) {
  return useAnimatedMount({ delay: index * staggerMs, translateY: 30, shouldAnimate });
}

export function usePulse({ shouldAnimate = true, min = 0.9, max = 1.1, duration = 1500 } = {}) {
  const scale = useSharedValue(1);

  useEffect(() => {
    if (!shouldAnimate) return;
    const animate = () => {
      scale.value = withTiming(max, { duration: duration / 2 }, () => {
        scale.value = withTiming(min, { duration: duration / 2 });
      });
    };
    animate();
    const interval = setInterval(animate, duration);
    return () => clearInterval(interval);
  }, [shouldAnimate]);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return animatedStyle;
}

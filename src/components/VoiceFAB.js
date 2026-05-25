import React, { useEffect } from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence, withDelay } from 'react-native-reanimated';
import { useHaptic } from '../hooks/useHaptic';
import { colors } from '../theme/colors';

export default function VoiceFAB({ onPress, isListening = false, label, shouldAnimate = true }) {
  const { haptic } = useHaptic();
  const breatheScale = useSharedValue(1);
  const ring1 = useSharedValue(0);
  const ring2 = useSharedValue(0);
  const ring3 = useSharedValue(0);

  useEffect(() => {
    if (shouldAnimate && !isListening) {
      breatheScale.value = withRepeat(
        withSequence(withTiming(1.06, { duration: 1500 }), withTiming(1, { duration: 1500 })),
        -1, true
      );
    }
  }, [shouldAnimate, isListening]);

  useEffect(() => {
    if (isListening && shouldAnimate) {
      const animate = (sv, d) => {
        sv.value = withRepeat(
          withDelay(d, withSequence(
            withTiming(1, { duration: 800 }),
            withTiming(0, { duration: 400 })
          )), -1, false
        );
      };
      animate(ring1, 0);
      animate(ring2, 300);
      animate(ring3, 600);
    } else {
      ring1.value = 0;
      ring2.value = 0;
      ring3.value = 0;
    }
  }, [isListening, shouldAnimate]);

  const fabStyle = useAnimatedStyle(() => ({
    transform: [{ scale: breatheScale.value }],
  }));

  // Each ring style must be a separate useAnimatedStyle call (Rules of Hooks)
  const r1Style = useAnimatedStyle(() => ({
    opacity: 1 - ring1.value,
    transform: [{ scale: 1 + ring1.value * 0.6 }],
  }));

  const r2Style = useAnimatedStyle(() => ({
    opacity: 1 - ring2.value,
    transform: [{ scale: 1 + ring2.value * 0.6 }],
  }));

  const r3Style = useAnimatedStyle(() => ({
    opacity: 1 - ring3.value,
    transform: [{ scale: 1 + ring3.value * 0.6 }],
  }));

  return (
    <View style={styles.container}>
      {isListening && (
        <>
          <Animated.View style={[styles.ring, r1Style]} />
          <Animated.View style={[styles.ring, r2Style]} />
          <Animated.View style={[styles.ring, r3Style]} />
        </>
      )}
      <Animated.View style={fabStyle}>
        <Pressable
          style={[styles.fab, isListening && styles.fabListening]}
          onPress={() => { haptic('medium'); onPress?.(); }}
          accessibilityLabel={label || 'Voice Assistant'}
          accessibilityRole="button"
          accessibilityHint="Opens voice assistant"
        >
          <Text style={styles.icon}>🎙️</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 96,
    right: 16,
    width: 64, height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 900,
  },
  ring: {
    position: 'absolute',
    width: 64, height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: colors.secondary[400],
  },
  fab: {
    width: 64, height: 64,
    borderRadius: 32,
    backgroundColor: colors.secondary[500],
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.secondary[500],
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  fabListening: {
    backgroundColor: colors.danger,
    shadowColor: colors.danger,
  },
  icon: { fontSize: 28 },
});

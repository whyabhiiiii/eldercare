import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { colors } from '../theme/colors';

export default function AppLoader({ visible = true }) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 600 }),
        withTiming(0.9, { duration: 600 })
      ), -1, true
    );
  }, []);

  useEffect(() => {
    if (!visible) {
      opacity.value = withTiming(0, { duration: 500 });
    }
  }, [visible]);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (!visible) return null;

  return (
    <Animated.View style={[styles.overlay, containerStyle]}>
      <Animated.View style={[styles.pulse, pulseStyle]}>
        <Text style={styles.emoji}>🏥</Text>
      </Animated.View>
      <Text style={styles.text}>Loading ElderCare...</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.primary[50],
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 99999,
  },
  pulse: {
    width: 80, height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 40 },
  text: {
    marginTop: 24,
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 20,
    color: colors.neutral[800],
  },
});

import React, { useEffect } from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, withSequence } from 'react-native-reanimated';
import { useHaptic } from '../hooks/useHaptic';
import { colors } from '../theme/colors';
import { shadow } from '../theme/spacing';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function EmergencyButton({ title, subtitle, onPress, shouldAnimate = true }) {
  const { haptic } = useHaptic();
  const glowScale = useSharedValue(1);
  const iconScale = useSharedValue(1);

  useEffect(() => {
    if (!shouldAnimate) return;
    glowScale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 750 }),
        withTiming(1, { duration: 750 })
      ), -1, true
    );
    iconScale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 750 }),
        withTiming(1, { duration: 750 })
      ), -1, true
    );
  }, [shouldAnimate]);

  const glowStyle = useAnimatedStyle(() => ({ transform: [{ scale: glowScale.value }] }));
  const iconAnim = useAnimatedStyle(() => ({ transform: [{ scale: iconScale.value }] }));

  return (
    <AnimatedPressable
      style={[styles.banner, shadow.md, glowStyle]}
      onPress={() => { haptic('error'); onPress?.(); }}
      accessibilityLabel={`${title}. ${subtitle}`}
      accessibilityRole="button"
      accessibilityHint="Calls emergency services"
    >
      <Animated.View style={[styles.iconCircle, iconAnim]}>
        <Text style={styles.icon}>🚑</Text>
      </Animated.View>
      <View style={styles.textWrap}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#FFEBEE',
    borderWidth: 2,
    borderColor: '#EF5350',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  iconCircle: {
    width: 48, height: 48,
    borderRadius: 24,
    backgroundColor: '#F44336',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 24 },
  textWrap: { flex: 1 },
  title: { fontFamily: 'Outfit_700Bold', fontSize: 16, color: '#C62828' },
  subtitle: { fontFamily: 'Outfit_400Regular', fontSize: 12, color: '#D32F2F' },
});

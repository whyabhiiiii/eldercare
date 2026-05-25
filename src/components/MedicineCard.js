import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { useHaptic } from '../hooks/useHaptic';
import { colors } from '../theme/colors';
import { spacing, radii, shadow } from '../theme/spacing';

export default function MedicineCard({ name, dosage, time, period, taken: initialTaken, index = 0, onToggle, scaledSize, shouldAnimate = true, highContrast = false, largeTouch = false }) {
  const [taken, setTaken] = useState(initialTaken);
  const { haptic } = useHaptic();
  const slideX = useSharedValue(shouldAnimate ? -60 : 0);
  const opacity = useSharedValue(shouldAnimate ? 0 : 1);
  const checkScale = useSharedValue(taken ? 1 : 0);

  const hc = highContrast;
  const lt = largeTouch;

  React.useEffect(() => {
    if (shouldAnimate) {
      const delay = index * 100;
      setTimeout(() => {
        slideX.value = withTiming(0, { duration: 350 });
        opacity.value = withTiming(1, { duration: 350 });
      }, delay);
    }
  }, [shouldAnimate]);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: slideX.value }],
    opacity: opacity.value,
  }));

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  const handleToggle = () => {
    const newVal = !taken;
    setTaken(newVal);
    if (newVal) {
      haptic('success');
      checkScale.value = withSpring(1, { damping: 8, stiffness: 300 });
    } else {
      haptic('light');
      checkScale.value = withTiming(0, { duration: 150 });
    }
    onToggle?.(newVal);
  };

  return (
    <Animated.View style={[styles.card, shadow.card, cardStyle, hc && styles.cardHC, lt && { padding: spacing.xl }]}>
      <View style={[styles.timeWrap, hc && { backgroundColor: '#2a2a2a' }]}>
        <Text style={[styles.timeValue, { fontSize: scaledSize?.(18) ?? 18 }, hc && { color: colors.primary[400] }]}>{time}</Text>
        <Text style={[styles.timePeriod, { fontSize: scaledSize?.(11) ?? 11 }, hc && { color: colors.primary[300] }]}>{period}</Text>
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, { fontSize: scaledSize?.(16) ?? 16 }, hc && { color: '#fff' }]}>{name}</Text>
        <Text style={[styles.dosage, { fontSize: scaledSize?.(12) ?? 12 }, hc && { color: '#ccc' }]}>{dosage}</Text>
      </View>
      <Pressable
        style={[styles.checkBtn, taken && styles.checkBtnTaken, lt && styles.checkBtnLarge, hc && !taken && { borderColor: '#666' }]}
        onPress={handleToggle}
        accessibilityLabel={taken ? `Taken: ${name}` : `Mark ${name} as taken`}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: taken }}
        hitSlop={10}
      >
        {taken && (
          <Animated.Text style={[styles.checkmark, checkStyle]}>✓</Animated.Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.success,
    marginBottom: spacing.md,
  },
  cardHC: {
    backgroundColor: '#1e1e1e',
    borderLeftColor: colors.primary[500],
  },
  timeWrap: {
    backgroundColor: colors.primary[50],
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    alignItems: 'center',
    minWidth: 56,
  },
  timeValue: { fontFamily: 'Outfit_700Bold', color: colors.primary[700] },
  timePeriod: { fontFamily: 'Outfit_600SemiBold', color: colors.primary[600] },
  info: { flex: 1 },
  name: { fontFamily: 'Outfit_600SemiBold', color: colors.neutral[800] },
  dosage: { fontFamily: 'Outfit_400Regular', color: colors.neutral[500], marginTop: 2 },
  checkBtn: {
    width: 48, height: 48,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: colors.neutral[300],
    backgroundColor: colors.surface.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBtnLarge: {
    width: 60, height: 60,
    borderRadius: 30,
  },
  checkBtnTaken: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  checkmark: { color: 'white', fontSize: 22, fontWeight: '700' },
});

import React from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import Animated from 'react-native-reanimated';
import { useStaggeredMount } from '../hooks/useAnimatedMount';
import { useHaptic } from '../hooks/useHaptic';
import { colors, cardAccents } from '../theme/colors';
import { spacing, radii, shadow } from '../theme/spacing';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = (SCREEN_WIDTH - spacing.lg * 2 - spacing.sm * 2) / 3;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function FeatureCard({ icon, label, sublabel, serviceKey, index = 0, onPress, scaledSize, shouldAnimate = true, highContrast = false, largeTouch = false }) {
  const staggerStyle = useStaggeredMount({ index, shouldAnimate });
  const { haptic } = useHaptic();
  const accent = cardAccents[serviceKey] || cardAccents.appointment;

  const handlePress = () => {
    haptic('medium');
    onPress?.(serviceKey);
  };

  const hc = highContrast;
  const lt = largeTouch;

  return (
    <AnimatedPressable
      style={[styles.card, shadow.card, staggerStyle, hc && styles.cardHC]}
      onPress={handlePress}
      accessibilityLabel={`${label}. ${sublabel}`}
      accessibilityRole="button"
      accessibilityHint={`Opens ${label}`}
      android_ripple={{ color: accent.bg }}
    >
      {({ pressed }) => (
        <View style={[styles.inner, pressed && styles.pressed, lt && styles.innerLarge]}>
          <View style={[styles.accentBar, { backgroundColor: accent.accent }]} />
          <View style={[styles.iconWrap, { backgroundColor: hc ? '#2a2a2a' : accent.bg }, lt && styles.iconWrapLarge]}>
            <Text style={[styles.iconText, { fontSize: lt ? 36 : (scaledSize?.(28) ?? 28) }]}>{icon}</Text>
          </View>
          <Text style={[styles.label, { fontSize: scaledSize?.(14) ?? 14 }, hc && { color: '#FFFFFF' }]} numberOfLines={2}>{label}</Text>
          <Text style={[styles.sublabel, { fontSize: scaledSize?.(11) ?? 11 }, hc && { color: '#CCCCCC' }]} numberOfLines={1}>{sublabel}</Text>
        </View>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    overflow: 'hidden',
    width: CARD_WIDTH,
  },
  cardHC: {
    backgroundColor: '#1e1e1e',
    borderWidth: 2,
    borderColor: '#555555',
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.sm,
    minHeight: 140,
    gap: spacing.sm,
  },
  innerLarge: {
    paddingVertical: spacing.xxl,
    minHeight: 170,
    gap: spacing.md,
  },
  pressed: {
    transform: [{ scale: 0.94 }],
    opacity: 0.85,
  },
  accentBar: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: 4,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
  },
  iconWrap: {
    width: 56, height: 56,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapLarge: {
    width: 72, height: 72,
    borderRadius: radii.lg,
  },
  iconText: { fontSize: 28 },
  label: {
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 14,
    color: colors.neutral[800],
    textAlign: 'center',
  },
  sublabel: {
    fontFamily: 'Outfit_400Regular',
    fontSize: 11,
    color: colors.neutral[500],
    textAlign: 'center',
  },
});

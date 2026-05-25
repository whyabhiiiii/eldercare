import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHaptic } from '../hooks/useHaptic';
import { useAccessibility } from '../hooks/useAccessibility';
import { useFontScale } from '../hooks/useFontScale';
import { colors } from '../theme/colors';
import { shadow } from '../theme/spacing';

const tabs = [
  { key: 'Home', icon: '🏠', route: 'HomeScreen' },
  { key: 'Booking', icon: '📅', route: 'AppointmentScreen' },
  { key: 'Medicine', icon: '💊', route: 'MedicineScreen' },
  { key: 'Profile', icon: '👤', route: 'ProfileScreen' },
];

export default function BottomTabBar({ state, descriptors, navigation, labels }) {
  const insets = useSafeAreaInsets();
  const { haptic } = useHaptic();
  const { highContrast, largeTouch } = useAccessibility();
  const { scaledSize } = useFontScale();

  return (
    <View style={[styles.bar, shadow.lg, { paddingBottom: insets.bottom + 4 }, highContrast && styles.barHC]}>
      {state.routes.map((route, index) => {
        const tab = tabs[index] || tabs[0];
        const isFocused = state.index === index;
        const labelText = labels?.[index] || tab.key;

        return (
          <TabItem
            key={route.key}
            icon={tab.icon}
            label={labelText}
            focused={isFocused}
            highContrast={highContrast}
            largeTouch={largeTouch}
            scaledSize={scaledSize}
            onPress={() => {
              haptic('light');
              if (!isFocused) navigation.navigate(route.name);
            }}
          />
        );
      })}
    </View>
  );
}

function TabItem({ icon, label, focused, onPress, highContrast, largeTouch, scaledSize }) {
  const translateY = useSharedValue(0);

  React.useEffect(() => {
    translateY.value = focused ? withSpring(-4, { damping: 10 }) : withSpring(0);
  }, [focused]);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Pressable
      style={[styles.tab, largeTouch && { minHeight: 64 }]}
      onPress={onPress}
      accessibilityLabel={label}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
    >
      <Animated.View style={iconStyle}>
        <Text style={[styles.tabIcon, { fontSize: largeTouch ? 30 : 24 }]}>{icon}</Text>
      </Animated.View>
      {focused && <View style={styles.indicator} />}
      <Text style={[
        styles.tabLabel,
        focused && styles.tabLabelActive,
        highContrast && { color: focused ? colors.primary[400] : '#aaa' },
        { fontSize: scaledSize(10) },
      ]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface.card,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[200],
    paddingTop: 6,
  },
  barHC: {
    backgroundColor: '#111',
    borderTopColor: '#444',
    borderTopWidth: 2,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
    paddingVertical: 4,
    minHeight: 50,
    position: 'relative',
  },
  tabIcon: { fontSize: 24 },
  tabLabel: {
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 10,
    color: colors.neutral[500],
  },
  tabLabelActive: { color: colors.primary[600] },
  indicator: {
    position: 'absolute',
    top: -1,
    width: 28,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.primary[500],
  },
});

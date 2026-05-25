import React from 'react';
import { View, Text, StyleSheet, Pressable, Switch, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '../i18n';
import { colors } from '../theme/colors';
import { spacing, radii } from '../theme/spacing';

export default function AccessibilityPanel({ visible, onClose, accessibility, fontScale, setFontScale }) {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();

  if (!visible) return null;

  const toggleItems = [
    { key: 'autoRead', label: t('a11y_auto_read'), desc: t('a11y_auto_read_desc'), value: accessibility.autoRead },
    { key: 'highContrast', label: t('a11y_high_contrast'), desc: t('a11y_high_contrast_desc'), value: accessibility.highContrast },
    { key: 'largeTouch', label: t('a11y_large_touch'), desc: t('a11y_large_touch_desc'), value: accessibility.largeTouch },
    { key: 'reduceMotion', label: t('a11y_reduce_motion'), desc: t('a11y_reduce_motion_desc'), value: accessibility.reduceMotion },
  ];

  return (
    <View style={StyleSheet.absoluteFill}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={[styles.panel, { paddingTop: insets.top + 16 }]}>
        <View style={styles.header}>
          <Text style={styles.title}>☰ {t('a11y_title')}</Text>
          <Pressable onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close accessibility panel">
            <Text style={styles.closeText}>✕</Text>
          </Pressable>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {toggleItems.map(item => (
            <View key={item.key} style={styles.row}>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>{item.label}</Text>
                <Text style={styles.rowDesc}>{item.desc}</Text>
              </View>
              <Switch
                value={item.value}
                onValueChange={() => accessibility.toggle(item.key)}
                trackColor={{ false: colors.neutral[300], true: colors.primary[400] }}
                thumbColor={item.value ? colors.primary[600] : colors.neutral[0]}
                accessibilityLabel={item.label}
              />
            </View>
          ))}

          <Text style={[styles.rowLabel, { marginTop: 20, marginBottom: 8 }]}>{t('a11y_font_size')}</Text>
          <View style={styles.fontRow}>
            {['normal', 'large', 'xlarge'].map(size => (
              <Pressable
                key={size}
                style={[styles.fontOption, fontScale === size && styles.fontOptionActive]}
                onPress={() => setFontScale(size)}
                accessibilityLabel={`${size} font size`}
                accessibilityRole="radio"
                accessibilityState={{ selected: fontScale === size }}
              >
                <Text style={[
                  styles.fontOptionText,
                  { fontSize: size === 'normal' ? 14 : size === 'large' ? 18 : 22 },
                  fontScale === size && styles.fontOptionTextActive,
                ]}>A</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  panel: {
    position: 'absolute',
    right: 0, top: 0, bottom: 0,
    width: 300,
    backgroundColor: colors.surface.card,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: -4, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  title: { fontFamily: 'Outfit_700Bold', fontSize: 22, color: colors.neutral[900] },
  closeBtn: {
    width: 40, height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: { fontSize: 18, color: colors.neutral[700] },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[200],
  },
  rowText: { flex: 1, marginRight: spacing.md },
  rowLabel: { fontFamily: 'Outfit_500Medium', fontSize: 16, color: colors.neutral[800] },
  rowDesc: { fontFamily: 'Outfit_400Regular', fontSize: 12, color: colors.neutral[500], marginTop: 2 },
  fontRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  fontOption: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.neutral[200],
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontOptionActive: {
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[50],
  },
  fontOptionText: { fontFamily: 'Outfit_700Bold', color: colors.neutral[600] },
  fontOptionTextActive: { color: colors.primary[700] },
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '../i18n';
import { useFontScale } from '../hooks/useFontScale';
import { useAccessibility } from '../hooks/useAccessibility';
import { useHaptic } from '../hooks/useHaptic';
import { useToast } from '../components/ToastManager';
import AccessibilityPanel from '../components/AccessibilityPanel';
import { colors } from '../theme/colors';
import { spacing, radii, shadow } from '../theme/spacing';

const settingsItems = [
  { icon: '🌐', key: 'settings_language', bgColor: colors.primary[50] },
  { icon: '🔤', key: 'settings_fontsize', bgColor: colors.infoLight },
  { icon: '🔊', key: 'settings_voice', bgColor: colors.secondary[50] },
  { icon: '👨‍👩‍👧', key: 'settings_family', bgColor: colors.warningLight },
  { icon: '☰', key: 'settings_accessibility', bgColor: '#F3E5F5' },
  { icon: '❓', key: 'settings_help', bgColor: colors.dangerLight },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { t, lang, setLang } = useLanguage();
  const { scaledSize, fontScale, setFontScale } = useFontScale();
  const accessibility = useAccessibility();
  const { haptic } = useHaptic();
  const { showToast } = useToast();
  const [a11yOpen, setA11yOpen] = useState(false);

  const hc = accessibility.highContrast;
  const lt = accessibility.largeTouch;

  const handleSetting = (key) => {
    haptic('light');
    if (key === 'settings_accessibility') {
      setA11yOpen(true);
    } else if (key === 'settings_language') {
      setLang(lang === 'en' ? 'hi' : 'en');
      showToast(lang === 'en' ? 'भाषा बदलकर हिंदी हो गई' : 'Language changed to English', '🌐');
    } else {
      showToast(t(key), '⚙️');
    }
  };

  return (
    <View style={[styles.container, hc && styles.containerHC]}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }, hc && styles.headerHC]}>
        <View style={{ width: 44 }} />
        <View>
          <Text style={[styles.title, { fontSize: scaledSize(22) }]}>{t('profile_title')}</Text>
          <Text style={[styles.subtitle, { fontSize: scaledSize(12) }]}>{t('profile_subtitle')}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120, paddingTop: spacing.xl }}>
        {/* Avatar */}
        <View style={styles.avatarWrap}>
          <View style={[styles.avatar, hc && { backgroundColor: '#2a2a2a', borderColor: colors.primary[500] }]}>
            <Text style={{ fontSize: 36 }}>👤</Text>
          </View>
          <Text style={[styles.name, { fontSize: scaledSize(22) }, hc && { color: '#fff' }]}>Ramesh Kumar</Text>
        </View>

        {/* Settings */}
        <View style={styles.settingsWrap}>
          {settingsItems.map((item) => (
            <Pressable
              key={item.key}
              style={[styles.settingRow, shadow.sm, hc && styles.settingRowHC, lt && { padding: spacing.xl, minHeight: 72 }]}
              onPress={() => handleSetting(item.key)}
              accessibilityLabel={t(item.key)}
              accessibilityRole="button"
            >
              <View style={[styles.settingIcon, { backgroundColor: hc ? '#2a2a2a' : item.bgColor }, lt && { width: 52, height: 52, borderRadius: radii.md }]}>
                <Text style={{ fontSize: lt ? 26 : 20 }}>{item.icon}</Text>
              </View>
              <Text style={[styles.settingText, { fontSize: scaledSize(14) }, hc && { color: '#fff' }]}>{t(item.key)}</Text>
              <Text style={[styles.settingArrow, hc && { color: '#888' }]}>→</Text>
            </Pressable>
          ))}
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={[styles.appInfoText, hc && { color: '#888' }]}>ElderCare v1.0.0</Text>
          <Text style={[styles.appInfoText, hc && { color: '#888' }]}>Made with ❤️ for everyone</Text>
        </View>
      </ScrollView>

      <AccessibilityPanel
        visible={a11yOpen}
        onClose={() => setA11yOpen(false)}
        accessibility={accessibility}
        fontScale={fontScale}
        setFontScale={setFontScale}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface.bg },
  containerHC: { backgroundColor: '#111111' },
  header: {
    backgroundColor: colors.primary[700], paddingHorizontal: spacing.lg, paddingBottom: spacing.md,
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
  },
  headerHC: { backgroundColor: '#000', borderBottomWidth: 2, borderBottomColor: colors.primary[500] },
  title: { fontFamily: 'Outfit_700Bold', color: '#fff' },
  subtitle: { fontFamily: 'Outfit_400Regular', color: 'rgba(255,255,255,0.8)' },
  avatarWrap: { alignItems: 'center', marginBottom: spacing.xxl },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: colors.primary[100],
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: colors.primary[300],
    marginBottom: spacing.md,
  },
  name: { fontFamily: 'Outfit_700Bold', color: colors.neutral[900] },
  settingsWrap: { paddingHorizontal: spacing.lg },
  settingRow: {
    backgroundColor: '#fff', borderRadius: radii.lg,
    padding: spacing.lg, flexDirection: 'row', alignItems: 'center',
    gap: spacing.md, marginBottom: spacing.sm, minHeight: 60,
  },
  settingRowHC: { backgroundColor: '#1e1e1e', borderWidth: 1, borderColor: '#333' },
  settingIcon: {
    width: 44, height: 44, borderRadius: radii.sm,
    alignItems: 'center', justifyContent: 'center',
  },
  settingText: { fontFamily: 'Outfit_600SemiBold', color: colors.neutral[800], flex: 1 },
  settingArrow: { fontSize: 18, color: colors.neutral[400] },
  appInfo: { alignItems: 'center', marginTop: spacing.xxl, paddingVertical: spacing.xl },
  appInfoText: { fontFamily: 'Outfit_400Regular', fontSize: 12, color: colors.neutral[400] },
});

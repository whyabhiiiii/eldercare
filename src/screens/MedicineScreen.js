import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '../i18n';
import { useFontScale } from '../hooks/useFontScale';
import { useAccessibility } from '../hooks/useAccessibility';
import { useHaptic } from '../hooks/useHaptic';
import { useToast } from '../components/ToastManager';
import MedicineCard from '../components/MedicineCard';
import { colors } from '../theme/colors';
import { spacing, radii, shadow } from '../theme/spacing';
import * as Speech from 'expo-speech';

const initialMedicines = [
  { id: '1', name: 'Metformin', nameHi: 'मेटफॉर्मिन', dosage: '1 tablet after breakfast', dosageHi: 'नाश्ते के बाद 1 गोली', time: '8:00', period: 'AM', taken: false },
  { id: '2', name: 'Amlodipine', nameHi: 'अम्लोडिपिन', dosage: '1 tablet with lunch', dosageHi: 'दोपहर के खाने के साथ 1 गोली', time: '1:00', period: 'PM', taken: false },
  { id: '3', name: 'Calcium + D3', nameHi: 'कैल्शियम + D3', dosage: '1 tablet after dinner', dosageHi: 'रात के खाने के बाद 1 गोली', time: '9:00', period: 'PM', taken: false },
  { id: '4', name: 'Eye Drops', nameHi: 'आँखों की बूंदे', dosage: '2 drops in each eye', dosageHi: 'हर आँख में 2 बूंद', time: '10:00', period: 'PM', taken: false },
];

export default function MedicineScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { t, lang } = useLanguage();
  const { scaledSize } = useFontScale();
  const accessibility = useAccessibility();
  const { haptic } = useHaptic();
  const { showToast } = useToast();
  const [medicines, setMedicines] = useState(initialMedicines);
  const [refreshing, setRefreshing] = useState(false);

  const hc = accessibility.highContrast;
  const lt = accessibility.largeTouch;

  useEffect(() => {
    if (accessibility.autoRead) {
      setTimeout(() => {
        Speech.speak(t('med_title') + '. ' + t('med_guide'), { language: lang === 'hi' ? 'hi-IN' : 'en-IN' });
      }, 600);
    }
  }, [accessibility.autoRead]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => { setMedicines(initialMedicines); setRefreshing(false); }, 1000);
  }, []);

  const handleToggle = (id, newVal) => {
    setMedicines(prev => prev.map(m => m.id === id ? { ...m, taken: newVal } : m));
    if (newVal) {
      showToast(t('med_taken_msg'), '💊');
      Speech.speak(t('tts_medicine_taken'), { language: lang === 'hi' ? 'hi-IN' : 'en-IN' });
    }
  };

  const renderItem = ({ item, index }) => (
    <MedicineCard
      name={lang === 'hi' ? item.nameHi : item.name}
      dosage={lang === 'hi' ? item.dosageHi : item.dosage}
      time={item.time}
      period={item.period}
      taken={item.taken}
      index={index}
      onToggle={(val) => handleToggle(item.id, val)}
      scaledSize={scaledSize}
      shouldAnimate={accessibility.shouldAnimate}
      highContrast={hc}
      largeTouch={lt}
    />
  );

  const keyExtractor = (item) => item.id;
  const getItemLayout = (_, index) => ({ length: 88, offset: 88 * index, index });

  return (
    <View style={[styles.container, hc && styles.containerHC]}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }, hc && styles.headerHC]}>
        <Pressable style={[styles.backBtn, lt && { width: 56, height: 56, borderRadius: 28 }]} onPress={() => navigation.goBack()} accessibilityLabel="Go back">
          <Text style={[styles.backIcon, { fontSize: lt ? 26 : 22 }]}>←</Text>
        </Pressable>
        <View>
          <Text style={[styles.title, { fontSize: scaledSize(22) }]}>{t('med_title')}</Text>
          <Text style={[styles.subtitle, { fontSize: scaledSize(12) }]}>{t('med_subtitle')}</Text>
        </View>
      </View>

      <View style={styles.guideWrap}>
        <View style={[styles.guideBubble, hc && { backgroundColor: '#1a2332', borderColor: '#4488ff', borderWidth: 2 }]}>
          <Text style={styles.guideIcon}>💊</Text>
          <Text style={[styles.guideText, { fontSize: scaledSize(14) }, hc && { color: '#fff' }]}>{t('med_guide')}</Text>
        </View>
      </View>

      <FlatList
        data={medicines}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 4 }} />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary[700]} colors={[colors.primary[700]]} />}
      />

      <View style={styles.addBtnWrap}>
        <Pressable
          style={[styles.addBtn, shadow.md, lt && { paddingVertical: spacing.xl, minHeight: 60 }]}
          onPress={() => showToast(lang === 'hi' ? 'नई दवाई जोड़ने की सुविधा जल्द आ रही है!' : 'Add medicine coming soon!', '➕')}
          accessibilityLabel={t('add_medicine')} accessibilityRole="button"
        >
          <Text style={styles.addBtnIcon}>➕</Text>
          <Text style={[styles.addBtnText, { fontSize: scaledSize(16) }]}>{t('add_medicine')}</Text>
        </Pressable>
      </View>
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
  backBtn: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  backIcon: { color: '#fff', fontSize: 22, fontWeight: '700' },
  title: { fontFamily: 'Outfit_700Bold', color: '#fff' },
  subtitle: { fontFamily: 'Outfit_400Regular', color: 'rgba(255,255,255,0.8)' },
  guideWrap: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  guideBubble: {
    backgroundColor: colors.infoLight, borderWidth: 1, borderColor: colors.info,
    borderRadius: radii.lg, padding: spacing.lg, flexDirection: 'row',
    gap: spacing.sm, marginBottom: spacing.lg,
  },
  guideIcon: { fontSize: 22 },
  guideText: { fontFamily: 'Outfit_400Regular', color: colors.neutral[700], flex: 1, lineHeight: 22 },
  addBtnWrap: { position: 'absolute', bottom: 16, left: spacing.lg, right: spacing.lg },
  addBtn: {
    backgroundColor: colors.primary[500], borderRadius: radii.xl,
    paddingVertical: spacing.lg, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: spacing.sm, minHeight: 52,
  },
  addBtnIcon: { fontSize: 20 },
  addBtnText: { fontFamily: 'Outfit_700Bold', color: '#fff' },
});

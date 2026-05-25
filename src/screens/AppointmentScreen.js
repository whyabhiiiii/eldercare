import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '../i18n';
import { useFontScale } from '../hooks/useFontScale';
import { useAccessibility } from '../hooks/useAccessibility';
import { useHaptic } from '../hooks/useHaptic';
import { useToast } from '../components/ToastManager';
import { colors } from '../theme/colors';
import { spacing, radii, shadow } from '../theme/spacing';
import * as Speech from 'expo-speech';

const doctorsData = {
  general: [
    { name: 'Dr. Priya Sharma', spec: 'General Physician', specHi: 'जनरल फिजिशियन', rating: 4.8, fee: '₹200', avatar: '👩‍⚕️' },
    { name: 'Dr. Rajesh Gupta', spec: 'General Medicine', specHi: 'जनरल मेडिसिन', rating: 4.6, fee: '₹250', avatar: '👨‍⚕️' },
  ],
  bones: [
    { name: 'Dr. Anil Verma', spec: 'Orthopedics', specHi: 'हड्डी रोग', rating: 4.9, fee: '₹400', avatar: '👨‍⚕️' },
    { name: 'Dr. Meena Patel', spec: 'Orthopedic Surgeon', specHi: 'ऑर्थोपेडिक सर्जन', rating: 4.7, fee: '₹350', avatar: '👩‍⚕️' },
  ],
  eyes: [
    { name: 'Dr. Sunita Rao', spec: 'Ophthalmology', specHi: 'नेत्र विज्ञान', rating: 4.8, fee: '₹300', avatar: '👩‍⚕️' },
    { name: 'Dr. Vikram Singh', spec: 'Eye Specialist', specHi: 'आँखों के विशेषज्ञ', rating: 4.5, fee: '₹350', avatar: '👨‍⚕️' },
  ],
  teeth: [
    { name: 'Dr. Kavita Joshi', spec: 'Dentistry', specHi: 'दंत चिकित्सा', rating: 4.7, fee: '₹300', avatar: '👩‍⚕️' },
  ],
  heart: [
    { name: 'Dr. Arvind Mishra', spec: 'Cardiology', specHi: 'हृदय रोग', rating: 4.9, fee: '₹500', avatar: '👨‍⚕️' },
  ],
  children: [
    { name: 'Dr. Rohit Saxena', spec: 'Pediatrics', specHi: 'बाल रोग', rating: 4.7, fee: '₹250', avatar: '👨‍⚕️' },
  ],
};

const specialties = [
  { key: 'general', icon: '🩺', labelKey: 'spec_general' },
  { key: 'bones', icon: '🦴', labelKey: 'spec_bones' },
  { key: 'eyes', icon: '👁️', labelKey: 'spec_eyes' },
  { key: 'teeth', icon: '🦷', labelKey: 'spec_teeth' },
  { key: 'heart', icon: '🫀', labelKey: 'spec_heart' },
  { key: 'children', icon: '👶', labelKey: 'spec_children' },
];

const timeSlots = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'];
const disabledSlots = new Set([2, 5, 8]);

export default function AppointmentScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { t, lang } = useLanguage();
  const { scaledSize } = useFontScale();
  const accessibility = useAccessibility();
  const { haptic } = useHaptic();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [selectedSpec, setSelectedSpec] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedTime, setSelectedTime] = useState(null);

  const hc = accessibility.highContrast;
  const lt = accessibility.largeTouch;

  // Auto-read
  useEffect(() => {
    if (accessibility.autoRead) {
      setTimeout(() => {
        Speech.speak(t('tts_appt_start'), { language: lang === 'hi' ? 'hi-IN' : 'en-IN' });
      }, 600);
    }
  }, [accessibility.autoRead]);

  const goStep = (s) => { setStep(s); haptic('light'); };

  const selectSpecialty = (key) => {
    setSelectedSpec(key);
    setSelectedDoctor(null);
    setSelectedTime(null);
    haptic('medium');
    const specName = t(specialties.find(s => s.key === key)?.labelKey);
    Speech.speak(`${specName} ${t('tts_specialty_selected')}`, { language: lang === 'hi' ? 'hi-IN' : 'en-IN' });
    setTimeout(() => goStep(2), 400);
  };

  const confirmBooking = () => {
    if (selectedDoctor === null || selectedTime === null) {
      showToast(lang === 'hi' ? 'कृपया डॉक्टर और समय चुनें' : 'Please select doctor and time', '⚠️');
      haptic('error');
      return;
    }
    haptic('success');
    goStep(3);
    Speech.speak(t('tts_booking_confirmed'), { language: lang === 'hi' ? 'hi-IN' : 'en-IN' });
  };

  const getDates = () => {
    const today = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today); d.setDate(today.getDate() + i);
      return { day: t('days')[d.getDay()], num: d.getDate(), month: t('months')[d.getMonth()] };
    });
  };

  const doctors = doctorsData[selectedSpec] || [];
  const dates = getDates();

  return (
    <View style={[styles.container, hc && styles.containerHC]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }, hc && styles.headerHC]}>
        <Pressable style={[styles.backBtn, lt && styles.backBtnLarge]} onPress={() => step > 1 ? goStep(step - 1) : navigation.goBack()} accessibilityLabel="Go back">
          <Text style={[styles.backIcon, { fontSize: lt ? 26 : 22 }]}>←</Text>
        </Pressable>
        <View>
          <Text style={[styles.title, { fontSize: scaledSize(22) }]}>{t('appt_title')}</Text>
          <Text style={[styles.subtitle, { fontSize: scaledSize(12) }]}>{t('appt_subtitle')}</Text>
        </View>
      </View>

      {/* Progress */}
      <View style={[styles.progressBar, hc && { backgroundColor: '#1a1a1a' }]}>
        {[1, 2, 3].map(s => (
          <React.Fragment key={s}>
            <View style={styles.progressStep}>
              <View style={[styles.progressCircle, step >= s && styles.progressCircleActive, step > s && styles.progressCircleDone]}>
                <Text style={[styles.progressNum, (step >= s) && { color: '#fff' }]}>{step > s ? '✓' : s}</Text>
              </View>
              <Text style={[styles.progressLabel, { fontSize: scaledSize(10) }, hc && { color: '#ccc' }]}>
                {s === 1 ? t('step_doctor') : s === 2 ? t('step_time') : t('step_confirm')}
              </Text>
            </View>
            {s < 3 && <View style={[styles.progressLine, step > s && styles.progressLineFilled]} />}
          </React.Fragment>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* STEP 1 */}
        {step === 1 && (
          <View style={styles.stepContent}>
            <View style={[styles.guideBubble, hc && styles.guideBubbleHC]}>
              <Text style={styles.guideIcon}>👆</Text>
              <Text style={[styles.guideText, { fontSize: scaledSize(14) }, hc && { color: '#fff' }]}>{t('step1_guide')}</Text>
            </View>
            <Text style={[styles.sectionLabel, { fontSize: scaledSize(16) }, hc && { color: '#fff' }]}>🩺 {t('choose_specialty')}</Text>
            <View style={styles.specGrid}>
              {specialties.map(s => (
                <Pressable
                  key={s.key}
                  style={[styles.specCard, selectedSpec === s.key && styles.specCardSelected, hc && styles.specCardHC, lt && styles.specCardLarge]}
                  onPress={() => selectSpecialty(s.key)}
                  accessibilityLabel={t(s.labelKey)} accessibilityRole="radio"
                  accessibilityState={{ selected: selectedSpec === s.key }}
                >
                  <Text style={[styles.specIcon, { fontSize: lt ? 40 : 32 }]}>{s.icon}</Text>
                  <Text style={[styles.specName, { fontSize: scaledSize(13) }, hc && { color: '#fff' }]}>{t(s.labelKey)}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <View style={styles.stepContent}>
            <View style={[styles.guideBubble, hc && styles.guideBubbleHC]}>
              <Text style={styles.guideIcon}>📅</Text>
              <Text style={[styles.guideText, { fontSize: scaledSize(14) }, hc && { color: '#fff' }]}>{t('step2_guide')}</Text>
            </View>

            <Text style={[styles.sectionLabel, { fontSize: scaledSize(16) }, hc && { color: '#fff' }]}>👨‍⚕️ {t('choose_doctor')}</Text>
            {doctors.map((doc, i) => (
              <Pressable
                key={i}
                style={[styles.doctorCard, shadow.card, selectedDoctor === i && styles.doctorCardSelected, hc && styles.doctorCardHC, lt && { padding: spacing.xl }]}
                onPress={() => { setSelectedDoctor(i); haptic('light'); }}
                accessibilityLabel={`${doc.name}, ${lang === 'hi' ? doc.specHi : doc.spec}, ${doc.fee}`}
                accessibilityRole="radio" accessibilityState={{ selected: selectedDoctor === i }}
              >
                <View style={[styles.docAvatar, lt && { width: 64, height: 64, borderRadius: 32 }]}><Text style={{ fontSize: lt ? 34 : 28 }}>{doc.avatar}</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.docName, { fontSize: scaledSize(15) }, hc && { color: '#fff' }]}>{doc.name}</Text>
                  <Text style={[styles.docSpec, { fontSize: scaledSize(11) }, hc && { color: '#ccc' }]}>{lang === 'hi' ? doc.specHi : doc.spec}</Text>
                  <Text style={styles.docRating}>{'⭐'.repeat(Math.floor(doc.rating))} {doc.rating}</Text>
                </View>
                <Text style={[styles.docFee, { fontSize: scaledSize(15) }]}>{doc.fee}</Text>
              </Pressable>
            ))}

            <Text style={[styles.sectionLabel, { fontSize: scaledSize(16), marginTop: spacing.xl }, hc && { color: '#fff' }]}>📅 {t('choose_date')}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 8 }}>
              {dates.map((d, i) => {
                const isSelected = selectedDate === i;
                return (
                  <Pressable
                    key={i}
                    style={[styles.dateChip, isSelected && styles.dateChipSelected, hc && styles.dateChipHC, lt && { minWidth: 76, paddingVertical: spacing.lg }]}
                    onPress={() => { setSelectedDate(i); haptic('selection'); }}
                    accessibilityLabel={`${d.day} ${d.num}`} accessibilityRole="radio"
                  >
                    <Text style={[styles.dateDay, isSelected && { color: '#fff' }, { fontSize: scaledSize(11) }, hc && !isSelected && { color: '#ccc' }]}>{d.day}</Text>
                    <Text style={[styles.dateNum, isSelected && { color: '#fff' }, { fontSize: scaledSize(18) }, hc && !isSelected && { color: '#fff' }]}>{d.num}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <Text style={[styles.sectionLabel, { fontSize: scaledSize(16), marginTop: spacing.lg }, hc && { color: '#fff' }]}>🕐 {t('choose_time')}</Text>
            <View style={styles.timeGrid}>
              {timeSlots.map((slot, i) => {
                const disabled = disabledSlots.has(i);
                const isSelected = selectedTime === i;
                return (
                  <Pressable
                    key={i}
                    style={[styles.timeSlot, isSelected && styles.timeSlotSelected, disabled && styles.timeSlotDisabled, hc && styles.timeSlotHC, lt && { minHeight: 56 }]}
                    onPress={() => { if (!disabled) { setSelectedTime(i); haptic('selection'); } }}
                    disabled={disabled}
                    accessibilityLabel={`${slot}${disabled ? ' not available' : ''}`}
                    accessibilityRole="radio" accessibilityState={{ selected: isSelected, disabled }}
                  >
                    <Text style={[styles.timeText, isSelected && { color: '#fff' }, disabled && { color: colors.neutral[400] }, { fontSize: scaledSize(13) }, hc && !isSelected && { color: '#ccc' }]}>{slot}</Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable style={[styles.primaryBtn, shadow.md, lt && { paddingVertical: spacing.xl, minHeight: 60 }]} onPress={confirmBooking} accessibilityLabel={t('confirm_booking')} accessibilityRole="button">
              <Text style={styles.primaryBtnIcon}>✅</Text>
              <Text style={[styles.primaryBtnText, { fontSize: scaledSize(16) }]}>{t('confirm_booking')}</Text>
            </Pressable>
          </View>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <View style={styles.stepContent}>
            <View style={[styles.confirmCard, shadow.lg, hc && { backgroundColor: '#1e1e1e', borderWidth: 2, borderColor: colors.success }]}>
              <View style={styles.confirmHeader}>
                <View style={styles.confirmIconCircle}><Text style={{ fontSize: 36 }}>✅</Text></View>
                <Text style={[styles.confirmTitle, { fontSize: scaledSize(22) }]}>{t('confirm_title')}</Text>
              </View>
              <ConfirmRow icon="👨‍⚕️" label={t('label_doctor')} value={doctors[selectedDoctor]?.name || ''} scaledSize={scaledSize} hc={hc} />
              <ConfirmRow icon="📅" label={t('label_date')} value={`${dates[selectedDate]?.day}, ${dates[selectedDate]?.num} ${dates[selectedDate]?.month}`} scaledSize={scaledSize} hc={hc} />
              <ConfirmRow icon="🕐" label={t('label_time')} value={timeSlots[selectedTime] || ''} scaledSize={scaledSize} hc={hc} />
              <ConfirmRow icon="🩺" label={t('label_type')} value={t(specialties.find(s => s.key === selectedSpec)?.labelKey)} scaledSize={scaledSize} hc={hc} />
            </View>

            <Pressable style={[styles.primaryBtn, styles.successBtn, shadow.md, lt && { paddingVertical: spacing.xl }]} onPress={() => showToast(t('download_ticket'), '📥')} accessibilityLabel={t('download_ticket')}>
              <Text style={styles.primaryBtnIcon}>📥</Text>
              <Text style={[styles.primaryBtnText, { fontSize: scaledSize(16) }]}>{t('download_ticket')}</Text>
            </Pressable>
            <Pressable style={[styles.secondaryBtn, lt && { paddingVertical: spacing.xl }, hc && { backgroundColor: '#2a2a2a', borderColor: '#555' }]} onPress={() => { setStep(1); setSelectedSpec(null); setSelectedDoctor(null); setSelectedTime(null); navigation.goBack(); }}>
              <Text style={styles.secondaryBtnIcon}>🏠</Text>
              <Text style={[styles.secondaryBtnText, { fontSize: scaledSize(16) }, hc && { color: '#fff' }]}>{t('go_home')}</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function ConfirmRow({ icon, label, value, scaledSize, hc }) {
  return (
    <View style={[styles.confirmRow, hc && { borderBottomColor: '#444' }]}>
      <View style={[styles.confirmRowIcon, hc && { backgroundColor: '#2a2a2a' }]}><Text style={{ fontSize: 18 }}>{icon}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.confirmRowLabel, { fontSize: scaledSize(10) }, hc && { color: '#aaa' }]}>{label}</Text>
        <Text style={[styles.confirmRowValue, { fontSize: scaledSize(15) }, hc && { color: '#fff' }]}>{value}</Text>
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
  backBtnLarge: { width: 56, height: 56, borderRadius: 28 },
  backIcon: { color: '#fff', fontSize: 22, fontWeight: '700' },
  title: { fontFamily: 'Outfit_700Bold', color: '#fff' },
  subtitle: { fontFamily: 'Outfit_400Regular', color: 'rgba(255,255,255,0.8)' },

  progressBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.xl, paddingHorizontal: spacing.lg },
  progressStep: { alignItems: 'center' },
  progressCircle: {
    width: 40, height: 40, borderRadius: 20, borderWidth: 3, borderColor: colors.neutral[300],
    backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center',
  },
  progressCircleActive: { borderColor: colors.primary[500], backgroundColor: colors.primary[500] },
  progressCircleDone: { borderColor: colors.success, backgroundColor: colors.success },
  progressNum: { fontFamily: 'Outfit_700Bold', fontSize: 16, color: colors.neutral[400] },
  progressLabel: { fontFamily: 'Outfit_600SemiBold', color: colors.neutral[500], marginTop: 4 },
  progressLine: { width: 28, height: 3, backgroundColor: colors.neutral[300], marginHorizontal: 4, marginBottom: 20, borderRadius: 2 },
  progressLineFilled: { backgroundColor: colors.success },

  stepContent: { paddingHorizontal: spacing.lg },
  guideBubble: {
    backgroundColor: colors.infoLight, borderWidth: 1, borderColor: colors.info,
    borderRadius: radii.lg, padding: spacing.lg, flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg,
  },
  guideBubbleHC: { backgroundColor: '#1a2332', borderColor: '#4488ff', borderWidth: 2 },
  guideIcon: { fontSize: 22 },
  guideText: { fontFamily: 'Outfit_400Regular', color: colors.neutral[700], flex: 1, lineHeight: 22 },
  sectionLabel: { fontFamily: 'Outfit_700Bold', color: colors.neutral[800], marginBottom: spacing.md },

  specGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  specCard: {
    width: '48%', backgroundColor: '#fff', borderWidth: 2, borderColor: colors.neutral[200],
    borderRadius: radii.lg, padding: spacing.lg, alignItems: 'center', gap: spacing.sm, minHeight: 100,
    justifyContent: 'center',
  },
  specCardSelected: { borderColor: colors.primary[500], backgroundColor: colors.primary[50], borderWidth: 3 },
  specCardHC: { backgroundColor: '#1e1e1e', borderColor: '#555' },
  specCardLarge: { minHeight: 130, padding: spacing.xl },
  specIcon: { fontSize: 32 },
  specName: { fontFamily: 'Outfit_600SemiBold', color: colors.neutral[800], textAlign: 'center' },

  doctorCard: {
    backgroundColor: '#fff', borderWidth: 2, borderColor: colors.neutral[200],
    borderRadius: radii.lg, padding: spacing.lg, flexDirection: 'row', alignItems: 'center',
    gap: spacing.md, marginBottom: spacing.md,
  },
  doctorCardSelected: { borderColor: colors.primary[500], backgroundColor: colors.primary[50] },
  doctorCardHC: { backgroundColor: '#1e1e1e', borderColor: '#555' },
  docAvatar: {
    width: 52, height: 52, borderRadius: 26, backgroundColor: colors.primary[50],
    alignItems: 'center', justifyContent: 'center',
  },
  docName: { fontFamily: 'Outfit_700Bold', color: colors.neutral[900] },
  docSpec: { fontFamily: 'Outfit_400Regular', color: colors.neutral[600] },
  docRating: { fontFamily: 'Outfit_400Regular', color: colors.warning, fontSize: 11, marginTop: 2 },
  docFee: { fontFamily: 'Outfit_700Bold', color: colors.success },

  dateChip: {
    minWidth: 64, paddingVertical: spacing.md, paddingHorizontal: spacing.md,
    backgroundColor: '#fff', borderWidth: 2, borderColor: colors.neutral[200],
    borderRadius: radii.md, alignItems: 'center',
  },
  dateChipSelected: { borderColor: colors.primary[500], backgroundColor: colors.primary[500] },
  dateChipHC: { backgroundColor: '#1e1e1e', borderColor: '#555' },
  dateDay: { fontFamily: 'Outfit_500Medium', color: colors.neutral[600] },
  dateNum: { fontFamily: 'Outfit_700Bold', color: colors.neutral[800], marginTop: 2 },

  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.xl },
  timeSlot: {
    width: '31%', paddingVertical: spacing.md, backgroundColor: '#fff',
    borderWidth: 2, borderColor: colors.neutral[200], borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center', minHeight: 48,
  },
  timeSlotSelected: { borderColor: colors.secondary[500], backgroundColor: colors.secondary[500] },
  timeSlotDisabled: { opacity: 0.4, backgroundColor: colors.neutral[100] },
  timeSlotHC: { backgroundColor: '#1e1e1e', borderColor: '#555' },
  timeText: { fontFamily: 'Outfit_600SemiBold', color: colors.neutral[700] },

  primaryBtn: {
    backgroundColor: colors.primary[500], borderRadius: radii.xl,
    paddingVertical: spacing.lg, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: spacing.sm, marginTop: spacing.md, minHeight: 52,
  },
  primaryBtnIcon: { fontSize: 20 },
  primaryBtnText: { fontFamily: 'Outfit_700Bold', color: '#fff' },
  successBtn: { backgroundColor: colors.success },
  secondaryBtn: {
    backgroundColor: '#fff', borderWidth: 2, borderColor: colors.neutral[300],
    borderRadius: radii.xl, paddingVertical: spacing.lg,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: spacing.sm, marginTop: spacing.md, minHeight: 52,
  },
  secondaryBtnIcon: { fontSize: 20 },
  secondaryBtnText: { fontFamily: 'Outfit_600SemiBold', color: colors.neutral[700] },

  confirmCard: { backgroundColor: '#fff', borderRadius: radii.xl, padding: spacing.xl, marginBottom: spacing.lg },
  confirmHeader: { alignItems: 'center', marginBottom: spacing.xl },
  confirmIconCircle: {
    width: 72, height: 72, borderRadius: 36, backgroundColor: colors.successLight,
    alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md,
  },
  confirmTitle: { fontFamily: 'Outfit_700Bold', color: colors.success },
  confirmRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.neutral[200],
  },
  confirmRowIcon: {
    width: 40, height: 40, borderRadius: radii.sm, backgroundColor: colors.neutral[100],
    alignItems: 'center', justifyContent: 'center',
  },
  confirmRowLabel: { fontFamily: 'Outfit_500Medium', color: colors.neutral[500], textTransform: 'uppercase', letterSpacing: 0.5 },
  confirmRowValue: { fontFamily: 'Outfit_600SemiBold', color: colors.neutral[800] },
});

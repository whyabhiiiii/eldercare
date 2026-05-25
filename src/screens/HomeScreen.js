import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable, RefreshControl, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useSharedValue, useAnimatedStyle, useAnimatedScrollHandler, interpolate, Extrapolation } from 'react-native-reanimated';
import { useLanguage } from '../i18n';
import { useFontScale } from '../hooks/useFontScale';
import { useAccessibility } from '../hooks/useAccessibility';
import { useAnimatedMount } from '../hooks/useAnimatedMount';
import { useVoiceRecognition, matchVoiceCommand } from '../hooks/useVoiceRecognition';
import FeatureCard from '../components/FeatureCard';
import EmergencyButton from '../components/EmergencyButton';
import VoiceFAB from '../components/VoiceFAB';
import AccessibilityPanel from '../components/AccessibilityPanel';
import { useToast } from '../components/ToastManager';
import { colors } from '../theme/colors';
import { spacing, radii, shadow } from '../theme/spacing';
import * as Speech from 'expo-speech';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HERO_HEIGHT = 220;

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

const services = [
  { key: 'appointment', icon: '📅', labelKey: 'service_appointment', subKey: 'service_appointment_sub' },
  { key: 'medicine', icon: '💊', labelKey: 'service_medicine', subKey: 'service_medicine_sub' },
  { key: 'reports', icon: '📋', labelKey: 'service_reports', subKey: 'service_reports_sub' },
  { key: 'helpline', icon: '📞', labelKey: 'service_helpline', subKey: 'service_helpline_sub' },
  { key: 'hospital', icon: '🏥', labelKey: 'service_hospital', subKey: 'service_hospital_sub' },
];

const quickActions = [
  { icon: '💉', labelKey: 'qa_vaccination' },
  { icon: '🧪', labelKey: 'qa_lab_test' },
  { icon: '🩸', labelKey: 'qa_blood_bank' },
  { icon: '🧘', labelKey: 'qa_wellness' },
  { icon: '🦷', labelKey: 'qa_dental' },
];

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { t, lang, setLang } = useLanguage();
  const { scaledSize, fontScale, setFontScale } = useFontScale();
  const accessibility = useAccessibility();
  const { showToast } = useToast();
  const [refreshing, setRefreshing] = useState(false);
  const [a11yPanelOpen, setA11yPanelOpen] = useState(false);
  const scrollY = useSharedValue(0);

  // Voice recognition
  const handleVoiceResult = useCallback((text) => {
    const { action, response } = matchVoiceCommand(text, lang);
    
    // Speak the response
    Speech.speak(response, { language: lang === 'hi' ? 'hi-IN' : 'en-IN' });
    showToast(response, '🎙️');

    // Execute the action
    setTimeout(() => {
      switch (action) {
        case 'navigate_appointment':
          navigation.navigate('AppointmentScreen');
          break;
        case 'navigate_medicine':
          navigation.navigate('MedicineScreen');
          break;
        case 'navigate_reports':
          navigation.navigate('ReportsScreen');
          break;
        case 'navigate_profile':
          navigation.navigate('ProfileScreen');
          break;
        case 'navigate_home':
          // Already on home
          break;
        case 'emergency':
          showToast(lang === 'hi' ? '🚑 एम्बुलेंस बुलाई जा रही है!' : '🚑 Calling ambulance!', '🚨');
          break;
        case 'helpline':
          showToast(lang === 'hi' ? '📞 हेल्पलाइन: 1800-180-1234' : '📞 Calling Helpline: 1800-180-1234', '📞');
          break;
        case 'hospital':
          showToast(lang === 'hi' ? '🏥 नजदीकी अस्पताल खोज रहे हैं' : '🏥 Finding nearby hospitals', '🏥');
          break;
        case 'toggle_language':
          setLang(lang === 'en' ? 'hi' : 'en');
          break;
        case 'unknown':
        default:
          break;
      }
    }, 500);
  }, [lang, navigation, showToast, setLang]);

  const handleVoiceError = useCallback((error) => {
    if (error === 'no-speech') {
      showToast(lang === 'hi' ? '🎙️ कुछ सुनाई नहीं दिया। फिर से बोलें।' : '🎙️ No speech detected. Try again.', '🎙️');
    } else if (error === 'not-allowed') {
      showToast(lang === 'hi' ? '🎙️ माइक्रोफोन की अनुमति दें' : '🎙️ Please allow microphone access', '⚠️');
    }
  }, [lang, showToast]);

  const voice = useVoiceRecognition({
    lang,
    onResult: handleVoiceResult,
    onError: handleVoiceError,
  });

  const heroStyle = useAnimatedMount({ delay: 100, translateY: 40, shouldAnimate: accessibility.shouldAnimate });

  // Auto-read on mount
  useEffect(() => {
    if (accessibility.autoRead) {
      setTimeout(() => {
        Speech.speak(t('tts_welcome'), { language: lang === 'hi' ? 'hi-IN' : 'en-IN' });
      }, 800);
    }
  }, [accessibility.autoRead]);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (e) => { scrollY.value = e.contentOffset.y; },
  });

  const heroAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(scrollY.value, [-100, 0, HERO_HEIGHT], [1.3, 1, 0.9], Extrapolation.CLAMP);
    const opacity = interpolate(scrollY.value, [0, HERO_HEIGHT * 0.8], [1, 0.3], Extrapolation.CLAMP);
    return { transform: [{ scale }], opacity };
  });

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const handleService = (key) => {
    switch (key) {
      case 'appointment': navigation.navigate('AppointmentScreen'); break;
      case 'medicine': navigation.navigate('MedicineScreen'); break;
      case 'reports': navigation.navigate('ReportsScreen'); break;
      case 'helpline':
        showToast(lang === 'hi' ? '📞 हेल्पलाइन: 1800-180-1234' : '📞 Calling Helpline: 1800-180-1234', '📞');
        break;
      case 'hospital':
        showToast(lang === 'hi' ? '🏥 नजदीकी अस्पताल खोज रहे हैं' : '🏥 Finding nearby hospitals', '🏥');
        break;
    }
  };

  const hc = accessibility.highContrast;
  const lt = accessibility.largeTouch;

  return (
    <View style={[styles.container, hc && styles.containerHC]}>
      {/* Top Bar */}
      <View style={[styles.topBar, { paddingTop: insets.top + 8 }, hc && styles.topBarHC]}>
        <View style={styles.topLeft}>
          <View style={styles.logo}><Text style={styles.logoEmoji}>🏥</Text></View>
          <View>
            <Text style={[styles.appName, { fontSize: scaledSize(18) }]}>ElderCare</Text>
            <Text style={[styles.tagline, { fontSize: scaledSize(10) }]}>{t('app_tagline')}</Text>
          </View>
        </View>
        <View style={styles.topRight}>
          {/* Language Toggle */}
          <View style={styles.langToggle}>
            <Pressable
              style={[styles.langBtn, lang === 'en' && styles.langBtnActive, lt && styles.langBtnLarge]}
              onPress={() => setLang('en')}
              accessibilityLabel="English" accessibilityRole="radio" accessibilityState={{ selected: lang === 'en' }}
            >
              <Text style={[styles.langText, lang === 'en' && styles.langTextActive, { fontSize: scaledSize(12) }]}>EN</Text>
            </Pressable>
            <Pressable
              style={[styles.langBtn, lang === 'hi' && styles.langBtnActive, lt && styles.langBtnLarge]}
              onPress={() => setLang('hi')}
              accessibilityLabel="Hindi" accessibilityRole="radio" accessibilityState={{ selected: lang === 'hi' }}
            >
              <Text style={[styles.langText, lang === 'hi' && styles.langTextActive, { fontSize: scaledSize(12) }]}>हिं</Text>
            </Pressable>
          </View>
          {/* A11y Button */}
          <Pressable
            style={[styles.a11yBtn, lt && styles.a11yBtnLarge]}
            onPress={() => setA11yPanelOpen(true)}
            accessibilityLabel="Accessibility settings"
          >
            <Text style={[styles.a11yIcon, { fontSize: lt ? 22 : 16 }]}>☰</Text>
          </Pressable>
        </View>
      </View>

      <AnimatedScrollView
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary[700]} colors={[colors.primary[700]]} />}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Hero with Parallax */}
        <Animated.View style={[styles.heroContainer, heroStyle]}>
          <Animated.View style={heroAnimatedStyle}>
            <Image source={require('../../assets/hero.png')} style={styles.heroImage} resizeMode="cover" />
            <View style={[styles.heroOverlay, hc && { backgroundColor: 'rgba(0,0,0,0.7)' }]}>
              <Text style={[styles.heroTitle, { fontSize: scaledSize(26) }]}>{t('hero_headline')}</Text>
              <Text style={[styles.heroSub, { fontSize: scaledSize(14) }]}>{t('hero_sub')}</Text>
            </View>
          </Animated.View>
        </Animated.View>

        {/* Guide Bubble */}
        <View style={styles.guideContainer}>
          <View style={[styles.guideBubble, hc && styles.guideBubbleHC]}>
            <Text style={styles.guideIcon}>👋</Text>
            <Text style={[styles.guideText, { fontSize: scaledSize(14) }, hc && styles.textHC]}>{t('guide_bubble')}</Text>
          </View>
        </View>

        {/* Emergency */}
        <View style={styles.section}>
          <EmergencyButton
            title={t('emergency_title')}
            subtitle={t('emergency_subtitle')}
            onPress={() => {
              showToast(lang === 'hi' ? '🚑 एम्बुलेंस बुलाई जा रही है!' : '🚑 Calling ambulance!', '🚨');
              Speech.speak(lang === 'hi' ? 'एम्बुलेंस बुलाई जा रही है' : 'Calling ambulance now', { language: lang === 'hi' ? 'hi-IN' : 'en-IN' });
            }}
            shouldAnimate={accessibility.shouldAnimate}
          />
        </View>

        {/* Services Grid */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: scaledSize(18) }, hc && styles.textHC]}>{t('services_heading')}</Text>
          <View style={styles.grid}>
            {services.map((s, i) => (
              <FeatureCard
                key={s.key}
                icon={s.icon}
                label={t(s.labelKey)}
                sublabel={t(s.subKey)}
                serviceKey={s.key}
                index={i}
                onPress={handleService}
                scaledSize={scaledSize}
                shouldAnimate={accessibility.shouldAnimate}
                highContrast={hc}
                largeTouch={lt}
              />
            ))}
          </View>
        </View>

        {/* Quick Actions Strip */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: scaledSize(18) }, hc && styles.textHC]}>{t('quick_actions')}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickStrip}>
            {quickActions.map((qa, i) => (
              <Pressable key={i} style={[styles.quickItem, lt && { width: 88 }]} accessibilityLabel={t(qa.labelKey)} accessibilityRole="button">
                <View style={[styles.quickIcon, lt && styles.quickIconLarge, hc && styles.quickIconHC]}>
                  <Text style={{ fontSize: lt ? 32 : 26 }}>{qa.icon}</Text>
                </View>
                <Text style={[styles.quickLabel, { fontSize: scaledSize(11) }, hc && styles.textHC]}>{t(qa.labelKey)}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Dr. Priya Card */}
        <View style={styles.section}>
          <View style={[styles.drCard, shadow.md, hc && styles.drCardHC]}>
            <Image source={require('../../assets/doctor.png')} style={styles.drImage} resizeMode="cover" />
            <View style={styles.drInfo}>
              <Text style={[styles.drName, { fontSize: scaledSize(16) }, hc && styles.textHC]}>{t('dr_priya_name')}</Text>
              <Text style={[styles.drSpec, { fontSize: scaledSize(12) }, hc && styles.textMutedHC]}>{t('dr_priya_spec')}</Text>
              <Pressable
                style={[styles.drBtn, lt && styles.drBtnLarge]}
                onPress={() => navigation.navigate('AppointmentScreen')}
                accessibilityLabel={t('book_consultation')}
                accessibilityRole="button"
              >
                <Text style={[styles.drBtnText, { fontSize: scaledSize(13) }]}>{t('book_consultation')}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </AnimatedScrollView>

      {/* Listening Overlay */}
      {voice.isListening && (
        <View style={styles.listeningOverlay}>
          <View style={[styles.listeningCard, hc && { backgroundColor: '#1e1e1e', borderColor: colors.danger }]}>
            <Text style={styles.listeningPulse}>🎙️</Text>
            <Text style={[styles.listeningTitle, { fontSize: scaledSize(20) }]}>
              {lang === 'hi' ? 'सुन रहे हैं...' : 'Listening...'}
            </Text>
            {voice.transcript ? (
              <Text style={[styles.listeningTranscript, { fontSize: scaledSize(16) }, hc && { color: '#fff' }]}>
                "{voice.transcript}"
              </Text>
            ) : (
              <Text style={[styles.listeningHint, { fontSize: scaledSize(13) }]}>
                {lang === 'hi' ? 'डॉक्टर, दवाई, रिपोर्ट, या मदद बोलें' : 'Say doctor, medicine, report, or help'}
              </Text>
            )}
            <Pressable style={styles.listeningStopBtn} onPress={voice.stopListening}>
              <Text style={[styles.listeningStopText, { fontSize: scaledSize(14) }]}>
                {lang === 'hi' ? '⏹ रुकें' : '⏹ Stop'}
              </Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Voice FAB */}
      <VoiceFAB
        onPress={voice.toggleListening}
        isListening={voice.isListening}
        label={t('voice_fab_label')}
        shouldAnimate={accessibility.shouldAnimate}
      />

      {/* Accessibility Panel */}
      <AccessibilityPanel
        visible={a11yPanelOpen}
        onClose={() => setA11yPanelOpen(false)}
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

  // Top Bar
  topBar: {
    backgroundColor: colors.primary[700],
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topBarHC: { backgroundColor: '#000000', borderBottomWidth: 2, borderBottomColor: colors.primary[500] },
  topLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  logo: {
    width: 36, height: 36, borderRadius: radii.sm,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  logoEmoji: { fontSize: 20 },
  appName: { fontFamily: 'Outfit_700Bold', color: '#fff' },
  tagline: { fontFamily: 'Outfit_400Regular', color: 'rgba(255,255,255,0.85)' },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  langToggle: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20, padding: 2,
  },
  langBtn: {
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 18, minWidth: 36, alignItems: 'center',
  },
  langBtnActive: { backgroundColor: '#fff' },
  langBtnLarge: { paddingHorizontal: 16, paddingVertical: 10, minWidth: 48 },
  langText: { fontFamily: 'Outfit_600SemiBold', fontSize: 12, color: 'rgba(255,255,255,0.7)' },
  langTextActive: { color: colors.primary[700] },
  a11yBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  a11yBtnLarge: { width: 48, height: 48, borderRadius: 24 },
  a11yIcon: { fontSize: 16 },

  // Hero
  heroContainer: { marginBottom: spacing.lg },
  heroImage: {
    width: SCREEN_WIDTH, height: HERO_HEIGHT,
    borderBottomLeftRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(245,124,0,0.55)',
    borderBottomLeftRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
    justifyContent: 'flex-end',
    padding: spacing.xl,
  },
  heroTitle: { fontFamily: 'Outfit_800ExtraBold', color: '#fff', marginBottom: 4 },
  heroSub: { fontFamily: 'Outfit_400Regular', color: 'rgba(255,255,255,0.9)' },

  // Guide
  guideContainer: { paddingHorizontal: spacing.lg },
  guideBubble: {
    backgroundColor: colors.infoLight,
    borderWidth: 1, borderColor: colors.info,
    borderRadius: radii.lg, padding: spacing.lg,
    flexDirection: 'row', alignItems: 'flex-start',
    gap: spacing.sm, marginBottom: spacing.lg,
  },
  guideBubbleHC: { backgroundColor: '#1a2332', borderColor: '#4488ff', borderWidth: 2 },
  guideIcon: { fontSize: 22 },
  guideText: { fontFamily: 'Outfit_400Regular', color: colors.neutral[700], flex: 1, lineHeight: 22 },

  // Section
  section: { paddingHorizontal: spacing.lg, marginBottom: spacing.lg },
  sectionTitle: { fontFamily: 'Outfit_700Bold', color: colors.neutral[800], marginBottom: spacing.md, textAlign: 'center' },

  // Grid — use fixed width for odd-count grid items
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing.sm },

  // Quick Actions
  quickStrip: { gap: spacing.md, paddingVertical: spacing.sm },
  quickItem: { alignItems: 'center', gap: spacing.xs, width: 72 },
  quickIcon: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: colors.primary[50],
    alignItems: 'center', justifyContent: 'center',
    ...shadow.sm,
  },
  quickIconLarge: { width: 72, height: 72, borderRadius: 36 },
  quickIconHC: { backgroundColor: '#2a2a2a', borderWidth: 2, borderColor: colors.primary[500] },
  quickLabel: { fontFamily: 'Outfit_500Medium', color: colors.neutral[700], textAlign: 'center' },

  // Dr. Card
  drCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    flexDirection: 'row', overflow: 'hidden',
  },
  drCardHC: { backgroundColor: '#1e1e1e', borderWidth: 2, borderColor: colors.primary[500] },
  drImage: { width: 110, height: 130 },
  drInfo: { flex: 1, padding: spacing.lg, justifyContent: 'center' },
  drName: { fontFamily: 'Outfit_700Bold', color: colors.neutral[900] },
  drSpec: { fontFamily: 'Outfit_400Regular', color: colors.neutral[600], marginTop: 2 },
  drBtn: {
    backgroundColor: colors.primary[500],
    borderRadius: radii.xl,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
    alignItems: 'center',
    minHeight: 44,
    justifyContent: 'center',
  },
  drBtnLarge: { paddingVertical: spacing.lg, minHeight: 56 },
  drBtnText: { fontFamily: 'Outfit_600SemiBold', color: '#fff' },

  // High contrast text
  textHC: { color: '#FFFFFF' },
  textMutedHC: { color: '#CCCCCC' },

  // Voice Listening Overlay
  listeningOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    zIndex: 950,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listeningCard: {
    backgroundColor: '#fff',
    borderRadius: radii.xl,
    padding: spacing.xxxl,
    alignItems: 'center',
    gap: spacing.md,
    width: '85%',
    maxWidth: 360,
    borderWidth: 3,
    borderColor: colors.secondary[500],
    ...shadow.lg,
  },
  listeningPulse: {
    fontSize: 48,
  },
  listeningTitle: {
    fontFamily: 'Outfit_700Bold',
    color: colors.danger,
  },
  listeningTranscript: {
    fontFamily: 'Outfit_600SemiBold',
    color: colors.neutral[700],
    textAlign: 'center',
    fontStyle: 'italic',
  },
  listeningHint: {
    fontFamily: 'Outfit_400Regular',
    color: colors.neutral[500],
    textAlign: 'center',
  },
  listeningStopBtn: {
    backgroundColor: colors.danger,
    borderRadius: radii.xl,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    marginTop: spacing.md,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listeningStopText: {
    fontFamily: 'Outfit_600SemiBold',
    color: '#fff',
  },
});

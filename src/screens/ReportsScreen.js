import React from 'react';
import { View, Text, StyleSheet, SectionList, Pressable, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '../i18n';
import { useFontScale } from '../hooks/useFontScale';
import { useAccessibility } from '../hooks/useAccessibility';
import { colors } from '../theme/colors';
import { spacing, radii, shadow } from '../theme/spacing';

const reportSections = [
  {
    title: 'April 2026',
    data: [
      { id: '1', name: 'Blood Test', nameHi: 'रक्त जाँच', sub: 'Sugar, Thyroid, CBC', subHi: 'शुगर, थाइरॉइड, CBC', date: 12, month: 'Apr', color: colors.primary[500] },
      { id: '2', name: 'X-Ray', nameHi: 'एक्स-रे', sub: 'Chest X-Ray Report', subHi: 'छाती का एक्स-रे रिपोर्ट', date: 5, month: 'Apr', color: colors.secondary[500] },
    ],
  },
  {
    title: 'March 2026',
    data: [
      { id: '3', name: 'Eye Checkup', nameHi: 'आँखों की जाँच', sub: 'Vision test report', subHi: 'दृष्टि जाँच रिपोर्ट', date: 28, month: 'Mar', color: colors.warning },
      { id: '4', name: 'ECG', nameHi: 'ईसीजी', sub: 'Heart rhythm test', subHi: 'हृदय ताल परीक्षण', date: 15, month: 'Mar', color: colors.danger },
    ],
  },
];

export default function ReportsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { t, lang } = useLanguage();
  const { scaledSize } = useFontScale();
  const accessibility = useAccessibility();
  const [refreshing, setRefreshing] = React.useState(false);

  const hc = accessibility.highContrast;
  const lt = accessibility.largeTouch;

  const renderItem = ({ item }) => (
    <View style={[styles.card, shadow.card, hc && styles.cardHC, lt && { padding: spacing.xl }]}>
      <View style={[styles.dateBadge, { backgroundColor: item.color + '15' }]}>
        <Text style={[styles.dateNum, { color: item.color, fontSize: scaledSize(18) }]}>{item.date}</Text>
        <Text style={[styles.dateMonth, { color: item.color, fontSize: scaledSize(10) }]}>{item.month}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.reportName, { fontSize: scaledSize(16) }, hc && { color: '#fff' }]}>{lang === 'hi' ? item.nameHi : item.name}</Text>
        <Text style={[styles.reportSub, { fontSize: scaledSize(12) }, hc && { color: '#ccc' }]}>{lang === 'hi' ? item.subHi : item.sub}</Text>
      </View>
      <Text style={{ fontSize: 20 }}>✅</Text>
    </View>
  );

  const renderSectionHeader = ({ section }) => (
    <Text style={[styles.sectionHeader, { fontSize: scaledSize(14) }, hc && { color: '#ccc' }]}>{section.title}</Text>
  );

  return (
    <View style={[styles.container, hc && styles.containerHC]}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }, hc && styles.headerHC]}>
        <Pressable style={[styles.backBtn, lt && { width: 56, height: 56, borderRadius: 28 }]} onPress={() => navigation.goBack()} accessibilityLabel="Go back">
          <Text style={[styles.backIcon, { fontSize: lt ? 26 : 22 }]}>←</Text>
        </Pressable>
        <View>
          <Text style={[styles.title, { fontSize: scaledSize(22) }]}>{t('reports_title')}</Text>
          <Text style={[styles.subtitle, { fontSize: scaledSize(12) }]}>{t('reports_subtitle')}</Text>
        </View>
      </View>

      <View style={styles.guideWrap}>
        <View style={[styles.guideBubble, hc && { backgroundColor: '#1a2332', borderColor: '#4488ff', borderWidth: 2 }]}>
          <Text style={styles.guideIcon}>📋</Text>
          <Text style={[styles.guideText, { fontSize: scaledSize(14) }, hc && { color: '#fff' }]}>{t('reports_guide')}</Text>
        </View>
      </View>

      <SectionList
        sections={reportSections}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1000); }} tintColor={colors.primary[700]} colors={[colors.primary[700]]} />}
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
    gap: spacing.sm, marginBottom: spacing.md,
  },
  guideIcon: { fontSize: 22 },
  guideText: { fontFamily: 'Outfit_400Regular', color: colors.neutral[700], flex: 1, lineHeight: 22 },
  sectionHeader: {
    fontFamily: 'Outfit_700Bold', color: colors.neutral[600],
    marginTop: spacing.xl, marginBottom: spacing.md,
    textTransform: 'uppercase', letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#fff', borderRadius: radii.lg,
    padding: spacing.lg, flexDirection: 'row', alignItems: 'center',
    gap: spacing.md, marginBottom: spacing.md, borderLeftWidth: 4,
    borderLeftColor: colors.primary[500],
  },
  cardHC: { backgroundColor: '#1e1e1e', borderLeftColor: colors.primary[400] },
  dateBadge: {
    paddingVertical: spacing.sm, paddingHorizontal: spacing.md,
    borderRadius: radii.md, alignItems: 'center', minWidth: 52,
  },
  dateNum: { fontFamily: 'Outfit_700Bold' },
  dateMonth: { fontFamily: 'Outfit_600SemiBold' },
  reportName: { fontFamily: 'Outfit_600SemiBold', color: colors.neutral[800] },
  reportSub: { fontFamily: 'Outfit_400Regular', color: colors.neutral[500], marginTop: 2 },
});

export const fontFamilies = {
  primary: 'Outfit_400Regular',
  primaryMedium: 'Outfit_500Medium',
  primarySemiBold: 'Outfit_600SemiBold',
  primaryBold: 'Outfit_700Bold',
  primaryExtraBold: 'Outfit_800ExtraBold',
  hindi: 'NotoSansDevanagari_400Regular',
  hindiBold: 'NotoSansDevanagari_700Bold',
};

export const fontScales = {
  normal: 1,
  large: 1.2,
  xlarge: 1.45,
};

export const baseSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  '2xl': 28,
  '3xl': 34,
  '4xl': 42,
};

export function getScaledSize(base, scale = 'normal') {
  return Math.round(base * (fontScales[scale] || 1));
}

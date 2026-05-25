export const colors = {
  primary: {
    50: '#FFF3E0', 100: '#FFE0B2', 200: '#FFCC80', 300: '#FFB74D',
    400: '#FFA726', 500: '#FF9800', 600: '#FB8C00', 700: '#F57C00',
    800: '#EF6C00', 900: '#E65100',
  },
  secondary: {
    50: '#E0F7F5', 100: '#B2EBE6', 200: '#80DED5', 300: '#4DD1C4',
    400: '#26C6B7', 500: '#00BBA9', 600: '#00AB9A', 700: '#009886',
    800: '#008573', 900: '#006452',
  },
  success: '#4CAF50',
  successLight: '#E8F5E9',
  warning: '#FFC107',
  warningLight: '#FFF8E1',
  danger: '#EF5350',
  dangerLight: '#FFEBEE',
  info: '#42A5F5',
  infoLight: '#E3F2FD',
  neutral: {
    0: '#FFFFFF', 50: '#FAFAFA', 100: '#F5F5F5', 200: '#EEEEEE',
    300: '#E0E0E0', 400: '#BDBDBD', 500: '#9E9E9E', 600: '#757575',
    700: '#616161', 800: '#424242', 900: '#212121',
  },
  surface: {
    bg: '#FFF8F0',
    card: '#FFFFFF',
    overlay: 'rgba(0,0,0,0.45)',
  },
};

export const highContrastColors = {
  ...colors,
  surface: { bg: '#111111', card: '#1E1E1E', overlay: 'rgba(0,0,0,0.7)' },
  neutral: {
    ...colors.neutral,
    0: '#000000', 50: '#111111', 100: '#1A1A1A', 200: '#2A2A2A',
    300: '#444444', 900: '#FFFFFF', 800: '#F5F5F5', 700: '#E0E0E0',
    600: '#CCCCCC', 500: '#AAAAAA',
  },
  primary: { ...colors.primary, 500: '#FF9800', 700: '#F57C00' },
};

export const cardAccents = {
  appointment: { accent: '#2196F3', bg: '#E3F2FD' },
  medicine:    { accent: '#4CAF50', bg: '#E8F5E9' },
  reports:     { accent: '#9C27B0', bg: '#F3E5F5' },
  emergency:   { accent: '#F44336', bg: '#FFEBEE' },
  helpline:    { accent: '#00BCD4', bg: '#E0F7FA' },
  hospital:    { accent: '#FF9800', bg: '#FFF3E0' },
};

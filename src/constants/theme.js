import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const theme = {
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    containerMargin: 20,
    gutter: 12,
  },
  typography: {
    h1: {
      fontSize: 28,
      fontWeight: '700',
      lineHeight: 34,
      letterSpacing: -0.5,
    },
    h2: {
      fontSize: 22,
      fontWeight: '600',
      lineHeight: 28,
      letterSpacing: -0.3,
    },
    h3: {
      fontSize: 18,
      fontWeight: '600',
      lineHeight: 24,
      letterSpacing: -0.2,
    },
    bodyLarge: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 22,
    },
    bodyMedium: {
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 20,
    },
    labelSmall: {
      fontSize: 12,
      fontWeight: '500',
      lineHeight: 16,
    },
    bold: '700',
    semiBold: '600',
    medium: '500',
    regular: '400',
  },
  roundness: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },
  dimensions: {
    width,
    height,
  },
};

export default theme;

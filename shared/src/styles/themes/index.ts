import { colors, spacing, typography, borderRadius, shadows } from '../tokens';

export const defaultTheme = {
  colors: {
    ...colors,
    background: '#ffffff',
    foreground: colors.secondary[900],
    muted: colors.secondary[100],
    border: colors.secondary[200],
  },
  spacing,
  typography,
  borderRadius,
  shadows,
} as const;

export const darkTheme = {
  colors: {
    ...colors,
    background: colors.secondary[900],
    foreground: colors.secondary[50],
    muted: colors.secondary[800],
    border: colors.secondary[700],
  },
  spacing,
  typography,
  borderRadius,
  shadows,
} as const;

export type Theme = typeof defaultTheme;
export type ThemeColors = typeof defaultTheme.colors;

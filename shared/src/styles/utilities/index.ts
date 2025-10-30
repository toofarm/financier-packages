import React from 'react';
import { Theme } from '../themes';

// Utility functions for consistent styling
export const getThemeColor = (theme: Theme, colorPath: string): string => {
  const keys = colorPath.split('.');
  let value: any = theme.colors;

  for (const key of keys) {
    value = value[key];
    if (value === undefined) {
      console.warn(`Color path "${colorPath}" not found in theme`);
      return '#000000';
    }
  }

  return value;
};

export const getSpacing = (
  theme: Theme,
  size: keyof typeof theme.spacing
): string => {
  return theme.spacing[size];
};

export const getBorderRadius = (
  theme: Theme,
  size: keyof typeof theme.borderRadius
): string => {
  return theme.borderRadius[size];
};

export const getShadow = (
  theme: Theme,
  size: keyof typeof theme.shadows
): string => {
  return theme.shadows[size];
};

// Common style combinations
export const commonStyles = {
  card: {
    backgroundColor: 'var(--color-background)',
    borderRadius: 'var(--border-radius-md)',
    boxShadow: 'var(--shadow-sm)',
    padding: 'var(--spacing-md)',
  },
  button: {
    primary: {
      backgroundColor: 'var(--color-primary-500)',
      color: 'white',
      borderRadius: 'var(--border-radius-md)',
      padding: 'var(--spacing-sm) var(--spacing-md)',
      fontWeight: 'var(--font-weight-medium)',
    },
    secondary: {
      backgroundColor: 'var(--color-secondary-100)',
      color: 'var(--color-secondary-700)',
      borderRadius: 'var(--border-radius-md)',
      padding: 'var(--spacing-sm) var(--spacing-md)',
      fontWeight: 'var(--font-weight-medium)',
    },
  },
  input: {
    backgroundColor: 'var(--color-background)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--border-radius-md)',
    padding: 'var(--spacing-sm) var(--spacing-md)',
    fontSize: 'var(--font-size-base)',
  },
} as const;

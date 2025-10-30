// Main exports for the shared package
export * from './types';
export * from './constants';
export * from './api/client';
export * from './utils';
export * from './hooks';
export * from './styles';
export * from './storage';

// Re-export commonly used items for convenience
export { api as defaultApi } from './api/client';
export { FinancierAPI } from './api/client';
export { API_CONFIG, API_ENDPOINTS } from './constants';
export {
  formatCurrency,
  formatPercentage,
  calculateTotalBalance,
} from './utils';
export { useAuth, useAccounts, useTransactions, useCategories } from './hooks';

// Re-export styled components
export { Button, Card, Input } from './styles/components';
export { defaultTheme, darkTheme } from './styles/themes';
export { spacing, colors, typography } from './styles/tokens';

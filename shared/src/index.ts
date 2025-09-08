// Main exports for the shared package
export * from './types';
export * from './constants';
export * from './api/client';
export * from './utils';
export * from './hooks';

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

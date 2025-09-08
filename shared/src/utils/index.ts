// Utility functions for financial calculations and formatting
import type { Transaction, Account, Budget, Subcategory } from '../types';

/**
 * Format currency amount for display
 */
export function formatCurrency(
  amount: string | number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string {
  const numericAmount =
    typeof amount === 'string' ? parseFloat(amount) : amount;

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numericAmount);
}

/**
 * Format percentage for display
 */
export function formatPercentage(
  value: number,
  decimals: number = 1,
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100);
}

/**
 * Calculate total balance across all accounts
 */
export function calculateTotalBalance(accounts: Account[]): number {
  return accounts.reduce((total, account) => {
    return total + parseFloat(account.balance);
  }, 0);
}

/**
 * Calculate total spending for a period
 */
export function calculateTotalSpending(
  transactions: Transaction[],
  startDate?: string,
  endDate?: string
): number {
  let filteredTransactions = transactions.filter(
    t => t.transaction_type === 'expense'
  );

  if (startDate) {
    filteredTransactions = filteredTransactions.filter(
      t => t.date >= startDate
    );
  }

  if (endDate) {
    filteredTransactions = filteredTransactions.filter(t => t.date <= endDate);
  }

  return filteredTransactions.reduce((total, transaction) => {
    return total + parseFloat(transaction.amount);
  }, 0);
}

/**
 * Calculate total income for a period
 */
export function calculateTotalIncome(
  transactions: Transaction[],
  startDate?: string,
  endDate?: string
): number {
  let filteredTransactions = transactions.filter(
    t => t.transaction_type === 'income'
  );

  if (startDate) {
    filteredTransactions = filteredTransactions.filter(
      t => t.date >= startDate
    );
  }

  if (endDate) {
    filteredTransactions = filteredTransactions.filter(t => t.date <= endDate);
  }

  return filteredTransactions.reduce((total, transaction) => {
    return total + parseFloat(transaction.amount);
  }, 0);
}

/**
 * Calculate net worth (total assets - total liabilities)
 */
export function calculateNetWorth(accounts: Account[]): number {
  const assets = accounts
    .filter(account =>
      ['checking', 'savings', 'investment'].includes(account.account_type)
    )
    .reduce((total, account) => total + parseFloat(account.balance), 0);

  const liabilities = accounts
    .filter(account => ['credit_card', 'loan'].includes(account.account_type))
    .reduce(
      (total, account) => total + Math.abs(parseFloat(account.balance)),
      0
    );

  return assets - liabilities;
}

/**
 * Calculate budget utilization percentage
 */
export function calculateBudgetUtilization(budget: Budget): number {
  const totalAmount = parseFloat(budget.total_amount);
  const spentAmount = parseFloat(budget.spent_amount);

  if (totalAmount === 0) return 0;

  return (spentAmount / totalAmount) * 100;
}

/**
 * Check if budget is over limit
 */
export function isOverBudget(budget: Budget): boolean {
  return parseFloat(budget.spent_amount) > parseFloat(budget.total_amount);
}

/**
 * Check if budget is near limit (default 80%)
 */
export function isNearBudgetLimit(
  budget: Budget,
  threshold: number = 80
): boolean {
  return calculateBudgetUtilization(budget) >= threshold;
}

/**
 * Calculate subcategory budget utilization
 */
export function calculateSubcategoryUtilization(
  subcategory: Subcategory
): number {
  const budget = parseFloat(subcategory.monthly_budget || '0');
  const spent = parseFloat(subcategory.monthly_spent);

  if (budget === 0) return 0;

  return (spent / budget) * 100;
}

/**
 * Check if subcategory is over budget
 */
export function isSubcategoryOverBudget(subcategory: Subcategory): boolean {
  const budget = parseFloat(subcategory.monthly_budget || '0');
  const spent = parseFloat(subcategory.monthly_spent);

  return spent > budget;
}

/**
 * Format date for display
 */
export function formatDate(
  dateString: string,
  format: 'short' | 'long' | 'time' = 'short',
  locale: string = 'en-US'
): string {
  const date = new Date(dateString);

  switch (format) {
    case 'short':
      return date.toLocaleDateString(locale, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    case 'long':
      return date.toLocaleDateString(locale, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    case 'time':
      return date.toLocaleString(locale, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      });
    default:
      return date.toLocaleDateString(locale);
  }
}

/**
 * Get relative time string (e.g., "2 days ago")
 */
export function getRelativeTime(
  dateString: string,
  locale: string = 'en-US'
): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600)
    return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400)
    return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 2592000)
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  if (diffInSeconds < 31536000)
    return `${Math.floor(diffInSeconds / 2592000)} months ago`;

  return `${Math.floor(diffInSeconds / 31536000)} years ago`;
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Generate a random color for categories/subcategories
 */
export function generateRandomColor(): string {
  const colors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#96CEB4',
    '#FFEAA7',
    '#DDA0DD',
    '#98D8C8',
    '#F7DC6F',
    '#BB8FCE',
    '#85C1E9',
    '#F8C471',
    '#82E0AA',
    '#F1948A',
    '#85C1E9',
    '#D7BDE2',
  ];

  return colors[Math.floor(Math.random() * colors.length)];
}

/**
 * Debounce function for search inputs
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Deep clone an object
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime()) as any;
  if (obj instanceof Array) return obj.map(item => deepClone(item)) as any;
  if (typeof obj === 'object') {
    const clonedObj = {} as any;
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key]);
      }
    }
    return clonedObj;
  }
  return obj;
}

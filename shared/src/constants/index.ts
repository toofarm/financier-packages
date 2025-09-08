// API Configuration and Constants
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  API_VERSION: 'v1',
  TIMEOUT: 10000,
} as const;

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/api/v1/auth/token/',
    REFRESH: '/api/v1/auth/token/refresh/',
    REGISTER: '/api/v1/accounts/users/register/',
    ME: '/api/v1/accounts/users/me/',
  },
  
  // Accounts
  ACCOUNTS: {
    LIST: '/api/v1/accounts/accounts/',
    CREATE: '/api/v1/accounts/accounts/',
    DETAIL: (id: number) => `/api/v1/accounts/accounts/${id}/`,
    UPDATE: (id: number) => `/api/v1/accounts/accounts/${id}/`,
    DELETE: (id: number) => `/api/v1/accounts/accounts/${id}/`,
  },
  
  // Categories
  CATEGORIES: {
    LIST: '/api/v1/categories/',
    CREATE: '/api/v1/categories/',
    DETAIL: (id: number) => `/api/v1/categories/${id}/`,
    UPDATE: (id: number) => `/api/v1/categories/${id}/`,
    DELETE: (id: number) => `/api/v1/categories/${id}/`,
    TREE: '/api/v1/categories/tree/',
  },
  
  // Subcategories
  SUBCATEGORIES: {
    LIST: '/api/v1/subcategories/subcategories/',
    CREATE: '/api/v1/subcategories/subcategories/',
    DETAIL: (id: number) => `/api/v1/subcategories/subcategories/${id}/`,
    UPDATE: (id: number) => `/api/v1/subcategories/subcategories/${id}/`,
    DELETE: (id: number) => `/api/v1/subcategories/subcategories/${id}/`,
    TREE: '/api/v1/subcategories/subcategories/tree/',
    BUDGETS: '/api/v1/subcategories/subcategories/budgets/',
    OVER_BUDGET: '/api/v1/subcategories/subcategories/over_budget/',
    ADD_RULE: (id: number) => `/api/v1/subcategories/subcategories/${id}/add_rule/`,
  },
  
  // Subcategory Rules
  RULES: {
    LIST: '/api/v1/subcategories/rules/',
    CREATE: '/api/v1/subcategories/rules/',
    DETAIL: (id: number) => `/api/v1/subcategories/rules/${id}/`,
    UPDATE: (id: number) => `/api/v1/subcategories/rules/${id}/`,
    DELETE: (id: number) => `/api/v1/subcategories/rules/${id}/`,
  },
  
  // Transactions
  TRANSACTIONS: {
    LIST: '/api/v1/transactions/',
    CREATE: '/api/v1/transactions/',
    DETAIL: (id: number) => `/api/v1/transactions/${id}/`,
    UPDATE: (id: number) => `/api/v1/transactions/${id}/`,
    DELETE: (id: number) => `/api/v1/transactions/${id}/`,
  },
  
  // Budgets
  BUDGETS: {
    LIST: '/api/v1/budgets/',
    CREATE: '/api/v1/budgets/',
    DETAIL: (id: number) => `/api/v1/budgets/${id}/`,
    UPDATE: (id: number) => `/api/v1/budgets/${id}/`,
    DELETE: (id: number) => `/api/v1/budgets/${id}/`,
  },
  
  // Reports
  REPORTS: {
    LIST: '/api/v1/reports/',
    CREATE: '/api/v1/reports/',
    DETAIL: (id: number) => `/api/v1/reports/${id}/`,
    UPDATE: (id: number) => `/api/v1/reports/${id}/`,
    DELETE: (id: number) => `/api/v1/reports/${id}/`,
  },
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const CURRENCY_CODES = [
  'USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'CNY', 'SEK', 'NZD',
  'MXN', 'SGD', 'HKD', 'NOK', 'TRY', 'RUB', 'INR', 'BRL', 'ZAR', 'KRW'
] as const;

export const DEFAULT_CURRENCY = 'USD' as const;

export const DATE_FORMATS = {
  API_DATE: 'YYYY-MM-DD',
  API_DATETIME: 'YYYY-MM-DDTHH:mm:ssZ',
  DISPLAY_DATE: 'MMM DD, YYYY',
  DISPLAY_DATETIME: 'MMM DD, YYYY HH:mm',
  SHORT_DATE: 'MM/DD/YYYY',
} as const;

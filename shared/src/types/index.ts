declare global {
  // Allow access to process.env with string keys
  // and type process as NodeJS.Process if available
  // This is useful for both Node.js and browser (polyfilled) environments
  // in a TypeScript monorepo.
  // You may need to add @types/node as a devDependency for full type support.
  namespace NodeJS {
    interface ProcessEnv {
      [key: string]: string | undefined;
    }
    interface Process {
      env: ProcessEnv;
      // Add more properties if needed
    }
  }

  // For environments where process is not defined, allow it as any
  // (e.g., browser builds that polyfill process)
  // eslint-disable-next-line no-var
  var process: NodeJS.Process;
}

// Core API types matching Django models
export interface User {
  id: number;
  username: string;
  email: string;
  phone_number?: string;
  date_of_birth?: string;
  is_verified: boolean;
  default_currency: string;
  timezone: string;
  first_name: string;
  last_name: string;
  date_joined: string;
  last_login?: string;
}

export interface UserProfile {
  id: number;
  user: number;
  bio?: string;
  profile_picture?: string;
  monthly_income_goal?: string;
  monthly_expense_limit?: string;
  notification_preferences: Record<string, any>;
}

export type AccountType =
  | 'checking'
  | 'savings'
  | 'credit_card'
  | 'investment'
  | 'loan'
  | 'other';

export interface Account {
  id: number;
  user: number;
  name: string;
  account_type: AccountType;
  institution?: string;
  account_number?: string;
  balance: string;
  currency: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type CategoryType = 'income' | 'expense' | 'transfer';

export interface Category {
  id: number;
  user: number;
  name: string;
  description?: string;
  category_type: CategoryType;
  color: string;
  icon?: string;
  parent?: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Subcategory {
  id: number;
  user: number;
  category: number;
  name: string;
  description?: string;
  color: string;
  icon?: string;
  monthly_budget?: string;
  monthly_spent: string;
  priority: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type TransactionType = 'income' | 'expense' | 'transfer' | 'adjustment';
export type TransactionStatus =
  | 'pending'
  | 'completed'
  | 'cancelled'
  | 'failed';

export interface Transaction {
  id: number;
  user: number;
  account: number;
  category?: number;
  subcategory?: number;
  amount: string;
  transaction_type: TransactionType;
  description: string;
  notes?: string;
  date: string;
  time?: string;
  status: TransactionStatus;
  reference_number?: string;
  merchant?: string;
  location?: string;
  receipt_image?: string;
  created_at: string;
  updated_at: string;
}

export type RecurringFrequency = 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface RecurringTransaction {
  id: number;
  user: number;
  account: number;
  category?: number;
  amount: string;
  description: string;
  frequency: RecurringFrequency;
  start_date: string;
  end_date?: string;
  next_due_date: string;
  is_active: boolean;
  auto_create: boolean;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface TransactionTag {
  id: number;
  user: number;
  name: string;
  color: string;
  created_at: string;
}

export interface TransactionTagRelation {
  id: number;
  transaction: number;
  tag: number;
  created_at: string;
}

export type BudgetPeriod = 'monthly' | 'quarterly' | 'yearly' | 'custom';

export interface Budget {
  id: number;
  user: number;
  name: string;
  description?: string;
  period: BudgetPeriod;
  start_date: string;
  end_date: string;
  total_amount: string;
  spent_amount: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface BudgetCategory {
  id: number;
  budget: number;
  category: number;
  allocated_amount: string;
  spent_amount: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export type ReportType =
  | 'income_expense'
  | 'category_breakdown'
  | 'budget_analysis'
  | 'cash_flow'
  | 'net_worth'
  | 'custom';

export type ReportPeriod =
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'quarterly'
  | 'yearly'
  | 'custom';

export interface Report {
  id: number;
  user: number;
  name: string;
  report_type: ReportType;
  period: ReportPeriod;
  start_date: string;
  end_date: string;
  data: Record<string, any>;
  summary?: string;
  is_saved: boolean;
  created_at: string;
  updated_at: string;
}

export type SubcategoryRuleType =
  | 'keyword'
  | 'merchant'
  | 'amount_range'
  | 'regex';

export interface SubcategoryRule {
  id: number;
  user: number;
  subcategory: number;
  rule_type: SubcategoryRuleType;
  rule_value: string;
  min_amount?: string;
  max_amount?: string;
  priority: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// API Response types
export interface PaginatedResponse<T> {
  count: number;
  next?: string;
  previous?: string;
  results: T[];
}

export interface APIError {
  detail?: string;
  message?: string;
  errors?: Record<string, string[]>;
}

// Request/Response types for API calls
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access: string;
  refresh: string;
  user: User;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  password_confirm: string;
  first_name?: string;
  last_name?: string;
}

export interface CreateTransactionRequest {
  account: number;
  category?: number;
  subcategory?: number;
  amount: string;
  transaction_type: TransactionType;
  description: string;
  notes?: string;
  date: string;
  time?: string;
  merchant?: string;
  location?: string;
}

export interface UpdateTransactionRequest
  extends Partial<CreateTransactionRequest> {
  id: number;
}

export interface CreateAccountRequest {
  name: string;
  account_type: AccountType;
  institution?: string;
  account_number?: string;
  balance?: string;
  currency?: string;
}

export interface CreateCategoryRequest {
  name: string;
  description?: string;
  category_type: CategoryType;
  color?: string;
  icon?: string;
  parent?: number;
}

export interface CreateSubcategoryRequest {
  category: number;
  name: string;
  description?: string;
  color?: string;
  icon?: string;
  monthly_budget?: string;
  priority?: number;
}

export interface CreateBudgetRequest {
  name: string;
  description?: string;
  period: BudgetPeriod;
  start_date: string;
  end_date: string;
  total_amount: string;
}

export interface CreateSubcategoryRuleRequest {
  subcategory: number;
  rule_type: SubcategoryRuleType;
  rule_value: string;
  min_amount?: string;
  max_amount?: string;
  priority?: number;
}

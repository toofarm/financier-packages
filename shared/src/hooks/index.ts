'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { api } from '../api/client';
import type {
  User,
  Account,
  Category,
  Subcategory,
  Transaction,
  Budget,
  Report,
  SubcategoryRule,
  CreateTransactionRequest,
  CreateAccountRequest,
  CreateCategoryRequest,
  CreateSubcategoryRequest,
  CreateBudgetRequest,
  CreateSubcategoryRuleRequest,
  LoginRequest,
  RegisterRequest,
  PaginatedResponse,
} from '../types';

// Authentication hooks
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const currentUser = await api.getCurrentUser();
        setUser(currentUser);
        setIsAuthenticated(true);
      } catch (error) {
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = useCallback(async (credentials: LoginRequest) => {
    try {
      const response = await api.login(credentials);
      setUser(response.user);
      setIsAuthenticated(true);
      return response;
    } catch (error) {
      throw error;
    }
  }, []);

  const register = useCallback(async (userData: RegisterRequest) => {
    try {
      const newUser = await api.register(userData);
      return newUser;
    } catch (error) {
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    await api.logout();
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    register,
    logout,
  };
}

// Account hooks
export function useAccounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAccounts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.getAccounts();
      setAccounts(response.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch accounts');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createAccount = useCallback(
    async (accountData: CreateAccountRequest) => {
      try {
        const newAccount = await api.createAccount(accountData);
        setAccounts((prev: Account[]) => [...prev, newAccount]);
        return newAccount;
      } catch (err) {
        throw err;
      }
    },
    []
  );

  const updateAccount = useCallback(
    async (id: number, accountData: Partial<CreateAccountRequest>) => {
      try {
        const updatedAccount = await api.updateAccount(id, accountData);
        setAccounts((prev: Account[]) =>
          prev.map((account: Account) =>
            account.id === id ? updatedAccount : account
          )
        );
        return updatedAccount;
      } catch (err) {
        throw err;
      }
    },
    []
  );

  const deleteAccount = useCallback(async (id: number) => {
    try {
      await api.deleteAccount(id);
      setAccounts((prev: Account[]) =>
        prev.filter((account: Account) => account.id !== id)
      );
    } catch (err) {
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  return {
    accounts,
    isLoading,
    error,
    fetchAccounts,
    createAccount,
    updateAccount,
    deleteAccount,
  };
}

// Category hooks
export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.getCategories();
      setCategories(response.results);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to fetch categories'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchCategoryTree = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const tree = await api.getCategoryTree();
      setCategories(tree);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to fetch category tree'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createCategory = useCallback(
    async (categoryData: CreateCategoryRequest) => {
      try {
        const newCategory = await api.createCategory(categoryData);
        setCategories((prev: Category[]) => [...prev, newCategory]);
        return newCategory;
      } catch (err) {
        throw err;
      }
    },
    []
  );

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return {
    categories,
    isLoading,
    error,
    fetchCategories,
    fetchCategoryTree,
    createCategory,
  };
}

// Subcategory hooks
export function useSubcategories() {
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSubcategories = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.getSubcategories();
      setSubcategories(response.results);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to fetch subcategories'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchSubcategoryTree = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const tree = await api.getSubcategoryTree();
      setSubcategories(tree);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to fetch subcategory tree'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchSubcategoriesWithBudgets = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const budgetSubcategories = await api.getSubcategoriesWithBudgets();
      setSubcategories(budgetSubcategories);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to fetch subcategories with budgets'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchOverBudgetSubcategories = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const overBudget = await api.getOverBudgetSubcategories();
      setSubcategories(overBudget);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to fetch over-budget subcategories'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createSubcategory = useCallback(
    async (subcategoryData: CreateSubcategoryRequest) => {
      try {
        const newSubcategory = await api.createSubcategory(subcategoryData);
        setSubcategories((prev: Subcategory[]) => [...prev, newSubcategory]);
        return newSubcategory;
      } catch (err) {
        throw err;
      }
    },
    []
  );

  useEffect(() => {
    fetchSubcategories();
  }, [fetchSubcategories]);

  return {
    subcategories,
    isLoading,
    error,
    fetchSubcategories,
    fetchSubcategoryTree,
    fetchSubcategoriesWithBudgets,
    fetchOverBudgetSubcategories,
    createSubcategory,
  };
}

// Transaction hooks
export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.getTransactions();
      setTransactions(response.results);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to fetch transactions'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createTransaction = useCallback(
    async (transactionData: CreateTransactionRequest) => {
      try {
        const newTransaction = await api.createTransaction(transactionData);
        setTransactions((prev: Transaction[]) => [newTransaction, ...prev]);
        return newTransaction;
      } catch (err) {
        throw err;
      }
    },
    []
  );

  const updateTransaction = useCallback(
    async (id: number, transactionData: Partial<CreateTransactionRequest>) => {
      try {
        const updatedTransaction = await api.updateTransaction(
          id,
          transactionData
        );
        setTransactions((prev: Transaction[]) =>
          prev.map((transaction: Transaction) =>
            transaction.id === id ? updatedTransaction : transaction
          )
        );
        return updatedTransaction;
      } catch (err) {
        throw err;
      }
    },
    []
  );

  const deleteTransaction = useCallback(async (id: number) => {
    try {
      await api.deleteTransaction(id);
      setTransactions((prev: Transaction[]) =>
        prev.filter((transaction: Transaction) => transaction.id !== id)
      );
    } catch (err) {
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  return {
    transactions,
    isLoading,
    error,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };
}

// Budget hooks
export function useBudgets() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBudgets = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.getBudgets();
      setBudgets(response.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch budgets');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createBudget = useCallback(async (budgetData: CreateBudgetRequest) => {
    try {
      const newBudget = await api.createBudget(budgetData);
      setBudgets((prev: Budget[]) => [...prev, newBudget]);
      return newBudget;
    } catch (err) {
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchBudgets();
  }, [fetchBudgets]);

  return {
    budgets,
    isLoading,
    error,
    fetchBudgets,
    createBudget,
  };
}

// Report hooks
export function useReports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReports = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.getReports();
      setReports(response.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch reports');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createReport = useCallback(async (reportData: Partial<Report>) => {
    try {
      const newReport = await api.createReport(reportData);
      setReports((prev: Report[]) => [...prev, newReport]);
      return newReport;
    } catch (err) {
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  return {
    reports,
    isLoading,
    error,
    fetchReports,
    createReport,
  };
}

// Subcategory Rule hooks
export function useSubcategoryRules() {
  const [rules, setRules] = useState<SubcategoryRule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRules = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.getSubcategoryRules();
      setRules(response.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch rules');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createRule = useCallback(
    async (ruleData: CreateSubcategoryRuleRequest) => {
      try {
        const newRule = await api.createSubcategoryRule(ruleData);
        setRules((prev: SubcategoryRule[]) => [...prev, newRule]);
        return newRule;
      } catch (err) {
        throw err;
      }
    },
    []
  );

  const addRuleToSubcategory = useCallback(
    async (subcategoryId: number, ruleData: CreateSubcategoryRuleRequest) => {
      try {
        const newRule = await api.addRuleToSubcategory(subcategoryId, ruleData);
        setRules((prev: SubcategoryRule[]) => [...prev, newRule]);
        return newRule;
      } catch (err) {
        throw err;
      }
    },
    []
  );

  useEffect(() => {
    fetchRules();
  }, [fetchRules]);

  return {
    rules,
    isLoading,
    error,
    fetchRules,
    createRule,
    addRuleToSubcategory,
  };
}

// Utility hooks
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);

        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue]
  );

  return [storedValue, setValue] as const;
}

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

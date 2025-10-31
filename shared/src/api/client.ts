import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { API_CONFIG, API_ENDPOINTS, HTTP_STATUS } from '../constants';
import { getTokenStorage, type TokenStorage } from '../storage';
import type {
  User,
  Account,
  Category,
  Subcategory,
  Transaction,
  Budget,
  Report,
  SubcategoryRule,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  CreateTransactionRequest,
  CreateAccountRequest,
  CreateCategoryRequest,
  CreateSubcategoryRequest,
  CreateBudgetRequest,
  CreateSubcategoryRuleRequest,
  PaginatedResponse,
  APIError,
} from '../types';

export class FinancierAPI {
  private client: AxiosInstance;
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private storage: TokenStorage;

  constructor(baseURL?: string, storage?: TokenStorage) {
    this.client = axios.create({
      baseURL: baseURL || API_CONFIG.BASE_URL,
      timeout: API_CONFIG.TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Use provided storage or default
    this.storage = storage || getTokenStorage();

    // Load tokens from storage if available
    this.loadTokensFromStorage();

    this.setupInterceptors();
  }

  private async loadTokensFromStorage(): Promise<void> {
    try {
      const accessToken = await Promise.resolve(this.storage.getAccessToken());
      const refreshToken = await Promise.resolve(
        this.storage.getRefreshToken()
      );
      if (accessToken && refreshToken) {
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
      }
    } catch (error) {
      console.warn('Failed to load tokens from storage:', error);
    }
  }

  private setupInterceptors() {
    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      config => {
        if (this.accessToken) {
          config.headers.Authorization = `Bearer ${this.accessToken}`;
        }
        return config;
      },
      error => Promise.reject(error)
    );

    // Response interceptor to handle token refresh
    this.client.interceptors.response.use(
      response => response,
      async error => {
        const originalRequest = error.config;

        if (
          error.response?.status === HTTP_STATUS.UNAUTHORIZED &&
          !originalRequest._retry
        ) {
          originalRequest._retry = true;

          try {
            await this.refreshAccessToken();
            originalRequest.headers.Authorization = `Bearer ${this.accessToken}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            this.clearTokens();
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  // Authentication methods
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await this.client.post<LoginResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );

    await this.setTokens(response.data.access, response.data.refresh);
    return response.data;
  }

  async register(userData: RegisterRequest): Promise<User> {
    const response = await this.client.post<User>(
      API_ENDPOINTS.AUTH.REGISTER,
      userData
    );
    return response.data;
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.client.get<User>(API_ENDPOINTS.AUTH.ME);
    return response.data;
  }

  async refreshAccessToken(): Promise<void> {
    if (!this.refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await this.client.post<{ access: string }>(
      API_ENDPOINTS.AUTH.REFRESH,
      { refresh: this.refreshToken }
    );

    // Update access token in memory and storage
    this.accessToken = response.data.access;
    await Promise.resolve(this.storage.setAccessToken(response.data.access));
  }

  async logout(): Promise<void> {
    await this.clearTokens();
  }

  private async setTokens(access: string, refresh: string): Promise<void> {
    this.accessToken = access;
    this.refreshToken = refresh;

    // Store in platform-appropriate storage
    try {
      await Promise.resolve(this.storage.setAccessToken(access));
      await Promise.resolve(this.storage.setRefreshToken(refresh));
    } catch (error) {
      console.warn('Failed to store tokens:', error);
      // Still keep tokens in memory even if storage fails
    }
  }

  private async clearTokens(): Promise<void> {
    this.accessToken = null;
    this.refreshToken = null;

    try {
      await Promise.resolve(this.storage.clearTokens());
    } catch (error) {
      console.warn('Failed to clear tokens from storage:', error);
    }
  }

  // Account methods
  async getAccounts(): Promise<PaginatedResponse<Account>> {
    const response = await this.client.get<PaginatedResponse<Account>>(
      API_ENDPOINTS.ACCOUNTS.LIST
    );
    return response.data;
  }

  async createAccount(accountData: CreateAccountRequest): Promise<Account> {
    const response = await this.client.post<Account>(
      API_ENDPOINTS.ACCOUNTS.CREATE,
      accountData
    );
    return response.data;
  }

  async updateAccount(
    id: number,
    accountData: Partial<CreateAccountRequest>
  ): Promise<Account> {
    const response = await this.client.put<Account>(
      API_ENDPOINTS.ACCOUNTS.UPDATE(id),
      accountData
    );
    return response.data;
  }

  async deleteAccount(id: number): Promise<void> {
    await this.client.delete(API_ENDPOINTS.ACCOUNTS.DELETE(id));
  }

  // Category methods
  async getCategories(): Promise<PaginatedResponse<Category>> {
    const response = await this.client.get<PaginatedResponse<Category>>(
      API_ENDPOINTS.CATEGORIES.LIST
    );
    return response.data;
  }

  async getCategoryTree(): Promise<Category[]> {
    const response = await this.client.get<Category[]>(
      API_ENDPOINTS.CATEGORIES.TREE
    );
    return response.data;
  }

  async createCategory(categoryData: CreateCategoryRequest): Promise<Category> {
    const response = await this.client.post<Category>(
      API_ENDPOINTS.CATEGORIES.CREATE,
      categoryData
    );
    return response.data;
  }

  // Subcategory methods
  async getSubcategories(): Promise<PaginatedResponse<Subcategory>> {
    const response = await this.client.get<PaginatedResponse<Subcategory>>(
      API_ENDPOINTS.SUBCATEGORIES.LIST
    );
    return response.data;
  }

  async getSubcategoryTree(): Promise<Subcategory[]> {
    const response = await this.client.get<Subcategory[]>(
      API_ENDPOINTS.SUBCATEGORIES.TREE
    );
    return response.data;
  }

  async getSubcategoriesWithBudgets(): Promise<Subcategory[]> {
    const response = await this.client.get<Subcategory[]>(
      API_ENDPOINTS.SUBCATEGORIES.BUDGETS
    );
    return response.data;
  }

  async getOverBudgetSubcategories(): Promise<Subcategory[]> {
    const response = await this.client.get<Subcategory[]>(
      API_ENDPOINTS.SUBCATEGORIES.OVER_BUDGET
    );
    return response.data;
  }

  async createSubcategory(
    subcategoryData: CreateSubcategoryRequest
  ): Promise<Subcategory> {
    const response = await this.client.post<Subcategory>(
      API_ENDPOINTS.SUBCATEGORIES.CREATE,
      subcategoryData
    );
    return response.data;
  }

  // Transaction methods
  async getTransactions(): Promise<PaginatedResponse<Transaction>> {
    const response = await this.client.get<PaginatedResponse<Transaction>>(
      API_ENDPOINTS.TRANSACTIONS.LIST
    );
    return response.data;
  }

  async createTransaction(
    transactionData: CreateTransactionRequest
  ): Promise<Transaction> {
    const response = await this.client.post<Transaction>(
      API_ENDPOINTS.TRANSACTIONS.CREATE,
      transactionData
    );
    return response.data;
  }

  async updateTransaction(
    id: number,
    transactionData: Partial<CreateTransactionRequest>
  ): Promise<Transaction> {
    const response = await this.client.put<Transaction>(
      API_ENDPOINTS.TRANSACTIONS.UPDATE(id),
      transactionData
    );
    return response.data;
  }

  async deleteTransaction(id: number): Promise<void> {
    await this.client.delete(API_ENDPOINTS.TRANSACTIONS.DELETE(id));
  }

  // Budget methods
  async getBudgets(): Promise<PaginatedResponse<Budget>> {
    const response = await this.client.get<PaginatedResponse<Budget>>(
      API_ENDPOINTS.BUDGETS.LIST
    );
    return response.data;
  }

  async createBudget(budgetData: CreateBudgetRequest): Promise<Budget> {
    const response = await this.client.post<Budget>(
      API_ENDPOINTS.BUDGETS.CREATE,
      budgetData
    );
    return response.data;
  }

  // Report methods
  async getReports(): Promise<PaginatedResponse<Report>> {
    const response = await this.client.get<PaginatedResponse<Report>>(
      API_ENDPOINTS.REPORTS.LIST
    );
    return response.data;
  }

  async createReport(reportData: Partial<Report>): Promise<Report> {
    const response = await this.client.post<Report>(
      API_ENDPOINTS.REPORTS.CREATE,
      reportData
    );
    return response.data;
  }

  // Subcategory Rule methods
  async getSubcategoryRules(): Promise<PaginatedResponse<SubcategoryRule>> {
    const response = await this.client.get<PaginatedResponse<SubcategoryRule>>(
      API_ENDPOINTS.RULES.LIST
    );
    return response.data;
  }

  async createSubcategoryRule(
    ruleData: CreateSubcategoryRuleRequest
  ): Promise<SubcategoryRule> {
    const response = await this.client.post<SubcategoryRule>(
      API_ENDPOINTS.RULES.CREATE,
      ruleData
    );
    return response.data;
  }

  async addRuleToSubcategory(
    subcategoryId: number,
    ruleData: CreateSubcategoryRuleRequest
  ): Promise<SubcategoryRule> {
    const response = await this.client.post<SubcategoryRule>(
      API_ENDPOINTS.SUBCATEGORIES.ADD_RULE(subcategoryId),
      ruleData
    );
    return response.data;
  }
}

// Create a default instance
export const api = new FinancierAPI();

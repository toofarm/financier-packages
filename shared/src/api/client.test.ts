import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import MockAdapter from 'axios-mock-adapter';
import axios from 'axios';
import { FinancierAPI } from '../api/client';
import { API_ENDPOINTS, HTTP_STATUS } from '../constants';
import type { LoginRequest, User, Account } from '../types';

describe('FinancierAPI', () => {
  let api: FinancierAPI;
  let mockAdapter: MockAdapter;

  beforeEach(() => {
    api = new FinancierAPI('http://localhost:8000');
    // Mock the axios instance used by FinancierAPI
    mockAdapter = new MockAdapter((api as any).client);

    // Clear all mocks before each test
    vi.clearAllMocks();
  });

  afterEach(() => {
    mockAdapter.restore();
  });

  describe('Authentication', () => {
    it('should login successfully and store tokens', async () => {
      const loginData: LoginRequest = {
        email: 'test@example.com',
        password: 'password123',
      };

      const mockResponse = {
        access: 'access-token',
        refresh: 'refresh-token',
      };

      mockAdapter.onPost(API_ENDPOINTS.AUTH.LOGIN).reply(200, mockResponse);

      const result = await api.login(loginData);

      expect(result).toEqual(mockResponse);
      expect(mockAdapter.history.post[0].data).toBe(JSON.stringify(loginData));
    });

    it('should register a new user', async () => {
      const userData = {
        email: 'newuser@example.com',
        password: 'password123',
        first_name: 'John',
        last_name: 'Doe',
        username: 'testuser',
        password_confirm: 'password123',
      };

      const mockUser: User = {
        id: 1,
        email: userData.email,
        first_name: userData.first_name,
        last_name: userData.last_name,
        date_joined: '2024-01-01T00:00:00Z',
        username: 'testuser',
        is_verified: true,
        default_currency: 'USD',
        timezone: 'America/New_York',
      };

      mockAdapter.onPost(API_ENDPOINTS.AUTH.REGISTER).reply(201, mockUser);

      const result = await api.register(userData);

      expect(result).toEqual(mockUser);
    });

    it('should get current user when authenticated', async () => {
      const mockUser: User = {
        id: 1,
        email: 'test@example.com',
        first_name: 'Test',
        last_name: 'User',
        date_joined: '2024-01-01T00:00:00Z',
        username: 'testuser',
        is_verified: true,
        default_currency: 'USD',
        timezone: 'America/New_York',
      };

      mockAdapter.onGet(API_ENDPOINTS.AUTH.ME).reply(200, mockUser);

      const result = await api.getCurrentUser();

      expect(result).toEqual(mockUser);
    });

    it('should refresh access token', async () => {
      const mockResponse = {
        access: 'new-access-token',
      };

      mockAdapter.onPost(API_ENDPOINTS.AUTH.REFRESH).reply(200, mockResponse);

      // Set a refresh token first
      (api as any).refreshToken = 'refresh-token';

      await api.refreshAccessToken();

      expect((api as any).accessToken).toBe('new-access-token');
    });

    it('should logout and clear tokens', () => {
      // Set tokens first
      (api as any).accessToken = 'access-token';
      (api as any).refreshToken = 'refresh-token';

      api.logout();

      expect((api as any).accessToken).toBeNull();
      expect((api as any).refreshToken).toBeNull();
    });
  });

  describe('Account Management', () => {
    it('should get accounts list', async () => {
      const mockAccounts = {
        count: 2,
        next: null,
        previous: null,
        results: [
          { id: 1, name: 'Checking', balance: 1000, account_type: 'checking' },
          { id: 2, name: 'Savings', balance: 5000, account_type: 'savings' },
        ],
      };

      mockAdapter.onGet(API_ENDPOINTS.ACCOUNTS.LIST).reply(200, mockAccounts);

      const result = await api.getAccounts();

      expect(result).toEqual(mockAccounts);
    });

    it('should create a new account', async () => {
      const accountData = {
        name: 'New Account',
        account_type: 'checking' as const,
        initial_balance: 1000,
      };

      const mockAccount: Account = {
        id: 3,
        name: accountData.name,
        balance: accountData.initial_balance.toString(),
        account_type: accountData.account_type,
        created_at: '2024-01-01T00:00:00Z',
        user: 1,
        currency: 'USD',
        is_active: true,
        updated_at: '2024-01-01T00:00:00Z',
      };

      mockAdapter.onPost(API_ENDPOINTS.ACCOUNTS.CREATE).reply(201, mockAccount);

      const result = await api.createAccount(accountData);

      expect(result).toEqual(mockAccount);
    });

    it('should update an existing account', async () => {
      const accountId = 1;
      const updateData = { name: 'Updated Account Name' };

      const mockAccount: Account = {
        id: accountId,
        name: updateData.name,
        balance: '1000',
        account_type: 'checking',
        user: 1,
        currency: 'USD',
        is_active: true,
        updated_at: '2024-01-01T00:00:00Z',
        created_at: '2024-01-01T00:00:00Z',
      };

      mockAdapter
        .onPut(API_ENDPOINTS.ACCOUNTS.UPDATE(accountId))
        .reply(200, mockAccount);

      const result = await api.updateAccount(accountId, updateData);

      expect(result).toEqual(mockAccount);
    });

    it('should delete an account', async () => {
      const accountId = 1;

      mockAdapter.onDelete(API_ENDPOINTS.ACCOUNTS.DELETE(accountId)).reply(204);

      await expect(api.deleteAccount(accountId)).resolves.not.toThrow();
    });
  });

  describe('Error Handling', () => {
    it('should handle network errors', async () => {
      mockAdapter.onGet(API_ENDPOINTS.ACCOUNTS.LIST).networkError();

      await expect(api.getAccounts()).rejects.toThrow();
    });

    it('should handle 404 errors', async () => {
      mockAdapter
        .onGet(API_ENDPOINTS.ACCOUNTS.LIST)
        .reply(404, { detail: 'Not found' });

      await expect(api.getAccounts()).rejects.toThrow();
    });

    it('should handle 500 errors', async () => {
      mockAdapter
        .onGet(API_ENDPOINTS.ACCOUNTS.LIST)
        .reply(500, { detail: 'Internal server error' });

      await expect(api.getAccounts()).rejects.toThrow();
    });
  });
});

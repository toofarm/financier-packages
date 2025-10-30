/**
 * Cross-platform token storage abstraction
 *
 * This interface allows the shared package to work across:
 * - Web browsers (Next.js)
 * - React Native mobile apps
 * - Server-side environments (SSR-safe)
 */

export interface TokenStorage {
  /**
   * Store an access token
   */
  setAccessToken(token: string): Promise<void> | void;

  /**
   * Store a refresh token
   */
  setRefreshToken(token: string): Promise<void> | void;

  /**
   * Retrieve the access token
   */
  getAccessToken(): Promise<string | null> | string | null;

  /**
   * Retrieve the refresh token
   */
  getRefreshToken(): Promise<string | null> | string | null;

  /**
   * Clear all stored tokens
   */
  clearTokens(): Promise<void> | void;
}

/**
 * Default web implementation using localStorage
 * For React Native, apps should provide their own implementation
 * using AsyncStorage or react-native-keychain
 */
class WebTokenStorage implements TokenStorage {
  private readonly ACCESS_TOKEN_KEY = 'financier_access_token';
  private readonly REFRESH_TOKEN_KEY = 'financier_refresh_token';

  setAccessToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.ACCESS_TOKEN_KEY, token);
    }
  }

  setRefreshToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.REFRESH_TOKEN_KEY, token);
    }
  }

  getAccessToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(this.ACCESS_TOKEN_KEY);
    }
    return null;
  }

  getRefreshToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(this.REFRESH_TOKEN_KEY);
    }
    return null;
  }

  clearTokens(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.ACCESS_TOKEN_KEY);
      localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    }
  }
}

// Default storage instance (can be overridden)
let storageInstance: TokenStorage = new WebTokenStorage();

/**
 * Set a custom token storage implementation
 * This allows React Native apps to provide their own storage
 * using AsyncStorage, react-native-keychain, etc.
 */
export function setTokenStorage(storage: TokenStorage): void {
  storageInstance = storage;
}

/**
 * Get the current token storage instance
 */
export function getTokenStorage(): TokenStorage {
  return storageInstance;
}

/**
 * Default export - the storage instance used by the API client
 */
export default storageInstance;

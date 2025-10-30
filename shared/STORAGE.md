# Cross-Platform Token Storage

The shared package uses a storage abstraction layer to support multiple platforms securely.

## Default Behavior (Web)

By default, the package uses `localStorage` for web browsers. This works out-of-the-box for Next.js and other web applications.

## React Native Implementation

For React Native apps, you should provide a secure storage implementation. Here are recommended approaches:

### Option 1: Using React Native Keychain (Recommended - Most Secure)

Install the package:
```bash
npm install react-native-keychain
# or
yarn add react-native-keychain
```

Create a storage implementation:

```typescript
// In your React Native app (e.g., apps/mobile/src/storage.ts)
import * as Keychain from 'react-native-keychain';
import { TokenStorage, setTokenStorage } from '@financier/shared';

class KeychainTokenStorage implements TokenStorage {
  private readonly SERVICE_NAME = 'financier';
  private readonly ACCESS_TOKEN_KEY = 'access_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';

  async setAccessToken(token: string): Promise<void> {
    await Keychain.setGenericPassword(this.ACCESS_TOKEN_KEY, token, {
      service: `${this.SERVICE_NAME}_${this.ACCESS_TOKEN_KEY}`,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
    });
  }

  async setRefreshToken(token: string): Promise<void> {
    await Keychain.setGenericPassword(this.REFRESH_TOKEN_KEY, token, {
      service: `${this.SERVICE_NAME}_${this.REFRESH_TOKEN_KEY}`,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
    });
  }

  async getAccessToken(): Promise<string | null> {
    try {
      const credentials = await Keychain.getGenericPassword({
        service: `${this.SERVICE_NAME}_${this.ACCESS_TOKEN_KEY}`,
      });
      return credentials ? credentials.password : null;
    } catch {
      return null;
    }
  }

  async getRefreshToken(): Promise<string | null> {
    try {
      const credentials = await Keychain.getGenericPassword({
        service: `${this.SERVICE_NAME}_${this.REFRESH_TOKEN_KEY}`,
      });
      return credentials ? credentials.password : null;
    } catch {
      return null;
    }
  }

  async clearTokens(): Promise<void> {
    await Promise.all([
      Keychain.resetGenericPassword({
        service: `${this.SERVICE_NAME}_${this.ACCESS_TOKEN_KEY}`,
      }).catch(() => {}),
      Keychain.resetGenericPassword({
        service: `${this.SERVICE_NAME}_${this.REFRESH_TOKEN_KEY}`,
      }).catch(() => {}),
    ]);
  }
}

// Set this as the default storage before using the API
export function setupSecureStorage() {
  setTokenStorage(new KeychainTokenStorage());
}
```

Then initialize it in your app:

```typescript
// apps/mobile/src/App.tsx or index.ts
import { setupSecureStorage } from './storage';
import { api } from '@financier/shared';

// Set up secure storage before any API calls
setupSecureStorage();

// Now the API will use secure keychain storage
export default function App() {
  // Your app code
}
```

### Option 2: Using AsyncStorage (Less Secure)

For development or if keychain isn't available:

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TokenStorage, setTokenStorage } from '@financier/shared';

class AsyncStorageTokenStorage implements TokenStorage {
  private readonly ACCESS_TOKEN_KEY = 'financier_access_token';
  private readonly REFRESH_TOKEN_KEY = 'financier_refresh_token';

  async setAccessToken(token: string): Promise<void> {
    await AsyncStorage.setItem(this.ACCESS_TOKEN_KEY, token);
  }

  async setRefreshToken(token: string): Promise<void> {
    await AsyncStorage.setItem(this.REFRESH_TOKEN_KEY, token);
  }

  async getAccessToken(): Promise<string | null> {
    return await AsyncStorage.getItem(this.ACCESS_TOKEN_KEY);
  }

  async getRefreshToken(): Promise<string | null> {
    return await AsyncStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  async clearTokens(): Promise<void> {
    await Promise.all([
      AsyncStorage.removeItem(this.ACCESS_TOKEN_KEY),
      AsyncStorage.removeItem(this.REFRESH_TOKEN_KEY),
    ]);
  }
}

export function setupAsyncStorage() {
  setTokenStorage(new AsyncStorageTokenStorage());
}
```

## Custom Storage Implementation

You can also provide your own storage implementation for other platforms or custom needs:

```typescript
import { TokenStorage, setTokenStorage } from '@financier/shared';

class CustomTokenStorage implements TokenStorage {
  async setAccessToken(token: string): Promise<void> {
    // Your custom storage logic
  }

  async setRefreshToken(token: string): Promise<void> {
    // Your custom storage logic
  }

  async getAccessToken(): Promise<string | null> {
    // Your custom retrieval logic
    return null;
  }

  async getRefreshToken(): Promise<string | null> {
    // Your custom retrieval logic
    return null;
  }

  async clearTokens(): Promise<void> {
    // Your custom cleanup logic
  }
}

// Set custom storage
setTokenStorage(new CustomTokenStorage());
```

## Benefits

1. **Cross-platform**: Works on web, iOS, Android, and other platforms
2. **Secure**: Allows use of platform-native secure storage (keychain, secure storage, etc.)
3. **Flexible**: Easy to swap implementations
4. **Type-safe**: Full TypeScript support

## Security Recommendations

- **Web**: Consider using HTTP-only cookies (already implemented in Next.js API routes)
- **React Native**: Use `react-native-keychain` for maximum security
- **Tokens**: Never log or expose tokens in error messages or console logs


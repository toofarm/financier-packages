import { vi } from 'vitest';

// Mock process.env for Node.js environment
Object.defineProperty(process, 'env', {
  value: {
    NEXT_PUBLIC_API_URL: 'http://localhost:8000',
    NODE_ENV: 'test',
  },
  writable: true,
});

// Mock localStorage for Node.js environment
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

Object.defineProperty(global, 'localStorage', {
  value: localStorageMock,
  writable: true,
});

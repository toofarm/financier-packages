import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/api/**/*.ts'],
      exclude: [
        'src/api/**/*.d.ts',
        'src/api/**/*.test.ts',
        'src/api/**/*.spec.ts',
      ],
    },
  },
});

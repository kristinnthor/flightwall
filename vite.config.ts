import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  build: { target: 'chrome85' },
  test: {
    environment: 'happy-dom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
  },
});

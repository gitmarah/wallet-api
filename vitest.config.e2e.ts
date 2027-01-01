import { existsSync } from 'node:fs';
import { defineConfig } from 'vitest/config';
if(existsSync('.env')) process.loadEnvFile();
process.env.DB_NAME = 'wallet_test';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
  },
});

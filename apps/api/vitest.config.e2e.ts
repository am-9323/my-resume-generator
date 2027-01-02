import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';
import { getTestDatabaseUrl } from './test/test-database.js';

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    globalSetup: ['./test/global-setup.ts'],
    // .env の DATABASE_URL（開発用 DB）より、ここで渡す値が優先される
    env: { DATABASE_URL: getTestDatabaseUrl() },
    // 全ファイルが1つのテスト用 DB を使うので、同時に実行しない
    fileParallelism: false,
  },
});

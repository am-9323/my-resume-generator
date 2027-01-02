import { execFileSync } from 'node:child_process';
import { getTestDatabaseUrl } from './test-database.js';

/** テスト用 DB にマイグレーションを適用する。DB がなければ Prisma が作る */
export default function setup() {
  execFileSync('pnpm', ['exec', 'prisma', 'migrate', 'deploy'], {
    env: { ...process.env, DATABASE_URL: getTestDatabaseUrl() },
    stdio: 'inherit',
  });
}

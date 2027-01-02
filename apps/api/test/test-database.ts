import 'dotenv/config';

/** テスト用 DB の接続先を返す。開発用 DB を壊さないよう、DB 名が _test で終わらなければ止める */
export function getTestDatabaseUrl(): string {
  const url = process.env.TEST_DATABASE_URL;
  if (!url) {
    throw new Error(
      'TEST_DATABASE_URL がありません。apps/api/.env.example を apps/api/.env にコピーしてください',
    );
  }
  const { pathname } = new URL(url);
  if (!pathname.endsWith('_test')) {
    throw new Error(
      `TEST_DATABASE_URL の DB 名は _test で終わらせてください: ${pathname.slice(1)}`,
    );
  }
  return url;
}

import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // env() は未設定だとエラーになる。DB を使わない prisma generate は .env なしでも動かしたい
    url: process.env.DATABASE_URL,
  },
});

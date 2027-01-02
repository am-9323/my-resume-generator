import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { PrismaService } from './../src/prisma/prisma.service.js';

describe('GET /api/health', () => {
  let app: INestApplication<App>;

  async function startApp(prisma?: PrismaService) {
    const builder = Test.createTestingModule({ imports: [AppModule] });
    if (prisma) {
      builder.overrideProvider(PrismaService).useValue(prisma);
    }
    const module = await builder.compile();
    app = module.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  }

  afterEach(async () => {
    await app.close();
  });

  it('DB に接続できれば 200 を返す', async () => {
    await startApp();

    await request(app.getHttpServer())
      .get('/api/health')
      .expect(200)
      .expect({ status: 'ok' });
  });

  it('テスト用の DB に接続している', async () => {
    await startApp();

    const rows = await app.get(PrismaService).$queryRaw<
      { name: string }[]
    >`SELECT current_database()::text AS name`;

    expect(rows[0].name).toMatch(/_test$/);
  });

  it('DB に接続できなければ 503 を返す', async () => {
    // 何も待ち受けていないポートを指す
    const config = {
      getOrThrow: () => 'postgresql://resume:resume@127.0.0.1:1/resume_test',
    } as unknown as ConfigService;
    await startApp(new PrismaService(config));

    await request(app.getHttpServer()).get('/api/health').expect(503);
  });
});

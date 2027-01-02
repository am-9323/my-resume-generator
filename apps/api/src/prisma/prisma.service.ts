import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

// 公式の手順にある onModuleInit での $connect() は行わない。
// PrismaPg では接続プールを用意するだけで、DB につながるかの確認にはならないため。
// 実際の接続は最初のクエリで行われる。つながるかは /api/health で確かめる。
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor(configService: ConfigService) {
    const adapter = new PrismaPg({
      connectionString: configService.getOrThrow<string>('DATABASE_URL'),
      // 既定では無期限に待つ
      connectionTimeoutMillis: 3000,
    });
    super({ adapter });
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}

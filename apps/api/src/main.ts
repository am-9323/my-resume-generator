import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.enableShutdownHooks();
  // ログイン機能がないので、Mac の外から接続できないようにする
  await app.listen(process.env.PORT ?? 3000, '127.0.0.1');
}
await bootstrap();

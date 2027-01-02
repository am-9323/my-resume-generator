import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PdfModule } from './pdf/pdf.module.js';

@Module({
  imports: [PdfModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

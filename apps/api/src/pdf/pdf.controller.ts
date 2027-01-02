import { Controller, Get, StreamableFile } from '@nestjs/common';
import { PdfService } from './pdf.service.js';
import { SAMPLE_RIREKISHO } from './rirekisho.sample.js';

@Controller('pdf')
export class PdfController {
  constructor(private readonly pdfService: PdfService) {}

  /** 固定データの履歴書。DB のデータから作るようになったら置き換える（#23） */
  @Get('rirekisho/sample')
  async getSampleRirekisho(): Promise<StreamableFile> {
    const pdf = await this.pdfService.createRirekisho(SAMPLE_RIREKISHO);
    return new StreamableFile(pdf, { type: 'application/pdf' });
  }
}

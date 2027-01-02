import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { PdfModule } from './../src/pdf/pdf.module.js';

describe('PdfController (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [PdfModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('A4 縦2ページで、フォントを埋め込んだ履歴書を返す', async () => {
    const response = await request(app.getHttpServer())
      .get('/pdf/rirekisho/sample')
      .responseType('blob')
      .expect(200)
      .expect('Content-Type', 'application/pdf');
    const pdf = (response.body as Buffer).toString('latin1');

    expect(pdf.startsWith('%PDF-')).toBe(true);
    expect(pdf.match(/\/Type \/Page\b/g)).toHaveLength(2);

    // A4 は 595.28 × 841.89pt。Chromium は 1px 単位に丸める
    const mediaBoxes = [
      ...pdf.matchAll(/\/MediaBox \[0 0 ([\d.]+) ([\d.]+)\]/g),
    ];
    expect(mediaBoxes).toHaveLength(2);
    for (const [, width, height] of mediaBoxes) {
      expect(Math.abs(Number(width) - 595.28)).toBeLessThan(1);
      expect(Math.abs(Number(height) - 841.89)).toBeLessThan(1);
    }

    // 使っているフォントは1つだけで、字形のデータが入っている
    const fontNames = new Set(
      [...pdf.matchAll(/\/FontName \/(\S+)/g)].map(([, name]) => name),
    );
    expect([...fontNames]).toEqual([
      expect.stringMatching(/^[A-Z]{6}\+BIZUDMincho/),
    ]);
    expect(pdf).toMatch(/\/FontFile2 /);
  }, 30_000);
});

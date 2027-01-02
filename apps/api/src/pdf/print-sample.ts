import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { PdfService } from './pdf.service.js';
import { SAMPLE_RIREKISHO } from './rirekisho.sample.js';

/** 固定データの履歴書を output/ に書き出し、生成にかかった時間を表示する */
const RUNS = 5;
const outputDir = new URL('../../output/', import.meta.url);
const outputFile = new URL('rirekisho-sample.pdf', outputDir);

const service = new PdfService();
try {
  for (let run = 1; run <= RUNS; run++) {
    const startedAt = performance.now();
    const pdf = await service.createRirekisho(SAMPLE_RIREKISHO);
    const elapsed = Math.round(performance.now() - startedAt);
    console.log(
      `${run}回目: ${elapsed}ms${run === 1 ? '（ブラウザの起動を含む）' : ''}`,
    );

    if (run === RUNS) {
      await mkdir(outputDir, { recursive: true });
      await writeFile(outputFile, pdf);
      console.log(`${fileURLToPath(outputFile)}（${pdf.length} bytes）`);
    }
  }
} finally {
  await service.onModuleDestroy();
}

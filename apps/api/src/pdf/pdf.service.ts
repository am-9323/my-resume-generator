import { readFile } from 'node:fs/promises';
import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { type Browser, chromium } from 'playwright';
import { LAYOUT_SCALE } from './layout-scale.js';
import { renderRirekisho } from './rirekisho.template.js';
import type { RirekishoContent } from './rirekisho.types.js';

const FONT_PATH = new URL(
  '../../assets/fonts/BIZUDMincho-Regular.ttf',
  import.meta.url,
);

@Injectable()
export class PdfService implements OnModuleDestroy {
  private browser?: Promise<Browser>;
  private fontUrl?: Promise<string>;

  async createRirekisho(content: RirekishoContent): Promise<Buffer> {
    this.fontUrl ??= loadFontUrl();
    return this.print(renderRirekisho(content, await this.fontUrl));
  }

  async onModuleDestroy(): Promise<void> {
    const browser = await this.browser?.catch(() => undefined);
    await browser?.close();
  }

  private async print(html: string): Promise<Buffer> {
    const browser = await this.launchBrowser();
    const page = await browser.newPage();
    try {
      await page.setContent(html);
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      return await page.pdf({
        format: 'A4',
        scale: 1 / LAYOUT_SCALE,
        printBackground: true,
      });
    } finally {
      await page.close();
    }
  }

  /** 起動に時間がかかるので、最初の1回だけ起動して使い回す */
  private async launchBrowser(): Promise<Browser> {
    const current = await this.browser?.catch(() => undefined);
    if (!current?.isConnected()) {
      this.browser = chromium.launch();
    }
    return this.browser as Promise<Browser>;
  }
}

/** ページから読めるように、フォントを data URL にする */
async function loadFontUrl(): Promise<string> {
  const font = await readFile(FONT_PATH);
  return `data:font/ttf;base64,${font.toString('base64')}`;
}

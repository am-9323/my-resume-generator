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
    return this.print(renderRirekisho(content, await this.getFontUrl()));
  }

  async onModuleDestroy(): Promise<void> {
    const browser = await this.browser?.catch(() => undefined);
    await browser?.close();
  }

  /** 一度読んだら使い回す。失敗したときは覚えず、次の呼び出しで読み直す */
  private getFontUrl(): Promise<string> {
    this.fontUrl ??= loadFontUrl().catch((error) => {
      this.fontUrl = undefined;
      throw error;
    });
    return this.fontUrl;
  }

  private async print(html: string): Promise<Buffer> {
    const browser = await this.launchBrowser();
    const page = await browser.newPage();
    try {
      await page.setContent(html);
      // 読み込めなければ例外になる。OS のフォントで代わりに出力されるのを防ぐ
      await page.evaluate(async () => {
        await Promise.all([...document.fonts].map((font) => font.load()));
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
    const previous = this.browser;
    const current = await previous?.catch(() => undefined);
    // 待っている間に、同時に来た別の呼び出しが起動していたら、それを使う
    if (!current?.isConnected() && this.browser === previous) {
      // 既定では Playwright がシグナルを受け取り、SIGTERM で API が終了しなくなる。
      // 終了時は Nest の onModuleDestroy で閉じる
      this.browser = chromium.launch({
        handleSIGINT: false,
        handleSIGTERM: false,
        handleSIGHUP: false,
      });
    }
    return this.browser as Promise<Browser>;
  }
}

/** ページから読めるように、フォントを data URL にする */
async function loadFontUrl(): Promise<string> {
  const font = await readFile(FONT_PATH);
  return `data:font/ttf;base64,${font.toString('base64')}`;
}

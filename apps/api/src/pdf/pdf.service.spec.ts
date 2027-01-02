import { chromium } from 'playwright';
import { PdfService } from './pdf.service.js';
import { SAMPLE_RIREKISHO } from './rirekisho.sample.js';

vi.mock('playwright', () => ({ chromium: { launch: vi.fn() } }));

const launch = vi.mocked(chromium.launch);

function fakeBrowser() {
  const page = {
    setContent: vi.fn(),
    evaluate: vi.fn(),
    pdf: vi.fn().mockResolvedValue(Buffer.from('%PDF-')),
    close: vi.fn(),
  };
  return {
    isConnected: vi.fn().mockReturnValue(true),
    newPage: vi.fn().mockResolvedValue(page),
    close: vi.fn(),
  };
}

describe('PdfService', () => {
  let service: PdfService;

  beforeEach(() => {
    launch.mockReset();
    service = new PdfService();
  });

  function useBrowser() {
    const browser = fakeBrowser();
    launch.mockResolvedValueOnce(browser as never);
    return browser;
  }

  it('同時に呼ばれても、ブラウザは1つだけ起動し、終了時に閉じる', async () => {
    const browser = useBrowser();

    await Promise.all(
      [1, 2, 3].map(() => service.createRirekisho(SAMPLE_RIREKISHO)),
    );
    await service.onModuleDestroy();

    expect(launch).toHaveBeenCalledTimes(1);
    expect(browser.close).toHaveBeenCalledTimes(1);
  });

  it('ブラウザが落ちたら、同時に呼ばれても1つだけ起動し直す', async () => {
    const crashed = useBrowser();
    await service.createRirekisho(SAMPLE_RIREKISHO);
    crashed.isConnected.mockReturnValue(false);
    useBrowser();

    await Promise.all(
      [1, 2, 3].map(() => service.createRirekisho(SAMPLE_RIREKISHO)),
    );

    expect(launch).toHaveBeenCalledTimes(2);
  });

  it('起動に失敗しても、次の呼び出しで起動し直す', async () => {
    launch.mockRejectedValueOnce(new Error('起動失敗'));
    await expect(service.createRirekisho(SAMPLE_RIREKISHO)).rejects.toThrow(
      '起動失敗',
    );
    useBrowser();

    await expect(
      service.createRirekisho(SAMPLE_RIREKISHO),
    ).resolves.toBeInstanceOf(Buffer);
  });
});

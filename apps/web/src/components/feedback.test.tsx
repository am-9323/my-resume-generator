import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DeleteConfirmDialog } from '@/components/delete-confirm-dialog';
import { ErrorState } from '@/components/error-state';
import { LoadingState } from '@/components/loading-state';
import { Toaster } from '@/components/ui/sonner';
import { notifySaved } from '@/lib/notify';

describe('LoadingState', () => {
  it('読み込み中であることを伝える', () => {
    render(<LoadingState />);

    expect(screen.getByRole('status')).toHaveTextContent('読み込み中…');
  });
});

describe('ErrorState', () => {
  it('再試行できる', async () => {
    const onRetry = vi.fn();
    render(<ErrorState onRetry={onRetry} />);

    expect(screen.getByRole('alert')).toHaveTextContent('読み込めませんでした');
    await userEvent.click(screen.getByRole('button', { name: '再試行' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it('再試行の通信中は、押しても再試行しない', async () => {
    const onRetry = vi.fn();
    render(<ErrorState onRetry={onRetry} isRetrying />);

    await userEvent.click(screen.getByRole('button', { name: '再試行中…' }));
    expect(onRetry).not.toHaveBeenCalled();
  });
});

describe('notifySaved', () => {
  it('保存できたことを表示する', async () => {
    render(<Toaster />);

    notifySaved();

    expect(await screen.findByText('保存しました')).toBeInTheDocument();
  });
});

describe('DeleteConfirmDialog', () => {
  async function openDialog(onConfirm: () => Promise<unknown>) {
    render(
      <DeleteConfirmDialog targetName="普通自動車免許" onConfirm={onConfirm}>
        <button type="button">削除</button>
      </DeleteConfirmDialog>,
    );
    await userEvent.click(screen.getByRole('button', { name: '削除' }));
    expect(
      screen.getByRole('alertdialog', {
        name: '「普通自動車免許」を削除しますか？',
      }),
    ).toBeVisible();
  }

  it('キャンセルすると、削除せずに閉じる', async () => {
    const onConfirm = vi.fn(() => Promise.resolve());
    await openDialog(onConfirm);

    await userEvent.click(screen.getByRole('button', { name: 'キャンセル' }));

    await waitFor(() =>
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument(),
    );
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('削除が終わるまで閉じず、二重に押せない', async () => {
    let finish = () => {};
    const onConfirm = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    await openDialog(onConfirm);

    await userEvent.click(screen.getByRole('button', { name: '削除する' }));

    const deletingButton = screen.getByRole('button', { name: '削除中…' });
    expect(deletingButton).toHaveFocus();
    await userEvent.click(deletingButton);
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('alertdialog')).toBeVisible();

    finish();
    await waitFor(() =>
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument(),
    );
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it('失敗したら閉じずに知らせ、もう一度試せる', async () => {
    const onConfirm = vi
      .fn<() => Promise<unknown>>()
      .mockRejectedValueOnce(new Error('failed'))
      .mockResolvedValueOnce(undefined);
    await openDialog(onConfirm);

    await userEvent.click(screen.getByRole('button', { name: '削除する' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      '削除できませんでした',
    );

    await userEvent.click(screen.getByRole('button', { name: '削除する' }));
    await waitFor(() =>
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument(),
    );
  });

  it('失敗したあとに開き直すと、前回のエラーは残らない', async () => {
    await openDialog(() => Promise.reject(new Error('failed')));
    await userEvent.click(screen.getByRole('button', { name: '削除する' }));
    await screen.findByRole('alert');

    await userEvent.click(screen.getByRole('button', { name: 'キャンセル' }));
    await userEvent.click(await screen.findByRole('button', { name: '削除' }));

    expect(screen.getByRole('alertdialog')).toBeVisible();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

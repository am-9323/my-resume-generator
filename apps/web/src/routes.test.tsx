import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { notifyDeleted, notifySaved } from '@/lib/notify';
import { navigationItems } from '@/navigation';
import { routes } from '@/routes';

function renderAt(path: string, target = routes) {
  const router = createMemoryRouter(target, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

describe('画面遷移', () => {
  it('メニューに全ページが並ぶ', () => {
    renderAt('/');

    expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual(
      [
        '基本情報',
        '学歴',
        '職務経歴',
        '免許・資格',
        '文章',
        '応募先',
        'PDF 出力',
      ],
    );
  });

  it.each(navigationItems)(
    'メニューから $label へ移動できる',
    async ({ path, label }) => {
      const router = renderAt('/no-such-page');

      await userEvent.click(screen.getByRole('link', { name: label }));

      expect(
        await screen.findByRole('heading', { level: 1, name: label }),
      ).toBeVisible();
      expect(router.state.location.pathname).toBe(path);
      expect(screen.getByRole('link', { name: label })).toHaveAttribute(
        'aria-current',
        'page',
      );
    },
  );

  it.each(navigationItems)(
    '$path を直接開くと $label が表示される',
    ({ path, label }) => {
      renderAt(path);

      expect(
        screen.getByRole('heading', { level: 1, name: label }),
      ).toBeVisible();
    },
  );

  it('/ を開くと基本情報へ移る', async () => {
    const router = renderAt('/');

    expect(
      await screen.findByRole('heading', { level: 1, name: '基本情報' }),
    ).toBeVisible();
    expect(router.state.location.pathname).toBe('/basic-info');
  });

  it('存在しない URL では、見つからない旨とメニューを表示する', () => {
    renderAt('/no-such-page');

    expect(
      screen.getByRole('heading', { level: 1, name: 'ページが見つかりません' }),
    ).toBeVisible();
    expect(
      screen.getByRole('navigation', { name: 'メインメニュー' }),
    ).toBeVisible();
  });

  it('どのページでも、保存と削除の完了を表示できる', async () => {
    renderAt('/licenses');

    notifySaved();
    notifyDeleted();

    expect(await screen.findByText('保存しました')).toBeInTheDocument();
    expect(await screen.findByText('削除しました')).toBeInTheDocument();
  });

  it('ページの中でエラーが起きても、メニューは残る', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const Broken = () => {
      throw new Error('broken');
    };
    const [layout] = routes;
    const [boundary] = layout.children ?? [];
    renderAt('/broken', [
      {
        element: layout.element,
        children: [
          {
            errorElement: boundary.errorElement,
            children: [{ path: 'broken', element: <Broken /> }],
          },
        ],
      },
    ]);

    expect(screen.getByRole('alert')).toHaveTextContent(
      '画面を表示できませんでした',
    );
    expect(
      screen.getByRole('navigation', { name: 'メインメニュー' }),
    ).toBeVisible();
  });
});

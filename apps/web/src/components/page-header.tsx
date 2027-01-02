import type { ReactNode } from 'react';

type Props = {
  title: string;
  /** 見出しの右に置く操作（例：「追加」ボタン） */
  actions?: ReactNode;
};

export function PageHeader({ title, actions }: Props) {
  return (
    <header className="mb-6 flex min-h-8 items-center justify-between gap-4">
      <h1 className="text-xl font-semibold">{title}</h1>
      {actions}
    </header>
  );
}

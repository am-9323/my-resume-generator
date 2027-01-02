import { ErrorState } from '@/components/error-state';

export function UnexpectedErrorPage() {
  return (
    <ErrorState
      title="画面を表示できませんでした"
      description="ページを再読み込みしてください。"
    />
  );
}

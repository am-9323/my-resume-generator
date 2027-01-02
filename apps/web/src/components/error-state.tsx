import { CircleAlertIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

type Props = {
  title?: string;
  description?: string;
  onRetry?: () => void;
  /** 再試行の通信中は true にする（TanStack Query の isFetching） */
  isRetrying?: boolean;
};

export function ErrorState({
  title = '読み込めませんでした',
  description = 'アプリが起動しているか確かめて、もう一度お試しください。',
  onRetry,
  isRetrying = false,
}: Props) {
  return (
    <div className="grid justify-items-start gap-3">
      <Alert variant="destructive">
        <CircleAlertIcon aria-hidden />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>{description}</AlertDescription>
      </Alert>
      {onRetry && (
        <Button
          type="button"
          variant="outline"
          onClick={onRetry}
          disabled={isRetrying}
        >
          {isRetrying ? '再試行中…' : '再試行'}
        </Button>
      )}
    </div>
  );
}

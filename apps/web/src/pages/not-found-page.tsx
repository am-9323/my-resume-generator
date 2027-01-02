import { Link } from 'react-router';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="ページが見つかりません" />
      <p className="mb-4 text-sm text-muted-foreground">
        URL が間違っているか、ページがなくなった可能性があります。
      </p>
      <Button asChild variant="outline">
        <Link to="/">最初の画面へ戻る</Link>
      </Button>
    </>
  );
}

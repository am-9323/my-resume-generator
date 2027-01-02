import { type ReactElement, useState } from 'react';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

type Props = {
  /** 何を消すのか分かる名前（例：「普通自動車第一種運転免許」） */
  targetName: string;
  /** 一緒に消えるものがあるときなどの補足 */
  description?: string;
  /** 失敗したら reject する。ダイアログは閉じず、失敗したことを表示する */
  onConfirm: () => Promise<unknown>;
  /** ダイアログを開くボタン（要素を1つだけ渡す） */
  children: ReactElement;
};

export function DeleteConfirmDialog({
  targetName,
  description = 'この操作は取り消せません。',
  onConfirm,
  children,
}: Props) {
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    // 削除の結果が分かるまでは、Esc キーでも閉じない
    if (isDeleting) {
      return;
    }
    setHasError(false);
    setOpen(nextOpen);
  };

  const handleConfirm = async () => {
    if (isDeleting) {
      return;
    }
    setIsDeleting(true);
    setHasError(false);
    try {
      await onConfirm();
      setOpen(false);
    } catch {
      setHasError(true);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>「{targetName}」を削除しますか？</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        {hasError && (
          <p role="alert" className="text-sm text-destructive">
            削除できませんでした。もう一度お試しください。
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>
            キャンセル
          </AlertDialogCancel>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirm}
            // disabled にすると、押した直後にフォーカスが外れてしまう
            aria-disabled={isDeleting}
            className="aria-disabled:opacity-50"
          >
            {isDeleting ? '削除中…' : '削除する'}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

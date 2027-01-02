import { Loader2Icon } from 'lucide-react';

type Props = {
  label?: string;
};

export function LoadingState({ label = '読み込み中…' }: Props) {
  return (
    <output className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
      <Loader2Icon aria-hidden className="size-4 animate-spin" />
      {label}
    </output>
  );
}

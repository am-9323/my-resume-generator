import { toast } from 'sonner';

export function notifySaved(message = '保存しました') {
  toast.success(message);
}

export function notifyDeleted(message = '削除しました') {
  toast.success(message);
}

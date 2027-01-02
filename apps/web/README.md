# web

履歴書・職務経歴書アプリの画面。React + Vite で作る。起動やテストは、リポジトリのルートで `pnpm dev`、`pnpm test` を実行する。

## ページを作るとき

- ページは `src/pages/` に1ファイルずつ置き、`src/routes.tsx` と `src/navigation.ts`（メニュー）に登録する
- 見出しは `PageHeader` を使う

## 表示の共通部品

| 場面 | 使うもの |
|---|---|
| 読み込み中 | `LoadingState`（`isPending` のとき） |
| 読み込みの失敗 | `ErrorState`（`isError` のとき。`onRetry` に `refetch`、`isRetrying` に `isFetching` を渡す。一度も取得できていないときに再試行すると `isPending` に戻り、`LoadingState` の方が表示される） |
| 保存・削除の完了 | `notifySaved()`、`notifyDeleted()`（`src/lib/notify.ts`） |
| 削除の確認 | `DeleteConfirmDialog`（`onConfirm` に `mutateAsync` を呼ぶ関数を渡す） |

ボタンなどの基本の部品は、shadcn/ui のコードを `src/components/ui/` に置いて使う。

# 履歴書・職務経歴書ジェネレーター

履歴書・職務経歴書のデータを保持し、PDF として出力する個人開発の Web アプリ。Mac 上だけで動かす。

- 要件：[docs/requirements.md](docs/requirements.md)
- 技術スタック：[docs/tech-stack.md](docs/tech-stack.md)

## 必要なもの

- Node.js（バージョンは `.node-version`）
- pnpm（バージョンは `package.json` の `packageManager`）
- Docker Desktop

## 開発の始め方

```bash
pnpm install
cp apps/api/.env.example apps/api/.env
pnpm db:up
pnpm db:migrate
pnpm dev
```

- 画面：http://localhost:5173
- DB への接続の確認：http://127.0.0.1:3000/api/health （つながっていれば 200、いなければ 503）

## DB のコマンド

| コマンド | 内容 |
| --- | --- |
| `pnpm db:up` | DB を起動し、接続できるようになるまで待つ |
| `pnpm db:down` | DB を停止する。データは Docker のボリュームに残る |
| `pnpm db:migrate` | `schema.prisma` の変更からマイグレーションを作って開発用 DB に適用し、Prisma Client を作り直す。名前は `pnpm db:migrate --name <名前>` で付ける |

## テスト

```bash
pnpm test      # DB を使わないテスト
pnpm test:e2e  # DB を使うテスト。先に pnpm db:up が必要
```

`pnpm test:e2e` はテスト用の DB（`resume_test`）だけを使う。DB の作成とマイグレーションは自動で行う。

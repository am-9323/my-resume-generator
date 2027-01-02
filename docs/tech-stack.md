# 技術スタック

## 1. 全体構成

すべて1台の Mac の中で動かす。

```
Mac
┌──────────────────────────────────────────────────────────────┐
│ [ブラウザ]                                                   │
│  React (SPA)                                                 │
│     │ API 呼び出し（127.0.0.1 のみ）                         │
│     v                                                        │
│ [NestJS (Node.js)]  ──────>  [PostgreSQL]                    │
│  ├─ ビルドした画面の配信      Docker コンテナ                │
│  └─ PDF生成                   経歴・証明写真                 │
│     (Playwright / Chromium)                                  │
└──────────────────────────────────────────────────────────────┘
```

- フロントエンドとバックエンドを分離する。フロントエンドは DB に直接アクセスせず、すべて API を経由する
- Docker に入れるのは DB だけ。API と PDF 生成は Mac 上で直接動かす
- 言語は TypeScript で統一する

## 2. リポジトリ構成

pnpm workspaces によるモノレポ。

```
apps/
  web/       # React + Vite
  api/       # NestJS
packages/
  shared/    # zod スキーマ・型・定数（web と api で共有）
docs/
```

## 3. 採用技術

| 領域                  | 採用技術                           | 備考                                                        |
| --------------------- | ---------------------------------- | ----------------------------------------------------------- |
| パッケージ管理        | pnpm（workspaces）                 |                                                             |
| フロントエンド        | React, Vite, TypeScript            | SPA                                                         |
| UI                    | Tailwind CSS, shadcn/ui            |                                                             |
| ルーティング          | React Router                       |                                                             |
| サーバー状態          | TanStack Query                     |                                                             |
| フォーム              | React Hook Form + zod              | スキーマは `packages/shared` のものを使う                   |
| バックエンド          | NestJS                             | Controller / Service / Repository のレイヤー構成            |
| 入力チェック（API）   | nestjs-zod                         | `packages/shared` の zod スキーマから DTO を作る            |
| API仕様               | @nestjs/swagger（OpenAPI）         |                                                             |
| APIクライアント       | openapi-typescript + openapi-fetch | OpenAPI からフロントの型を生成する                          |
| DB                    | PostgreSQL（Docker）               | Docker Compose で起動し、データは Docker のボリュームに残す |
| ORM・マイグレーション | Prisma 7（prisma migrate）         | NestJS 公式ドキュメントの手順に沿って PrismaService を作る。8 には `prisma migrate` がなく、公式の手順も 7 が前提のため、7 に留める |
| 証明写真の保存        | PostgreSQL                         | 切り抜いた画像だけを DB に保存する                          |
| PDF生成               | HTML/CSS → Playwright（Chromium）  | API 側で生成し、ファイルは残さない。詳細は試作で確定させる  |
| テスト                | Vitest                             | E2E は必要になってから検討                                  |
| Lint・フォーマット    | Biome                              | lint と整形を1つで行う。設定はルートの `biome.json`         |
| CI                    | GitHub Actions                     | lint・型チェック・テスト・ビルド                            |

### 選ばなかった案

- **バックエンド：Hono** → NestJS にした。DI やレイヤー構成を学ぶため
- **ORM：Drizzle** → Prisma にした。NestJS との定番の組み合わせで、親子データの保存もしやすいため
- **モノレポ：Nx** → 検討したうえで見送り、pnpm workspaces にした
- **Lint・フォーマット：OxLint + Prettier、OxLint + oxfmt** → Biome にした。1つのツールとルートの1つの設定で全アプリを扱えるため。OxLint の型を使う lint（TypeScript 本体を使うので正確）は手放した
- **DB・認証・ストレージ：Supabase** → Docker の PostgreSQL だけにした。1人で Mac からだけ使うので、ログイン（Supabase Auth）もユーザーごとのデータ分離（RLS）も要らない。写真は1枚だけなので、Supabase Storage を使わず DB に入れれば、バックアップも1ファイルで済む
- **デプロイ先：Google Cloud Run（api）、Cloudflare Workers（web）** → Web に公開しないので、デプロイしない
- **API のコンテナ化** → Mac 上で直接動かす。イメージを作らずに済み、構成が単純になるため

## 4. 動かし方

DB は用途ごとに3つに分ける。開発中の操作やテストで、普段使いのデータを消さないため。

| DB         | 用途                                               |
| ---------- | -------------------------------------------------- |
| 普段使い用 | 本物の経歴を入れる。バックアップと復元の対象       |
| 開発用     | 開発中の動作確認に使う。作り直してよい             |
| テスト用   | 自動テストに使う。テストのたびに中身が変わってよい |

開発用（`resume_dev`）とテスト用（`resume_test`）は、ルートの `compose.yaml` で起動する1つの PostgreSQL に置く。使い方は `README.md` を参照。

- 普段使いでは、コマンド1つで DB とアプリを起動する。ビルドした画面を API から配信し、1つの URL で開く
- 開発中のアプリと普段使いのアプリは、ポートを分けて同時に起動できるようにする
- 普段使い用の DB のマイグレーションは、データを消さない `prisma migrate deploy` で行う
- バックアップと復元はコマンドで行う。写真も DB にあるので、1つのファイルにまとまる。保存先は環境変数で指定し、リポジトリの中は指定できないようにする

## 5. アクセスの制限

ログイン機能がないので、Mac の外から接続できないようにしてデータを守る。

- API は `127.0.0.1` だけで待ち受ける
- PostgreSQL のポートも `127.0.0.1` だけに公開する

## 6. 将来公開する場合に必要な作業

今回は作らない。公開したくなったときの拡張候補として残す。

- **ログイン**：認証の仕組みを選んで導入し、API でログインユーザーを確かめる。自分以外のアカウントは作れないようにする
- **ユーザーごとのデータ分離**：全テーブルに `user_id` を持たせ、API のすべてのクエリで絞り込む
- **デプロイ**：web・api・DB の公開先を選ぶ。api は Chromium を動かせる環境が必要。証明写真の保存先も見直す

## 7. 未決事項

- [ ] PDF生成方式を試作で検証する（日本語フォントの選定と埋め込み、厚労省様式の罫線の再現性、生成時間）
  - 履歴書は、配布されている Excel を寸法の見本にして HTML/CSS で再現する方針（Excel テンプレートに書き込んで変換する方式は、フォントの置き換えによるずれや行数の制御が難しいため採らない）
